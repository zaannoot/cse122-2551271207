# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả

Trang `ex17/index.html` là biểu mẫu "Đăng ký tài khoản" tự kiểm tra dữ liệu ngay trên trình duyệt bằng JavaScript:

1. Khung biểu mẫu `.the-dk` rộng 560px, nền trắng, viền `#fed7aa`, bo góc 12px, đặt giữa trang trên nền kem cam `#fff7ed`.
2. Tiêu đề "Đăng ký tài khoản" màu cam `#c2410c` kèm dòng mô tả "Dữ liệu được kiểm tra bằng JavaScript trước khi gửi."
3. Bốn trường dữ liệu và quy tắc kiểm tra:
   - **Họ và tên**: không được để trống, tối thiểu 2 ký tự.
   - **Email**: đúng định dạng địa chỉ thư điện tử (có `@`, tên miền phía sau, ví dụ `an.nv@tlu.edu.vn`).
   - **Mật khẩu**: ít nhất 6 ký tự.
   - **Xác nhận mật khẩu**: không rỗng và khớp chính xác với ô Mật khẩu.
4. Phản hồi trực quan dưới từng ô:
   - Không hợp lệ: ô `<input>` viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`, dòng thông báo `div.tb.loi` chữ đỏ dạng "✗ Lý do lỗi cụ thể".
   - Hợp lệ: ô `<input>` viền xanh lá `#16a34a`, nền trắng, dòng thông báo `div.tb.ok` chữ xanh lá "✓ Hợp lệ".
5. Kiểm tra ngay khi bấm nút **Đăng ký** và cả khi người dùng gõ sửa (`input` event). Khi mật khẩu thay đổi, ô Xác nhận mật khẩu được kiểm tra lại; khi mọi trường hợp lệ, biểu mẫu hiện thông báo đăng ký thành công.

## Cấu trúc thư mục

```
ex17/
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

- Bố cục: `body` nền `#fff7ed`, đệm `21px 11px`; `.the-dk` rộng 560px (`box-sizing: border-box`), viền `1px solid #fed7aa`, bo góc 12px; các ô nhập rộng 100% với `padding: 8px 12px`, viền `2px`, bo góc 8px.
- Trạng thái ô nhập: lớp `loi` đổi viền `#dc2626` + nền `#fef2f2`; lớp `ok` đổi viền `#16a34a` + nền `#ffffff`; dòng thông báo dùng chung lớp `.tb` kèm `loi`/`ok`, ẩn khi rỗng nhờ `.tb:empty`.
- Kiểm tra dữ liệu: hàm `kiemTraHoTen()`, `kiemTraEmail()`, `kiemTraMatKhau()`, `kiemTraXacNhan()` trả về `{ hopLe, thongBao }`; hàm `hienThiKetQua()` gắn/xoá lớp và in thông báo "✓/✗" tương ứng.
- Email: ngoài biểu thức chính quy `/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/`, còn phân tích lý do cụ thể (thiếu `@`, thiếu tên người dùng, thiếu tên miền, sai định dạng) để báo lỗi rõ ràng như đề.
- Sự kiện: mỗi ô nghe `input` để kiểm tra ngay; ô Mật khẩu kiểm tra lại cả ô Xác nhận; form nghe `submit` (`preventDefault`) để kiểm tra toàn bộ, đưa con trỏ về ô lỗi đầu tiên nếu có, hiện khối `.tb-thanh-cong` khi tất cả hợp lệ.
- An toàn: thông báo và thông tin đăng ký luôn gán bằng `textContent`.
- Giao diện đáp ứng: màn hình ≤ 560px thì biểu mẫu rộng 100% và thu đệm hai bên.

## Cách chạy

Không cần cài đặt. Mở `ex17/index.html` bằng trình duyệt, nhập dữ liệu vào bốn ô để xem viền xanh/đỏ và thông báo thay đổi ngay khi gõ, sau đó bấm **Đăng ký** để kiểm tra toàn bộ biểu mẫu.

## Tác giả

Mai Thị Quyên - msv 2551271207
