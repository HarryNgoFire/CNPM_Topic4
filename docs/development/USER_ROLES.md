# TỔNG HỢP CÁC VAI TRÒ NGƯỜI DÙNG TRONG MOVEFLOW

## 1. Giới thiệu

Hệ thống MoveFlow phân chia người dùng thành các vai trò khác nhau nhằm đảm bảo mỗi người chỉ có thể sử dụng những chức năng phù hợp với nhiệm vụ của mình.

Tài liệu này tổng hợp các vai trò chính và trách nhiệm tương ứng trong hệ thống.

## 2. Các vai trò người dùng

### 2.1. Người gửi hàng (SENDER)

Người gửi hàng là người sử dụng hệ thống để tạo và theo dõi các đơn giao hàng.

Các chức năng chính:
- Đăng ký và đăng nhập tài khoản.
- Tạo đơn giao hàng mới.
- Nhập thông tin địa chỉ lấy hàng và giao hàng.
- Xem báo giá vận chuyển.
- Theo dõi trạng thái đơn hàng.
- Xem lịch sử các đơn hàng đã tạo.

### 2.2. Tài xế (DRIVER)

Tài xế chịu trách nhiệm tiếp nhận và thực hiện các đơn giao hàng được phân công.

Các chức năng chính:
- Đăng nhập vào hệ thống.
- Cập nhật trạng thái hoạt động.
- Nhận hoặc từ chối công việc được phân công.
- Cập nhật vị trí GPS.
- Theo dõi lộ trình giao hàng.
- Cập nhật trạng thái lấy hàng và giao hàng.
- Báo cáo trường hợp giao hàng thất bại.

### 2.3. Nhân viên điều phối (DISPATCHER)

Nhân viên điều phối chịu trách nhiệm quản lý và phân công tài xế cho các đơn hàng.

Các chức năng chính:
- Xem danh sách đơn hàng chờ điều phối.
- Theo dõi danh sách tài xế.
- Phân công tài xế cho đơn hàng.
- Thực hiện phân công lại khi cần thiết.
- Theo dõi tiến độ giao hàng.

### 2.4. Quản trị viên (ADMIN)

Quản trị viên chịu trách nhiệm quản lý và giám sát hoạt động của hệ thống.

Các chức năng chính:
- Quản lý tài khoản người dùng.
- Tạo tài khoản quản lý và tài xế.
- Khóa hoặc mở khóa tài khoản.
- Quản lý bảng giá dịch vụ.
- Theo dõi hoạt động điều phối.
- Quản lý Webhook.
- Giám sát các hoạt động vận hành.

## 3. Bảng tổng hợp vai trò

| Vai trò | Trách nhiệm chính |
|---|---|
| SENDER | Tạo và theo dõi đơn giao hàng |
| DRIVER | Tiếp nhận và thực hiện giao hàng |
| DISPATCHER | Quản lý và phân công tài xế |
| ADMIN | Quản trị tài khoản và hoạt động hệ thống |

## 4. Ý nghĩa của việc phân chia vai trò

Việc phân chia vai trò giúp hệ thống tổ chức các chức năng theo đúng trách nhiệm của từng nhóm người dùng.

Bên cạnh đó, cơ chế phân quyền còn góp phần hạn chế truy cập trái phép, bảo vệ dữ liệu và hỗ trợ quản lý hoạt động vận hành hiệu quả hơn.

## 5. Kết luận

Các vai trò SENDER, DRIVER, DISPATCHER và ADMIN là những thành phần quan trọng trong quá trình vận hành MoveFlow. Việc xác định rõ trách nhiệm của từng vai trò giúp các chức năng trong hệ thống được tổ chức một cách hợp lý và nhất quán.