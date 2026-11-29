# Trạng thái sửa — MoveFlow UML v3

Đối chiếu với `MoveFlow_UML_v2_Loi_Can_Sua.md`. "Đã sửa" nghĩa là sửa trong file `.puml` và đã render lại. Những gì cần xác minh với code đều đã được đọc trực tiếp ở `main@6b3870f`, kèm vị trí trong `TRACE.md`.

## 1. Use Case tổng quát

| ID | Trạng thái | Cách xử lý |
|---|---|---|
| UC-F01 | Đã sửa | Actor cha đổi thành "Người dùng hệ thống"; tiền điều kiện ghi trong note. |
| UC-F02 | Đã sửa | UC-08 nối trực tiếp với SENDER, DISPATCHER, ADMIN. DRIVER không nối UC-08. |
| UC-F03 | Đã sửa | DRIVER nối UC-13, UC-14; note ghi "đơn mình được phân công". |
| UC-F04 | Đã sửa | ADMIN nối UC-09 → UC-14 theo quyền. |
| UC-F05 | Đã sửa | "Người dùng hệ thống" nối UC-15. |
| UC-F06 | Đã sửa | Bỏ `UC-11 include UC-10`. |
| UC-F07 | Đã sửa | Bỏ `UC-03 extend UC-02`, vì UC-03 có mục tiêu độc lập (SRS). |
| UC-F08 | Đã sửa | Bỏ Webhook receiver – UC-34, vì code `subscribe()` chỉ lưu URL/secret. Note ghi rõ receiver thuộc TS-03. |
| UC-F09 | Đã sửa | Actor chia hai bên. Phân cấp tác nhân tách thành hình UC00b để bỏ các đường kế thừa vòng qua cả trang. |

## 2. ERD

| ID | Trạng thái | Cách xử lý |
|---|---|---|
| ER-F01 | Đã sửa | `Shipment ||--o| Parcel`; note ghi nghiệp vụ luôn tạo kiện. |
| ER-F02 | Đã sửa | `Shipment ||--o{ History`; note phân biệt ràng buộc vật lý với nghiệp vụ. |
| ER-F03 | Đã sửa | Note dẫn tên index/trigger/check từ migration: `one_active_assignment_per_shipment/driver`, `history_append_only`, `positive_parcel`, `nonnegative_fee`, unique `(eventId, subscriptionId)`, geography(Point,4326). |
| ER-F04 | Đã sửa | Note về snapshot phí + trigger `shipment_fee_immutable`; không thêm FK PricingRule. |

## 3. Activity

| ID | Trạng thái | Ghi chú |
|---|---|---|
| AD01-F01 | Đã sửa | Swimlane "Khách / người dùng chưa xác minh". |
| AD01-F02 | Đã sửa | Tách các trường hợp: không có mã / hết hạn (400), sai ≥ 5 lần (429), sai mã (attempts+1, 400). |
| AD01-F03 | Đã sửa | Đối chiếu code: SMTP lỗi thì xóa mã và **xóa tài khoản** (auth.service.ts). Ghi rõ "hiện trạng code; SRS TBD-01". |
| AD01-F04 | Đã sửa | Gửi lại mã: rate limit 3/phút, thông báo chung, chặn 60 giây, vô hiệu mã cũ, nhánh SMTP lỗi trả 503. |
| AD01-F05 | Đã sửa | Đăng nhập: 401 Invalid credentials / 401 EMAIL_NOT_VERIFIED, không cấp token. |
| AD02-F01 | Đã sửa | Vòng thử có nhánh riêng: hết 3 lượt → 409, không tạo đơn. |
| AD02-F02 | Đã sửa | Tính lại phí lỗi → dừng, không dùng phí cũ hay đường chim bay. |
| AD02-F03 | Đã sửa | Phân biệt COMMIT / P2002 → ROLLBACK, thử lại / lỗi khác → ROLLBACK, dừng. |
| AD02-F04 | Đã sửa | Ghi ROUND_HALF_UP (pricing.service.ts) và snapshot fee/feeBreakdown. |
| AD02-F05 | Đã sửa | Code: 16 ký tự hex in hoa, 3 lần thử, bắt P2002 trên trackingCode. |
| AD03-F01 | Đã sửa | Nhánh chỉ định chỉ kiểm tra **đúng** `driverId`, không xét bán kính và số lượt (đúng SQL trong `assign()`). |
| AD03-F02 | Đã sửa | Khóa FOR UPDATE, không ghi đè lời mời đang hoạt động, unique index chống phân công đồng thời. |
| AD03-F03 | Đã sửa | Phân công lại chỉ sau khi lời mời cũ đã EXPIRED/REJECTED và đã COMMIT; vòng TS-02. |
| AD03-F04 | Đã sửa | Swimlane "Dispatcher / Admin". |
| AD03-F05 | Đã sửa | Ghi rõ 5 lượt, 300 giây, 10 km, 300 giây là **giá trị mặc định** đọc từ biến môi trường (TBD-05). |
| AD03-F06 | Ghi nhận | Code `tasks()` trả cả địa chỉ giao B trước UC-25. Sơ đồ mô tả đúng hiện trạng và ghi note BE-23 / TBD-03. |
| AD04-F01 | Đã sửa | Một transaction gồm đơn, lịch sử, sự kiện, lời mời COMPLETED, Driver AVAILABLE (đúng `transition()`). |
| AD04-F02 | Đã sửa | Quyền, canTransition, geofence, lý do đều kiểm tra trong transaction; lỗi thì ROLLBACK, không ghi gì. |
| AD04-F03 | Đã sửa | Luồng GPS song song (fork); phân biệt GPS thường (200 m/120 giây) với geofence (50 m/30 giây/100 m); nhánh OSRM lỗi → routingError. |
| AD04-F04 | Đã sửa | Nguồn hợp lệ của DELIVERY_FAILED gồm IN_TRANSIT / OUT_FOR_DELIVERY / ARRIVED_DROPOFF; lý do 1–255 ký tự. |
| AD05-F01 | Đã sửa | Rẽ nhánh theo chức năng được chọn, không theo "Đã đăng nhập?". |
| AD05-F02 | Đã sửa | Liệt kê đúng các trường `select` công khai; người đã đăng nhập không có thêm quyền qua endpoint này. |
| AD05-F03 | Đã sửa | Mỗi request polling đều đi qua Guard và kiểm tra quyền; 401 → refresh 1 lần (app.js); tab ẩn → bỏ lượt. |
| AD05-F04 | Ghi nhận | `get()` trả địa chỉ B cho DRIVER. Note TBD-03, không mở rộng thêm quyền. |

## 4. Sequence

| ID | Trạng thái | Ghi chú |
|---|---|---|
| SD01-F01, F02 | Đã sửa | Tách 4 nhánh OTP đúng thứ tự kiểm tra trong `verifyEmail()`. |
| SD01-F03 | Đã sửa | Đồng nhất với AD01 (xóa mã + tài khoản; gửi lại lỗi → 503). |
| SD01-F04 | Đã sửa | Exception, DTO, kiểu trả về lấy đúng theo code. Đăng ký dùng `user.create` + bắt P2002 (code không kiểm tra trùng email trước). |
| SD02-F01 | Đã sửa | Có `alt` tính lại phí thất bại → không mở transaction. |
| SD02-F02 | Đã sửa | Vòng 3 lượt: COMMIT → thoát; P2002 → thử lại; lỗi khác → dừng; hết lượt → 409. |
| SD02-F03 | Đã sửa | Ghi đúng `tx.$executeRaw` (Address), `shipment.create` (nested parcel), history, `record()` → webhookEvent / webhookSubscription / webhookDelivery.createMany. Note ghi outbox không gửi HTTP trong transaction. |
| SD02-F04 | Đã sửa | `ShipmentsController.create()` gọi `DispatchService.assign()` (đúng code), lỗi chỉ ghi log. |
| SD02-F05 | Đã sửa | Đồng nhất ROUND_HALF_UP và số lần thử với AD02. |
| SD03-F01 | Đã sửa | Mọi response đi theo chuỗi Prisma → Service → Controller → pipeline → Web; `tasks()` đi qua DriversController. |
| SD03-F02 | Đã sửa | `alt` tự động / chỉ định với 2 câu `$queryRaw` khác nhau. |
| SD03-F03 | Đã sửa | Khóa Shipment/Driver, kiểm tra AVAILABLE + RECEIVED, P2002 → 409. |
| SD03-F04 | Đã sửa | Đối chiếu code: `respond()` không gọi `expireOne()`; quá hạn thì đặt EXPIRED trong transaction, sau COMMIT mới gọi `assign()`. |
| SD03-F05 | Đã sửa | Actor Dispatcher/Admin; note TBD-03 cho `tasks()`; tham số scheduler đọc từ env. |
| SD04-F01 | Đã sửa | Geofence điểm giao có `alt` không đạt → ROLLBACK, không ghi. |
| SD04-F02 | Đã sửa | Khối `group transition()` đầy đủ một lần; các bước sau dùng `ref`. |
| SD04-F03 | Đã sửa | Chỉ báo thành công khi COMMIT; nhánh lỗi giữ trạng thái. |
| SD04-F04 | Đã sửa | IN_TRANSIT ghi là nguồn tương thích của DELIVERY_FAILED. |
| SD04-F05 | Đã sửa | Response GPS DriversController → Web; OSRM lỗi; note GPS mô phỏng. |
| SD04-F06 | Đã sửa | Đóng lời mời và giải phóng tài xế nằm trong cùng transaction, đồng nhất với AD04. |
| SD05-F01 | Đã sửa | Lifeline "NestJS pipeline" gọi Guard; Guard trả về; chỉ khi được phép pipeline mới gọi Controller. |
| SD05-F02 | Đã sửa | Kiểm tra quyền theo từng đơn ở `get()` và mỗi lần `/live`; nhánh 401/403/404. |
| SD05-F03 | Đã sửa | Polling 10 giây, tab ẩn, refresh TS-01, dừng khi đơn kết thúc. |
| SD05-F04 | Đã sửa | Đồng nhất dữ liệu công khai / riêng tư với AD05. |

## 5. Class Diagram

| ID | Trạng thái | Ghi chú |
|---|---|---|
| CD-F01 | Đã sửa | ShipmentStatus đủ 9 giá trị (có IN_TRANSIT) trong CD00b và CD01–05. |
| CD-F02 | Đã sửa | Shipment–Parcel 1 — 0..1, kèm note nghiệp vụ. |
| CD-F03 | Đã sửa | Thêm package DTO với tên và trường thật từ `common/dto.ts` (ResendVerificationDto, AssignDto… thay cho tên đoán ở v2). |
| CD-F04 | Đã sửa | Thêm thuộc tính DI (constructor) và kiểu tham số / trả về. CD01–05 sinh tự động từ CD00a nên đồng bộ. |
| CD-F05 | Đã sửa | PrismaService ghi các delegate thật + `$transaction`/`$queryRaw`/`$executeRaw`; `ModelDelegate` có stereotype «Prisma generated» và note giải thích mức trừu tượng. |
| CD-F06 | Đã sửa | Đổi tiêu đề CD00a: "Sơ đồ lớp thiết kế Backend cho các nghiệp vụ trọng tâm". |
| CD-F07 | Đã sửa | Package GUI / BUS / DAL / DTO; note ghi **không** có Repository Pattern. |
| CD-F08 | Đã sửa | Chỉ giữ composition cho EmailVerificationCode (FK onDelete Cascade); các quan hệ còn lại đổi thành association. |
| CD-F09 | Đã sửa | CD01–05 để trong thư mục phụ lục. |
| Hàm cấp module | Ghi chú | `normaliseEmail`, `tokenHash`, `calculateFee`, `canTransition`, `GeoUtils` là hàm cấp module, không phải method. Đánh dấu «module fn» và có note, không tạo lớp giả. |

## 6–7. Đồng bộ báo cáo và sơ đồ thiếu

| Mục | Trạng thái |
|---|---|
| Bảng truy vết Sequence–Class–Code | Đã làm: `TRACE.md` / `TRACE.csv` (177 dòng). |
| README | Đã cập nhật. |
| Sửa `report.md` (mục lục, caption, số hình) | **Chưa làm**: không có file `report.md`. Bảng bố trí hình đề xuất nằm trong README. |
| State Machine | Đã thêm ST01 (theo `VALID_TRANSITIONS`). |
| Kiến trúc 3 lớp | Đã thêm AR01. |
| Component | Đã thêm CP01 (theo `*.module.ts`). |
| Deployment | Đã thêm DP01 (theo `compose.yaml`, `compose.maps.yaml`, `nginx.conf`). |
| Git Flow | Đã thêm GF01 từ lịch sử git thật (không có develop / release). |

## Điểm lệch giữa code và SRS phát hiện khi đối chiếu (chưa sửa code)

1. **TBD-01**: khi SMTP lỗi lúc đăng ký, code xóa tài khoản vừa tạo, còn SRS để ngỏ.
2. **BE-23 / TBD-03**: `GET /drivers/me/tasks` và `GET /shipments/{id}` trả địa chỉ giao B cho DRIVER trước UC-25. Riêng `/navigation` có ẩn B đúng yêu cầu.
3. **UC-14 A3**: frontend bỏ qua lỗi polling `/live` mà không hiển thị trạng thái lỗi.
4. Mã vận đơn: code sinh 16 ký tự hex in hoa, là tập con hợp lệ của quy định 12–16 ký tự chữ hoa/chữ số trong SRS.
