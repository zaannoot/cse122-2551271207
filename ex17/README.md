# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Mô tả

Trang `ex17/index.html` là biểu mẫu "Đăng ký tài khoản" tự kiểm tra dữ liệu ngay trên trình duyệt bằng JavaScript:

1. Khung biểu mẫu `.the-dk` rộng 560px, nền trắng, viền `#fed7aa`, bo góc 12px, đặt giữa trang trong thẻ `<main>` trên nền kem cam `#fff7ed`.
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

- **HTML ngữ nghĩa**: biểu mẫu đặt trong `<main>`; mỗi ô nhập có `<label for>` liên kết; các khối thông báo `.tb` dùng `role="status"` và `aria-live="polite"`.
- **Trợ năng (accessibility)**:
  - Mỗi input có `aria-describedby` trỏ tới đúng khối thông báo (`tb-ho-ten`, `tb-email`, `tb-mat-khau`, `tb-xac-nhan`).
  - JavaScript cập nhật `aria-invalid="true"`/`"false"` mỗi lần kiểm tra.
  - Không còn `outline: none`: có `:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }` cho cả ô nhập và nút **Đăng ký**.
- **CSS**:
  - Biến CSS trong `:root` cho toàn bộ màu sắc, bóng và bán kính góc (không viết mã màu cứng ngoài `:root`).
  - Chế độ tối tự động theo hệ điều hành với `@media (prefers-color-scheme: dark)`.
  - Đệm biểu mẫu đối xứng trên desktop: `.the-dk { padding: 20px 25px 23px; }`; màn hình ≤ 560px thu đệm còn `18px 20px 20px`.
- **JavaScript**:
  - Các phần tử DOM được truy vấn **một lần** ở đầu tệp và lưu vào hằng số (`theDk`, `hoTen`, `tbHoTen`, `tbThanhCong`, mảng `cacONhap`…), không gọi lại `document.getElementById` lặp lại trong hàm kiểm tra hay khi submit.
  - Hàm kiểm tra `kiemTraHoTen()`, `kiemTraEmail()`, `kiemTraMatKhau()`, `kiemTraXacNhan()` trả về `{ hopLe, thongBao }`; hàm `hienThiKetQua()` gắn/xoá lớp `ok`/`loi`, cập nhật `aria-invalid` và in thông báo "✓/✗".
  - Email: ngoài biểu thức chính quy `/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/`, còn phân tích lý do cụ thể (thiếu `@`, thiếu tên người dùng, thiếu tên miền, sai định dạng) để báo lỗi rõ ràng như đề.
  - Sự kiện: mỗi ô nghe `input` để kiểm tra ngay; ô Mật khẩu kiểm tra lại cả ô Xác nhận; form nghe `submit` (`preventDefault`) để kiểm tra toàn bộ, đưa con trỏ về ô lỗi đầu tiên nếu có, hiện khối `.tb-thanh-cong` khi tất cả hợp lệ.
  - An toàn: thông báo và thông tin đăng ký luôn gán bằng `textContent`.
  - Script được nạp bằng `<script src="js/script.js" defer></script>` trong `<head>` nên chạy sau khi DOM được phân tích.

## Trích đoạn mã

Hàm kiểm tra Email (có phân tích lý do lỗi cụ thể):

```js
const theDuyetEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function kiemTraEmail(giaTri) {
    const diaChi = giaTri.trim();
    if (diaChi === "") {
        return { hopLe: false, thongBao: "Email không được để trống" };
    }
    if (!diaChi.includes("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu ký tự @)" };
    }
    if (diaChi.startsWith("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên người dùng)" };
    }
    const tenMien = diaChi.slice(diaChi.indexOf("@") + 1);
    if (tenMien === "" || !tenMien.includes(".")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!theDuyetEmail.test(diaChi)) {
        return { hopLe: false, thongBao: "Email không hợp lệ (sai định dạng)" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}
```

Các phần tử DOM được lưu một lần và tái sử dụng:

```js
const hoTen = document.getElementById("ho-ten");
const tbHoTen = document.getElementById("tb-ho-ten");
const cacONhap = [hoTen, email, matKhau, xacNhan];

function kiemTraHoTenVaHienThi() {
    hienThiKetQua(hoTen, tbHoTen, kiemTraHoTen(hoTen.value));
}
```

## Quy ước đặt tên

- Tên tệp và thư mục đặt bằng tiếng Anh theo yêu cầu của bài (`index.html`, `css/style.css`, `js/script.js`, `images/demo.png`).
- Tên biến, hàm trong JavaScript và tên lớp trong CSS dùng tiếng Việt không dấu, thống nhất với nhau: `theDk` ↔ `.the-dk`, `hoTen` ↔ `#ho-ten`, `tbThanhCong` ↔ `#tb-thanh-cong`, `kiemTraEmail()`, `hienThiKetQua()`…
- Nếu muốn chuyển toàn bộ sang tiếng Anh, có thể đổi tương ứng: `theDk` → `formEl`, `hoTen` → `fullName`, `tbThanhCong` → `successBox`, `kiemTraHoTen()` → `validateFullName()`, `hienThiKetQua()` → `renderResult()`.

## Cách chạy

### Cài đặt

Không cần cài đặt thư viện. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex17
```

### Chạy ứng dụng

Mở trực tiếp `ex17/index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 8000
```

hoặc dùng Node.js:

```bash
npx serve ex17
```

Sau đó truy cập địa chỉ máy chủ in ra (ví dụ `http://localhost:8000`), nhập dữ liệu vào bốn ô để xem viền xanh/đỏ và thông báo thay đổi ngay khi gõ, sau đó bấm **Đăng ký** để kiểm tra toàn bộ biểu mẫu. Có thể dùng thêm extension **Live Server** của VS Code.

## Tác giả

Mai Thị Quyên - msv 2551271207
