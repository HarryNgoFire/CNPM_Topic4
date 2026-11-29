# MoveFlow - Bảng Thuật Ngữ Kỹ Thuật

Tài liệu này tổng hợp và giải thích các thuật ngữ kỹ thuật thường được sử dụng trong quá trình phát triển hệ thống MoveFlow.

## 1. Thuật ngữ nghiệp vụ

| Thuật ngữ | Giải thích |
|---|---|
| Shipment (Đơn giao hàng) | Đơn hàng vận chuyển được tạo bởi người gửi và xử lý thông qua hệ thống logistics. |
| Parcel (Kiện hàng) | Gói hàng vật lý thuộc một đơn giao hàng. |
| Dispatch (Điều phối) | Quá trình phân công các đơn giao hàng cho tài xế phù hợp. |
| Tracking (Theo dõi) | Quá trình giám sát trạng thái và tiến độ giao hàng. |

## 2. Thuật ngữ xác thực và bảo mật

| Thuật ngữ | Giải thích |
|---|---|
| OTP (One-Time Password) | Mật khẩu dùng một lần, thường được sử dụng để xác minh tài khoản hoặc danh tính người dùng. |
| RBAC (Role-Based Access Control) | Cơ chế kiểm soát quyền truy cập dựa trên vai trò của người dùng trong hệ thống. |
| JWT (JSON Web Token) | Định dạng token được sử dụng để trao đổi thông tin xác thực giữa các thành phần của ứng dụng. |

## 3. Thuật ngữ hệ thống và tích hợp

| Thuật ngữ | Giải thích |
|---|---|
| API (Application Programming Interface) | Giao diện lập trình ứng dụng, cho phép các thành phần hoặc hệ thống giao tiếp và trao đổi dữ liệu với nhau. |
| Webhook | Cơ chế gửi thông báo tự động đến một hệ thống khác khi một sự kiện nhất định xảy ra. |
| State Machine (Máy trạng thái) | Mô hình mô tả các trạng thái có thể có của một đối tượng và những điều kiện chuyển đổi giữa các trạng thái đó. |
| ORM (Object-Relational Mapping) | Kỹ thuật ánh xạ giữa các đối tượng trong chương trình và dữ liệu trong cơ sở dữ liệu. |

## 4. Thuật ngữ phát triển phần mềm

| Thuật ngữ | Giải thích |
|---|---|
| Migration (Chuyển đổi cơ sở dữ liệu) | Quá trình quản lý và cập nhật cấu trúc cơ sở dữ liệu thông qua các phiên bản thay đổi. |
| Unit Test (Kiểm thử đơn vị) | Phương pháp kiểm thử nhằm xác minh hoạt động của từng hàm hoặc thành phần riêng lẻ. |
| Integration Test (Kiểm thử tích hợp) | Phương pháp kiểm thử nhằm xác minh khả năng phối hợp và tương tác giữa nhiều thành phần trong hệ thống. |
| CI/CD (Tích hợp liên tục / Triển khai liên tục) | Quy trình tự động hóa việc tích hợp, kiểm thử và phân phối hoặc triển khai phần mềm. |

## 5. Mục đích của tài liệu

Bảng thuật ngữ được xây dựng nhằm thống nhất cách hiểu và cách sử dụng các thuật ngữ kỹ thuật giữa các thành viên trong nhóm.

Tài liệu giúp các thành viên thuận tiện hơn khi đọc mã nguồn, tìm hiểu tài liệu kỹ thuật, đặc tả API và các báo cáo kiểm thử của hệ thống MoveFlow.