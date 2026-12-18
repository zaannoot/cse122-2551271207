# Bài 04: Trang giới thiệu thành phố Đà Nẵng

## Mô tả

Trang `ex04/index.html` giới thiệu Đà Nẵng – Thành phố đáng sống theo bố cục trong đề:

1. Tiêu đề 2 dòng trong `<header>`: "ĐÀ NẴNG" và dòng nhỏ hơn "THÀNH PHỐ ĐÁNG SỐNG", in hoa bằng `text-transform: uppercase`, màu xanh `#1565C0`, căn giữa; dòng 2 nằm trong thẻ `<span>` đặt `display: block` và cỡ `0.7em`.
2. Ảnh banner ngang `images/da-nang.jpg` hiển thị toàn chiều rộng bài viết, giới hạn chiều cao `280px`, `object-fit: cover`, bo góc `8px`; có `width`/`height` gốc (1280×853) và hiệu ứng phóng to nhẹ khi rê chuột (`transform: scale(1.03)`).
3. Hai đoạn văn có chữ cái đầu rơi (Drop Cap) màu đỏ `#C62828` cỡ `3rem` in đậm; các cụm từ **Bà Nà Hills**, **bán đảo Sơn Trà** được in đậm bằng thẻ `<strong>`.
4. Thanh tiêu đề phụ dùng thẻ `<h2>` nền xanh `#1565C0`, chữ trắng căn lề phải: "Cầu Rồng – biểu tượng sông Hàn".
5. Trang có `@media (max-width: 600px)` thu gọn tiêu đề, drop cap và chiều cao ảnh banner trên màn hình di động; `<footer>` ghi thông tin tác giả.

## Cấu trúc thư mục

```
ex04/
├── README.md
├── .gitignore
├── index.html
├── css/
│   └── style.css
└── images/
    ├── da-nang.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- HTML5 ngữ nghĩa: `<main>` bao ngoài `<article class="post">`, bên trong gồm `<header>` chứa `<h1>`, `<img class="banner">`, `<p>`, `<h2 class="subtitle">` và `<footer>`; tên class đặt bằng tiếng Anh.
- Tiêu đề 2 dòng: `<span>` bên trong `<h1>` có `display: block` và `font-size: 0.7em`, toàn bộ tiêu đề `text-transform: uppercase`, màu `var(--primary)`.
- Ảnh banner: `width: 100%`, `max-height: 280px`, `object-fit: cover`, `border-radius: 8px`, `margin: 16px 0`; dùng `transition` + `transform` khi hover.
- Drop Cap bằng `p::first-letter`: `float: left`, `font-size: 3rem`, `font-weight: bold`, màu `var(--accent)`, `line-height: 0.85`, `padding: 0.1rem 0.35rem 0 0`.
- Thanh tiêu đề phụ `<h2 class="subtitle">`: dải băng nền `var(--primary)`, chữ trắng `#ffffff`, `text-align: right`, `font-size: 18px`, `font-weight: 400`.
- Biến CSS trong `:root` giúp quản lý tập trung màu chủ đạo `#1565C0` và màu drop cap `#C62828`.
- Responsive: `@media (max-width: 600px)` giảm tiêu đề còn `20px`, drop cap còn `2.25rem`, banner còn `max-height: 180px`.
- Nội dung bài viết giới hạn `max-width: 820px` căn giữa, font Times New Roman 18px, giãn dòng 1.65.

### Ví dụ CSS Drop Cap

```css
.post > p::first-letter {
  float: left;
  font-size: 3rem;
  font-weight: bold;
  color: var(--accent);
  line-height: 0.85;
  padding: 0.1rem 0.35rem 0 0;
}
```

### Ví dụ hiệu ứng transform cho ảnh banner

```css
.banner {
  transition: transform 0.4s ease;
}

.banner:hover {
  transform: scale(1.03);
}
```

## Cách chạy

Mở trực tiếp `ex04/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh tại thư mục gốc repo:

```bash
python -m http.server 8000
```

Sau đó mở địa chỉ: <http://localhost:8000/ex04/>

## Tác giả

Mai Thị Quyên - msv 2551271207
