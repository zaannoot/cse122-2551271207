# Bài 20 — Hiệu ứng ảnh với CSS Filter

## Description — Mô tả

Trang "Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter": tiêu đề trang hiển thị rõ
ở đầu, ảnh hoa hồng mặc định `grayscale(1)` đặt trong khung nền `#1c2226` bo góc 12px,
dòng chữ "Special For You" in nghiêng gradient vàng gold và thanh 13 nút áp hiệu ứng
(Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave,
Mask, Alpha); nút đang chọn được tô `#0d6efd`.

## Installation — Cài đặt

Không cần cài đặt thêm — chỉ cần một trình duyệt hiện đại (Chrome, Edge, Firefox).
Tải (clone) repository về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex20
```

## Usage — Cách sử dụng

Chạy trang bằng một trong các cách sau:

- Mở trực tiếp tệp `index.html` bằng trình duyệt.
- Chạy `npm start` (dùng `npx serve .`) rồi mở địa chỉ được in ra.
- Chạy `python -m http.server 8000` rồi mở `http://localhost:8000`.
- Hoặc dùng Live Server trong VS Code: chuột phải vào `index.html` → `Open with Live Server`.

Bấm từng nút để đổi hiệu ứng ảnh.

## Cấu trúc thư mục

```
ex20/
├── index.html
├── css/style.css
├── js/main.js
├── images/
│   ├── demo.png
│   ├── favicon.svg
│   └── hoahong.gif
├── package.json
└── README.md
```

## Thông số thiết kế

| Thành phần | Thuộc tính | Giá trị |
|---|---|---|
| Nền trang | màu nền / chữ | `#101418` / `#E6EDF3` |
| Tiêu đề trang | hiển thị / cỡ chữ | `h1.tieu-de` hiển thị rõ, đậm, canh giữa, 21px (18px khi ≤ 600px) |
| Khung ảnh | nền / bo góc / rộng | `#1c2226`, bo góc 12px, rộng 480px |
| Ảnh hoa hồng | kích thước / tải / hiệu ứng mặc định | ảnh gốc 400×400, hiển thị tối đa 240px, tải ngay (không `loading="lazy"`), `grayscale(1)` |
| Dòng chữ | màu / kiểu | gradient vàng gold, Georgia in nghiêng đậm, 26px |
| Thanh nút | nhóm truy cập | `role="group" aria-label="Chọn hiệu ứng ảnh"` |
| Nút hiệu ứng | nền / chữ / bo góc | `#232b30` / `#e6e6e6` / bo góc 8px, font 14px, padding 10px 22px |
| Nút đang chọn | nền / chữ | `#0d6efd` / `#ffffff`, kèm `aria-pressed` |
| Hiệu ứng lọc | giá trị CSS | Gray `grayscale(1)`, Xray `grayscale(1) invert(1)`, Invert `invert(1)`, Glow/Shadow/Bold Shadow/DropShadow `drop-shadow(...)`, Blur `blur(3px)`, Wave SVG `feTurbulence + feDisplacementMap`, Mask `radial-gradient`, Alpha `opacity(0.4)` |
| Hiệu ứng lật | giá trị CSS | FlipH `scaleX(-1)`, FlipV `scaleY(-1)`, cả hai `scale(-1, -1)`; lật là công tắc độc lập, giữ nguyên hiệu ứng lọc đang chọn |
| Chuyển động | transition | `filter`/`transform`/`mask-image` 0.35s ease, tự tắt khi `prefers-reduced-motion: reduce` |
| Responsive | breakpoint | ≤ 600px giảm padding/cỡ nút, khung ảnh co theo màn hình |

## Ghi chú cập nhật

- Tách hàm `applyEffect(fx)` dùng `classList.replace` để đổi hiệu ứng lọc, FlipH/FlipV
  bật tắt riêng và ghép với hiệu ứng lọc hiện tại.
- Thêm ảnh mask mặc định và transition `mask-image` để hiệu ứng Mask chuyển mượt.
- Bỏ `loading="lazy"` cho ảnh chính, thêm tiêu đề hiển thị, nhãn `role="group"` cho thanh nút.
- Bổ sung `package.json` (`npm start`) và hướng dẫn chạy trong README.

## Ảnh chụp giao diện

![Giao diện bài 20 — Phòng thí nghiệm hiệu ứng ảnh](images/demo.png)

## Author — Tác giả

- MSSV: 2551271207
- Tên: Mai Thị Quyên
- Repository: https://github.com/zaannoot/cse122-2551271207
