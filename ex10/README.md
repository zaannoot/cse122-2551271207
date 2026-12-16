Repository nộp bài thực hành môn CSE122 (Lập trình Web). Mỗi bài là một thư mục `exNN`,
toàn bộ tên thư mục và tệp đặt bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang.

## Danh sách bài

| Thư mục | Nội dung |
|---------|----------|
| `ex09/` | CV Online – bố cục 2 cột, chip kỹ năng, responsive, dark mode, kiểu in ấn |
| `ex10/` | Form liên hệ – 5 hàng, kiểm tra hợp lệ HTML5, ARIA, dark mode |

## Cấu trúc thư mục

```
cse122-<mã sinh viên>/
 ex10/
    ├── README.md
    ├── .gitignore
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        └── Bai10.png
```

## Bài 10: Form liên hệ

### Mô tả
Trang `ex10/index.html` gồm một thẻ form "Liên hệ với chúng tôi" với 5 hàng:

1. Họ và tên + Email (bắt buộc, có `aria-required`).
2. Số điện thoại (có `pattern`) + Chủ đề (`select`).
3. Nội dung (`textarea`).
4. Checkbox "Tôi đồng ý nhận email phản hồi" (không tích sẵn).
5. Hai nút: **Gửi liên hệ** và **Nhập lại**, có trạng thái hover, active và focus.

### Kỹ thuật chính
- HTML5 ngữ nghĩa: `main`, `article`, `header`, `form`, `label` gắn với `input` bằng `for`/`id`.
- CSS Grid cho hàng 2 cột, Flexbox cho hàng checkbox và hàng nút.
- Biến CSS trong `:root`, giao diện tối bằng `prefers-color-scheme: dark`.
- Responsive: dưới 600px form chuyển thành 1 cột.
- Tên class bằng tiếng Anh: `form-card`, `two-col-row`, `field`, `checkbox-row`, `button-row`, `btn-submit`, `btn-reset`.

### Ảnh demo
![Demo](ex10/images/Bai10.png)

## Cách chạy
Không cần cài đặt. Mở `ex10/index.html` (hoặc `ex09/index.html`) bằng trình duyệt.
Có thể dùng Live Server của VS Code để tải lại trang tự động.

## Quy ước commit
Dùng Conventional Commits, ví dụ: `feat: dung khung form lien he`,
`style: them CSS grid 2 cot`, `docs: them README`.

## Tác giả
Mai Thị Quyên - msv 2551271207
