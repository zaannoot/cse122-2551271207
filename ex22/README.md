# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả

Trang minh hoạ kỹ thuật Dark / Light Theme hiện đại: toàn bộ bảng màu khai báo bằng
biến CSS (Custom Properties) trong `:root` cho chế độ Sáng và ghi đè trong `body.toi`
cho chế độ Tối. Nút gạt hình viên thuốc (Toggle Switch) bên phải thanh đầu trang dùng
JavaScript để thêm/bỏ class `.toi` trên `<body>`, mọi thành phần tự đổi màu nhờ
`transition` mượt, không bị giật.

- Thanh đầu trang (`.thanh-dau`): tiêu đề “Chế độ Tối / Sáng” bên trái, nút gạt
  `.cong-gat` 64×32px bên phải với chấm tròn trắng 24px trượt ngang 32px.
- Ba thẻ minh hoạ: Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt.
- Dòng trạng thái cuối trang tự cập nhật theo chế độ hiện tại (SÁNG / TỐI).
- Lựa chọn chế độ được ghi nhớ bằng `localStorage`, mở lại trang vẫn giữ nguyên.
- Không sử dụng ảnh ngoài; `images/demo.png` chỉ là ảnh chụp giao diện minh hoạ.

## Cấu trúc thư mục

```
ex22/
├── index.html          # trang chính
├── css/
│   └── style.css       # toàn bộ CSS, nạp trong <head> bằng <link>
├── js/
│   └── script.js       # toàn bộ JavaScript, nạp trước </body>
├── images/
│   └── demo.png        # ảnh chụp giao diện chế độ Tối
├── .gitignore
├── package.json
└── README.md
```

## Ảnh demo

![Giao diện chế độ Tối](images/demo.png)

## Kỹ thuật chính

- **Biến CSS theo chế độ** — bảng màu chế độ Sáng trong `:root`, ghi đè trong `body.toi`:

  | Biến | Sáng (`:root`) | Tối (`body.toi`) |
  |---|---|---|
  | `--nen` | `#ffffff` | `#0f172a` |
  | `--chu` | `#0f172a` | `#e2e8f0` |
  | `--the` | `#f1f5f9` | `#1e293b` |
  | `--vien` | `#e2e8f0` | `#334155` |
  | `--nhan` | `#2563eb` | `#60a5fa` |

- **Nút gạt viên thuốc**: `.cong-gat` 64×32px, bo tròn 16px; chấm `.knob` 24px đặt
  `top/left: 4px`, khi Tối trượt `translateX(32px)`; nền nút dùng `--gat-tat`
  (xám `#cbd5e1` khi Sáng, xanh `#60a5fa` khi Tối).
- **Chuyển màu mượt**: `transition: background-color / color / border-color / transform
  0.3s ease` trên `body`, thẻ, tiêu đề thẻ, nút gạt và chấm tròn.
- **JavaScript tối giản**: một listener `click` trên nút gạt, `classList.toggle("toi")`,
  cập nhật `aria-checked`, `aria-label` và dòng trạng thái; ghi nhớ bằng `localStorage`
  (có `try/catch` cho trình duyệt chặn lưu trữ).
- **Trợ năng**: nút gạt là `<button role="switch" aria-checked>` nên dùng được bằng
  phím Enter/Space; `:focus-visible` hiện viền xanh quanh nút; hover sáng nhẹ nền nút.
- **Responsive**: `@media (max-width: 480px)` thu nhỏ tiêu đề và padding thẻ,
  thanh đầu trang vẫn giữ tiêu đề trái – nút gạt phải.
- **Quy ước đặt tên**: giữ đúng tên đề bài yêu cầu (`.thanh-dau`, `.cong-gat`, `.toi`
  và các biến `--nen`, `--chu`, `--the`, `--vien`, `--nhan`); các class phụ còn lại
  đặt tiếng Anh chữ thường (`cards`, `card`, `card-title`, `card-text`, `knob`,
  `status-note`).

## Trích đoạn mã

CSS — khai báo và ghi đè biến màu:

```css
:root {
    --nen: #ffffff;
    --chu: #0f172a;
    --the: #f1f5f9;
    --vien: #e2e8f0;
    --nhan: #2563eb;
}

body.toi {
    --nen: #0f172a;
    --chu: #e2e8f0;
    --the: #1e293b;
    --vien: #334155;
    --nhan: #60a5fa;
}
```

CSS — nút gạt và chấm trượt:

```css
.cong-gat {
    position: relative;
    width: 64px;
    height: 32px;
    border: 0;
    border-radius: 16px;
    background: var(--gat-tat);
    cursor: pointer;
    transition: background-color var(--chuyen), filter var(--chuyen);
}

.knob {
    position: absolute;
    top: 4px;
    left: 4px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #ffffff;
    transition: transform var(--chuyen);
}

body.toi .knob {
    transform: translateX(32px);
}
```

JavaScript — gạt đổi chế độ:

```js
const doiCheDo = () => {
    body.classList.toggle("toi");
    try {
        localStorage.setItem(KHOA, body.classList.contains("toi") ? "toi" : "sang");
    } catch (e) { /* trình duyệt chặn localStorage */ }
    capNhat();
};

congGat.addEventListener("click", doiCheDo);
```

## Cách chạy

### Cài đặt

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex22
```

### Chạy ứng dụng

```bash
python -m http.server 8000
# hoặc
npm start        # npx serve .
```

Mở `http://localhost:8000` (hoặc mở trực tiếp `index.html`, hoặc dùng Live Server
trong VS Code). Bấm nút gạt ở góc phải thanh đầu trang để đổi Sáng ↔ Tối; lựa chọn
được giữ lại khi tải lại trang.

## Tác giả

Mai Thị Quyên - msv 2551271207
