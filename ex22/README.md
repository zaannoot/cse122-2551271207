# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Mô tả

Trang minh hoạ kỹ thuật Dark / Light Theme hiện đại: toàn bộ bảng màu khai báo bằng
biến CSS (Custom Properties) trong `:root` cho chế độ Sáng và ghi đè trong `body.toi`
cho chế độ Tối. Nút gạt hình viên thuốc (Toggle Switch) bên phải thanh đầu trang dùng
JavaScript để thêm/bỏ class `.toi` trên `<body>`, mọi thành phần tự đổi màu nhờ
`transition` mượt, không bị giật.

- Thanh đầu trang (`.thanh-dau`): tiêu đề “Chế độ Tối / Sáng” bên trái, nút gạt
  `.cong-gat` 64×32px bên phải với chấm tròn trắng 24px trượt ngang 32px.
- Ba thẻ minh hoạ: Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt — xếp
  **3 cột ngang trên desktop** (`.cards` dùng CSS Grid) và gộp 1 cột trên màn hình ≤ 768px.
- Lần đầu mở trang (chưa có lựa chọn trong `localStorage`), giao diện theo cài đặt hệ
  điều hành qua `@media (prefers-color-scheme: dark)` và `matchMedia`.
- Dòng trạng thái cuối trang tự cập nhật theo chế độ hiện tại (SÁNG / TỐI) và có
  `aria-live="polite"` để trình đọc màn hình thông báo khi đổi chế độ.
- Lựa chọn chế độ được ghi nhớ bằng `localStorage`, mở lại trang vẫn giữ nguyên; khi
  người dùng chủ động chọn Sáng trên hệ điều hành Tối, class `body.sang` ghi đè lại
  bảng màu Sáng.
- Không sử dụng ảnh ngoài; `images/demo-toi.png`, `images/demo-sang.png` là ảnh chụp
  giao diện thật, `images/demo.png` là ảnh mock gốc.

## Cấu trúc thư mục

```
ex22/
├── index.html          # trang chính, nạp script bằng defer trong <head>
├── css/
│   └── style.css       # toàn bộ CSS, nạp trong <head> bằng <link>
├── js/
│   └── script.js       # toàn bộ JavaScript, nạp bằng defer trong <head>
├── images/
│   ├── demo-toi.png    # ảnh chụp giao diện chế độ Tối
│   ├── demo-sang.png   # ảnh chụp giao diện chế độ Sáng
│   └── demo.png        # ảnh mock gốc đề bài
├── .gitignore
├── package.json
└── README.md
```

## Ảnh demo

![Giao diện chế độ Tối](images/demo-toi.png)

![Giao diện chế độ Sáng](images/demo-sang.png)

## Kỹ thuật chính

- **Biến CSS theo chế độ** — bảng màu chế độ Sáng trong `:root`, ghi đè trong `body.toi`:

  | Biến | Sáng (`:root`) | Tối (`body.toi`) |
  |---|---|---|
  | `--nen` | `#ffffff` | `#0f172a` |
  | `--chu` | `#0f172a` | `#e2e8f0` |
  | `--the` | `#f1f5f9` | `#1e293b` |
  | `--vien` | `#e2e8f0` | `#334155` |
  | `--nhan` | `#2563eb` | `#60a5fa` |
  | `--cham` | `#ffffff` | `#ffffff` |

- **Theo cài đặt hệ điều hành**: `@media (prefers-color-scheme: dark) { :root { … } }`
  đặt bảng màu Tối làm mặc định; `js/script.js` đọc `matchMedia("(prefers-color-scheme: dark)")`
  khi `localStorage` chưa có giá trị để thêm `.toi`, đồng bộ nút gạt và dòng trạng thái.
  Khi người dùng đã chọn rõ Sáng/Tối, lựa chọn đã lưu luôn được ưu tiên; `body.sang`
  giữ bảng màu Sáng ngay cả khi hệ điều hành đang Tối.
- **Nút gạt viên thuốc**: `.cong-gat` 64×32px, bo tròn 16px; chấm `.knob` 24px đặt
  `top/left: 4px`, màu `var(--cham)`, khi Tối trượt `translateX(32px)`; nền nút dùng
  `--gat-tat` (xám `#cbd5e1` khi Sáng, xanh `#60a5fa` khi Tối).
- **Bố cục 3 thẻ ngang**: `.cards` dùng `display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px` để tận dụng chiều ngang
  trên desktop; `@media (max-width: 768px)` gộp về `1fr` (1 cột).
- **Chuyển màu mượt**: `transition: background-color / color / border-color / transform
  0.3s ease` trên `body`, thẻ, tiêu đề thẻ, nút gạt và chấm tròn.
- **Giảm chuyển động**: `@media (prefers-reduced-motion: reduce)` tắt toàn bộ
  `transition` của nền, thẻ, tiêu đề thẻ, nút gạt, chấm tròn và dòng trạng thái khi
  người dùng bật chế độ giảm chuyển động trong hệ điều hành.
- **JavaScript tối giản**: một listener `click` trên nút gạt, `classList.toggle("toi")`
  và `classList.toggle("sang", !toi)`, cập nhật `aria-checked`, `aria-label` và dòng
  trạng thái; ghi nhớ bằng `localStorage` (có `try/catch` cho trình duyệt chặn lưu trữ).
- **Tải script không chặn hiển thị**: `<script src="js/script.js" defer></script>` đặt
  trong `<head>`, thực thi sau khi DOM được phân tích.
- **Trợ năng**: nút gạt là `<button role="switch" aria-checked>` nên dùng được bằng
  phím Enter/Space; `:focus-visible` hiện viền xanh quanh nút; hover sáng nhẹ nền nút;
  dòng trạng thái `#theme-status` có `aria-live="polite"`.
- **Responsive**: `@media (max-width: 768px)` đưa 3 thẻ về 1 cột;
  `@media (max-width: 480px)` thu nhỏ tiêu đề và padding thẻ, thanh đầu trang vẫn giữ
  tiêu đề trái – nút gạt phải.
- **Quy ước đặt tên**: giữ đúng tên đề bài yêu cầu (`.thanh-dau`, `.cong-gat`, `.toi`
  và các biến `--nen`, `--chu`, `--the`, `--vien`, `--nhan`, `--cham`); các class phụ
  còn lại đặt tiếng Anh chữ thường (`cards`, `card`, `card-title`, `card-text`, `knob`,
  `status-note`, `sang`).

## Trích đoạn mã

CSS — khai báo, ghi đè biến màu và mặc định theo hệ điều hành:

```css
:root {
    --nen: #ffffff;
    --chu: #0f172a;
    --the: #f1f5f9;
    --vien: #e2e8f0;
    --nhan: #2563eb;
    --cham: #ffffff;
}

body.toi {
    --nen: #0f172a;
    --chu: #e2e8f0;
    --the: #1e293b;
    --vien: #334155;
    --nhan: #60a5fa;
}

@media (prefers-color-scheme: dark) {
    :root {
        --nen: #0f172a;
        --chu: #e2e8f0;
        --the: #1e293b;
        --vien: #334155;
        --nhan: #60a5fa;
    }
}
```

CSS — nút gạt, chấm trượt và lưới 3 thẻ:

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
    background: var(--cham);
    transition: transform var(--chuyen);
}

body.toi .knob {
    transform: translateX(32px);
}

.cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 20px;
}
```

JavaScript — đọc lựa chọn/mặc định hệ thống và gạt đổi chế độ:

```js
const heThongToi = Boolean(
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
);

if (daLuu === "toi" || (!daLuu && heThongToi)) {
    body.classList.add("toi");
} else if (daLuu === "sang") {
    body.classList.add("sang");
}

const doiCheDo = () => {
    const toi = !body.classList.contains("toi");
    body.classList.toggle("toi", toi);
    body.classList.toggle("sang", !toi);
    try {
        localStorage.setItem(KHOA, toi ? "toi" : "sang");
    } catch (e) { /* trình duyệt chặn localStorage */ }
    capNhat();
};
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
