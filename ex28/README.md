# Bài 28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Trang “Khám phá điểm đến” dựng bằng Bootstrap 6.0.0-alpha.2: phần trên là Carousel trình chiếu 3 ảnh danh thắng (dựng trên CSS scroll-snap ở v6) có chú thích nổi và hàng điều khiển phủ trên ảnh; phần dưới là Nav Pills chuyển 3 tab nội dung Giới thiệu / Lịch trình / Chi phí.

## Description

- Trang dùng `<body class="bg-1 py-7">`, nội dung trong `.container` giới hạn `max-width: 900px` (khai báo trong `css/style.css`); tiêu đề `<h1 class="page-title text-center fg-primary fw-bold">` “Khám phá điểm đến” căn giữa, chữ xanh đậm, cách carousel 2rem.
- Carousel `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` kèm `data-bs-autoplay="true"`; `.carousel-inner` gồm 3 `.carousel-item` (slide đầu `.active`), mỗi ảnh `img.d-block.w-100` cao **360px**, `object-fit: cover`.
- Chú thích tự dựng (v6 bỏ `.carousel-caption`): mỗi `.carousel-item.position-relative` chứa `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` với `h5` tiêu đề và `p.mb-0` mô tả:
  - Slide 1: `images/1-vinh-ha-long.jpg` — “Vịnh Hạ Long” / “Kỳ quan thiên nhiên thế giới”.
  - Slide 2: `images/2-son-doong.jpg` — “Hang Sơn Đoòng” / “Khám phá lòng đất kỳ vĩ”.
  - Slide 3: `images/3-thac-ban-gioc.jpg` — “Thác Bản Giốc” / “Vẻ đẹp biên cương Việt Nam”.
- Hàng điều khiển `.carousel-overlay-controls` đặt sau `.carousel-inner` trong `#trinh`, gồm: nút lùi `button.btn-icon.btn-subtle.theme-secondary` (`data-bs-target="#trinh"`, `data-bs-slide="prev"`, `span.carousel-icon-prev`, `span.visually-hidden` “Trước”); thanh chỉ mục `.carousel-indicators` với 3 nút `data-bs-slide-to="0/1/2"` (nút đầu `.active`, `aria-current="true"`); nút tiến tương tự với `data-bs-slide="next"`, `span.carousel-icon-next`, chữ ẩn “Tiếp”.
- Khối chuyển tab: `div.d-flex.justify-content-center.mt-9` bọc `ul.nav.nav-pills` (3 `button.nav-link` dùng `data-bs-toggle="tab"`, `data-bs-target="#t1/#t2/#t3"`, `aria-controls`, `aria-selected`, id `tab1/tab2/tab3`) và phần nội dung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` gồm 3 `div.tab-pane` (`#t1` có `.show.active`; v6 tự mờ dần khi hiện nên không cần `.fade`):
  - Giới thiệu: “Hành trình khám phá các danh thắng nổi tiếng Việt Nam với dịch vụ tiêu chuẩn 4 sao.”
  - Lịch trình: “Ngày 1: Hà Nội - Hạ Long. Ngày 2: Quảng Bình - Sơn Đoòng. Ngày 3: Cao Bằng - Bản Giốc.”
  - Chi phí: “Trọn gói 4.900.000đ/người (đã bao gồm vé tham quan, khách sạn và xe đưa đón).”

## Installation

Không cần cài đặt thêm; trang nạp Bootstrap 6 qua CDN jsDelivr nên cần Internet khi mở. Tải repository về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex28
```

## Usage

Mở trực tiếp `ex28/index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục `ex28`:

```bash
python -m http.server 8000
```

Sau đó vào http://localhost:8000. Nếu có Node.js/npm:

```bash
npm start
```

Hoặc **Open with Live Server** trong VS Code. Thử bấm nút trái/phải, các chấm chỉ mục để đổi ảnh, bấm 3 nút “Giới thiệu / Lịch trình / Chi phí” để chuyển tab (dùng phím mũi tên trái/phải khi tab đang được chọn).

## Cấu trúc

```
ex28/
├── index.html              # tiêu đề, carousel, nav pills và tab content
├── css/style.css           # container 900px, ảnh carousel 360px cover, biến CSS, focus, dark, reduced motion
├── images/
│   ├── 1-vinh-ha-long.jpg  # ảnh đề cung cấp
│   ├── 2-son-doong.jpg     # ảnh đề cung cấp
│   ├── 3-thac-ban-gioc.jpg # ảnh đề cung cấp
│   ├── favicon.svg         # biểu tượng trang
│   ├── demo.png            # ảnh chụp giao diện thật 1280×665 (tab Giới thiệu)
│   └── demo-tab.png        # ảnh chụp khi chuyển sang tab Lịch trình
├── package.json            # lệnh npm start
├── .gitignore              # bỏ qua node_modules, file tạm, IDE
└── README.md
```

## Thông số

| Thành phần | Lớp / thuộc tính | Ý nghĩa |
| --- | --- | --- |
| Khung trang | `body.bg-1.py-7`, `.container` | Nền xám nhạt; container giới hạn 900px căn giữa |
| Tiêu đề | `h1.page-title.text-center.fg-primary.fw-bold` | 40px đậm, xanh primary, căn giữa; `.page-title { margin-bottom: 2rem }` khớp mock |
| Carousel | `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` | Bo góc 8px, cắt tràn, đổ bóng; `.carousel-inner` cuộn ngang scroll-snap `x mandatory` |
| Ảnh slide | `img.d-block.w-100`, `width`, `height`, `alt`, `decoding="async"` | Cao 360px, `object-fit: cover`; 3 ảnh đề cung cấp |
| Chú thích | `.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` | Hộp đen mờ 50%, chữ trắng, căn giữa đáy ảnh, cách đáy 3rem; gồm `h5` + `p.mb-0` |
| Nút điều hướng | `button.btn-icon.btn-subtle.theme-secondary[data-bs-target="#trinh"]`, `data-bs-slide="prev/next"`, `.carousel-icon-prev/next`, `.visually-hidden` “Trước”/“Tiếp” | Nút bo tròn phủ 2 bên, icon bằng mask SVG của Bootstrap 6, chữ ẩn cho trình đọc màn hình |
| Chỉ mục | `.carousel-indicators` với 3 nút `data-bs-slide-to="0/1/2"` | Chấm 12px, chấm đang chọn giãn 30px; `aria-current="true"` ở nút đầu; có thanh tiến trình khi autoplay |
| Autoplay | `data-bs-autoplay="true"` (v6 thay `data-bs-ride`) | Tự chạy 5s/lần, tạm dừng khi hover/bấm; bấm nút sẽ dừng tự động |
| Nav pills | `div.d-flex.justify-content-center.mt-9`, `ul.nav.nav-pills` | Căn giữa dưới carousel, cách 2rem; pill nền xám bo tròn 48px, pill active nền xanh chữ trắng |
| Nút tab | `button.nav-link[data-bs-toggle="tab"][data-bs-target="#t1/#t2/#t3"]`, `role="tab"`, `aria-selected`, `aria-controls` | Chuyển tab không tải lại trang; hỗ trợ phím mũi tên trái/phải |
| Khung nội dung | `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` | Nền trắng, viền, padding 24px, cách pills 1rem, bo góc 8px, bóng nhẹ |
| Tab pane | `div.tab-pane` (`#t1` thêm `show active`), `role="tabpanel"`, `tabindex="0"` | Bootstrap 6 tự mờ dần khi hiện; chỉ pane active hiển thị |
| Biến CSS | `--container-max-width`, `--slide-image-height`, `--title-gap`, `--motion-duration`, `--indicator-focus-ring`, `--carousel-focus-ring` | Gom kích thước container/ảnh, khoảng cách tiêu đề, thời lượng và màu vòng focus |
| Chế độ tối | `@media (prefers-color-scheme: dark)` | Giữ chấm chỉ mục trắng và nút điều hướng nền tối chữ sáng; token Bootstrap 6 tự đổi nền/chữ |
| Giảm chuyển động | `@media (prefers-reduced-motion: reduce)` + module cuối trang | Tắt cuộn mượt của carousel, tắt transition nút, pill và hiệu ứng phóng nhẹ; tự tắt autoplay khi mở trang |

## Trích đoạn mã

```html
<div id="trinh" class="carousel carousel-overlay slide rounded overflow-hidden shadow" data-bs-autoplay="true" aria-label="Trình chiếu ảnh danh thắng">
    <div class="carousel-inner">
        <div class="carousel-item active position-relative">
            <img src="images/1-vinh-ha-long.jpg" class="d-block w-100" alt="Bãi biển Vịnh Hạ Long với hàng dừa" width="1280" height="855" decoding="async">
            <div class="position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50 fg-white text-center rounded px-7 py-3">
                <h5>Vịnh Hạ Long</h5>
                <p class="mb-0">Kỳ quan thiên nhiên thế giới</p>
            </div>
        </div>
    </div>
    <div class="carousel-overlay-controls">
        <button type="button" class="btn-icon btn-subtle theme-secondary" data-bs-target="#trinh" data-bs-slide="prev">
            <span class="carousel-icon-prev" aria-hidden="true"></span>
            <span class="visually-hidden">Trước</span>
        </button>
        <div class="carousel-indicators">
            <button type="button" data-bs-target="#trinh" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Ảnh 1: Vịnh Hạ Long"></button>
        </div>
        <button type="button" class="btn-icon btn-subtle theme-secondary" data-bs-target="#trinh" data-bs-slide="next">
            <span class="carousel-icon-next" aria-hidden="true"></span>
            <span class="visually-hidden">Tiếp</span>
        </button>
    </div>
</div>
```

## Ảnh demo

![Giao diện Bài 28 – Carousel và tab Giới thiệu](images/demo.png)

![Chuyển sang tab Lịch trình](images/demo-tab.png)

Hai ảnh chụp thật 1280×665 ở chế độ Sáng, đúng tỉ lệ mock 1280px trong đề (mock gốc 1920×996 là bản phóng 1.5×).

## Kiểm tra

Đã kiểm chứng bằng Chrome headless qua CDP:

- Bố cục 1280px khớp mock: container 900px căn giữa, tiêu đề 40px cách carousel 32px, carousel rộng 876px cao 360px bo góc, ảnh 360px `object-fit: cover`, chú thích đen mờ 50% đúng giữa đáy, nút điều hướng 2 bên, 3 chấm chỉ mục (chấm active giãn), pills căn giữa cách carousel 32px, khung tab rộng 876px.
- Carousel đổi slide đúng khi bấm Tiếp/Trước/chấm chỉ mục, tự chạy khi mở trang (sau ~6 giây sang slide 2), bấm nút thì dừng tự động; slide active và chấm active luôn khớp nhau.
- Bấm 3 nút pill đổi đúng pane hiển thị (chỉ pane active `display: block`, `aria-selected` cập nhật); nội dung 3 tab đúng nguyên văn đề.
- Responsive 320–1280px không tràn ngang, ảnh carousel vẫn 360px cover; chế độ Tối giữ chấm/nút dễ thấy; `prefers-reduced-motion` tắt cuộn mượt và chuyển động; 0 lỗi console/mạng.

## Ghi chú

- Đề cập nhật ngày 10/12/2026 sang Bootstrap 6.0.0-alpha.2: không còn `.carousel-caption`, `data-bs-ride`; carousel dựng trên CSS scroll-snap; nav pills/tabs dùng `data-bs-toggle="tab"`; `.tab-pane` tự mờ dần không cần `.fade`.
- Bootstrap 6 chỉ có JS dạng module nên bundle được nạp bằng `type="module"` trong `<head>`. Một module nhỏ cuối trang tự bỏ `data-bs-autoplay` khi hệ điều hành bật `prefers-reduced-motion` để trình chiếu không tự chạy.
- Trang không dùng ảnh ngoài; favicon là SVG trong `images/`. Hai ảnh `demo.png`, `demo-tab.png` chỉ phục vụ README/minh họa.
- Khi không có Internet, tải `bootstrap.min.css` và `bootstrap.bundle.min.js` về thư mục local rồi thay hai URL CDN trong `index.html`.

## Tác giả

Mai Thị Quyên - msv 2551271207
