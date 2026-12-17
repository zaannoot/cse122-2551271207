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
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- Vỏ máy tính `.may-tinh`: rộng 320px, nền `#111827`, bo góc 16px, đổ bóng `0 20px 50px rgba(0, 0, 0, 0.5)`, padding 16px, căn giữa trang bằng flexbox.
- Bàn phím `.ban-phim`: `display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;`; mỗi nút `.nut` cao 42px, bo góc 10px, phông Arial 15px; `.nut-khong` dùng `grid-column: span 2`.
- Màn hình cao 80px, bo góc 10px, `.phep-tinh` 14px, `.ket-qua` 34px (monospace).
- Tương tác: mỗi nút mang `data-gia-tri`, ủy quyền sự kiện `click` cho toàn bộ `.nut`; nút `()` tự động chèn `(` hoặc `)` tùy ngữ cảnh; tự bổ sung ngoặc đóng còn thiếu khi tính; thay thế toán tử khi bấm trùng; hỗ trợ dấu trừ đơn (ví dụ `5 × − 2`).
- Tính biểu thức an toàn **không dùng `eval`/`Function`**: chuỗi được chuẩn hóa (`× → *`, `÷ → /`, `− → -`) rồi phân tích bằng bộ phân tích đệ quy (cộng/trừ → nhân/chia → đơn thức/ngoặc, `%` là phần trăm hậu tố) đúng thứ tự ưu tiên; kết quả làm tròn 10 chữ số thập phân; biểu thức lỗi hiển thị "Lỗi".
- Bàn phím: lắng nghe `keydown` trên `document`, ánh xạ phím vật lý sang nút tương ứng.

## Cách chạy

Không cần cài đặt. Mở `ex15/index.html` bằng trình duyệt, bấm các nút hoặc gõ phím để tính toán.

## Tác giả

Mai Thị Quyên - msv 2551271207
