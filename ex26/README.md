# Bài 26 – Form đăng ký Câu lạc bộ Lập trình Web với Bootstrap 6

Biểu mẫu đăng ký CLB dựng bằng Bootstrap 6.0.0-alpha.2: card có header xanh, lưới `form.row.g-5` với `md:col-6`, `.form-field`, `<select class="form-control">`, radio `.radio`, checkbox `.check`, nút `.btn-solid` và hộp thông báo `.alert.theme-success` do JavaScript điều khiển.

## Description

- Trang dùng `<body class="bg-1 py-7">` và `.container`; card `.card.club-card.shadow-sm.mx-auto` căn giữa, giới hạn `max-width: 720px` trong `css/style.css`.
- Header `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` hiển thị tiêu đề **Đăng ký Câu lạc bộ Lập trình Web**; thân card `.card-body.p-7`.
- Form `#frmClb` mang `class="row g-5"` và thuộc tính `data-bs-validate` (Bootstrap 6 tự tô viền đỏ ô bắt buộc sau khi người dùng tương tác bằng `:user-invalid`, không dùng `.was-validated`).
- Hàng 1–2: bốn cột `.md:col-6.form-field` gồm **Họ và tên** (`#hoTen`, placeholder `Nguyễn Văn A`), **Mã sinh viên** (`#maSv`, `2251172001`), **Email** (`#email`, `sv@tlu.edu.vn`) và **Lớp** (`<select id="lop" class="form-control">` với 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1 — Bootstrap 6 bỏ `.form-select`).
- Hàng 3: `.col-12.form-group` chứa nhãn **Kỹ năng yêu thích** và khối `.d-flex.flex-wrap.gap-7` với ba radio `.radio` cùng `name="kn"`: HTML5 / CSS3 (mặc định), JavaScript, Bootstrap 6.
- Hàng 4: `.col-12` chứa `textarea.form-control` (3 dòng) cho **Mục tiêu tham gia**.
- Hàng 5: `.col-12.form-field` chứa checkbox `.check` (checked, required) với nhãn cam kết tham gia đầy đủ buổi sinh hoạt CLB.
- Hàng 6: `.col-12.text-end` chứa nút **Nhập lại** (`type="reset"`, `.btn-solid.theme-secondary.me-3`) và **Đăng ký ngay** (`type="submit"`, `.btn-solid.theme-success`).
- Ngay dưới form là `#ketQua` (`alert theme-success mt-5 mb-0 d-none`, `role="alert"`), ẩn sẵn và được `js/script.js` hiện khi gửi hợp lệ.

## Installation

Không cần cài đặt thêm; trang nạp Bootstrap 6 qua CDN jsDelivr nên cần Internet khi mở. Tải repository:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex26
```

## Usage

Mở trực tiếp `ex26/index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```bash
python -m http.server 8000
```

Sau đó vào http://localhost:8000. Nếu có Node.js/npm:

```bash
npm start
```

Hoặc dùng **Open with Live Server** trong VS Code. Thử nhập đủ Họ tên, Mã sinh viên, Email rồi bấm **Đăng ký ngay** để xem thông báo, và bấm **Nhập lại** để xóa thông báo.

## Cấu trúc

```
ex26/
├── index.html        # card, form đăng ký và hộp kết quả
├── css/style.css     # .club-card 720px, biến CSS, hover nút, dark mode, reduced motion
├── js/script.js      # xử lý submit, reset, ẩn thông báo cũ khi sửa trường
├── images/
│   └── demo.png      # ảnh chụp giao diện thật 1280×601 (chỉ dùng cho README)
├── package.json      # lệnh npm start
├── .gitignore        # bỏ qua node_modules, file tạm, IDE
└── README.md
```

## Thông số

| Thành phần | Lớp / thuộc tính | Ý nghĩa |
| --- | --- | --- |
| Trang | `body.bg-1.py-7`, `main.container` | Nền xám nhạt, padding dọc 24px; card căn giữa |
| Card | `.card.club-card.shadow-sm.mx-auto` | `.club-card { max-width: 720px; }`; bo góc, bóng nhẹ |
| Header | `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` | Nền xanh lá, chữ trắng 20px đậm; `line-height: 1.5` cho cao 47px như mock |
| Thân card | `.card-body.p-7` | Padding 24px, form rộng 670px ở màn hình 1280px |
| Lưới | `form.row.g-5`, `.md:col-6`, `.col-12` | Gap 16px; chia 2 cột từ 768px, xếp 1 cột dưới 768px |
| Trường nhập | `.form-field`, `label.form-label.fw-semibold`, `.form-control` | Nhãn trên điều khiển, cách 8px; input/select cao 38px; select có mũi tên SVG của Bootstrap 6 |
| Radio | `.col-12.form-group`, `.d-flex.flex-wrap.gap-7`, `.form-field`, `input.radio` | Ba lựa chọn ngang hàng cách 24px; ô chọn cột 1, nhãn cột 2; radio đầu checked |
| Textarea | `.col-12`, `textarea.form-control rows="3"` | Cao 86px, placeholder giới thiệu bản thân |
| Checkbox | `.col-12.form-field`, `input.check` (checked, required) | Cam kết tham gia đầy đủ buổi sinh hoạt CLB |
| Nút | `.btn-solid.theme-secondary.me-3`, `.btn-solid.theme-success` | Cao 38px, căn phải; hover nhấc -1px trong 0.2s |
| Thông báo | `#ketQua.alert.theme-success.mt-5.mb-0.d-none` | Ẩn sẵn; hiện nền xanh lá nhạt, viền và chữ xanh khi hợp lệ |
| Biến CSS | `--club-card-width`, `--club-header-line-height`, `--motion-duration`, `--button-hover-lift` | Gom kích thước card, nhịp dòng header, thời lượng và độ nâng nút |
| Chế độ tối | `@media (prefers-color-scheme: dark)` | Viền card sáng hơn 16% trên nền tối; token Bootstrap 6 tự đổi màu chữ, ô nhập, alert |
| Giảm chuyển động | `@media (prefers-reduced-motion: reduce)` | Tắt transition của nút, ô nhập, radio, checkbox và bỏ hiệu ứng nâng |
| JavaScript | `js/script.js` nạp trước `</body>` | Chặn tải lại trang, `checkValidity()`/`reportValidity()`, hiện thông báo, ẩn khi nhập lại hoặc khi sửa trường |

## Trích đoạn mã

```js
form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
        form.reportValidity();
        clearResult();
        return;
    }
    const hoTen = form.elements.hoTen.value.trim();
    const maSv = form.elements.maSv.value.trim();
    const lop = form.elements.lop.value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;
    showResult(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
});
```

```css
.club-card {
    max-width: 720px;
    max-width: var(--club-card-width);
}

.club-card .btn-solid:hover {
    transform: translateY(var(--button-hover-lift));
}
```

## Ảnh demo

![Giao diện Bài 26 – Form đăng ký CLB Lập trình Web](images/demo.png)

Ảnh chụp thật 1280×601 ở chế độ Sáng, đúng tỉ lệ mock 1280px trong đề (mock gốc 1920×902 là bản phóng 1.5×).

## Kiểm tra

Đã kiểm chứng bằng Chrome headless qua CDP:

- Bố cục 1280px khớp mock: card 720px căn giữa, header 47px chữ trắng 20px, 4 cột `.md:col-6` rộng 327px, radio cách 24px, textarea 86px, nút cao 38px căn phải.
- Gửi hợp lệ hiện đúng chuỗi `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …`, không tải lại trang; thiếu trường bắt buộc hoặc Email sai bị chặn bởi `checkValidity`/`:user-invalid`; nội dung người dùng nhập được ghi bằng `textContent` nên an toàn XSS.
- Bấm **Nhập lại** ẩn thông báo, xóa các ô và trả radio/checkbox về mặc định; sửa trường sau khi gửi cũng ẩn thông báo cũ.
- Responsive 320–1280px không tràn ngang, 2 cột từ 768px và 1 cột dưới 768px; chế độ Tối đủ tương phản; `prefers-reduced-motion` tắt chuyển động; thứ tự Tab và vòng focus 3px hiển thị rõ; không có lỗi console hay yêu cầu mạng lỗi.

## Ghi chú

- Đề đã cập nhật ngày 10/12/2026 sang Bootstrap 6.0.0-alpha.2: dùng `.fg-contrast-*`, `.btn-solid.theme-*`, `.theme-success`, bỏ `.form-select`, breakpoint viết `md:col-6`, thuộc tính `data-bs-validate` thay `.was-validated`.
- Trang không dùng ảnh ngoài; favicon là SVG nhúng dạng `data:` URI. Tệp `images/demo.png` chỉ phục vụ README/minh họa.
- Bootstrap 6 chỉ có JS dạng module nên bundle được nạp bằng `type="module"`; `js/script.js` là script thường đặt trước `</body>` theo quy chuẩn nộp bài.
- Khi không có Internet, tải `bootstrap.min.css` và `bootstrap.bundle.min.js` về thư mục local rồi thay hai URL CDN trong `index.html`.

## Tác giả

Mai Thị Quyên - msv 2551271207
