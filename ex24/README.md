# Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Trang bảng giá khoá học gồm ba gói Starter, Pro và Team, dựng bằng HTML và CSS thuần,
không nạp Bootstrap và không dùng JavaScript.

## Cấu trúc

- `index.html`: header, lưới `.pricing-grid` và ba thẻ `.plan`.
- `css/style.css`: biến CSS, Grid ba cột, Flexbox dọc trong thẻ và responsive.
- `images/demo.png`: ảnh mẫu đề bài.
- `package.json`: lệnh khởi động server.
- `.gitignore`: bỏ qua thư viện, build và file tạm.

## Ảnh demo

![Ảnh mẫu bảng giá](images/demo.png)

## Nội dung các gói

- Starter (CƠ BẢN): 0 đ — 12 bài HTML/CSS, Video hướng dẫn, Hỗ trợ qua email — nút “Bắt đầu”.
- Pro (PHỔ BIẾN NHẤT, gói nổi bật): 499 k/tháng — 30 bài HTML/CSS/JS, Bootstrap 6,
  Chấm bài + phản hồi, Hỗ trợ 1-1 — nút “Đăng ký ngay” nền chàm `#4f46e5` chữ trắng.
- Team (NÂNG CAO): 1.2 tr/tháng — Mọi quyền lợi gói Pro, Dự án nhóm, Mentor riêng — nút “Liên hệ”.

Lưu ý: đề đã cập nhật ngày 10/12/2026 đổi nội dung gói Pro từ “Bootstrap 5” thành
“Bootstrap 6”; ảnh mẫu cũ vẫn ghi “Bootstrap 5”. Bài làm theo đề cập nhật nên ghi “Bootstrap 6”.

## Cách chạy

Trong thư mục `ex24`, chạy:

```bash
python -m http.server 8000
```

Mở http://localhost:8000 hoặc dùng Live Server. Nếu đã có Node.js/npm:

```bash
npm start
```

Cũng có thể mở trực tiếp `index.html`.

## Kỹ thuật chính

- Lưới ba cột `repeat(3, minmax(0, 1fr))`, khoảng cách 24px, giới hạn 1200px và căn giữa.
- Thẻ `.plan` dùng Flexbox dọc; danh sách `.features` có `flex: 1` nên ba thẻ cao bằng nhau
  và ba nút luôn nằm thẳng hàng ở đáy.
- Gói nổi bật `.plan.hot`: viền chàm `2px solid var(--accent-color)`, nhấc cao bằng
  `transform: translateY(-10px)` và bóng `0 18px 36px rgba(79, 70, 229, 0.22)`.
- Nút chính `.primary` nền `#4f46e5` chữ trắng; hover đổi nền bằng biến CSS.
- Hover thẻ nhấc lên 6px (gói Pro 14px), nút đổi màu nền; có transition 0.25s.
- Tab tới nút có viền focus-visible 3px chàm, offset 4px.
- Hạn chế chuyển động bằng `prefers-reduced-motion`: tắt transition, bỏ nhấc khi hover
  nhưng gói Pro vẫn giữ vị trí nhô lên 10px.
- Responsive: tối đa 768px chuyển thành một cột, bỏ `translateY` của gói Pro và giảm
  cỡ tiêu đề còn 26px.
- Tên class và biến CSS đều dùng tiếng Anh: `page-header`, `pricing-grid`, `plan`,
  `plan-button`, `features`, `badge`, `price`, `primary`, `hot`, `--page-background`,
  `--surface-color`, `--heading-color`, `--text-color`, `--muted-color`, `--border-color`,
  `--accent-color`, `--accent-hover-color`, `--badge-background`, `--badge-color`,
  `--button-background`, `--button-hover-background`, `--on-accent-color`, `--card-shadow`,
  `--featured-shadow`, `--card-radius`, `--button-radius`, `--grid-gap`, `--motion-duration`.

## Trích đoạn mã

```css
.pricing-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--grid-gap);
}

.plan {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: 26px 22px;
    border: 1px solid var(--border-color);
    border-radius: var(--card-radius);
    background: var(--surface-color);
}

.features {
    flex: 1;
}

.plan.hot {
    border: 2px solid var(--accent-color);
    box-shadow: var(--featured-shadow);
    transform: translateY(-10px);
}
```

## Kiểm tra

Đã kiểm tra bằng trình duyệt: ba thẻ cao bằng nhau, nút thẳng hàng ở đáy, gói Pro nhô cao
10px với viền chàm 2px và bóng tím, hover và focus-visible hoạt động, reduced-motion hoạt động,
không tràn ngang ở 320/375/520/768/769/1024/1040/1300px và không có lỗi JavaScript.

## Tác giả

Mai Thị Quyên - msv 2551271207
