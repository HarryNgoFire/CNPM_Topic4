# HƯỚNG DẪN QUẢN LÝ CƠ SỞ DỮ LIỆU MOVEFLOW

## 1. Giới thiệu

Dự án MoveFlow sử dụng Prisma để hỗ trợ tương tác và quản lý cơ sở dữ liệu. Prisma giúp kết nối giữa mã nguồn Backend và dữ liệu được lưu trữ trong hệ thống.

Tài liệu này tổng hợp một số thao tác cơ bản liên quan đến quá trình quản lý cơ sở dữ liệu trong dự án.

## 2. Cấu trúc liên quan

Một số thành phần quan trọng:

| Thành phần | Chức năng |
|---|---|
| `prisma/` | Chứa các thành phần cấu hình và quản lý Prisma. |
| `prisma/schema.prisma` | Khai báo cấu trúc dữ liệu và các mô hình trong Prisma. |
| `prisma/migrations/` | Lưu trữ lịch sử thay đổi cấu trúc cơ sở dữ liệu. |
| `scripts/seed.ts` | Script hỗ trợ khởi tạo dữ liệu mẫu. |

## 3. Các lệnh thường sử dụng

### 3.1. Tạo Prisma Client

```bash
npm run db:generate
```

Lệnh này tạo Prisma Client dựa trên cấu hình schema hiện tại.

### 3.2. Kiểm tra lịch sử Migration

```bash
npm run db:check-history
```

Lệnh này hỗ trợ kiểm tra lịch sử migration của dự án.

### 3.3. Áp dụng Migration

```bash
npm run db:migrate
```

Lệnh này thực hiện kiểm tra lịch sử migration trước khi áp dụng các migration đã được khai báo.

### 3.4. Khởi tạo dữ liệu mẫu

```bash
npm run db:seed
```

Lệnh này chạy script seed dữ liệu được cấu hình trong dự án.

## 4. Lưu ý khi thao tác với cơ sở dữ liệu

- Kiểm tra cấu trúc schema trước khi thực hiện thay đổi.
- Không tự ý chỉnh sửa hoặc xóa các migration đã được sử dụng chung.
- Kiểm tra lịch sử migration trước khi cập nhật cơ sở dữ liệu.
- Không sử dụng dữ liệu quan trọng cho các thao tác thử nghiệm.
- Kiểm tra kết quả sau khi thực hiện các thao tác cập nhật.

## 5. Kết luận

Việc quản lý cơ sở dữ liệu có vai trò quan trọng trong quá trình phát triển MoveFlow. Sử dụng Prisma và quản lý migration có hệ thống giúp duy trì tính nhất quán giữa cấu trúc dữ liệu và mã nguồn Backend.