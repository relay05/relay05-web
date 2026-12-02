# Quy tắc cho AI làm việc trong kho relay05-web

Kho này là website giới thiệu Relay05 ERP (relay05.vn). Chủ sở hữu: anh Võ Minh Chánh.

- Mỗi việc gắn một mã phiếu (ví dụ WEB-02). Phiếu nằm trong kho relay05/relay05-tai-lieu (Issues).
- Làm trên nhánh riêng, mở Pull Request vào `main`, tiêu đề bắt đầu bằng mã phiếu. Không tự gộp vào `main`; anh Chánh duyệt bằng cách gõ DONG Y.
- Trước khi mở Pull Request: chạy `npm install` rồi `npm run build`, không được có lỗi.
- Nội dung trên website viết tiếng Việt dễ hiểu. Thuật ngữ kỹ thuật: viết đầy đủ tiếng Anh trước, giải thích tiếng Việt sau.
- Không đưa dữ liệu thật của Healthy Beauty, không công bố số vốn GMS 2005, không nói tính năng nào đã hoàn thành khi chưa có.
- Không ghi mật khẩu, khóa truy cập hay thông tin cá nhân vào mã.
- Tên miền chính là relay05.vn (không www). Không sửa `public/_redirects` nếu phiếu không yêu cầu.
- Mô tả Pull Request theo 4 dòng: Mã phiếu – Đã làm gì – Bằng chứng (ảnh, link bản xem thử) – Việc còn lại.
