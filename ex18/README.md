# Bài 18: Bài viết “Bông điên điển” &amp; Danh sách ẩm thực 2 cột

## Mô tả

1. Dựng tiêu đề bài viết “Bông điên điển” kèm dòng phụ “Món ngon mùa nước nổi” màu cam trong thẻ `<header>`.
2. Chia bố cục nội dung thành 2 cột bằng CSS Grid (`2fr 1fr`) bên trong `<main>`/`<article>`: cột trái là bài viết, cột phải là ảnh minh họa (khai báo sẵn kích thước 180×133).
3. Tạo chữ cái đầu dòng (drop cap) “M” lớn, màu cam, cho đoạn văn đầu tiên.
4. Trình bày danh sách 7 món ăn miền Nam trong khung `<aside>` viền xanh, chia 2 cột bằng `columns: 2`.
5. Giới hạn chiều rộng nội dung (`max-width: 1030px`, căn giữa) để bài viết không bị kéo giãn trên màn hình rộng; hỗ trợ chế độ tối theo hệ điều hành.

## Cấu trúc thư mục

```
ex18/
├── .gitignore
├── README.md
├── index.html
├── package.json
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- **HTML ngữ nghĩa**: `<header class="article-header">` cho tiêu đề; `<main class="content">` bọc `<article class="article-body">` (bài viết + ảnh) và `<aside class="sidebar">` (hộp chuyên đề).
- **CSS Grid 2 cột**: `.article-body` dùng `display: grid; grid-template-columns: 2fr 1fr; gap: 24px`, tự chuyển về 1 cột trên màn hình nhỏ bằng `@media (max-width: 620px)`.
- **Drop cap**: `.article-body p:first-of-type::first-letter` kết hợp `float: left` (cỡ chữ `3rem`, màu `var(--accent)`).
- **Canh đều hai bên**: `text-align: justify` cho đoạn văn.
- **Danh sách 2 cột**: `columns: 2; column-gap: 16px` trên thẻ `<ul>` trong `.sidebar`, về 1 cột trên màn hình nhỏ.
- **Biến CSS & chế độ tối**: toàn bộ màu sắc, bán kính góc và chiều rộng tối đa nằm trong `:root` (`--page-bg`, `--text`, `--accent`, `--sidebar-bg`, `--sidebar-border`, `--radius`, `--page-max-width`); `@media (prefers-color-scheme: dark)` ghi đè bảng màu tối.
- **Ảnh có kích thước**: `<img ... width="180" height="133">` kết hợp `height: auto` giúp trình duyệt giữ chỗ trước khi ảnh tải xong mà không làm biến dạng ảnh.
- **Giới hạn chiều rộng**: `body { box-sizing: border-box; max-width: var(--page-max-width); margin: 0 auto; }` giữ dòng chữ dễ đọc trên màn hình lớn.
- **Đặt tên lớp tiếng Anh**: `article-header`, `content`, `article-body`, `article-text`, `article-image`, `sidebar`.

## Trích đoạn mã

```css
.article-body {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 24px;
}

.article-body p:first-of-type::first-letter {
    float: left;
    margin: -4px 6px 0 0;
    font-size: 3rem;
    line-height: 1;
    color: var(--accent);
}

.sidebar ul {
    margin: 0;
    padding-left: 15px;
    columns: 2;
    column-gap: 16px;
}
```

## Cách chạy

### Cài đặt

Không cần cài đặt thư viện. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex18
```

### Chạy ứng dụng

Mở trực tiếp `ex18/index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Có thể dùng `npm start` (chạy `npx serve .`) hoặc extension **Live Server** của VS Code.

## Tác giả

Mai Thị Quyên - msv 2551271207
