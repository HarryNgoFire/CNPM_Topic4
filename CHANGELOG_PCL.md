# Bản sửa PCL – 29/11/2026

- Thêm `driver-shipment-view.ts`; cập nhật ShipmentsService, DispatchService, OpenAPI contracts.
- Thêm `live-poller.js`; cập nhật `app.js` với cảnh báo lỗi, dừng khi mất quyền, không báo thành công cho CANCELLED/DELIVERY_FAILED, không có nút Driver hủy trái quyền.
- Bổ sung 2 suite Jest mock DAL/SMTP, 1 suite Node test. Giữ 12 suite backend và 8 file frontend cũ; không thay đổi package/migration. (Số suite lịch sử không phải kết quả lần này.)
- Bổ sung PCL, RTM, test plan/report, logs, SRS addendum, report.md và source UML chỉnh theo thay đổi.
- Bản sửa chưa commit/push; backend bị chặn vì DNS tải npm; chưa chứng minh hồi quy backend. SVG v3 gốc chưa render lại. Demo Tools chỉ dùng demo, không triển khai production.
