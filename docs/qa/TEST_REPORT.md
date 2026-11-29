# Báo cáo kiểm thử – working tree sau sửa

Node v22.16.0, npm 10.9.2, Linux. Baseline ZIP của nhóm có HEAD 6b3870f, bản sửa chưa commit.

| Hạng mục | Kết quả | Minh chứng |
|---|---|---|
| Frontend baseline | 52 PASS, 0 FAIL | evidence/web-before.log |
| Frontend sau sửa | 65 PASS, 0 FAIL (52 cũ + 13 mới) | evidence/web-after.log |
| TypeScript parse | 54 file, 0 syntax diagnostics | evidence/typescript-syntax.log (không phải typecheck) |
| npm ci | FAIL do DNS EAI_AGAIN; không tải dependencies | evidence/npm-ci.log |
| Backend Jest | BLOCKED: jest not found, exit 127 | evidence/backend-attempt.log |
| Integration, coverage, typecheck đầy đủ, build, lint | NOT RUN do dependency/DB/Docker chưa có | Không có kết quả |

PCL gồm 151 dòng: 138 dòng thiết kế theo 46 phương thức/điểm kiểm tra (N/B/A) và 13 ca frontend thực thi. Dòng thiết kế có thể chứa nhiều điểm biên cần tách; không coi số dòng PCL là số automated test. Bổ sung `srs-regression.spec.ts`, `otp-nba.spec.ts` và `live-poller.test.mjs`, giữ nguyên bộ test cũ. Các ca backend mới chưa thực thi. Bản ghi cũ 405 backend + 52 frontend PASS ngày 27/11 là lịch sử, không cộng với kết quả lần này.

## Cách chạy lại trên Windows

Mở PowerShell tại thư mục dự án, dùng Node theo `.nvmrc`; Docker Desktop nếu chạy integration. Không đưa `.env` chứa secret lên GitHub.

```powershell
npm ci
Copy-Item .env.example .env  # chỉ nếu chưa có .env; chỉnh cấu hình local
npm run db:generate
npm run test:baseline
npm run test:web
npm run typecheck
npm run lint
npm run build
npm run test:coverage
```

Sau đó tạo database riêng có tên kết thúc `_test`, cấu hình `DATABASE_URL` trỏ đúng database đó, không dùng database dữ liệu thật; chạy `npm run db:migrate` và `npm run test:integration` theo README. Chạy `npm run openapi` để sinh lại hợp đồng và đối chiếu diff. Lưu log/exit code và SHA bản commit mới, điền Actual/Pass/Fail trong PCL.csv sau khi chạy từng ca; các ca chưa có test tự động cần bổ sung hoặc thực hiện thủ công. Không sửa test để ép PASS. Thử E2E luồng 4 role và mất quyền trên browser trước nộp.
