import { ConflictException, ForbiddenException } from "@nestjs/common";
import { ShipmentStatus } from "@prisma/client";
import { driverShipmentView } from "../../src/common/driver-shipment-view";
import { ShipmentsService } from "../../src/modules/shipments/shipments.service";
import { DispatchService } from "../../src/modules/dispatch/dispatch.service";

const driver = { sub: "driver-user", role: "DRIVER" } as const;
const sender = { sub: "sender-user", role: "SENDER" } as const;
const makeShipment = (status: ShipmentStatus) => ({
  id: "shipment", senderId: sender.sub, trackingCode: "ABC1234567890123",
  status, pickupAddressId: "a", dropoffAddressId: "b", fee: 20000,
  pickup: { line: "Pickup" }, dropoff: { line: "Private destination", lat: 10, lng: 106 },
  feeBreakdown: { geometry: { coordinates: [[106, 10]] }, fee: 20000 },
});
const assignment = { id: "assignment", driverId: "driver", status: "ACCEPTED", driver: { userId: driver.sub } };

describe("CR-01/03/10: SRS regression (AAA, mocked DAL)", () => {
  let db: any;
  let events: any;
  let shipments: ShipmentsService;
  let dispatch: DispatchService;
  beforeEach(() => {
    // Arrange: no Prisma connection; transaction callback receives the mock.
    db = {
      shipment: { findUnique: jest.fn(), update: jest.fn() },
      driverAssignment: { findFirst: jest.fn().mockResolvedValue(assignment), findMany: jest.fn(), create: jest.fn() },
      driver: { findUnique: jest.fn().mockResolvedValue({ id: "driver" }) },
      shipmentStatusHistory: { create: jest.fn() },
      $queryRaw: jest.fn().mockResolvedValue([]),
    };
    db.$transaction = jest.fn((fn: (tx: any) => unknown) => fn(db));
    events = { record: jest.fn() };
    shipments = new ShipmentsService(db, {} as any, events);
    dispatch = new DispatchService(db, events);
  });

  it.each(["RECEIVED", "EN_ROUTE_PICKUP", "ARRIVED_PICKUP", "CANCELLED"] as ShipmentStatus[])("PCL-CR01-B hides B and route in %s without mutating snapshot", status => {
    const original = makeShipment(status); // Arrange
    const result = driverShipmentView(original); // Act
    expect(result).toMatchObject({ dropoff: null, dropoffAddressId: null, feeBreakdown: null, fee: 20000 }); // Assert
    expect(original.dropoffAddressId).toBe("b");
    expect(original.feeBreakdown.geometry).toBeDefined();
  });
  it.each(["OUT_FOR_DELIVERY", "ARRIVED_DROPOFF", "DELIVERED", "DELIVERY_FAILED", "IN_TRANSIT"] as ShipmentStatus[])("PCL-CR01-N preserves permitted delivery details in %s", status => {
    const original = makeShipment(status);
    expect(driverShipmentView(original)).toBe(original);
  });
  it("PCL-CR01-GET masks coordinates even when raw SQL supplies them", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("ARRIVED_PICKUP"));
    db.$queryRaw.mockResolvedValue([{ pickupLat: 11, pickupLng: 107, dropoffLat: 10, dropoffLng: 106 }]);
    const result = await shipments.get("shipment", driver);
    expect(result).toMatchObject({ pickup: { lat: 11, lng: 107 }, dropoff: null, feeBreakdown: null, dropoffAddressId: null });
    expect(JSON.stringify(result)).not.toContain("Private destination");
  });
  it("PCL-CR01-GET-N preserves owner response", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("RECEIVED"));
    const result = await shipments.get("shipment", sender);
    expect(result).toMatchObject({ dropoffAddressId: "b", dropoff: { line: "Private destination" } });
  });
  it("PCL-CR01-GET-A rejects an unrelated driver", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("RECEIVED"));
    db.driverAssignment.findFirst.mockResolvedValue(null);
    await expect(shipments.get("shipment", driver)).rejects.toThrow(ForbiddenException);
  });
  it("PCL-CR01-TASKS masks pending task and preserves post-pickup task", async () => {
    db.driverAssignment.findMany.mockResolvedValue([
      { ...assignment, status: "PENDING", shipment: makeShipment("RECEIVED") },
      { ...assignment, shipment: makeShipment("OUT_FOR_DELIVERY") },
    ]);
    const result = await dispatch.tasks(driver);
    expect(result[0].shipment).toMatchObject({ dropoff: null, dropoffAddressId: null, feeBreakdown: null });
    expect(result[1].shipment).toMatchObject({ dropoffAddressId: "b", dropoff: { line: "Private destination" } });
  });
  it("PCL-CR03-N valid idempotent driver request is redacted and writes nothing", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("ARRIVED_PICKUP"));
    const result = await shipments.transition("shipment", "ARRIVED_PICKUP", driver);
    expect(result).toMatchObject({ idempotent: true, dropoffAddressId: null, feeBreakdown: null });
    expect(db.shipment.update).not.toHaveBeenCalled();
    expect(events.record).not.toHaveBeenCalled();
  });
  it.each(["REJECTED", "EXPIRED", "PENDING", "COMPLETED"])("PCL-CR03-A denies non-active %s driver retry before completion", async status => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("ARRIVED_PICKUP"));
    db.driverAssignment.findFirst.mockResolvedValue({ ...assignment, status });
    await expect(shipments.transition("shipment", "ARRIVED_PICKUP", driver)).rejects.toThrow(ForbiddenException);
    expect(events.record).not.toHaveBeenCalled();
  });
  it("PCL-CR03-B permits a completed driver's valid terminal retry", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("DELIVERED"));
    db.driverAssignment.findFirst.mockResolvedValue({ ...assignment, status: "COMPLETED" });
    await expect(shipments.transition("shipment", "DELIVERED", driver)).resolves.toMatchObject({ idempotent: true });
    expect(events.record).not.toHaveBeenCalled();
  });
  it("PCL-CR03-A denies sender retry for non-cancel action", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("ARRIVED_PICKUP"));
    await expect(shipments.transition("shipment", "ARRIVED_PICKUP", sender)).rejects.toThrow(ForbiddenException);
  });
  it("PCL-CR03-A denies driver retry of CANCELLED", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("CANCELLED"));
    await expect(shipments.transition("shipment", "CANCELLED", driver)).rejects.toThrow(ForbiddenException);
  });
  it("PCL-CR10-N returns existing assignment for same explicit driver", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("RECEIVED"));
    await expect(dispatch.assign("shipment", "driver")).resolves.toBe(assignment);
    expect(db.driverAssignment.create).not.toHaveBeenCalled();
  });
  it("PCL-CR10-A rejects another explicit driver without overwriting", async () => {
    db.shipment.findUnique.mockResolvedValue(makeShipment("RECEIVED"));
    await expect(dispatch.assign("shipment", "other-driver")).rejects.toThrow(ConflictException);
    expect(db.driverAssignment.create).not.toHaveBeenCalled();
  });
});
