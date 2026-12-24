# Bài 25 – Trang du lịch CSE.TLU Travel (Bootstrap 6 Navbar & Grid)

Trang giới thiệu ba điểm đến Việt Nam, dựng bằng Bootstrap 6.0.0-alpha.2 với navbar responsive, drawer menu cho màn hình nhỏ, khối hero và lưới 12 cột; bổ sung biến CSS, hiệu ứng hover/focus, hỗ trợ chế độ tối tự động, giảm chuyển động và script điều hướng dạng module.

## Description

- Navbar `.navbar.lg:navbar-expand.bg-primary` dùng `data-bs-theme="dark"`, gồm brand **CSE.TLU Travel**, nút thu gọn `.btn-icon.navbar-toggler` và ba liên kết **Trang chủ** (`.active`, `aria-current="page"`), **Điểm đến**, **Liên hệ**.
- Từ 1024px trở lên (container query `lg:navbar-expand`), các liên kết hiển thị ngang trên navbar; dưới 1024px chúng nằm trong `<dialog class="drawer drawer-end">` mở dạng modal với `.drawer-header`, `.btn-close` và `.drawer-body`.
- Khối hero nằm trong `.container.py-7`: thẻ `.p-7.mb-7.bg-white.rounded-5.shadow-sm` chứa `h1.fs-3xl.fw-bold` "Khám phá Việt Nam" và đoạn mô tả `.fg-3.mb-0`.
- Lưới `.row.g-7` gồm ba cột `.md:col-4` (3 cột từ 768px, 1 cột dưới 768px); mỗi cột là `.card.h-100.shadow-sm` có ảnh `.card-img-top`, tiêu đề `h5.card-title`, đoạn `.card-text.fg-3` và nút `.btn-outline.theme-primary.btn-sm.align-self-start`.
- Footer `.bg-black.fg-white.text-center.py-5.mt-7` mang id `lien-he` và dòng "© 2026 CSE.TLU - Bootstrap 6".

## Installation

Không cần cài đặt thêm. Trang nạp Bootstrap 6 qua CDN jsDelivr nên cần kết nối Internet khi mở. Tải repository về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex25
```

## Usage

Mở trực tiếp `ex25/index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục `ex25`:

```bash
python -m http.server 8000
```

Sau đó mở http://localhost:8000. Nếu đã có Node.js/npm có thể dùng:

```bash
npm start
```

Hoặc chuột phải `index.html` → **Open with Live Server** trong VS Code. Nhớ cuộn trang để xem hiệu ứng nổi thẻ, đổi mục điều hướng đang active và thu hẹp cửa sổ dưới 1024px để thử drawer.

## Cấu trúc

```
ex25/
├── index.html              # navbar, drawer, hero, lưới 3 điểm đến, footer
├── css/style.css           # biến CSS, ảnh card, hover/focus, dark mode, reduced motion
├── js/main.js              # module điều hướng: đóng drawer, aria-expanded, scroll spy
├── images/
│   ├── 1-vinh-ha-long.jpg  # ảnh đề cung cấp
│   ├── 3-thac-ban-gioc.jpg # ảnh đề cung cấp
│   ├── 4-fansipan.jpg      # ảnh đề cung cấp
│   ├── favicon.svg         # biểu tượng trang
│   └── demo.png            # ảnh chụp giao diện thật (1280×677)
├── package.json            # lệnh npm start
├── .gitignore              # bỏ qua node_modules, file tạm, IDE
└── README.md
```

## Thông số

| Thành phần | Lớp / thuộc tính | Ý nghĩa |
| --- | --- | --- |
| Navbar | `navbar lg:navbar-expand bg-primary`, `data-bs-theme="dark"` | Nền xanh primary, chữ sáng; navbar inline từ 1024px nhờ container query của Bootstrap 6 |
| Nút menu | `btn-icon navbar-toggler`, `data-bs-toggle="drawer"`, `aria-controls="menu"`, `aria-expanded`, `aria-haspopup="dialog"` | Mở drawer trên màn hình nhỏ; trạng thái mở rộng được đồng bộ bằng JS |
| Drawer | `dialog.drawer.drawer-end#menu`, `.drawer-header`, `.drawer-title`, `.btn-close[data-bs-dismiss="drawer"]`, `.drawer-body` | Bootstrap 6 mở bằng `showModal()`; bấm liên kết hoặc Escape sẽ đóng |
| Liên kết | `nav-link`, `.active`, `aria-current="page"` | Trang chủ active mặc định; `js/main.js` chuyển active theo cuộn/hash |
| Hero | `.container.py-7`, `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, `h1.fs-3xl.fw-bold`, `.fg-3.mb-0` | Padding 24px, bo góc 8px, tiêu đề 40px, nền trắng ở chế độ Sáng |
| Lưới | `.row.g-7`, `.md:col-4` | Gap 24px; 3 cột bằng nhau từ 768px, xếp dọc dưới 768px |
| Card | `.card.h-100.shadow-sm`, `h5.card-title`, `.card-text.fg-3`, `.btn-outline.theme-primary.btn-sm.align-self-start` | Các card cùng chiều cao trong hàng; nút "Xem thêm" mở ảnh gốc ở tab mới |
| Ảnh | `.card-img-top`, `width`, `height`, `alt`, `decoding="async"`, `loading="lazy"` (2 ảnh sau) | Cao 180px, rộng 100%, `object-fit: cover`; ảnh đầu tải ngay, ảnh sau lazy |
| Footer | `.bg-black.fg-white.text-center.py-5.mt-7#lien-he` | Nền đen, chữ trắng, cao 56px, là đích của liên kết Liên hệ |
| Biến CSS | `--card-image-height`, `--motion-duration`, `--card-hover-lift`, `--card-hover-shadow`, `--anchor-scroll-margin`, `--navbar-focus-ring-color` | Gom kích thước ảnh, thời lượng, độ nổi, bóng đổ, khoảng canh dòng và màu vòng focus |
| Tương tác | `.card:hover`, `.card:focus-within` | Nhấc card `translateY(-4px)` và tăng bóng đổ; focus bàn phím cũng kích hoạt |
| Cuộn trang | `scroll-behavior: smooth`, `[id] { scroll-margin-top }` | Cuộn mượt tới `#diem-den`, `#lien-he`; `#trang-chu` đặt trên `<body>` để về đầu trang |
| Focus | `.navbar-brand:focus-visible`, `--bs-focus-ring` | Vòng focus 3px màu trắng nổi bật trên nền navbar xanh |
| Chế độ tối | `@media (prefers-color-scheme: dark)` | Hero đổi sang `--bs-bg-2`, bóng hover tối hơn; token Bootstrap 6 tự chuyển bằng `light-dark()` |
| Giảm chuyển động | `@media (prefers-reduced-motion: reduce)` | Tắt transition, hiệu ứng nổi card và cuộn mượt |
| JavaScript | `js/main.js` (`type="module"`) | Đóng drawer khi chọn mục, đồng bộ `aria-expanded`, cập nhật active/`aria-current`, scroll spy có khóa 800ms và nhận diện cuối trang |

## Trích đoạn mã

```css
.card-img-top {
    height: 180px;
    height: var(--card-image-height);
    width: 100%;
    object-fit: cover;
}

.card {
    transition: transform var(--motion-duration) ease, box-shadow var(--motion-duration) ease;
}

.card:hover,
.card:focus-within {
    transform: translateY(var(--card-hover-lift));
    box-shadow: var(--card-hover-shadow);
}
```

```js
links.forEach((link) => {
    link.addEventListener("click", () => {
        const id = link.getAttribute("href")?.slice(1);
        if (id) {
            manualUntil = Date.now() + 800;
            setActiveLink(id);
        }
        closeMenu();
    });
});
```

## Ảnh demo

![Giao diện Bài 25 – CSE.TLU Travel](images/demo.png)

Ảnh chụp thật 1280×677 ở chế độ Sáng. Chế độ Tối tự bật khi hệ điều hành đặt `prefers-color-scheme: dark`.

## Kiểm tra

Đã kiểm chứng bằng Chrome headless qua CDP ở các độ rộng 320, 375, 480, 600, 767, 768, 800, 900, 1023, 1024, 1100 và 1280px:

- Bootstrap 6 CSS/JS nạp thành công qua CDN (module), không có lỗi console, không có yêu cầu mạng lỗi hay HTTP ≥ 400.
- 3 cột bằng nhau từ 768px, 1 cột xếp dọc dưới 768px; navbar inline từ 1024px, còn lại hiện nút toggler; không tràn ngang ở mọi độ rộng.
- Drawer mở dạng modal đúng vị trí, đóng bằng nút X, Escape hoặc sau khi chọn liên kết; focus trả về nút menu; `aria-expanded` đồng bộ.
- Scroll spy đổi đúng mục active và `aria-current` khi cuộn giữa/cuối/đầu trang; hover và focus-within nhấc card -4px; vòng focus bàn phím hiển thị rõ.
- Chế độ Tối đổi màu nền/chữ đủ tương phản; `prefers-reduced-motion` tắt chuyển động và cuộn mượt.
- Ba ảnh điểm đến, `favicon.svg` và `demo.png` đều tải đủ; ảnh card cao đúng 180px với `object-fit: cover`.

## Ghi chú

- Bootstrap 6.0.0-alpha.2 là bản alpha nên bắt buộc nạp bundle JS bằng `type="module"`; nếu thiếu thuộc tính này nút thu gọn và drawer sẽ không hoạt động.
- Ảnh `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg` giữ nguyên nội dung đề cung cấp, chỉ đặt lại tên tệp cho đúng danh sách bài làm.
- Khi không có Internet, tải `bootstrap.min.css` và `bootstrap.bundle.min.js` về thư mục local rồi thay hai URL CDN trong `index.html`.
- Nút "Xem thêm" mở ảnh gốc của điểm đến ở tab mới kèm `rel="noopener"` và `aria-label` mô tả.

## Tác giả

Mai Thị Quyên - msv 2551271207
