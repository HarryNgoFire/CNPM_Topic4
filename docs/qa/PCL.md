# Program Check List (PCL) — MoveFlow

Phạm vi: 46 phương thức nghiệp vụ/điểm kiểm tra (bao gồm Guard, health và helper tính cước), mỗi phương thức có N/B/A; thêm 13 ca frontend đã thực thi. Tổng 151 dòng thiết kế/kiểm thử. Không phải tất cả dòng là test tự động đã triển khai.

## Quy ước

- N = Normal; B = Boundary (giá trị biên hoặc chuyển giữa các tập rỗng/có phần tử, trạng thái); A = Abnormal. EP chia các lớp dữ liệu; các giá trị BVA cần tách thành test riêng khi hiện thực.
- Test ID là khóa tài liệu; cột file test liên quan chỉ chỉ ra nơi tra cứu hoặc bổ sung, không khẳng định mọi kỳ vọng đã có assertion. `Thiết kế / chưa chạy backend` nghĩa là chưa có kết quả; không đồng nghĩa FAIL.
- Tiền điều kiện chung: mock DAL/SMTP/OSRM/đồng hồ cho Unit; DB test riêng cho integration; actor/role và DTO hợp lệ nếu không phải mục tiêu kiểm thử; Arrange input/mock → Act gọi method/endpoint → Assert expected, kiểm tra side effect và không ghi nếu lỗi.
- Các ca có nhiều giá trị biên cần chạy riêng từng giá trị. Không nhập PASS nếu chưa có log thực tế. `PCL.csv` có thêm cột Actual và Evidence, mở được bằng Excel (UTF-8 BOM).
- Số liệu 65 frontend test là kết quả chạy toàn bộ test:web; chỉ 13 ca mới được đánh dấu PASS trong ma trận này; các ca cũ có log riêng.

## PCL theo phương thức

### 01. `AuthService.register` — UC-01 / BE-01–03
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/auth-service.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-01-N | N | Email mới, mật khẩu hợp lệ | SENDER chưa xác minh, hash mật khẩu |
| PCL-01-B | B | 72 byte hợp lệ; 73 byte | 400, không tạo |
| PCL-01-A | A | Email trùng | 409; SMTP lỗi → bù trừ, không cấp phiên |

### 02. `AuthService.registerManaged` — UC-30 / BE-07
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `workflow.integration.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-02-N | N | ADMIN cấp DRIVER | tạo hồ sơ Driver và OTP |
| PCL-02-B | B | Mật khẩu đúng 72 byte; >72 bị từ chối | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-02-A | A | Email trùng hoặc role ngoài DRIVER/DISPATCHER qua DTO | lỗi |

### 03. `AuthService.verifyEmail` — UC-02 / BE-02
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/otp-nba.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-03-N | N | OTP 012345 trong hạn | verified, tiêu thụ mã |
| PCL-03-B | B | Còn 1ms và 4 lần sai | thành công; tại hạn hoặc 5 lần sai → từ chối |
| PCL-03-A | A | Sai OTP | tăng attempts; không verified; không mã → 400 |

### 04. `AuthService.resendVerification` — UC-03 / BE-03
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/otp-nba.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-04-N | N | Tài khoản hợp lệ chưa xác minh, mã cũ >60s | mã mới |
| PCL-04-B | B | 59999ms không gửi; 60000ms gửi | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-04-A | A | Email không tồn tại | phản hồi chung; SMTP lỗi xóa mã mới |

### 05. `AuthService.login` — UC-04 / BE-04–05
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/auth-service.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-05-N | N | Đúng mật khẩu, active, verified | token + refresh hash |
| PCL-05-B | B | Email vừa xác minh/chưa xác minh | chỉ trường hợp đầu cấp phiên |
| PCL-05-A | A | Sai pass/khóa/SYSTEM | 401, không session |

### 06. `AuthService.refresh` — UC-04 / BE-05 (TS-01)
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/auth-service.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-06-N | N | Refresh còn hạn | xoay vòng, revoke phiên cũ |
| PCL-06-B | B | Hết hạn đúng thời điểm now | 401; còn hạn → xoay vòng |
| PCL-06-A | A | Token không tồn tại/đã revoke | 401 |

### 07. `AuthService.logout` — UC-05 / BE-05
Nguồn: `apps/api/src/modules/auth/auth.service.ts`. Test tham chiếu: `qa/auth-service.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-07-N | N | Token hợp lệ | revoke đúng session |
| PCL-07-B | B | Gọi lặp khi session đã revoke | ok, không tác động khác |
| PCL-07-A | A | Token không tồn tại | ok idempotent, không revoke người khác |

### 08. `EmailDeliveryService.sendVerificationCode` — UC-01–03 / BE-02–03
Nguồn: `apps/api/src/modules/auth/email-delivery.service.ts`. Test tham chiếu: `qa/otp-nba.spec.ts (mock caller; SMTP thật chưa có)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-08-N | N | SMTP cấu hình hợp lệ, OTP 6 số | gửi |
| PCL-08-B | B | Mode console ở test/dev được phép, production từ chối | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-08-A | A | Thiếu SMTP credentials hoặc provider lỗi | 503 |

### 09. `UsersService.me` — UC-06 / BE-07
Nguồn: `apps/api/src/modules/users/users.service.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-09-N | N | User tồn tại | hồ sơ chính mình, không hash |
| PCL-09-B | B | Không có hồ sơ Driver | driver null |
| PCL-09-A | A | User không tồn tại | 404 |

### 10. `UsersService.updateProfile` — UC-06 / BE-07
Nguồn: `apps/api/src/modules/users/users.service.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-10-N | N | Tên hợp lệ | trim và lưu |
| PCL-10-B | B | DTO tên dài 2 hoặc 100 ký tự hợp lệ; ngoài biên lỗi | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-10-A | A | Gửi role trái phép | validation; không tự nâng quyền |

### 11. `UsersService.changePassword` — UC-07 / BE-05, BE-07
Nguồn: `apps/api/src/modules/users/users.service.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-11-N | N | Đúng mật khẩu hiện tại | hash mới, revoke refresh |
| PCL-11-B | B | Mật khẩu mới 72 byte hợp lệ, 73 byte | 400 |
| PCL-11-A | A | Mật khẩu cũ sai hoặc giống mới | lỗi, không ghi |

### 12. `UsersService.listUsers` — UC-29 / BE-07
Nguồn: `apps/api/src/modules/users/users.service.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-12-N | N | ADMIN xem danh sách không hash | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-12-B | B | Danh sách rỗng | [] |
| PCL-12-A | A | Role khác qua Guard | 403; không trả SYSTEM |

### 13. `UsersService.setUserActive` — UC-31 / BE-05, BE-07
Nguồn: `apps/api/src/modules/users/users.service.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-13-N | N | ADMIN khóa user khác | active false, revoke refresh |
| PCL-13-B | B | Còn 1 admin active | không khóa admin cuối |
| PCL-13-A | A | Tự khóa, SYSTEM/ID không tồn tại | 409/404 |

### 14. `GeocodingService.search` — UC-09 / BE-25
Nguồn: `apps/api/src/modules/geocoding/geocoding.service.ts`. Test tham chiếu: `geocoding.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-14-N | N | Chuỗi 10 ký tự, limit 5 | gợi ý từ upstream |
| PCL-14-B | B | q 3/200 ký tự; limit 1/5; 2/201 hoặc 6 | DTO lỗi |
| PCL-14-A | A | Upstream lỗi/timeout | 503, không bịa |

### 15. `GeocodingService.reverse` — UC-09 / BE-25
Nguồn: `apps/api/src/modules/geocoding/geocoding.service.ts`. Test tham chiếu: `geocoding.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-15-N | N | Lat/lng hợp lệ | địa chỉ |
| PCL-15-B | B | Lat ±90, lng ±180 hợp lệ về miền (có thể không kết quả) | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-15-A | A | Lat 91 hoặc upstream lỗi | 400/503 |

### 16. `RoutingService.getRoute` — UC-10, UC-23 / BE-08, BE-23
Nguồn: `apps/api/src/modules/pricing/routing.service.ts`. Test tham chiếu: `routing.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-16-N | N | Hai điểm WGS84, OSRM trả route | khoảng cách đường bộ |
| PCL-16-B | B | 2–10 điểm; snap 250m hợp lệ, >250m từ chối | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-16-A | A | 1/11 điểm, NoRoute, 503 | lỗi, không dùng đường thẳng |

### 17. `calculateFee` — UC-10 / BE-08
Nguồn: `apps/api/src/modules/pricing/pricing.service.ts`. Test tham chiếu: `pricing.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-17-N | N | Quy tắc base + km + phụ phí × hệ số | fee |
| PCL-17-B | B | weight tại freeWeightThreshold không phụ phí; half-up tại .5 | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-17-A | A | weight ≤0, distance âm/NaN, phí vượt giới hạn | 400 |

### 18. `PricingService.quote` — UC-10 / BE-08–09
Nguồn: `apps/api/src/modules/pricing/pricing.service.ts`. Test tham chiếu: `pricing.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-18-N | N | Bảng giá hiệu lực, OSRM hợp lệ | fee + geometry |
| PCL-18-B | B | Khối lượng tại ngưỡng miễn phí, revision hiệu lực đúng now | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-18-A | A | Thiếu rule hoặc OSRM lỗi | 503 |

### 19. `PricingService.listRules` — UC-32 / BE-27
Nguồn: `apps/api/src/modules/pricing/pricing.service.ts`. Test tham chiếu: `pricing.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-19-N | N | Danh sách revision theo version giảm dần | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-19-B | B | 0 hoặc 1 rule | [] hoặc một phần tử |
| PCL-19-A | A | DAL lỗi | lỗi, không giả danh sách rỗng |

### 20. `PricingService.revise` — UC-33 / BE-27, DB-05
Nguồn: `apps/api/src/modules/pricing/pricing.service.ts`. Test tham chiếu: `pricing.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-20-N | N | Revision từ latest | version tăng, rule cũ giữ |
| PCL-20-B | B | Hệ số 0.01/100 qua DTO; revision cũ bị từ chối | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-20-A | A | ID không tồn tại hoặc stale version | 400/409 |

### 21. `ShipmentsService.create` — UC-11 / BE-10–11
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `qa/shipments-service.spec.ts; shipments.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-21-N | N | Booking hợp lệ | đơn, history, event, snapshot |
| PCL-21-B | B | 2 lần collision rồi lần 3 thành công; 3 collision | 409 |
| PCL-21-A | A | OSRM lỗi/DB lỗi khác | không retry; không commit dữ liệu dở |

### 22. `ShipmentsService.list` — UC-12 / BE-12
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `qa/shipments-service.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-22-N | N | Sender chỉ xem đơn mình, filter đúng | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-22-B | B | page=1 limit=100; 0/101 | DTO lỗi |
| PCL-22-A | A | Role trái quyền | 403; không xem đơn khác |

### 23. `ShipmentsService.get` — UC-13 / BE-13, BE-23
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `qa/srs-regression.spec.ts; shipments.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-23-N | N | Sender chủ đơn xem A/B; driver sau lấy thấy B | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-23-B | B | ARRIVED_PICKUP còn che B; OUT_FOR_DELIVERY mở B, CANCELLED che | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-23-A | A | Driver không có assignment hợp lệ | 403, ID thiếu → 404 |

### 24. `ShipmentsService.tracking` — UC-15 / BE-26
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `shipments.spec.ts; http.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-24-N | N | Mã hợp lệ | trạng thái, thành phố, lịch sử công khai |
| PCL-24-B | B | Mã dài 12/16, 11/17 bị DTO/pipe từ chối theo hợp đồng | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-24-A | A | Không tìm thấy | 404; không trả GPS/ID cá nhân |

### 25. `ShipmentsService.transition` — UC-16, UC-24–28 / BE-17–22
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `shipments.spec.ts; qa/srs-regression.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-25-N | N | Driver ACCEPTED chuyển hợp lệ | history/event |
| PCL-25-B | B | Lặp hợp lệ không ghi thêm; lý do 1/255; Geofence 100m/50m/30s | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-25-A | A | Trái quyền, assignment REJECTED hoặc nhảy trạng thái | lỗi, không ghi |

### 26. `ShipmentsService.navigation` — UC-23 / BE-23
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `shipments.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-26-N | N | Đang lấy | A; đang giao → B |
| PCL-26-B | B | ARRIVED_PICKUP không route B; terminal | COMPLETE |
| PCL-26-A | A | Driver không có quyền | 403; OSRM lỗi routingError |

### 27. `ShipmentsService.live` — UC-14 / BE-24
Nguồn: `apps/api/src/modules/shipments/shipments.service.ts`. Test tham chiếu: `shipments.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-27-N | N | Chủ đơn | GPS hợp lệ + capturedAt |
| PCL-27-B | B | Terminal hoặc không có assignment/GPS | driver null |
| PCL-27-A | A | Người khác | 403; không có đơn → 404 |

### 28. `DispatchService.assign` — UC-18 / BE-14–15, DB-07
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts; qa/srs-regression.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-28-N | N | RECEIVED, driver AVAILABLE đủ điều kiện | PENDING |
| PCL-28-B | B | Tự động 5 lượt | queue; lặp cùng tài xế trả assignment hiện có |
| PCL-28-A | A | Chỉ định khác tài xế đang hoạt động | 409; unique conflict không ghi đè |

### 29. `DispatchService.respond` — UC-22 / BE-16
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-29-N | N | ACCEPT hợp lệ | BUSY, EN_ROUTE_PICKUP; REJECT thử lại |
| PCL-29-B | B | expiresAt=now | EXPIRED; ACCEPT lặp idempotent |
| PCL-29-A | A | Sai tài xế hoặc assignment đã resolve khác action | 403/409 |

### 30. `DispatchService.driverFor` — UC-19–21 / BE-20
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts (qua tasks/location)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-30-N | N | Driver profile tồn tại | đúng driver |
| PCL-30-B | B | Không có profile | 404 |
| PCL-30-A | A | Actor không có profile/role trái quyền tại API | 404/403 |

### 31. `DispatchService.tasks` — UC-19 / BE-20, BE-23
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts; qa/srs-regression.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-31-N | N | Trả công việc PENDING/ACCEPTED của mình | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-31-B | B | Rỗng | []; PENDING không có B; sau lấy có B |
| PCL-31-A | A | Không có profile | 404; role khác → 403 |

### 32. `DispatchService.location` — UC-21 / BE-20–22
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts; geo.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-32-N | N | GPS mới, accuracy 10m | accepted |
| PCL-32-B | B | 200m, tuổi 120s, tương lai 30s; min interval 5s | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-32-A | A | Tọa độ sai, >200m, timestamp lùi/tốc độ >55m/s | từ chối |

### 33. `DispatchService.status` — UC-20 / BE-20
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-33-N | N | Driver rảnh | AVAILABLE/OFFLINE |
| PCL-33-B | B | 0 assignment được đổi, 1 active bị chặn | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-33-A | A | Đổi khi đang có assignment hoặc status ngoài enum | lỗi |

### 34. `DispatchService.queue` — UC-17 / BE-15
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-34-N | N | Dispatcher xem RECEIVED chưa có active assignment | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-34-B | B | Không có đơn chờ | [] |
| PCL-34-A | A | Role sai hoặc DAL lỗi | 403/lỗi |

### 35. `DispatchService.drivers` — UC-17 / BE-20
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts (cần bổ sung test trực tiếp)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-35-N | N | Danh sách driver với activeTasksCount, isAvailable | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-35-B | B | 0 active task | có thể available; 1 task → false |
| PCL-35-A | A | Role khác qua Guard | 403; DAL lỗi không trả thành công giả |

### 36. `DispatchService.expireOne` — UC-18, UC-22 / BE-16
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-36-N | N | PENDING hết hạn | EXPIRED rồi thử gán |
| PCL-36-B | B | expiresAt=now hết hạn; resolved count=0 không assign | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-36-A | A | ID không tồn tại | không ghi; không hết hạn → không ghi |

### 37. `DispatchService.tick` — UC-18, UC-22 / BE-14–16
Nguồn: `apps/api/src/modules/dispatch/dispatch.service.ts`. Test tham chiếu: `dispatch.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-37-N | N | Job quét hết hạn và đơn chờ | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-37-B | B | Batch tối đa 100; lần chạy chồng bỏ qua | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-37-A | A | Job lỗi log, finally giải phóng running | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |

### 38. `WebhooksService.record` — UC-11, UC-27 / BE-29, DB-08
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-38-N | N | Event + delivery cho subscription active | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-38-B | B | 0 subscription vẫn tạo event, 1 subscription tạo 1 delivery | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-38-A | A | DB lỗi giữa chừng | transaction caller rollback (integration cần chạy) |

### 39. `WebhooksService.subscribe` — UC-34 / BE-28
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts; http.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-39-N | N | URL HTTPS allowlist, secret hợp lệ | subscription không secret |
| PCL-39-B | B | Secret 32 ký tự hợp lệ; 31 | DTO từ chối |
| PCL-39-A | A | URL ngoài allowlist/credentials/fragment | 400 |

### 40. `WebhooksService.subscriptions` — UC-35 / BE-30
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-40-N | N | ADMIN xem subscription không secret | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-40-B | B | 0 subscription | [] |
| PCL-40-A | A | Role khác | 403; DB lỗi → lỗi |

### 41. `WebhooksService.events` — UC-35 / BE-30
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-41-N | N | Danh sách event và delivery có phân trang | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-41-B | B | page=1 limit=100, ngoài biên bị DTO từ chối | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-41-A | A | Role khác | 403; DAL lỗi → lỗi |

### 42. `WebhooksService.tick` — UC-35 / BE-29
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-42-N | N | Tick gọi sendBatch | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-42-B | B | Tick chồng | bỏ qua |
| PCL-42-A | A | Lỗi gửi batch | log, giải phóng running |

### 43. `WebhooksService.sendBatch` — UC-35 / BE-29
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-43-N | N | Claim delivery PENDING và gửi sau claim | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-43-B | B | 0 bản ghi không gửi; batch tối đa 10 | Xác minh theo mô tả đầu vào và quy tắc SRS; không ghi thành công giả. |
| PCL-43-A | A | DB lỗi claim | không gửi; worker khác không lấy bản ghi đang lease |

### 44. `WebhooksService.sendOne` — UC-35 / BE-29
Nguồn: `apps/api/src/modules/webhooks/webhooks.service.ts`. Test tham chiếu: `webhooks.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-44-N | N | 2xx | DELIVERED, HMAC trên exact body |
| PCL-44-B | B | Lần gửi 6 thất bại | FAILED; trước đó PENDING |
| PCL-44-A | A | Non-2xx/disabled/URL sai | lỗi/retry, lease token chống ghi đè |

### 45. `SecurityGuard.canActivate` — UC-04, UC-13, UC-14 / BE-06
Nguồn: `apps/api/src/common/security.ts`. Test tham chiếu: `http.spec.ts; qa/rbac-matrix.spec.ts`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-45-N | N | JWT hợp lệ + role hiện tại được phép | true |
| PCL-45-B | B | Token đúng hạn/hết hạn | chỉ đúng hạn được phép |
| PCL-45-A | A | Thiếu token, disabled, SYSTEM, role sai | 401/403 |

### 46. `HealthController.health` — UC-36 / BE-31
Nguồn: `apps/api/src/modules/health/health.controller.ts`. Test tham chiếu: `workflow.integration.spec.ts (đối chiếu)`. Kết quả backend: chưa chạy.

| ID | NBA | Dữ liệu / điều kiện | Kỳ vọng |
|---|---|---|---|
| PCL-46-N | N | DB SELECT 1 | ok |
| PCL-46-B | B | DB không khả dụng ở thời điểm probe | không ok |
| PCL-46-A | A | Lỗi kết nối | lỗi, không trả ok giả |

## Ca hồi quy frontend đã thực thi

| ID | NBA | Test thực tế | Kết quả |
|---|---|---|---|
| PCL-LIVE-01 | N | PCL-LIVE-N updates location on success | PASS |
| PCL-LIVE-02 | B | PCL-LIVE-B handles no GPS without fabricating coordinates | PASS |
| PCL-LIVE-03 | A | PCL-LIVE-A reports stale position after network failure and resumes | PASS |
| PCL-LIVE-04 | A | PCL-LIVE-A reports no data on initial error | PASS |
| PCL-LIVE-05 | A | PCL-LIVE-A denies and stops on 401 | PASS |
| PCL-LIVE-06 | A | PCL-LIVE-A denies and stops on 403 | PASS |
| PCL-LIVE-07 | A | PCL-LIVE-A denies and stops on 404 | PASS |
| PCL-LIVE-08 | B | PCL-LIVE-B terminal DELIVERED stops polling | PASS |
| PCL-LIVE-09 | B | PCL-LIVE-B terminal DELIVERY_FAILED stops polling | PASS |
| PCL-LIVE-10 | B | PCL-LIVE-B terminal CANCELLED stops polling | PASS |
| PCL-LIVE-11 | B | PCL-LIVE-B concurrent requests coalesce | PASS |
| PCL-LIVE-12 | A | PCL-LIVE-A ignores late response after leaving page | PASS |
| PCL-LIVE-13 | B | PCL-LIVE-B skips hidden tab and resumes when visible | PASS |

## Bằng chứng

- [Log trước sửa](evidence/web-before.log) và [log sau sửa](evidence/web-after.log).
- [npm ci](evidence/npm-ci.log), [backend attempt](evidence/backend-attempt.log), [kiểm tra cú pháp TypeScript](evidence/typescript-syntax.log).
- [Báo cáo kết quả](TEST_REPORT.md).
