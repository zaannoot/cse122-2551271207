# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Mô tả

Trang `ex13/index.html` hiển thị đồng hồ điện tử LED 7 thanh theo định dạng `hh:mm:ss` kèm lời chào theo giờ hệ thống:

1. Khung đồng hồ nền đen (`#000000`) bo góc, bên trong là 6 ảnh chữ số (`00.gif`–`09.gif`) cho Giờ, Phút, Giây, ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy mỗi giây.
2. Thẻ lời chào nền trắng, chữ đỏ in đậm: "Chào buổi sáng" (trước 12h), "Chào buổi chiều" (12h–17h), "Chào buổi tối" (từ 18h).
3. Đồng hồ tự cập nhật mỗi giây bằng `setInterval(capNhat, 1000)`, không cần tải lại trang.

## Cấu trúc thư mục

```
ex13/
├── README.md
├── .gitignore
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
- `setInterval(capNhat, 1000)` cho đồng hồ tự nhảy mỗi giây; mỗi lần cập nhật, 2 ảnh `haicham.gif` đổi trạng thái hiển thị/ẩn để tạo hiệu ứng nhấp nháy.
- Lời chào theo giờ: `getHours()` nhỏ hơn 12 → "Chào buổi sáng", từ 12 đến 17 → "Chào buổi chiều", từ 18 trở đi → "Chào buổi tối".
- CSS: khung đồng hồ nền `#000000` bo góc 24px, ảnh số cao 92px; thẻ lời chào rộng 88% nền trắng, chữ Times New Roman đậm màu `#c7232a`; responsive dưới 560px.

## Cách chạy

Không cần cài đặt. Mở `ex13/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
