# Đối soát SRS – code sau sửa

Baseline nguồn: ZIP nhóm gửi, Git HEAD `6b3870f41feaea5ada7919fb233d4a5be73a111e`. Bản sửa là working tree, chưa commit/push. Không thay đổi schema, migration, package versions, quy tắc tính giá hay phạm vi 36 Use Case.

| CR | Kết quả đọc source và thay đổi | Trạng thái nghiệm thu |
|---|---|---|
| CR-01 | `get`, `tasks`, `transition` từng trả B và geometry. Thêm `driverShipmentView` trả null cho B/ID B/breakdown khi chưa lấy hoặc CANCELLED, giữ fee/snapshot DB. OpenAPI và UI đồng bộ. | Đã sửa source; Jest regression chưa chạy. |
| CR-02 | `app.js` từng catch im lặng và có nguy cơ tái tạo interval sau terminal. Thêm `createLivePoller`, cảnh báo stale, xóa chi tiết khi mất quyền, chống chồng/late response, dừng terminal/tab ẩn. | 13 test logic mới PASS; browser/E2E chưa chạy. |
| CR-03 | Code đã kiểm tra ownership trong nhánh same-status, không phải hoàn toàn thiếu quyền. Tuy nhiên từng nhận mọi assignment cũ và không giới hạn hành động. Siết trạng thái assignment, cấm driver lặp hủy, sender chỉ lặp hủy, không ghi trùng. | Đã sửa source; Jest chưa chạy. |
| CR-04 | `register` và `createAndSendCode` có bù trừ delete khi SMTP lỗi; không phải atomic SMTP/DB. OTP 600s, 5 lỗi, resend 60s. | SRS bổ sung, OTP mock tests chưa chạy; cạnh tranh/chống dò email còn mở. |
| CR-05 | Service và guard xác nhận Sender/Admin được hủy theo quyền, Driver không hủy. Bỏ nút Driver hủy nhận chuyến, phân biệt COMPLETE thành công/thất bại/hủy. | Source/SRS đồng bộ; cần kiểm tra UI thật và tác động Demo Tools. |
| CR-06 | SQL assign dùng đúng preferredDriverId; tên env và mặc định đã xác nhận source. | SRS bổ sung; integration PostGIS chưa chạy. |
| CR-07 | Terminal cleanup trong transaction; Driver AVAILABLE, inactive bị loại ở Guard và query assign. | Không đổi chính sách OFFLINE; trạng thái khóa khi đang giao còn mở. |
| CR-08 | randomBytes(9) hex slice 16 upper, retry 3 khi P2002 trackingCode; Decimal.ROUND_HALF_UP. | Không đổi. |
| CR-09 | Cập nhật nguồn PlantUML 6 hình AD03–05, SD03–05; lưu v3 gốc, chưa render lại. Bảng TRACE v3 vẫn là baseline, line map chỉ tìm dòng văn bản không đổi. | Cần render, rà ký pháp/rollback/ref và sinh TRACE mới sau khi chốt code. |
| CR-10 | `assign` trả active nếu RECEIVED; nay chỉ định khác driver trả 409, cùng driver/tự động giữ idempotent. | Đã sửa source; Jest chưa chạy. |

## Kiến trúc và chất lượng mã

- Frontend gọi REST; Controller gọi NestJS Service qua constructor DI; PrismaService là DAL kỹ thuật, BUS gọi model delegate trực tiếp. Không tuyên bố Repository riêng. DTO ở `common/dto.ts`.
- Quét `apps/api/src`: 25 dòng chứa `$queryRaw` hoặc `$executeRaw`; không tìm thấy `$queryRawUnsafe`/`$executeRawUnsafe`. Các truy vấn PostGIS tại Shipment/Dispatch dùng tagged template và Prisma.sql/join; kiểm tra tĩnh không thay thế security test.
- Transaction: tạo đơn (địa chỉ/parcel/history/outbox), assign/respond (khóa và partial unique), transition (history/outbox/terminal cleanup), refresh token, bảng giá; không thay đổi migration hoặc tách layer đại trà. Mock test không chứng minh rollback DB.
- Demo Tools có cơ chế dùng quyền ADMIN để chuyển trạng thái nhanh; chỉ sử dụng môi trường demo, không dùng làm bằng chứng geofence hoặc production security. Giữ cơ chế demo hiện có để không phá luồng trình diễn; nếu deploy thật phải tách/gỡ và không dùng tài khoản seed.
- Không xác nhận tất cả 36 UC đã nghiệm thu; chưa thực hiện load test, test concurrency thực, E2E browser, code coverage. Bản báo cáo ghi rõ những giới hạn này.
