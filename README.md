# MoveFlow

**MoveFlow** là một ứng dụng demo cho bài toán giao nhận chặng cuối: đặt đơn giao hàng, báo giá theo quãng đường, điều phối tài xế, theo dõi đơn và cập nhật tiến trình giao hàng trực tiếp trên bản đồ.

Dự án gồm một trang web chạy bằng HTML/CSS/JavaScript, một REST API bằng NestJS/TypeScript và cơ sở dữ liệu PostgreSQL có PostGIS. Bản đồ mặc định dùng MapLibre GL và các dịch vụ định tuyến/tìm địa chỉ công khai. Dự án **không dùng Next.js, chatbot AI hay cổng thanh toán**.

Địa chỉ sau khi chạy bằng Docker Compose:

| Thành phần | Địa chỉ |
|---|---|
| Giao diện web | http://localhost:3005 |
| REST API | http://localhost:3001 |
| Swagger / tài liệu API | http://localhost:3001/api/docs |
| Kiểm tra API đang hoạt động | http://localhost:3001/api/v1/health |
| Máy thu webhook demo | http://localhost:4000 |
| PostgreSQL/PostGIS | `localhost:5432` |

## 1. Dự án có những chức năng gì?

### 1.1 Đăng ký và tài khoản

- Đăng ký tài khoản người gửi bằng họ tên, email và mật khẩu.
- Gửi mã OTP gồm 6 chữ số qua email để xác minh tài khoản.
- Gửi lại OTP trong thời gian chờ chống spam.
- Đăng nhập và làm mới phiên đăng nhập an toàn.
- Xem và cập nhật tên trong hồ sơ.
- Đổi mật khẩu bằng mật khẩu hiện tại.
- Đăng xuất để thu hồi phiên.
- ADMIN có thể tạo tài khoản tài xế hoặc điều phối viên, xem tài khoản, khóa tài khoản hoặc mở khóa tài khoản.

Đăng ký công khai chỉ được tạo vai trò người gửi (`SENDER`). Không ai có thể tự chọn vai trò quản trị, điều phối hoặc tài xế qua giao diện đăng ký.

### 1.2 Tạo đơn và báo giá

- Tìm địa chỉ bằng ô gợi ý địa chỉ.
- Chọn hoặc kéo ghim trên bản đồ cho điểm lấy hàng A và điểm giao hàng B.
- Dùng vị trí GPS của thiết bị cho điểm lấy hàng khi trình duyệt cho phép.
- Nhập tên, điện thoại, địa chỉ hành chính và ghi chú của người gửi/người nhận.
- Nhập trọng lượng, kích thước và mô tả kiện hàng.
- Chọn dịch vụ `STANDARD` hoặc `EXPRESS`.
- Tính cước trước khi tạo đơn:
  - Lấy quy tắc giá đang có hiệu lực.
  - Lấy tuyến đường thực tế từ OSRM.
  - Tính khoảng cách theo km, thời gian dự kiến và phí cước.
- Tạo vận đơn; hệ thống sinh mã vận đơn duy nhất và lưu snapshot phí tại thời điểm đặt hàng.
- Không nhận kết quả báo giá giả hoặc tính khoảng cách đường chim bay nếu dịch vụ định tuyến lỗi.

Công thức phí hiện tại có thể xem và thay đổi trong trang quản trị; công thức được hiển thị trong API và tài liệu SRS.

### 1.3 Điều phối và tài xế

- Hệ thống có thể tự động tìm tài xế phù hợp gần điểm lấy hàng nhất.
- Tài xế cần đang hoạt động, đang `AVAILABLE`, có vị trí GPS còn mới và nằm trong phạm vi điều phối.
- ADMIN/DISPATCHER xem hàng chờ điều phối và danh sách tài xế.
- ADMIN/DISPATCHER phân công tài xế thủ công hoặc yêu cầu phân công lại.
- Tài xế nhận hoặc từ chối công việc.
- Khi tài xế nhận đơn, đơn chuyển sang giai đoạn chạy đến điểm lấy hàng.
- Tài xế có thể cập nhật trạng thái sẵn sàng/nghỉ.
- Tài xế gửi tọa độ GPS lên hệ thống.

Trạng thái giao hàng gồm:

`RECEIVED` → `EN_ROUTE_PICKUP` → `ARRIVED_PICKUP` → `IN_TRANSIT` → `ARRIVED_DROPOFF` → `DELIVERED`

Ngoài ra hệ thống hỗ trợ `CANCELLED` và `DELIVERY_FAILED`.

### 1.4 Dẫn đường hai chặng

- Chặng 1: tài xế được dẫn đường từ vị trí hiện tại đến điểm lấy hàng.
- Sau khi xác nhận đã lấy hàng, chặng 2 mới dẫn đến điểm giao hàng.
- Khi tài xế chưa lấy hàng, dữ liệu điểm giao nhạy cảm không được trả cho tài xế.
- Nút xác nhận đến điểm lấy hoặc điểm giao cần điều kiện geofence 100 mét do backend kiểm tra.
- GPS phải còn đủ mới và độ chính xác của vị trí cũng được API kiểm tra.
- Tài xế có thể báo giao thất bại kèm lý do.

### 1.5 Theo dõi vận đơn

- Người gửi xem danh sách đơn do mình tạo.
- Người gửi xem chi tiết, mã vận đơn, cước, kiện hàng, tiến trình và lịch sử thay đổi.
- ADMIN/DISPATCHER xem đơn trong phạm vi vận hành.
- ADMIN/DISPATCHER/DRIVER xem vị trí live trong trang phù hợp phân quyền.
- Vị trí tài xế được làm mới định kỳ khoảng 10 giây.
- Khách không cần đăng nhập có thể tra cứu bằng mã vận đơn.
- Kết quả tra cứu công khai chỉ hiển thị trạng thái và lịch sử công khai, không hiển thị tọa độ GPS của tài xế.

### 1.6 Quản trị vận hành

- ADMIN xem danh sách tài khoản và tạo tài khoản quản lý/tài xế.
- ADMIN khóa hoặc mở khóa tài khoản.
- ADMIN xem và tạo phiên bản bảng giá mới.
- ADMIN/DISPATCHER xem hàng chờ và điều phối tài xế.
- ADMIN quản lý webhook subscription và xem webhook outbox.
- Webhook được ký bằng HMAC và có cơ chế retry/delivery log.
- API cung cấp health check và Swagger UI.

### 1.7 Công cụ demo

Giao diện có khu vực công cụ demo để trình diễn nhanh:

- Đăng nhập nhanh bằng tài khoản mẫu.
- Tạo một chuỗi đơn và phân công mẫu.
- Mô phỏng di chuyển GPS của tài xế.
- Kiểm tra luồng nhận đơn, lấy hàng, giao hàng.
- Chọn chế độ sáng/tối và bố cục cho trình diễn.

Công cụ demo chỉ dùng dữ liệu mô phỏng trên môi trường local/demo. Không bật hoặc dùng chúng như cơ chế nghiệp vụ thật trong production.

## 2. Chức năng chưa có

Các hạng mục sau **chưa** phải là tiêu chí chạy/kiểm thử hiện tại:

- Thanh toán trực tuyến và COD.
- Hoàn tiền.
- Hoàn hàng hoặc giao lại theo quy trình chuyên biệt.
- Ảnh ký nhận, chữ ký hoặc bằng chứng giao hàng bằng OTP.
- Quên mật khẩu qua email.
- MFA bắt buộc qua email ở mỗi lần đăng nhập.
- Push notification hoặc SMS.
- Cam kết SLA cho dịch vụ OSRM/Nominatim công khai.
- E2E trình duyệt tự động đầy đủ.

## 3. Công nghệ và cấu trúc thư mục

| Thành phần | Công nghệ |
|---|---|
| Giao diện | HTML, CSS, JavaScript thuần |
| Bản đồ | MapLibre GL 4.7.1 |
| Máy chủ web | Nginx |
| Backend | Node.js 22, NestJS 11, TypeScript |
| Cơ sở dữ liệu | PostgreSQL 16, PostGIS 3.5 |
| ORM và migration | Prisma 7 |
| Tìm địa chỉ | Nominatim |
| Định tuyến | OSRM profile `driving` |
| Email OTP | Nodemailer qua SMTP |
| Chạy local | Docker Compose v2 |

```text
apps/
  api/            Mã backend NestJS và các bài kiểm thử
  web/            Giao diện SPA và các bài kiểm thử frontend
docs/
  api/            OpenAPI JSON
  architecture/   ERD và sơ đồ UML
  maps/           Tài liệu kiến trúc, vận hành và bản đồ
prisma/
  migrations/     Các thay đổi cấu trúc cơ sở dữ liệu
  schema.prisma   Mô hình dữ liệu
scripts/
  seed.ts         Tạo dữ liệu và tài khoản demo
  export-openapi.ts
infra/maps/       Cấu hình cho stack bản đồ tự lưu trữ
compose.yaml      Stack chạy mặc định
compose.maps.yaml Stack TileServer/OSRM/Nominatim tùy chọn
```

## 4. Cách chạy nhanh bằng Docker Desktop

Phương án này khuyên dùng cho người mới vì không cần cài Node.js hoặc PostgreSQL riêng.

### Bước 1 — Cài Docker Desktop

1. Tải Docker Desktop cho Windows tại https://www.docker.com/products/docker-desktop/
2. Cài đặt và khởi động lại máy nếu Docker yêu cầu.
3. Mở Docker Desktop, đợi trạng thái hiển thị **Engine running**.

Kiểm tra bằng PowerShell:

```powershell
docker --version
docker compose version
```

Nếu hai lệnh đều hiện phiên bản, Docker đã sẵn sàng.

### Bước 2 — Tải dự án

Mở PowerShell, chọn thư mục muốn lưu và chạy:

```powershell
cd $env:USERPROFILE\Downloads
git clone https://github.com/HarryNgoFire/CNPM_Topic4.git
cd CNPM_Topic4
```

Nếu máy đã có thư mục dự án, chỉ cần mở thư mục đó trong VS Code rồi mở terminal tại thư mục gốc.

### Bước 3 — Tạo file cấu hình

Trong thư mục chứa file `compose.yaml`, chạy:

```powershell
Copy-Item .env.example .env
notepad .env
```

File `.env` chứa mật khẩu và secret. Không gửi file này cho người khác hoặc commit lên Git.

Tối thiểu, thay `POSTGRES_PASSWORD`, `JWT_SECRET`, `OTP_SECRET` và `WEBHOOK_RECEIVER_SECRET` bằng chuỗi riêng.

PowerShell có thể tạo chuỗi ngẫu nhiên:

```powershell
-join ((1..48) | ForEach-Object { '{0:x}' -f (Get-Random -Maximum 16) })
```

Chạy lệnh trên 4 lần để lấy 4 chuỗi và thay vào bốn biến secret.

Ví dụ cấu hình `.env` tối thiểu cho demo local:

```dotenv
POSTGRES_PASSWORD=dat-mot-mat-khau-database-rieng
JWT_SECRET=dat-mot-chuoi-ngau-nhien-it-nhat-32-ky-tu
OTP_SECRET=dat-mot-chuoi-ngau-nhien-khac-it-nhat-32-ky-tu
WEBHOOK_RECEIVER_SECRET=dat-mot-chuoi-ngau-nhien-khac-it-nhat-32-ky-tu
DEMO_PASSWORD=admin
```

Đừng giữ các chuỗi mô tả ở trên làm secret production. Với môi trường demo local, phần cấu hình Gmail có thể để nguyên placeholder nếu bạn chỉ chạy tài khoản seed. Nếu muốn thử đăng ký thật và nhận OTP, xem mục 5.

### Bước 4 — Khởi động dự án

```powershell
docker compose up --build -d
docker compose ps
```

Khi mọi container có trạng thái `Up` hoặc `running`:

- Web: http://localhost:3005
- Health: http://localhost:3001/api/v1/health
- Swagger: http://localhost:3001/api/docs

Lần đầu có thể mất vài phút để tải Docker image và build API.

### Bước 5 — Tạo tài khoản demo

```powershell
docker compose run --rm migrate npm run db:seed
```

Mỗi tài khoản mẫu dùng mật khẩu trong `DEMO_PASSWORD`; mặc định là `admin`.

| Vai trò | Email đăng nhập | Mật khẩu mặc định |
|---|---|---|
| Người gửi | `sender@gmail.com` | `admin` |
| Tài xế A | `driver-a@gmail.com` | `admin` |
| Tài xế B | `driver-b@gmail.com` | `admin` |
| Điều phối | `dispatcher@gmail.com` | `admin` |
| Quản trị | `admin@gmail.com` | `admin` |

Các địa chỉ trên là tài khoản trong cơ sở dữ liệu demo, không nhất thiết là hộp thư thật.

Lệnh seed không đặt lại mật khẩu của tài khoản đã tồn tại. Không dùng tài khoản/mật khẩu demo cho hệ thống public hoặc production.

## 5. Cấu hình gửi email OTP bằng Gmail

Chức năng đăng ký gửi OTP về email. Để đăng ký tài khoản thực:

1. Dùng Gmail có bật Xác minh 2 bước.
2. Mở Google Account → Security → App Password.
3. Tạo App Password 16 ký tự.
4. Mở `.env` và thay:

```dotenv
EMAIL_DELIVERY_MODE=smtp
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=tai-khoan-gui@gmail.com
SMTP_APP_PASSWORD=16_ky_tu_app_password
EMAIL_FROM="MoveFlow <tai-khoan-gui@gmail.com>"
```

Không dùng mật khẩu đăng nhập Gmail thường.

Sau khi lưu `.env`:

```powershell
docker compose up -d --force-recreate api
docker compose logs -f api
```

OTP chỉ được gửi tới địa chỉ người dùng nhập khi đăng ký. OTP hết hạn sau 10 phút. Chi tiết xem [docs/EMAIL_OTP_SETUP.md](docs/EMAIL_OTP_SETUP.md).

## 6. Thực hành chạy từng vai trò

### 6.1 Người gửi

1. Mở http://localhost:3005.
2. Đăng nhập `sender@gmail.com` / `admin`.
3. Chọn **Tạo đơn giao hàng**.
4. Nhập địa chỉ lấy hàng và giao hàng.
5. Chọn ghim A và ghim B trên bản đồ.
6. Nhập cân nặng, kích thước và mô tả kiện.
7. Chọn `STANDARD` hoặc `EXPRESS`.
8. Nhấn tính phí để xem quãng đường, thời gian và giá.
9. Tạo đơn và lưu mã vận đơn.
10. Mở **Đơn hàng của tôi** để xem lịch sử và theo dõi live nếu đơn đã có tài xế.

### 6.2 Điều phối hoặc quản trị

1. Đăng nhập `dispatcher@gmail.com` / `admin` để điều phối, hoặc `admin@gmail.com` / `admin` để có đầy đủ quyền quản trị.
2. Mở phần **Tổng quan** và **Hàng chờ điều phối**.
3. Chọn tài xế để phân công.
4. Với tài khoản ADMIN, mở:
   - **Tài khoản & phân quyền** để tạo/khóa tài khoản.
   - **Bảng giá dịch vụ** để xem hoặc tạo phiên bản giá.
   - **Webhook** để xem subscription và outbox.

### 6.3 Tài xế

1. Đăng nhập `driver-a@gmail.com` / `admin`.
2. Mở **Công việc của tôi**.
3. Đổi trạng thái sang sẵn sàng nếu cần.
4. Cho phép trình duyệt truy cập vị trí.
5. Nhận yêu cầu phân công.
6. Dùng bản đồ để đến điểm lấy hàng A.
7. Khi nằm trong bán kính 100 m và GPS hợp lệ, xác nhận đã đến/đã lấy hàng.
8. Sau khi lấy hàng, bản đồ chuyển sang chặng điểm giao B.
9. Xác nhận đã đến điểm giao rồi hoàn tất giao hàng, hoặc báo giao thất bại kèm lý do.

### 6.4 Tra cứu công khai

1. Mở trang chủ web.
2. Dán mã vận đơn vào ô tra cứu.
3. Mã sẽ được chuẩn hóa thành chữ hoa.
4. Xem trạng thái và lịch sử công khai.
5. Không tìm thấy tọa độ tài xế trong kết quả công khai.

## 7. Chạy backend bằng npm

Phương án này dành cho người đã biết Node.js hoặc muốn lập trình dự án.

Yêu cầu:

- Node.js 22.12 trở lên nhưng dưới 26.
- npm đi kèm Node.js.
- PostgreSQL/PostGIS 16/3.5.

Windows có thể cài Node bằng Node.js chính thức hoặc nvm-windows.

Trong thư mục gốc:

```powershell
npm ci
npm run db:generate
docker compose up -d db
Copy-Item .env.example .env
npm run db:migrate
npm run db:seed
npm run dev:api
```

Sau đó frontend vẫn có thể chạy bằng Nginx/Docker:

```powershell
docker compose up -d web
```

Hoặc mở trực tiếp `apps/web/index.html` bằng HTTP server. Không khuyên dùng `file://` vì API/bản đồ có thể bị trình duyệt chặn.

## 8. Kiểm tra và lập trình

Chạy tại thư mục gốc:

```powershell
npm test                 # Test backend unit/HTTP
npm run test:integration # Test tích hợp cần database test riêng
npm run test:web         # Test module frontend bằng Node.js
npm run lint             # Kiểm tra style/lỗi TypeScript/JavaScript
npm run typecheck        # Kiểm tra kiểu TypeScript
npm run build            # Build API
npm run openapi          # Xuất docs/api/openapi.json
npm run sync:vendor      # Đồng bộ MapLibre vendor
```

Không trỏ database integration test vào dữ liệu đang cần giữ.

## 9. Bản đồ tự lưu trữ tùy chọn

Stack mặc định dùng OSRM và Nominatim công khai. Stack tùy chọn trong `compose.maps.yaml` có thể chạy:

- TileServer GL
- OSRM
- Nominatim

Dữ liệu bản đồ **không được đóng gói sẵn** trong repository. Người dùng phải tự chuẩn bị file `.pbf`, file `map.osrm` và dữ liệu Nominatim theo hướng dẫn:

- [docs/maps/architecture.md](docs/maps/architecture.md)
- [docs/maps/operations.md](docs/maps/operations.md)
- [docs/maps/verification.md](docs/maps/verification.md)
- [infra/maps/README.md](infra/maps/README.md)

Sau khi chuẩn bị dữ liệu và cập nhật `.env`, chạy:

```powershell
docker compose -f compose.yaml -f compose.maps.yaml up -d
```

Để dùng OSRM tự lưu trữ, đặt trong `.env`:

```dotenv
OSRM_BASE_URL=http://osrm:5000
GEOCODER_BASE_URL=http://nominatim:8080
```

OSRM demo công khai không có SLA. OSRM dùng profile `driving` nên nên xác nhận kết quả trước khi dùng với dữ liệu sản phẩm thật.

## 10. Xem log và dừng dự án

Xem container đang chạy:

```powershell
docker compose ps
```

Xem log:

```powershell
docker compose logs -f api
docker compose logs -f web
docker compose logs -f db
docker compose logs -f receiver
```

Dừng nhưng giữ dữ liệu:

```powershell
docker compose down
```

Khởi động lại:

```powershell
docker compose up -d
```

Chỉ chạy lệnh sau nếu **muốn xóa toàn bộ database demo**:

```powershell
docker compose down -v
```

Lệnh `down -v` sẽ xóa volume chứa dữ liệu PostgreSQL.

## 11. Khắc phục lỗi thường gặp

### Docker Desktop không chạy

- Mở Docker Desktop và đợi Engine running.
- Nếu Windows yêu cầu WSL 2, cho phép cài hoặc cập nhật WSL.
- Mở lại PowerShell sau khi Docker đã khởi động.

### Không mở được web

```powershell
docker compose ps
docker compose logs web
docker compose logs api
```

Mở http://localhost:3005. Kiểm tra cổng 3005 không bị ứng dụng khác chiếm.

### API báo database chưa sẵn sàng

```powershell
docker compose logs db
docker compose up -d db
docker compose run --rm migrate npm run db:migrate
docker compose up -d --force-recreate api
```

### Đăng ký không gửi OTP

- Kiểm tra `SMTP_USER`, `SMTP_APP_PASSWORD`, `EMAIL_FROM`.
- Bật xác minh 2 bước trong Gmail.
- Dùng Google App Password, không dùng mật khẩu Gmail thường.
- Kiểm tra API log:

```powershell
docker compose logs -f api
```

### 401 hoặc 403

- `401`: phiên hết hạn hoặc chưa đăng nhập.
- `403`: tài khoản không có vai trò cho chức năng đó.
- Đăng nhập lại bằng tài khoản đúng vai trò.

### Không tính được phí hoặc không tìm thấy tuyến

- Kiểm tra ghim điểm lấy và điểm giao đã đúng vị trí.
- Kiểm tra Internet.
- Kiểm tra `OSRM_BASE_URL`.
- Xem log API; không nhập phí thủ công.

### GPS không hoạt động

- Cho trình duyệt quyền truy cập vị trí.
- Dùng `localhost` hoặc HTTPS.
- Một số máy tính xách tay không có GPS chuẩn; có thể dùng công cụ demo hoặc thiết bị di động.

### Cổng đã được sử dụng

Đóng ứng dụng đang chiếm cổng 3005, 3001, 5432 hoặc 4000. Với Docker, có thể chỉnh phần `ports` trong `compose.yaml`, đồng thời mở địa chỉ mới tương ứng.

### Muốn chạy lại sạch

```powershell
docker compose down -v
docker compose up --build -d
docker compose run --rm migrate npm run db:seed
```

Lệnh trên xóa dữ liệu cũ; dùng khi chỉ làm môi trường demo.

## 12. Tài liệu liên quan

- [Hướng dẫn sử dụng và vận hành](docs/USER_GUIDE.md)
- [Đặc tả yêu cầu phần mềm](docs/SRS.md)
- [Cấu hình Gmail OTP](docs/EMAIL_OTP_SETUP.md)
- [OpenAPI JSON](docs/api/openapi.json)
- [Kiến trúc bản đồ](docs/maps/architecture.md)
- [Vận hành bản đồ](docs/maps/operations.md)
- [Báo cáo xác minh bản đồ](docs/maps/verification.md)
- [ERD](docs/architecture/diagrams/erd.drawio)
- [State machine vận đơn](docs/architecture/diagrams/shipment-state-machine.drawio)
