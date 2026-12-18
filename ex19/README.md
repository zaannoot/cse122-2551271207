# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Mô tả

1. Dựng trang giới thiệu Mũi Né với bố cục 2 cột: ảnh đồi cát bên trái (cột 300px), nội dung chữ bên phải.
2. Ảnh `images/muine.jpg` bo góc 8px và có bóng đổ (box-shadow).
3. Tiêu đề “Mũi Né – Huyền bí và quyến rũ” màu vàng đồng `#C9A227`, cỡ 28px, có bóng đổ nổi khối bằng text-shadow.
4. Khung nội dung viền nét đứt màu cam `2px dashed #E07B00`, bo góc 8px, chứa 2 đoạn văn canh đều; các từ khóa địa danh (Phan Thiết, Hòn Rơm) được tô đậm màu đỏ.

## Cấu trúc thư mục

```
ex19/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- CSS Grid chia 2 cột `300px 1fr`, ảnh luôn giữ đúng 300px; màn hình nhỏ (≤640px) tự chuyển về 1 cột.
- `text-shadow` hai lớp tạo hiệu ứng nổi khối cho tiêu đề vàng đồng.
- `border: 2px dashed #E07B00` + `border-radius: 8px` cho khung nội dung.
- Từ khóa địa danh bọc trong `<strong class="tu-khoa">` với màu `#C62828`.
- Ảnh bo góc và đổ bóng bằng `border-radius` + `box-shadow`.

## Cách chạy

Mở trực tiếp file `index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
