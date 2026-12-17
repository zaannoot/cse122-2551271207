# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Mô tả

Trang `ex06/index.html` trình bày bảng danh sách 8 món ngon Hà Nội theo bố cục trong đề:

1. Nền trang màu kem ấm `#FAF3E0`, tiêu đề "Các món ngon Hà Nội" màu cam đậm `#E65100`, cỡ 26px, in đậm, căn giữa.
2. Bố cục 2 cột bằng CSS Grid (`220px 1fr`, `gap: 24px`): cột trái là ảnh minh họa `images/Bat.gif`, cột phải là bảng dữ liệu.
3. Bảng 2 cột gồm 8 món: Bánh cuốn Thanh Trì, Xôi Hà Nội, Chả cá Lã Vọng, Cháo Cóc, Bánh Gai Ninh Giang, Bún Thang Hà Nội, Canh Lằng, Vịt quay Lạng Sơn.
4. Hàng tiêu đề `<thead>` nền cam `#E65100`, chữ trắng in đậm; cột STT rộng 60px căn giữa, cột Tên món ăn căn trái.
5. Các dòng `<tbody>` tô nền xen kẽ: dòng lẻ trắng `#FFFFFF`, dòng chẵn kem nhạt `#FDF8EF`, ngăn cách bằng đường kẻ ngang mảnh màu `#E0D6C2`.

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

- HTML5 ngữ nghĩa cho bảng dữ liệu: `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`.
- Toàn trang dùng font `"Times New Roman", Times, serif`; tiêu đề 26px in đậm màu `#E65100`.
- CSS Grid cho bố cục 2 cột: `display: grid; grid-template-columns: 220px 1fr; gap: 24px;`, căn các cột lên đầu bằng `align-items: start`.
- Bảng gộp viền `border-collapse: collapse`, nền trắng, đổ bóng `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08)`.
- Hàng tiêu đề `thead th`: nền `#E65100`, chữ trắng in đậm, `padding: 9px 12px`.
- Cột STT (`th:first-child, td:first-child`): rộng `60px`, `text-align: center`; cột Tên món ăn căn trái.
- Tô màu dòng xen kẽ bằng `tbody tr:nth-child(odd)` (`#FFFFFF`) và `tbody tr:nth-child(even)` (`#FDF8EF`); đường kẻ dưới mỗi dòng `border-bottom: 1px solid #E0D6C2`.
- Responsive dưới 600px: chuyển về 1 cột, ảnh căn giữa tối đa 220px.

## Cách chạy

Không cần cài đặt. Mở `ex06/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
