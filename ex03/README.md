# Bài tập 03 - Vịnh Hạ Long

## Description
Trang bài viết giới thiệu Vịnh Hạ Long (Quảng Ninh) - Di sản thiên nhiên thế giới. Bài tập luyện:
- Bố cục thẻ bài viết căn giữa, nền gradient xanh biển, bo góc và đổ bóng.
- Đoạn sapo nền xanh đậm, chữ trắng, in nghiêng.
- Ảnh `float: right` có văn bản bao quanh; khung dùng `display: flow-root` để ôm trọn ảnh.
- Chữ cái đầu rơi (drop cap) bằng `::first-letter`.
- Responsive bằng media query và hỗ trợ dark mode (`prefers-color-scheme`).
- HTML ngữ nghĩa: `main`, `article`, `header`, `footer`; ảnh có `alt`, `width`, `height`.

## Cấu trúc thư mục
```
ex03/
├── css/
│   └── style.css
├── images/
│   └── vinh-ha-long.jpg
├── index.html
├── .gitignore
└── README.md
```

## Installation
Không cần cài đặt. Tải hoặc clone repository:
```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex03
```

## Usage
1. Mở tệp `ex03/index.html` bằng trình duyệt bất kỳ.
2. Hoặc dùng **Live Server** trong VS Code: chuột phải vào `index.html` → *Open with Live Server*.

Ví dụ đoạn CSS tạo chữ cái đầu rơi:
```css
.body-text::first-letter {
    float: left;
    font-size: 3rem;
    font-weight: bold;
}
```

## Công nghệ
- HTML5
- CSS3 (biến CSS, float, gradient, media query)

## Author/Contact
- Họ tên: Mai Thị Quyên
- MSSV: 2551271207
- GitHub: [zaannoot](https://github.com/zaannoot)

