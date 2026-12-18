# Bài 12: Ứng dụng in lịch tờ theo Ngày – Tháng – Năm

## Mô tả

Trang `ex12/index.html` mô phỏng một tờ lịch bloc kết hợp biểu mẫu tra cứu:

1. Tờ lịch gồm 4 dòng căn giữa: Năm (đỏ, 14px), Tháng (xanh, 18px), Số ngày (đỏ, 52px, in đậm), Thứ trong tuần (xanh, 18px, tự tính).
2. Dòng lời chào in nghiêng màu đỏ, thay đổi theo giờ thực tế của máy: "Chào buổi sáng!" (trước 12h), "Chào buổi chiều!" (12h–17h), "Chào buổi tối!" (từ 18h); được cập nhật lại mỗi phút bằng `setInterval` nên đúng cả khi trang mở qua mốc 12h/18h.
3. Biểu mẫu viền xanh gồm 3 ô nhập Ngày, Tháng, Năm (mỗi ô có `<label for>` hiển thị phía trên) và nút **In lịch**; bấm nút là tờ lịch cập nhật ngay, không tải lại trang.
4. Nhập ngày không tồn tại (ví dụ 31/02) sẽ hiện thông báo "Ngày không hợp lệ" trong vùng `role="alert"` riêng dưới biểu mẫu, tờ lịch vẫn giữ nguyên ngày hợp lệ gần nhất (không bị ghi đè dòng thứ).

## Cấu trúc thư mục

```
ex12/
├── README.md
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    ├── demo.png
    └── screenshot.png
```

## Ảnh demo

![Demo](images/screenshot.png)

Ảnh chụp trang thực tế (`images/screenshot.png`); `images/demo.png` là ảnh giao diện mẫu của đề bài.

## Kỹ thuật chính

- `new Date(year, monthIndex, day)` tạo mốc ngày theo Ngày – Tháng – Năm người dùng nhập.
- `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` in thứ trong tuần bằng tiếng Việt ("Thứ Năm", "Chủ Nhật", ...).
- Lắng nghe sự kiện `submit` của `#calendar-form` và gọi `event.preventDefault()` để chặn tải lại trang.
- `new Date().getHours()` để chọn lời chào theo buổi; `setInterval(updateGreeting, 60000)` cập nhật lại mỗi phút, chỉ ghi lại `textContent` khi lời chào đổi (vùng lời chào có `aria-live="polite"`).
- Kiểm tra ngày hợp lệ: các ngày không tồn tại (ví dụ 31/02, 31/04) hoặc ngoài khoảng Năm 1900–2100 bị từ chối; thông báo lỗi hiện trong `<p id="error-message" role="alert">` riêng và tự ẩn khi người dùng sửa ô nhập.
- HTML không hardcode nội dung lịch: 4 dòng lịch và lời chào để trống trong HTML, được JavaScript điền ngay khi trang tải (script đặt trong `<head>` với `defer`); CSS `:empty::before` giữ chỗ các dòng để không nhảy bố cục.
- Mỗi ô nhập có `<label for="...">` hiển thị ("Ngày", "Tháng", "Năm"); biểu mẫu gắn `novalidate` để mọi trường hợp sai đều hiện cùng một thông báo lỗi tiếng Việt.
- JavaScript viết theo cú pháp ES6+: `const`/`let`, arrow function, template literal, `Intl.DateTimeFormat`.
- Quy ước đặt tên tiếng Anh thống nhất: class `.calendar-card`, `.calendar`, `.year`, `.month`, `.day`, `.weekday`, `.greeting`, `.field`, `.error-message`; id `calendar`, `greeting`, `calendar-form`, `input-day`, `input-month`, `input-year`, `error-message`; hàm `isValidDate`, `printCalendar`, `getGreeting`, `updateGreeting`, `fillToday`.
- CSS: biến màu trong `:root` (`--primary`, `--accent`, `--card-bg`, `--form-bg`, `--input-bg`, `--error-color`, `--radius-card`, …); nền trang lặp `images/Nen.gif`, khung chính `.calendar-card` rộng 420px, form dùng `display: flex` với `gap: 10px`; bộ màu tối (nền `#0f141b`, thẻ tối, chữ sáng) khai báo lại trong `@media (prefers-color-scheme: dark)`.

## Cách chạy

Không bắt buộc cài đặt. Mở thẳng `ex12/index.html` bằng trình duyệt, hoặc phục vụ qua HTTP:

```bash
# Cách 1: dùng npx serve từ thư mục gốc repo
npx serve ex12

# Cách 2: dùng Python
python -m http.server 8000   # mở http://localhost:8000/ex12/

# Cách 3: VS Code → chuột phải index.html → "Open with Live Server"
```

## Tác giả

Mai Thị Quyên - msv 2551271207
