# Hướng Dẫn Kiểm Tra Hệ Thống MoveFlow

## 1. Mục đích

Tài liệu này hướng dẫn các bước kiểm tra cơ bản sau khi khởi chạy hệ thống MoveFlow, nhằm xác định các thành phần chính có hoạt động bình thường hay không.

## 2. Kiểm tra các thành phần hệ thống

Sau khi khởi chạy dự án bằng Docker Compose, tiến hành kiểm tra các thành phần sau:

| Thành phần | Địa chỉ | Mục đích |
|---|---|---|
| Giao diện Web | http://localhost:3005 | Kiểm tra khả năng truy cập giao diện người dùng. |
| REST API | http://localhost:3001 | Kiểm tra dịch vụ Backend. |
| Swagger UI | http://localhost:3001/api/docs | Kiểm tra tài liệu và danh sách API. |
| Health Check | http://localhost:3001/api/v1/health | Kiểm tra trạng thái hoạt động của API. |
| Webhook Demo | http://localhost:4000 | Kiểm tra máy thu webhook demo. |

## 3. Kiểm tra Backend

Có thể sử dụng các lệnh sau tại thư mục gốc dự án:

```bash
npm run typecheck
```

Kiểm tra các vấn đề liên quan đến kiểu dữ liệu TypeScript.

```bash
npm run build
```

Kiểm tra khả năng biên dịch Backend.

```bash
npm test
```

Chạy các bài kiểm thử đơn vị và HTTP của Backend.

## 4. Kiểm tra Frontend

Chạy lệnh:

```bash
npm run test:web
```

Lệnh này thực hiện các bài kiểm thử dành cho Frontend theo cấu hình của dự án.

## 5. Kiểm tra cơ sở dữ liệu

Sử dụng lệnh:

```bash
npm run db:check-history
```

Kiểm tra lịch sử migration của cơ sở dữ liệu.

Có thể sử dụng thêm:

```bash
npm run db:generate
```

Tạo Prisma Client theo cấu hình schema hiện tại.

## 6. Kiểm tra giao diện và nghiệp vụ

Sau khi các dịch vụ khởi chạy, có thể kiểm tra một số luồng chính:

- Truy cập giao diện đăng nhập.
- Kiểm tra chức năng đăng ký và xác thực OTP.
- Kiểm tra chức năng tạo đơn giao hàng.
- Kiểm tra khả năng tính toán báo giá.
- Kiểm tra chức năng điều phối tài xế.
- Kiểm tra quá trình cập nhật trạng thái đơn hàng.
- Kiểm tra chức năng theo dõi vận đơn.

Các thao tác nghiệp vụ cần được thực hiện bằng dữ liệu demo phù hợp.

## 7. Kết luận

Việc kiểm tra hệ thống sau khi khởi chạy giúp phát hiện sớm các vấn đề về cấu hình, kết nối dịch vụ và hoạt động của các thành phần.

Các bước trên là danh sách kiểm tra cơ bản, không thay thế cho toàn bộ quy trình kiểm thử chức năng và kiểm thử tích hợp của dự án.