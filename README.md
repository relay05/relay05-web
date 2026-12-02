# Website Relay05 (www.relay05.vn)

Mã nguồn website Relay05 ERP, làm bằng Astro 7 + Tailwind CSS 4.

- Sửa nội dung: các file trong `src/pages/` (mỗi file là một trang).
- Ảnh nhà sáng lập: `src/assets/sam-vo.jpg`.
- Màu và chữ: `src/styles/global.css`.
- Chuyển tên miền phụ về tên miền chính: `public/_redirects`.

Lệnh (cần Node.js 22 trở lên):
    npm install
    npm run dev      # xem thử tại http://localhost:4321
    npm run build    # tạo thư mục dist để đưa lên Netlify
