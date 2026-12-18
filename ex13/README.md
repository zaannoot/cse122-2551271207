# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Mô tả

Trang `ex13/index.html` hiển thị đồng hồ điện tử LED 7 thanh theo định dạng `hh:mm:ss` kèm lời chào theo giờ hệ thống:

1. Khung đồng hồ nền đen (`#000000`) bo góc, bên trong là 6 ảnh chữ số (`00.gif`–`09.gif`) cho Giờ, Phút, Giây, ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy mỗi giây.
2. Thẻ lời chào nền trắng, chữ đỏ in đậm (`#c62828`): "Chào buổi sáng!" (trước 12h), "Chào buổi chiều!" (12h–17h), "Chào buổi tối!" (từ 18h). Vùng lời chào có `aria-live="polite"` để trình đọc màn hình đọc khi lời chào đổi theo giờ.
3. Đồng hồ tự cập nhật mỗi giây bằng `setTimeout` tự căn giờ: lần cập nhật kế tiếp được hẹn sau `1000 - now.getMilliseconds()` ms, nên đồng hồ luôn khớp giây thực của hệ thống và không bị trôi (drift) như `setInterval`.
4. Khung đồng hồ ẩn (`opacity: 0`) lúc mới tải và chỉ hiện (class `.hien`) ngay sau lần cập nhật đầu tiên, tránh nhấp nháy nội dung `00:00:00`.

## Cấu trúc thư mục

```
ex13/
├── README.md
├── .gitignore
├── package.json
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif … 09.gif
    ├── haicham.gif
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- `new Date()` lấy giờ, phút, giây hiện tại của máy.
- Tách chữ số hàng chục `Math.floor(n / 10)` và hàng đơn vị `n % 10` để ánh xạ sang ảnh `images/00.gif` … `images/09.gif`.
- Vòng lặp thời gian tự điều chỉnh: `setTimeout(henGio, 1000 - bayGio.getMilliseconds())` gọi lại `capNhat()` đúng thời điểm đầu mỗi giây hệ thống; mỗi lần cập nhật, 2 ảnh `haicham.gif` đổi trạng thái hiển thị/ẩn để tạo hiệu ứng nhấp nháy.
- Lời chào theo giờ: `getHours()` nhỏ hơn 12 → "Chào buổi sáng!", từ 12 đến 17 → "Chào buổi chiều!", từ 18 trở đi → "Chào buổi tối!".
- JavaScript viết theo cú pháp ES6+: `const`/`let`, arrow function, template literal và `forEach` trên `NodeList`; tệp được nạp bằng `<script src="js/script.js" defer>`.
- Ảnh chữ số có sẵn `width="16" height="21"` đúng kích thước gốc để trình duyệt giữ chỗ trước khi ảnh tải xong.
- CSS: biến màu trong `:root` (`--page-bg`, `--clock-bg`, `--greeting-bg`, `--greeting-color`, `--radius`, `--radius-sm`); khung đồng hồ nền `#000000` bo góc 24px, ảnh số cao 92px; thẻ lời chào rộng 88% nền trắng, chữ Times New Roman đậm màu `#c62828`; responsive dưới 560px; bộ màu tối khai báo lại trong `@media (prefers-color-scheme: dark)`.

## Cách chạy

Không bắt buộc cài đặt. Mở thẳng `ex13/index.html` bằng trình duyệt, hoặc phục vụ qua HTTP:

```bash
cd ex13
npm start          # npx serve .  → http://localhost:3000
# hoặc
python -m http.server 8000   # → http://localhost:8000/ex13/
```

## Tác giả

Mai Thị Quyên - msv 2551271207
