# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## Mô tả

1. Dựng trang giới thiệu Mũi Né với bố cục 2 cột: ảnh đồi cát bên trái (cột 300px), nội dung chữ bên phải, đặt trong khung trang tối đa 960px căn giữa.
2. Ảnh `images/muine.jpg` khai báo kích thước gốc 500×325, bo góc 8px và có bóng đổ (box-shadow).
3. Tiêu đề “Mũi Né – Huyền bí và quyến rũ” màu vàng đồng `#C9A227`, cỡ 28px, có bóng đổ nổi khối bằng text-shadow.
4. Khung nội dung viền nét đứt màu cam `2px dashed #E07B00`, bo góc 8px, chứa 2 đoạn văn canh đều; các từ khóa địa danh (Phan Thiết, Hòn Rơm) được tô đậm màu đỏ.
5. Hỗ trợ chế độ tối theo hệ điều hành.

## Cấu trúc thư mục

```
ex19/
├── .gitignore
├── README.md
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

- **Đặt tên lớp tiếng Anh**: `page`, `layout`, `image`, `article-text`, `content-box`, `keyword`.
- **Bố cục 2 cột**: `.layout` dùng CSS Grid `grid-template-columns: 300px 1fr; gap: 24px; align-items: start`, cột ảnh luôn giữ 300px; màn hình nhỏ (≤640px) tự chuyển về 1 cột.
- **Giới hạn chiều rộng**: `.page { max-width: var(--page-max-width); margin: 0 auto; }` (960px) giữ nội dung không bị kéo giãn trên màn hình lớn.
- **Ảnh có kích thước**: `<img ... width="500" height="325">` kết hợp `height: auto` giữ đúng tỉ lệ ảnh và tránh nhảy bố cục khi tải.
- **Tiêu đề nổi khối**: `text-shadow` hai lớp (biến `--title-shadow`) cho tiêu đề vàng đồng.
- **Khung nét đứt**: `border: 2px dashed var(--frame-border)` + `border-radius: var(--radius)`.
- **Từ khóa địa danh**: `<strong class="keyword">` màu `var(--keyword)` (`#C62828`).
- **Ảnh bo góc và đổ bóng**: `border-radius` + `box-shadow: var(--image-shadow)`.
- **Biến CSS & chế độ tối**: các màu, bóng đổ, bo góc, chiều rộng trang nằm trong `:root`; `@media (prefers-color-scheme: dark)` ghi đè bảng màu tối.

## Trích đoạn mã

```css
.layout {
    display: grid;
    grid-template-columns: 300px 1fr;
    gap: 24px;
    align-items: start;
}

.content-box {
    border: 2px dashed var(--frame-border);
    border-radius: var(--radius);
    padding: 17px 20px 19px;
}

.keyword {
    font-weight: 700;
    color: var(--keyword);
}
```

## Cách chạy

### Cài đặt

Không cần cài đặt thư viện. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex19
```

### Chạy ứng dụng

Mở trực tiếp `ex19/index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Có thể dùng thêm extension **Live Server** của VS Code.

## Tác giả

Mai Thị Quyên - msv 2551271207
