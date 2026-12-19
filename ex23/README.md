# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư viện sáu danh thắng Việt Nam, dựng bằng HTML và CSS, không cần JavaScript.

## Cấu trúc

- `index.html`: header, main, sáu figure và figcaption, footer.
- `css/style.css`: Grid, lớp phủ gradient, zoom và responsive.
- `images/`: sáu ảnh gốc được cung cấp và `demo.png` là ảnh mẫu đề bài.
- `package.json`: lệnh khởi động server.
- `.gitignore`: bỏ qua thư viện, build và file tạm.

## Ảnh demo

![Ảnh mẫu thư viện ảnh](images/demo.png)

## Cách chạy

Trong thư mục `ex23`, chạy:

```bash
python -m http.server 8000
```

Mở http://localhost:8000 hoặc dùng Live Server. Nếu đã có Node.js/npm:

```bash
npm start
```

Cũng có thể mở trực tiếp `index.html`.

## Kỹ thuật chính

- Lưới ba cột, gap 16px; hai cột khi rộng tối đa 800px và một cột khi tối đa 520px.
- Khung ảnh bo góc 12px, đổ bóng mềm và `overflow: hidden`.
- Ảnh cao 180px, `object-fit: cover`, khai báo kích thước gốc và alt mô tả.
- Lớp phủ tên địa danh luôn hiện ở đáy ảnh, dùng position absolute và linear-gradient từ transparent tới rgba(0, 0, 0, 0.75).
- Hover phóng to ảnh 1.12 lần trong 0.4s. Các `figure` không gắn `tabindex` hay `role` vì đây là nội dung trang trí, không phải điều khiển tương tác, tránh gây nhiễu trình đọc màn hình.
- Giảm chuyển động bằng `prefers-reduced-motion`: tắt transition và zoom.
- Hỗ trợ chế độ tối tự động bằng `@media (prefers-color-scheme: dark)`: đổi `--page-background`, `--text-color`, `--muted-color` và `--card-shadow`.
- Tất cả class và biến CSS dùng tiếng Anh: `gallery`, `photo`, `overlay`, `--page-background`, `--text-color`, `--muted-color`, `--caption-color`, `--caption-gradient`, `--card-shadow`, `--card-radius`, `--image-height`, `--gallery-gap`, `--zoom-scale`, `--motion-duration`.
- Ba ảnh hàng dưới dùng lazy loading; vùng ảnh có chiều cao cố định tránh thay đổi bố cục.
- Footer ghi tên tác giả, MSSV và môn học, căn giữa và dùng màu `--muted-color`.

## Trích đoạn mã

```css
.gallery {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
}

.photo {
    position: relative;
    overflow: hidden;
    border-radius: var(--card-radius);
}

.photo:hover img {
    transform: scale(1.12);
}
```

## Kiểm tra

Đã kiểm tra tải đủ sáu ảnh, chiều cao 180px, zoom khi hover, giảm chuyển động,
giao diện sáng/tối theo `prefers-color-scheme`, footer, không tràn ngang ở 320/375/520/768/812/1032px và không có ngoại lệ JavaScript.

## Tác giả

Mai Thị Quyên - msv 2551271207
