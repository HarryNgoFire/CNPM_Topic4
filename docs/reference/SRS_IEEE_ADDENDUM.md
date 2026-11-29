# Phụ đính SRS IEEE – thay đổi so với bản 36 UC gốc

Bản DOCX gốc giữ nguyên làm đường cơ sở yêu cầu; `../SRS.md` là bản yêu cầu trong repository đã sửa. Phụ đính này quy định phần thay đổi đối với bản IEEE, không đánh lại số UC/AC.

| Mục SRS IEEE | Thay đổi |
|---|---|
| FE-08, FE-17; UC-14 A3 | Polling báo dữ liệu cũ/chưa có GPS khi lỗi mạng; phục hồi khi có response mới. 401/403/404 dừng và xóa thông tin riêng; tránh chồng request, bỏ response muộn. |
| BE-13, BE-23; UC-13, UC-19, UC-23, UC-25 | DRIVER trước khi lấy hàng hoặc đơn CANCELLED: `dropoffAddressId`, `dropoff`, `feeBreakdown` bị che (null); `fee` giữ nguyên; navigation chặng A không trả đích B. Không đổi quyền Sender/Admin/Dispatcher hay tracking công khai (chỉ khu vực). |
| BE-17; R-02/R-03; UC-24–28 | Trả idempotent chỉ khi có quyền hành động/tài nguyên. Driver cần ACCEPTED hoặc COMPLETED cho lặp DELIVERED/DELIVERY_FAILED; không cho lặp CANCELLED. Sender chỉ lặp hủy đơn mình. Không ghi trùng event/history. |
| BE-15; UC-18 A1 | Đơn RECEIVED có assignment active: tự động lặp hoặc cùng driver trả kết quả hiện có; driverId khác trả 409. Không ghi đè. Đơn không RECEIVED vẫn 409. |
| BE-08/11 | Mã tạo mới 16 hex uppercase, 3 lượt tối đa nếu unique trackingCode; vẫn giữ giới hạn tra cứu 12–16. Half-up giữ nguyên. |
| BE-02/03; UC-01–03; TBD-01 | OTP 600s; 5 lần sai; resend cooldown 60s. Code bù trừ xóa OTP/tài khoản mới khi lỗi gửi, không bảo đảm xóa nếu DB lỗi; chống dò email khi SMTP lỗi còn cần kiểm thử. |
| BE-18; UC-16; TBD-04 | Driver không hủy. Sender chỉ hủy RECEIVED chưa có ACCEPTED; Admin có thể hủy trạng thái chưa kết thúc. Admin có thể chuyển trạng thái tiến trình nếu có ACCEPTED theo code (quyền quản trị, không tính là minh chứng geofence tài xế). |
| BE-14–16; UC-18; TBD-05 | DISPATCH_RADIUS_M=10000, MAX_LOCATION_AGE_SECONDS=300, ASSIGNMENT_TIMEOUT_SECONDS=300, MAX_ASSIGNMENT_ATTEMPTS=5 là mặc định cấu hình. Chỉ định không xét radius/limit tự động nhưng vẫn kiểm tra driver active, AVAILABLE, vị trí và assignment. |
| BE-19; TBD-08 | Trạng thái cuối đóng assignment, Driver AVAILABLE; account inactive không qua Guard hoặc được tự động phân công. Chưa chốt chuyển OFFLINE khi khóa đang giao. |

TBD-02/06/07/09/10/11 và các phần chưa xác minh của TBD-01/05/08 giữ mở. Không cam kết SLA, RTO/RPO hay E2E production. Các thay đổi backend là source đã chỉnh, chưa xác minh bằng Jest/DB thật. Xem `../qa/SRS_CODE_RECONCILIATION.md` và `../qa/PCL.md`.
