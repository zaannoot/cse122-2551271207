# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả

Ứng dụng quản lý danh sách việc cần làm viết bằng HTML, CSS và JavaScript thuần:

1. Hiển thị danh sách việc cần làm với các việc mẫu ban đầu.
2. Thêm việc mới bằng ô nhập và nút **Thêm** (hoặc nhấn Enter); bỏ qua nội dung rỗng.
3. Đánh dấu việc đã hoàn thành bằng cách nhấn vào dòng hoặc vào ô kiểm (gạch ngang tên việc).
4. Xoá từng việc bằng nút **Xoá**.
5. Thống kê số việc chưa hoàn thành ở chân trang, có thông báo khi danh sách trống.

## Cấu trúc thư mục

```
ex16/
├── .gitignore
├── README.md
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

## Cách chạy

### Cài đặt

Không cần cài đặt thư viện. Chỉ cần tải mã nguồn về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex16
```

### Chạy ứng dụng

Mở trực tiếp `ex16/index.html` trong trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`. Có thể dùng thêm extension **Live Server** của VS Code để tự động tải lại trang.

## Kỹ thuật chính

- **HTML ngữ nghĩa**: `<article>`, `<header>`, `<form>`, `<ul>`/`<li>`, `<button type="submit">`.
- **CSS**:
  - Biến CSS (`:root`) cho toàn bộ màu sắc, bóng đổ và bán kính góc.
  - Giao diện responsive với `@media (max-width: 620px)` (thẻ rộng 100%, thanh nhập xếp dọc).
  - Chế độ tối tự động theo hệ điều hành với `@media (prefers-color-scheme: dark)`.
  - Trạng thái `:hover`, `:active`, `:focus-visible` cho nút và từng dòng việc.
- **JavaScript**:
  - Dùng hàm mũi tên (arrow function), `const`, template literal.
  - **Uỷ quyền sự kiện (event delegation)**: gắn một listener `click` và một listener `keydown` trên `#danh-sach` thay vì gắn cho từng `<li>`.
  - **Cập nhật DOM tăng dần**: chỉ sửa đúng dòng vừa thao tác thay vì render lại toàn bộ danh sách, giữ nguyên trạng thái focus bàn phím.
  - Chống XSS bằng cách chỉ dùng `textContent`.
- **Trợ năng (accessibility)**:
  - `<label class="sr-only" for="o-nhap">` cho ô nhập.
  - Ô kiểm hoàn thành có `role="checkbox"`, `aria-checked`, `aria-label`, `tabindex="0"` và thao tác được bằng bàn phím (Space/Enter).
  - Vùng thống kê `#chan-trang` có `aria-live="polite"` để trình đọc màn hình đọc số việc còn lại.
- **Trạng thái danh sách trống**: khi xoá hết việc, hiển thị thông báo "Chưa có việc nào. Hãy thêm việc cần làm ở trên!".
- **Hiệu năng**: nạp script bằng `defer` trong `<head>`.

## Tính năng

- Thêm việc mới (không nhận nội dung rỗng).
- Đánh dấu hoàn thành bằng chuột hoặc bàn phím (Tab tới ô kiểm, nhấn Space/Enter).
- Xoá từng việc.
- Đếm số việc chưa hoàn thành theo thời gian thực.
- Thông báo khi danh sách trống.
- Tự thích ứng màn hình nhỏ và chế độ tối.

## Tác giả

Mai Thị Quyên - msv 2551271207
