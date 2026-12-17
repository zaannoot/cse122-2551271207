# Bài 04: Trang giới thiệu thành phố Đà Nẵng

## Mô tả

Trang `ex04/index.html` giới thiệu Đà Nẵng – Thành phố đáng sống theo bố cục trong đề:

1. Tiêu đề 2 dòng: "ĐÀ NẴNG" và dòng nhỏ hơn "THÀNH PHỐ ĐÁNG SỐNG", in hoa bằng `text-transform: uppercase`, màu xanh `#1565C0`, căn giữa; dòng 2 nằm trong thẻ `<span>` đặt `display: block` và cỡ `0.7em`.
2. Ảnh banner ngang `images/da-nang.jpg` hiển thị toàn chiều rộng bài viết, giới hạn chiều cao `280px`, `object-fit: cover`, bo góc `8px`.
3. Hai đoạn văn có chữ cái đầu rơi (Drop Cap) màu đỏ `#C62828` cỡ `3rem` in đậm; các cụm từ **Bà Nà Hills**, **bán đảo Sơn Trà** được in đậm bằng thẻ `<strong>`.
4. Thanh tiêu đề phụ nền xanh `#1565C0`, chữ trắng căn lề phải: "Cầu Rồng – biểu tượng sông Hàn".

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

- HTML5 ngữ nghĩa: `<article>`, `<h1>` kết hợp `<span>`, `<img>`, `<p>`, `<strong>`.
- Tiêu đề 2 dòng: `<span>` bên trong `<h1>` có `display: block` và `font-size: 0.7em`, toàn bộ tiêu đề `text-transform: uppercase`, màu `#1565C0`.
- Ảnh banner: `width: 100%`, `max-height: 280px`, `object-fit: cover`, `border-radius: 8px`, `margin: 16px 0`.
- Drop Cap bằng `p::first-letter`: `float: left`, `font-size: 3rem`, `font-weight: bold`, màu `#C62828`, `line-height: 0.85`, `padding: 0.1rem 0.35rem 0 0`.
- Thanh tiêu đề phụ: dải băng nền `#1565C0`, chữ trắng `#ffffff`, `text-align: right`.
- Nội dung bài viết giới hạn `max-width: 820px` căn giữa, font Times New Roman 18px, giãn dòng 1.65.

## Cách chạy

Không cần cài đặt. Mở `ex04/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
