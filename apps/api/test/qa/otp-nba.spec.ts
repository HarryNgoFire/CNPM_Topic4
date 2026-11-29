import { BadRequestException, HttpException, ServiceUnavailableException } from "@nestjs/common";
import { createHmac } from "node:crypto";
import { AuthService } from "../../src/modules/auth/auth.service";

const email = "otp@example.test";
const code = "012345";
const now = new Date("2026-11-29T00:00:00Z");
const digest = () => createHmac("sha256", process.env.OTP_SECRET || process.env.JWT_SECRET || "development-only-change-me").update(`${email}:${code}`).digest("hex");

describe("PCL OTP: Normal Boundary Abnormal (mock DB and clock)", () => {
  let db: any;
  let smtp: any;
  let sut: AuthService;
  const user = { id: "u1", email, name: "OTP User", active: true, emailVerified: false };
  beforeEach(() => {
    jest.useFakeTimers().setSystemTime(now);
    db = { user: { findUnique: jest.fn().mockResolvedValue(user), update: jest.fn(), delete: jest.fn(), create: jest.fn().mockResolvedValue({ ...user, role: "SENDER" }) },
      emailVerificationCode: { findFirst: jest.fn(), create: jest.fn().mockResolvedValue({ id: "new" }), update: jest.fn(), updateMany: jest.fn(), delete: jest.fn().mockResolvedValue({}) } };
    db.$transaction = jest.fn((fn: (tx: any) => unknown) => fn(db));
    smtp = { sendVerificationCode: jest.fn().mockResolvedValue(undefined) };
    sut = new AuthService(db, {} as any, smtp);
  });
  afterEach(() => jest.useRealTimers());
  const record = (expiryDelta: number, attempts = 0) => ({ id: "otp", codeHash: digest(), expiresAt: new Date(now.getTime() + expiryDelta), attempts });
  it("PCL-OTP-N verifies valid code and consumes it", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(record(600000));
    const result = await sut.verifyEmail(email, code);
    expect(result).toMatchObject({ verified: true });
    expect(db.user.update).toHaveBeenCalledWith({ where: { id: user.id }, data: { emailVerified: true } });
  });
  it("PCL-OTP-B accepts 1ms before expiry with four prior failures", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(record(1, 4));
    await expect(sut.verifyEmail(email, code)).resolves.toMatchObject({ verified: true });
  });
  it("PCL-OTP-B rejects at exact expiry without increment", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(record(0));
    await expect(sut.verifyEmail(email, code)).rejects.toThrow(BadRequestException);
    expect(db.emailVerificationCode.update).not.toHaveBeenCalled();
  });
  it("PCL-OTP-B rejects after five wrong attempts", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(record(600000, 5));
    await expect(sut.verifyEmail(email, code)).rejects.toThrow(HttpException);
    expect(db.user.update).not.toHaveBeenCalled();
  });
  it("PCL-OTP-A increments wrong code but never verifies", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(record(600000, 4));
    await expect(sut.verifyEmail(email, "999999")).rejects.toThrow(BadRequestException);
    expect(db.emailVerificationCode.update).toHaveBeenCalledWith({ where: { id: "otp" }, data: { attempts: { increment: 1 } } });
    expect(db.user.update).not.toHaveBeenCalled();
  });
  it("PCL-OTP-A rejects missing code", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(null);
    await expect(sut.verifyEmail(email, code)).rejects.toThrow(BadRequestException);
  });
  it("PCL-RESEND-B suppresses resend at 59999ms", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue({ createdAt: new Date(now.getTime() - 59999) });
    await sut.resendVerification(email);
    expect(smtp.sendVerificationCode).not.toHaveBeenCalled();
  });
  it("PCL-RESEND-B permits resend at 60000ms", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue({ createdAt: new Date(now.getTime() - 60000) });
    await sut.resendVerification(email);
    expect(smtp.sendVerificationCode).toHaveBeenCalledWith(email, user.name, expect.stringMatching(/^\d{6}$/));
    expect(db.emailVerificationCode.updateMany).toHaveBeenCalled();
  });
  it("PCL-RESEND-A returns generic response for unknown account", async () => {
    db.user.findUnique.mockResolvedValue(null);
    await expect(sut.resendVerification(email)).resolves.toMatchObject({ ok: true });
    expect(smtp.sendVerificationCode).not.toHaveBeenCalled();
  });
  it("PCL-RESEND-A removes new OTP after SMTP failure", async () => {
    db.emailVerificationCode.findFirst.mockResolvedValue(null);
    smtp.sendVerificationCode.mockRejectedValue(new ServiceUnavailableException());
    await expect(sut.resendVerification(email)).rejects.toThrow(ServiceUnavailableException);
    expect(db.emailVerificationCode.delete).toHaveBeenCalledWith({ where: { id: "new" } });
  });
});
