# Bài 18: Bài viết “Bông điên điển” &amp; Danh sách ẩm thực 2 cột

## Mô tả

1. Dựng tiêu đề bài viết “Bông điên điển” kèm dòng phụ “Món ngon mùa nước nổi” màu cam.
2. Chia bố cục nội dung thành 2 cột bằng CSS Grid (`2fr 1fr`): cột trái là bài viết, cột phải là ảnh minh họa.
3. Tạo chữ cái đầu dòng (drop cap) “M” lớn, màu cam, cho đoạn văn đầu tiên.
4. Trình bày danh sách 7 món ăn miền Nam trong khung aside viền xanh, chia 2 cột bằng `columns: 2`.

## Cấu trúc thư mục

```
ex18/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- `display: grid` với `grid-template-columns: 2fr 1fr` và `gap: 24px` để chia bố cục 2 cột, tự chuyển về 1 cột trên màn hình nhỏ bằng `@media (max-width: 620px)`.
- Drop cap bằng `p:first-of-type::first-letter` kết hợp `float: left` (cỡ chữ 3rem, màu #E65100).
- Canh đều hai bên cho đoạn văn: `text-align: justify`.
- Danh sách 2 cột bằng `columns: 2` + `column-gap` trên thẻ `<ul>` trong `<aside>`.

## Cách chạy

Mở trực tiếp file `index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
