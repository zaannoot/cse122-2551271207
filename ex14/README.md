# Bài 14: Trang chuyên đề "6 kỳ quan thiên nhiên Việt Nam" (JavaScript + CSS Grid)

## Mô tả

Trang `ex14/index.html` giới thiệu 6 kỳ quan thiên nhiên Việt Nam dưới dạng lưới thẻ (card) 3 cột:

1. Tiêu đề trang "6 kỳ quan thiên nhiên Việt Nam" trên nền xanh lá đậm `#2E7D32`, chữ vàng `#FFEB3B` căn giữa.
2. Đoạn giới thiệu in nghiêng màu xanh đậm `#1b5e20`, có đường kẻ dưới.
3. Lưới 3 cột gồm 6 thẻ: mỗi thẻ có ảnh minh họa (cao 150px, `object-fit: cover`), tiêu đề đánh số thứ tự và mô tả ngắn.

Danh sách kỳ quan (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha) được khai báo trong mảng đối tượng JavaScript và tự động sinh ra DOM, không viết cứng từng thẻ trong HTML.

## Cấu trúc thư mục

```
ex14/
├── README.md
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- Mảng đối tượng `danhSachKyQuan` gồm `ten`, `anh`, `moTa` cho 6 kỳ quan.
- `document.createElement` + `appendChild` dựng từng thẻ `<article class="the">` (ảnh + khối `.noi-dung` chứa `h3` đánh số thứ tự và `p` mô tả) rồi gắn vào `#luoi-ky-quan`.
- CSS Grid: `.luoi-ky-quan` dùng `grid-template-columns: repeat(3, 1fr)` với `gap: 18px`, padding `20px 24px`.
- Header: nền `#2E7D32`, `h1` 24px màu `#FFEB3B`; đoạn `.dan-nhap` in nghiêng màu `#1b5e20`, viền dưới `1px solid #e0e6df`.
- Thẻ `.the`: viền `1px solid #e0e6df`, bo góc 8px, `overflow: hidden`; ảnh cao 150px, `object-fit: cover`, viền dưới `3px solid #2E7D32`; tiêu đề 16px `#1b5e20`; mô tả 13px, `line-height: 22px`, màu `#222222`.
- Responsive: dưới 820px lưới còn 2 cột, dưới 520px còn 1 cột.

## Cách chạy

Không cần cài đặt. Mở `ex14/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
