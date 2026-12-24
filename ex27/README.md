# Bài 27 – Trang sản phẩm du lịch với Card, Modal & Accordion (Bootstrap 6)

Trang “Danh lam thắng cảnh” dựng bằng Bootstrap 6.0.0-alpha.2: lưới ba thẻ Card có ảnh cover, Accordion dựng trên `<details name="ac">` loại trừ lẫn nhau không cần JavaScript, và hộp thoại Dialog gốc của trình duyệt (`<dialog class="dialog">`) được Bootstrap 6 điều khiển để hiển thị lịch trình, giá vé theo địa danh.

## Description

- Trang dùng `<body class="bg-1 py-7">`, nội dung trong `.container`; tiêu đề `<h2 class="page-title text-center fg-danger">` “Danh lam thắng cảnh” căn giữa, chữ đỏ.
- Lưới `.row.g-7` (khoảng cách 1.5rem) gồm ba cột `sm:col-6 lg:col-4`: 1 cột trên điện thoại, 2 cột từ 576px, 3 cột từ 1024px.
- Mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` cao **175px**, `object-fit: cover`; phần thân `.card-body` gồm `h5.card-title`, `p.card-text.fg-3` và nút `button.btn-solid.theme-danger.mt-auto.w-100` “Chi tiết”.
- Nút “Chi tiết” mang `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info` chứa tên địa danh và thông tin lịch trình, giá vé.
- Ba địa danh: **Hang Sơn Đoòng** (`images/2-son-doong.jpg`), **Đồng bằng sông Cửu Long** (`images/5-mekong.jpg`), **Động Phong Nha** (`images/6-phong-nha.jpg`).
- Khối FAQ `div.accordion.theme-primary#ac.mt-7.shadow-sm` gồm hai `<details class="accordion-item" name="ac">`; mục “Kinh nghiệm du lịch” mở sẵn (`open`), mục “Chi phí dự kiến” đóng; mỗi mục có `summary.accordion-header` kèm `svg.accordion-icon` và `div.accordion-body`. Cùng `name="ac"` nên mở mục này thì mục kia tự đóng.
- Hộp thoại `<dialog class="dialog" id="md" aria-labelledby="mdTitle">` gồm `.dialog-header` (`h5.dialog-title#mdTitle` + nút `.btn-close`), `.dialog-body#mdBody` và `.dialog-footer` với nút `button.btn-solid.theme-secondary[data-bs-dismiss="dialog"]` “Đóng”.
- Script `<script type="module">` cuối trang lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget` (nút “Chi tiết” vừa bấm) để gán `data-title`/`data-info` vào `#mdTitle` và `#mdBody` bằng `textContent`.

## Installation

Không cần cài đặt thêm; trang nạp Bootstrap 6 qua CDN jsDelivr nên cần Internet khi mở. Tải repository:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex27
```

## Usage

Mở trực tiếp `ex27/index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục `ex27`:

```bash
python -m http.server 8000
```

Sau đó vào http://localhost:8000. Nếu có Node.js/npm:

```bash
npm start
```

Hoặc **Open with Live Server** trong VS Code. Bấm “Chi tiết” ở mỗi thẻ để xem hộp thoại cập nhật theo địa danh; bấm “Đóng”, nút X hoặc phím Esc để đóng; bấm hai mục trong khối “Câu hỏi thường gặp” để thấy chúng tự loại trừ nhau.

## Cấu trúc

```
ex27/
├── index.html              # tiêu đề, lưới 3 card, accordion, dialog và script module
├── css/style.css           # ảnh card 175px cover, biến CSS, hover, dark mode, reduced motion
├── images/
│   ├── 2-son-doong.jpg     # ảnh đề cung cấp
│   ├── 5-mekong.jpg        # ảnh đề cung cấp
│   ├── 6-phong-nha.jpg     # ảnh đề cung cấp
│   ├── favicon.svg         # biểu tượng trang
│   ├── demo.png            # ảnh chụp giao diện thật 1280×665
│   └── demo-dialog.png     # ảnh chụp hộp thoại chi tiết đang mở
├── package.json            # lệnh npm start
├── .gitignore              # bỏ qua node_modules, file tạm, IDE
└── README.md
```

## Thông số

| Thành phần | Lớp / thuộc tính | Ý nghĩa |
| --- | --- | --- |
| Tiêu đề | `h2.page-title.text-center.fg-danger` | Căn giữa, chữ đỏ; `.page-title` đặt `margin-bottom: 2rem` cho khớp mock |
| Lưới thẻ | `.row.g-7`, `sm:col-6 lg:col-4` | Khoảng cách 24px; 1 cột < 576px, 2 cột ≥ 576px, 3 cột ≥ 1024px |
| Card | `.card.h-100.shadow-sm` | Các thẻ cùng chiều cao; hover nhấc `translateY(-4px)` và tăng bóng đổ |
| Ảnh card | `.card-img-top`, `width`, `height`, `alt`, `decoding="async"`, `loading="lazy"` (2 ảnh sau) | Cao 175px, rộng 100%, `object-fit: cover`, bo góc trên theo card |
| Nội dung thẻ | `h5.card-title`, `p.card-text.fg-3` | Tiêu đề địa danh và mô tả chữ mờ |
| Nút chi tiết | `button.btn-solid.theme-danger.mt-auto.w-100` | Nền đỏ đặc, chữ trắng, rộng 100%, dính đáy card nhờ `mt-auto` |
| Dữ liệu dialog | `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title`, `data-info` | Bootstrap 6 mở `<dialog>` gốc; `show.bs.dialog` đọc `relatedTarget` |
| Dialog | `dialog.dialog#md`, `.dialog-header`, `.dialog-title`, `.dialog-body`, `.dialog-footer`, `.btn-close`, `[data-bs-dismiss="dialog"]` | Nền mờ, Esc và giữ tiêu điểm do trình duyệt lo; tiêu đề/nội dung cập nhật theo địa danh |
| Accordion | `.accordion.theme-primary#ac.mt-7.shadow-sm`, `details.accordion-item[name="ac"]`, `summary.accordion-header`, `svg.accordion-icon`, `.accordion-body` | Mục 1 mở sẵn, mục 2 đóng; cùng `name` nên loại trừ lẫn nhau không cần JavaScript |
| Biến CSS | `--card-image-height`, `--section-title-gap`, `--motion-duration`, `--card-hover-lift`, `--card-hover-shadow` | Gom chiều cao ảnh, khoảng cách tiêu đề, thời lượng và bóng đổ hover |
| Chế độ tối | `@media (prefers-color-scheme: dark)` | Bóng hover tối hơn; token Bootstrap 6 tự đổi nền, chữ, accordion, dialog |
| Giảm chuyển động | `@media (prefers-reduced-motion: reduce)` | Tắt transition card, accordion, icon và bỏ hiệu ứng nâng |

## Trích đoạn mã

```html
<button type="button" class="btn-solid theme-danger mt-auto w-100" data-bs-toggle="dialog" data-bs-target="#md" data-title="Hang Sơn Đoòng" data-info="Lịch trình 3 ngày 2 đêm · Giá vé từ 3.000.000đ">Chi tiết</button>
```

```js
dialog.addEventListener("show.bs.dialog", (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) {
        return;
    }
    dialogTitle.textContent = trigger.dataset.title ?? "";
    dialogBody.textContent = trigger.dataset.info ?? "";
});
```

## Ảnh demo

![Giao diện Bài 27 – Danh lam thắng cảnh](images/demo.png)

![Hộp thoại chi tiết Hang Sơn Đoòng](images/demo-dialog.png)

Hai ảnh chụp thật 1280×665 ở chế độ Sáng, đúng tỉ lệ mock 1280px trong đề (mock gốc 1920×998 là bản phóng 1.5×).

## Kiểm tra

Đã kiểm chứng bằng Chrome headless qua CDP:

- Bố cục 1280px khớp mock: tiêu đề đỏ 32px cách lưới đúng khoảng, 3 card rộng 376px cao 343px, ảnh 175px cover, nút đỏ 38px rộng 100%, accordion cách lưới 24px.
- Dialog mở dạng modal cho cả ba địa danh, tiêu đề và nội dung đổi đúng theo `data-title`/`data-info`; đóng được bằng nút “Đóng”, nút X và phím Esc; không tải lại trang.
- Accordion dùng `<details name="ac">`: ban đầu `[true, false]`, bấm mục 2 thành `[false, true]`, bấm mục 1 trở lại `[true, false]`.
- Responsive 320–1280px không tràn ngang (1 cột < 576px, 2 cột ≥ 576px, 3 cột ≥ 1024px); chế độ Tối đổi màu hợp lý; `prefers-reduced-motion` tắt chuyển động; 0 lỗi console/mạng.

## Ghi chú

- Đề cập nhật ngày 10/12/2026 sang Bootstrap 6.0.0-alpha.2: không còn `bootstrap` toàn cục, `.modal`, `.collapse`, `.btn-danger`, `.text-muted`, `col-sm-6`; dùng `<dialog class="dialog">`, `.fg-danger`, `.btn-solid.theme-danger`, `.fg-3`, `sm:col-6`.
- Bootstrap 6 chỉ có JS dạng module nên bundle được nạp bằng `type="module"`; script xử lý `show.bs.dialog` cũng là module đặt cuối trang.
- Trang không dùng ảnh ngoài; favicon là SVG trong `images/`. Hai ảnh `demo.png`, `demo-dialog.png` chỉ phục vụ README/minh họa.
- Khi không có Internet, tải `bootstrap.min.css` và `bootstrap.bundle.min.js` về thư mục local rồi thay hai URL CDN trong `index.html`.

## Tác giả

Mai Thị Quyên - msv 2551271207
