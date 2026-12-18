# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Mô tả

Trang `ex15/index.html` mô phỏng máy tính bỏ túi hoạt động thực tế:

1. Màn hình `.man-hinh` nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải, gồm 2 dòng: `.phep-tinh` hiển thị biểu thức đang nhập (ví dụ `12 + 8 × 3`) và `.ket-qua` hiển thị kết quả cỡ lớn (34px).
2. Bàn phím lưới CSS Grid 4 cột × 5 hàng: nút số và dấu `.` nền `#25313f`, nút `0` kéo dài 2 cột (`grid-column: span 2`); các nút phép tính `+ − × ÷ % ( )` nền xanh dương `#0d6efd`; nút `C` xóa sạch nền đỏ `#dc2626`; nút `=` tính kết quả nền xanh lá `#16a34a`.
3. Kết quả được xem trước ngay khi biểu thức hợp lệ và chốt lại khi bấm `=`. Hỗ trợ cả bàn phím (số, `+ - * / % ( )`, `Enter`, `Backspace`, `Esc`).

## Cấu trúc thư mục

```
ex15/
├── README.md
├── .gitignore
├── package.json
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── tests/
│   └── tinhBieuThuc.test.js
└── images/
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- Ngữ nghĩa & trợ năng: thân máy dùng `<main class="may-tinh">`, màn hình là `<section class="man-hinh" aria-label="Màn hình hiển thị">`; vùng kết quả `#ket-qua` có `aria-live="polite"` và `aria-atomic="true"` để trình đọc màn hình đọc kết quả mới; nhóm phím `role="group" aria-label="Bàn phím máy tính"`; các phím ký hiệu khó đọc có `aria-label` riêng: `C` → "Xóa hết", `( )` → "Dấu ngoặc đơn", `%` → "Phần trăm", `÷` → "Chia", `×` → "Nhân", `−` → "Trừ", `+` → "Cộng", `.` → "Dấu chấm", `=` → "Bằng".
- Vỏ máy tính `.may-tinh`: rộng 320px, nền `#111827`, bo góc 16px, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`, padding 16px, căn giữa trang bằng flexbox.
- Biến CSS khai báo trong `:root` (`--page-bg`, `--calc-bg`, `--calc-shadow`, `--display-bg`, `--display-text`, `--key-bg`, `--key-text`, `--key-text-light`, `--key-operator-bg`, `--key-clear-bg`, `--key-equal-bg`, `--focus-ring`, `--radius-calc`, `--radius-display`, `--radius-key`) và dùng qua `var()` trong toàn bộ stylesheet.
- Bàn phím `.ban-phim`: `display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;`; mỗi nút `.nut` cao 42px, bo góc 10px, phông Arial 15px; `.nut-khong` dùng `grid-column: span 2`.
- Trạng thái tương tác: `.nut:hover` sáng nhẹ `filter: brightness(1.15)` (có `transition: filter 0.15s ease`), `.nut:active` `brightness(0.85)`, `.nut:focus-visible` viền `outline: 2px solid #93c5fd; outline-offset: 2px` để người dùng bàn phím thấy rõ nút đang được chọn.
- Màn hình cao 80px, bo góc 10px, `.phep-tinh` 14px, `.ket-qua` 34px (monospace). Cả hai dòng đều có `white-space: nowrap; overflow: hidden; text-overflow: ellipsis` nên biểu thức/kết quả quá dài sẽ hiện dấu `…` thay vì bị cắt im lặng.
- Responsive: `@media (max-width: 360px)` cho body padding 12px, `.may-tinh` rộng tối đa 320px nhưng co theo `width: 100%`, bàn phím `gap: 6px`, nút cao 40px, kết quả 30px — không tràn ngang trên màn hình nhỏ.
- Tương tác: mỗi nút mang `data-gia-tri`, ủy quyền sự kiện `click` cho toàn bộ `.nut`; nút `()` tự động chèn `(` hoặc `)` tùy ngữ cảnh; tự bổ sung ngoặc đóng còn thiếu khi tính; thay thế toán tử khi bấm trùng; hỗ trợ dấu trừ đơn (ví dụ `5 × − 2`).
- JavaScript ES6+: toàn bộ dùng `const`/`let`, arrow function (`const laSo = (phanTu) => ...`, `const demNgoacMo = () => ...`, `const dinhDang = () => ...`, callback `forEach((pt) => ...)`, `addEventListener("click", () => ...)`) và mảng hằng `const TOAN_TU`.
- Tính biểu thức an toàn **không dùng `eval`/`Function`**: chuỗi được chuẩn hóa (`× → *`, `÷ → /`, `− → -`) rồi phân tích bằng bộ phân tích đệ quy (cộng/trừ → nhân/chia → đơn thức/ngoặc, `%` là phần trăm hậu tố) đúng thứ tự ưu tiên; kết quả làm tròn 10 chữ số thập phân; biểu thức lỗi hiển thị "Lỗi".
- Script được nạp bằng `<script src="js/script.js" defer></script>` trong `<head>` để không chặn hiển thị trang mà vẫn chạy sau khi DOM sẵn sàng.
- Bàn phím vật lý: lắng nghe `keydown` trên `document`, ánh xạ phím vật lý sang nút tương ứng.
- Kiểm thử: `tests/tinhBieuThuc.test.js` chạy bằng Node.js (không cần thư viện ngoài), nạp `js/script.js` trong `node:vm` với DOM giả rồi kiểm tra thứ tự ưu tiên, ngoặc, dấu trừ đơn, phần trăm, lỗi cú pháp và `lamTron`.

## Cách chạy

Không cần cài đặt. Mở `ex15/index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
npx serve ex15
# hoặc
python -m http.server 8000
```

Sau đó mở `http://localhost:3000/ex15` (với `npx serve`) hoặc `http://localhost:8000/ex15` (với Python).

### Chạy kiểm thử

```bash
cd ex15
node tests/tinhBieuThuc.test.js
# hoặc
npm test
```

## Tác giả

Mai Thị Quyên - msv 2551271207
