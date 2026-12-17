# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Mô tả

Trang `ex16/index.html` là ứng dụng quản lý danh sách việc cần làm chạy hoàn toàn bằng JavaScript:

1. Khung ứng dụng `.ung-dung` rộng 600px, nền trắng, bo góc 12px, đổ bóng, căn giữa trang trên nền `#f6f7fb`.
2. Phần đầu `header` nền tím `#6d28d9`: tiêu đề "Danh sách việc cần làm" (20px, đậm) và dòng mô tả màu tím nhạt `#ede9fe`.
3. Thanh nhập `.thanh-nhap`: ô nhập văn bản (placeholder "Nhập việc cần làm...") kèm nút **Thêm** màu tím; bấm **Thêm** hoặc nhấn `Enter` để thêm việc mới (tự động cắt khoảng trắng hai đầu, bỏ qua nội dung rỗng).
4. Danh sách `.danh-sach`: mỗi việc là một dòng `li` gồm ô đánh dấu `.o-kiem`, tên việc `.ten-viec` và nút **Xoá** màu hồng nhạt.
   - Nhấp vào dòng để đánh dấu/bỏ đánh dấu hoàn thành: ô đánh dấu chuyển tím đặc, chữ chuyển xám `#9ca3af` và gạch ngang.
   - Bấm **Xoá** để xoá việc đó (không ảnh hưởng các việc khác).
5. Chân trang `.chan-trang` hiển thị số việc chưa hoàn thành, ví dụ "Còn 2 việc chưa hoàn thành", cập nhật ngay sau mỗi thao tác.

## Cấu trúc thư mục

```
ex16/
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

- Bố cục: `body` dùng flexbox căn giữa; `.ung-dung` rộng 600px, `border-radius: 12px`, `overflow: hidden`, `box-shadow: 0 14px 34px rgba(0, 0, 0, 0.1)`.
- Thanh nhập: `.thanh-nhap` là `<form>` dùng `display: flex; gap: 12px; padding: 18px 24px;`; input và nút cao 40px, bo góc 8px; nút **Thêm** nền `#6d28d9`, chữ trắng đậm, `padding: 0 19px`.
- Dòng việc: `.danh-sach li` dùng flex căn giữa, đệm `11.5px 24px`, đường phân cách nét đứt mảnh màu `#ede9fe` vẽ bằng `repeating-linear-gradient` (cách lề 24px hai bên như mẫu); ô đánh dấu `.o-kiem` 21×21px, viền 2px `#a78bfa`, bo góc 6px; nút **Xoá** nền `#fde2e2`, chữ `#b91c1c`, bo góc 6px.
- Trạng thái hoàn thành: lớp `done` trên `li` đổi nền ô đánh dấu sang `#6d28d9` và gạch ngang tên việc.
- Dữ liệu: mảng `congViec` gồm các đối tượng `{ ten, xong }` (khởi tạo 3 việc mẫu như ảnh demo); hàm `veDanhSach()` vẽ lại danh sách và đếm số việc chưa xong bằng `filter().length`.
- Sự kiện: form `submit` (`preventDefault`) để thêm việc; mỗi `li` nghe `click` để đảo trạng thái `xong`; nút **Xoá** dùng `stopPropagation()` rồi `splice()` khỏi mảng.
- An toàn: tên việc luôn gán bằng `textContent` (không dùng `innerHTML`) nên nội dung người dùng nhập như thẻ HTML không được thực thi.
- Giao diện đáp ứng: màn hình ≤ 620px thì thân trang thêm đệm 12px, khung rộng 100%, thanh nhập xếp dọc và nút **Thêm** giãn hết chiều ngang.

## Cách chạy

Không cần cài đặt. Mở `ex16/index.html` bằng trình duyệt, nhập việc mới rồi bấm **Thêm** (hoặc `Enter`), nhấp vào từng dòng để đánh dấu hoàn thành và bấm **Xoá** để xoá việc.

## Tác giả

Mai Thị Quyên - msv 2551271207
