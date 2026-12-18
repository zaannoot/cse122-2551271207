# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Mô tả

Trang `ex06/index.html` trình bày bảng danh sách 8 món ngon Hà Nội theo bố cục trong đề:

1. Nền trang màu kem ấm `#FAF3E0`, tiêu đề "Các món ngon Hà Nội" màu cam đậm `#E65100`, cỡ 26px, in đậm, căn giữa; tiêu đề nằm trong `<header>`.
2. Bố cục 2 cột bằng CSS Grid (`220px 1fr`, `gap: 24px`) đặt trong `<main>` → `<section class="layout">` (gắn `aria-labelledby` tới `<h1>`): cột trái là ảnh minh họa `images/Bat.gif`, cột phải là bảng dữ liệu.
3. Bảng 2 cột gồm 8 món: Bánh cuốn Thanh Trì, Xôi Hà Nội, Chả cá Lã Vọng, Cháo Cóc, Bánh Gai Ninh Giang, Bún Thang Hà Nội, Canh Lằng, Vịt quay Lạng Sơn; có `<caption>` ẩn và `scope="col"` cho hàng tiêu đề.
4. Hàng tiêu đề `<thead>` nền cam `#E65100`, chữ trắng in đậm; cột STT rộng 60px căn giữa, cột Tên món ăn căn trái.
5. Các dòng `<tbody>` tô nền xen kẽ: dòng lẻ trắng `#FFFFFF`, dòng chẵn kem nhạt `#FDF8EF`, ngăn cách bằng đường kẻ ngang mảnh màu `#E0D6C2`; rê chuột vào dòng đổi nền `#FBEFD5`.
6. Có `<footer>` ghi thông tin tác giả và hỗ trợ dark mode bằng `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```
ex06/
├── README.md
├── .gitignore
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Bat.gif
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- HTML5 ngữ nghĩa: `<header>`, `<main>`, `<section class="layout" aria-labelledby="page-title">`, `<footer>` và bảng dữ liệu `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<td>`.
- Tên class đặt bằng tiếng Anh: `.layout` (bố cục 2 cột), `.dish-image` (ảnh minh họa), `.visually-hidden` (caption ẩn khỏi giao diện nhưng vẫn cho trình đọc màn hình), `.page-header`, `.page-footer`.
- Biến CSS khai báo tập trung trong `:root` (`--page-bg`, `--title-color`, `--row-even`, `--border-color`, `--header-bg`, …) và bộ màu tối trong `@media (prefers-color-scheme: dark)`.
- Ảnh minh họa có `width="168" height="163"` đúng kích thước gốc, `alt` mô tả nội dung ảnh, `decoding="async"` để không chặn render.
- CSS Grid cho bố cục 2 cột: `display: grid; grid-template-columns: 220px 1fr; gap: 24px;`, căn các cột lên đầu bằng `align-items: start`.
- Bảng gộp viền `border-collapse: collapse`, nền trắng, đổ bóng `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08)`.
- Hàng tiêu đề `thead th`: nền `#E65100`, chữ trắng in đậm, `padding: 9px 12px`.
- Cột STT (`th:first-child, td:first-child`): rộng `60px`, `text-align: center`; cột Tên món ăn căn trái.
- Tô màu dòng xen kẽ bằng `tbody tr:nth-child(odd)` và `tbody tr:nth-child(even)`; đường kẻ dưới mỗi dòng `border-bottom: 1px solid #E0D6C2`; hover `tbody tr:hover { background-color: #FBEFD5; }` đặt sau hai quy tắc xen kẽ để không làm thay đổi màu mặc định.
- Responsive dưới 600px: chuyển về 1 cột, ảnh căn giữa tối đa 220px.

## Cài đặt

Không cần cài thêm thư viện. Chỉ cần lấy mã nguồn về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex06
```

Có thể cài tiện ích **Live Server** trong VS Code (chuột phải `index.html` → *Open with Live Server*) để chạy trực tiếp.

## Cách chạy

- Cách 1: mở trực tiếp `ex06/index.html` bằng trình duyệt.
- Cách 2: chạy máy chủ tĩnh tại thư mục gốc repo rồi mở địa chỉ bên dưới:

```bash
python -m http.server 8000
```

Mở <http://localhost:8000/ex06/> trên trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
