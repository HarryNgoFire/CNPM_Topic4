# Hướng Dẫn Quy Trình Làm Việc Với Git

Tài liệu này trình bày các thao tác Git cơ bản được sử dụng trong quá trình phát triển và quản lý mã nguồn dự án MoveFlow.

## 1. Kiểm tra trạng thái dự án

Trước khi thực hiện các thao tác Git, cần kiểm tra trạng thái hiện tại của repository.

```bash
git status
```

Lệnh này giúp xác định những file đã chỉnh sửa, file mới được thêm hoặc các thay đổi chưa được commit.

## 2. Kiểm tra và chuyển nhánh

Kiểm tra danh sách nhánh:

```bash
git branch
```

Chuyển sang một nhánh đã tồn tại:

```bash
git switch ten-nhanh
```

Tạo nhánh mới:

```bash
git switch -c ten-nhanh-moi
```

## 3. Quản lý thay đổi

Thêm một file cụ thể vào vùng chuẩn bị commit:

```bash
git add ten-file
```

Kiểm tra những thay đổi đã được đưa vào staging:

```bash
git diff --staged
```

## 4. Tạo Commit

Sau khi kiểm tra các thay đổi, tiến hành tạo commit:

```bash
git commit -m "loai-thay-doi: mo-ta-ngan-gon"
```

Nội dung commit nên ngắn gọn, rõ ràng và phản ánh đúng công việc đã thực hiện.

## 5. Đồng bộ với GitHub

Đẩy nhánh hiện tại lên repository từ xa:

```bash
git push
```

Đối với nhánh mới chưa được liên kết với remote:

```bash
git push -u origin ten-nhanh
```

## 6. Cập nhật thay đổi từ Repository

Lấy những thay đổi mới nhất từ nhánh tương ứng:

```bash
git pull
```

Trước khi cập nhật, nên kiểm tra các thay đổi đang có trong working tree để tránh ảnh hưởng đến công việc chưa được lưu.

## 7. Một số lưu ý

- Kiểm tra nhánh hiện tại trước khi commit.
- Không đưa các file chứa thông tin bảo mật lên repository.
- Chỉ thêm những file liên quan đến công việc đang thực hiện.
- Sử dụng commit message có ý nghĩa.
- Không tự ý ghi đè hoặc xóa thay đổi của thành viên khác.
- Kiểm tra trạng thái repository sau khi hoàn thành thao tác Git.