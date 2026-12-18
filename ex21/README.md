# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Mô tả

Trang cổng thông tin chia giao diện thành **4 vùng rõ rệt** bằng CSS Grid Areas, thay thế hoàn toàn cách bố cục bằng `<frameset>` đã lỗi thời:

- **Vùng Banner** (`grid-area: banner`, kéo dài suốt 3 cột): nền đỏ `#C62828` kết hợp ảnh nền `images/Nen_banner.jpg`, bên trái là logo `images/LogoTT.gif`, bên cạnh là tiêu đề "Hệ thống bài tập Lập trình Web".
- **Vùng Menu dọc bên trái** (`grid-area: menu`, rộng `200px`): nền chuyển sắc `#C62828 → #8E0000`, gồm 4 liên kết: Ngôn ngữ HTML, Ngôn ngữ JavaScript, Các đối tượng trong JavaScript, CSS và bố cục hiện đại.
- **Vùng Nội dung chính** (`grid-area: main`): tiêu đề "Bài tập HTML cơ bản", hộp vàng `#FFE082` liệt kê 3 chủ đề (Đảo chuỗi, Phân tích chuỗi, Tìm và thay thế) và khung viền mảnh chứa nội dung "Thiết kế trang web có nội dung như sau:" cùng lời chào Trung Tâm Tin học – ĐH KHTN.
- **Vùng Quảng cáo** (`grid-area: qc`, cột phải rộng `160px`): 2 ảnh `images/Qcao01.gif` và `images/Qcao02.gif` kèm chú thích "Quảng cáo 1", "Quảng cáo 2".

Bản đồ vùng được khai báo bằng `grid-template-areas: "banner banner banner" "menu main qc"`. Trên thiết bị di động (`≤ 768px`), `@media` gộp toàn bộ bố cục về **1 cột** theo thứ tự banner → menu → nội dung → quảng cáo.

## Cấu trúc thư mục

```
ex21/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── LogoTT.gif
│   ├── Nen_banner.jpg
│   ├── Qcao01.gif
│   ├── Qcao02.gif
│   └── demo.png
├── .gitignore
├── package.json
└── README.md
```

## Ảnh demo

![Giao diện Bài 21 – Cổng thông tin 4 vùng với CSS Grid Areas](images/demo.png)

## Kỹ thuật chính

- **CSS Grid Areas**: `.layout` dùng `display: grid` với `grid-template-columns: 200px minmax(0, 1fr) 160px`, `grid-template-rows: 75px minmax(0, 1fr)`, `min-height: 100vh` và `grid-template-areas: "banner banner banner" "menu main qc"`; 4 vùng gán `grid-area: banner`, `grid-area: menu`, `grid-area: main`, `grid-area: qc`.
- **Không dùng `<frameset>`/`<table>`**: toàn bộ bố cục bằng CSS Grid hiện đại, đúng chuẩn HTML5.
- **Banner**: `background-color: #C62828` kết hợp `background-image: url("../images/Nen_banner.jpg")` (căn phải, `auto 100%`, không lặp), logo 52×52 bên trái và tiêu đề 22px in đậm bên cạnh.
- **Menu chuyển sắc**: `linear-gradient(180deg, #C62828 0%, #8E0000 100%)`, 4 liên kết trắng 14px, phân cách bằng `rgba(255, 255, 255, 0.2)`; có `:hover` và `:focus-visible`.
- **Ảnh khai báo kích thước**: cả 3 ảnh đều có `width`/`height` theo kích thước gốc (96×96, 130×180, 136×210) kèm `height: auto` để giữ đúng tỉ lệ, tránh nhảy bố cục (CLS).
- **CSS Variables**: mọi màu sắc, bo góc, kích thước cột đặt trong `:root`, không còn mã màu rời rạc bên ngoài.
- **Chế độ tối**: `@media (prefers-color-scheme: dark)` ghi đè các biến màu trung tính (nền, chữ, hộp vàng, viền khung, thẻ quảng cáo).
- **Responsive**: `@media (max-width: 768px)` gộp về 1 cột (`grid-template-columns: 1fr`), ẩn ảnh nền banner, menu và nội dung trải hết chiều ngang, 2 thẻ quảng cáo xếp cạnh nhau.
- **HTML semantic & accessibility**: `<header>`, `<nav aria-label>`, `<main>`, `<aside aria-label>` bao đúng 4 vùng; cấu trúc heading `h1` → `h2`-level không nhảy bậc; thẻ `<figure>`/`<figcaption>` cho quảng cáo.
- **Quy ước đặt tên**: lớp CSS đặt bằng tiếng Anh, chữ thường (`layout`, `banner`, `banner-logo`, `site-title`, `menu`, `main`, `topic-list`, `content-box`, `center-text`, `qc`, `ad`).

## Trích đoạn mã

```css
.layout {
    display: grid;
    grid-template-columns: var(--menu-width) minmax(0, 1fr) var(--ads-width);
    grid-template-rows: var(--banner-height) minmax(0, 1fr);
    grid-template-areas:
        "banner banner banner"
        "menu main qc";
    min-height: 100vh;
}

.banner {
    grid-area: banner;
    background-color: var(--banner-bg);
    background-image: url("../images/Nen_banner.jpg");
    background-repeat: no-repeat;
    background-position: right center;
    background-size: auto 100%;
}

.menu {
    grid-area: menu;
    background: linear-gradient(180deg, var(--menu-top) 0%, var(--menu-bottom) 100%);
}
```

```css
@media (max-width: 768px) {
    .layout {
        grid-template-columns: 1fr;
        grid-template-rows: auto;
        grid-template-areas:
            "banner"
            "menu"
            "main"
            "qc";
    }
}
```

## Cách chạy

### Cài đặt

Clone repository về máy và di chuyển vào thư mục bài 21:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex21
```

### Chạy ứng dụng

Không cần cài thêm thư viện — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox). Chọn một trong các cách sau:

```bash
# Cách 1: dùng Python có sẵn
python -m http.server 8000
# rồi mở http://localhost:8000

# Cách 2: dùng npm (cần Node.js)
npm start        # tương đương: npx serve .

# Cách 3: mở trực tiếp tệp ex21/index.html bằng trình duyệt
# hoặc dùng tiện ích Live Server trong VS Code
```

Thu nhỏ cửa sổ trình duyệt về ≤ 768px để xem bố cục gộp thành 1 cột.

## Tác giả

Mai Thị Quyên - msv 2551271207
