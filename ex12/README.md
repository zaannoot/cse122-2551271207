# Bài 12: Ứng dụng in lịch tờ theo Ngày – Tháng – Năm

## Mô tả

Trang `ex12/index.html` mô phỏng một tờ lịch bloc kết hợp biểu mẫu tra cứu:

1. Tờ lịch gồm 4 dòng căn giữa: Năm (đỏ, 14px), Tháng (xanh, 18px), Số ngày (đỏ, 52px, in đậm), Thứ trong tuần (xanh, 18px, tự tính).
2. Dòng lời chào in nghiêng màu đỏ, thay đổi theo giờ thực tế của máy: "Chào buổi sáng!" (trước 12h), "Chào buổi chiều!" (12h–17h), "Chào buổi tối!" (từ 18h).
3. Biểu mẫu viền xanh gồm 3 ô nhập Ngày, Tháng, Năm và nút **In lịch**; bấm nút là tờ lịch cập nhật ngay, không tải lại trang.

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
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- `new Date(year, monthIndex, day)` tạo mốc ngày theo Ngày – Tháng – Năm người dùng nhập.
- `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` in thứ trong tuần bằng tiếng Việt ("Thứ Năm", "Chủ Nhật", ...).
- Lắng nghe sự kiện `submit` của `#form-lich` và gọi `event.preventDefault()` để chặn tải lại trang.
- `new Date().getHours()` để chọn lời chào theo buổi.
- Kiểm tra ngày hợp lệ: các ngày không tồn tại (ví dụ 31/02, 31/04) không được chấp nhận và hiển thị "Ngày không hợp lệ".
- CSS: nền trang lặp `images/Nen.gif`, khung chính `.khung-bai` rộng 420px, form dùng `display: flex` với `gap: 10px`.

## Cách chạy

Không cần cài đặt. Mở `ex12/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
