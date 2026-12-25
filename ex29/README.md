# Bài 29 – Bảng kết quả học tập & Phân trang (Bootstrap 6)

Trang quản trị “Bảng kết quả học tập” dựng bằng Bootstrap 6.0.0-alpha.2: thẻ `.card` gồm thanh tiêu đề kèm huy hiệu học kỳ, bảng kết quả 5 sinh viên (đầu bảng tối, hàng kẻ sọc, huy hiệu Đạt / Thi lại) và thanh phân trang Trước / 1 / 2 / 3 / Sau có JavaScript chuyển trang.

## Description

- Trang dùng `<body class="bg-1 py-7">`, nội dung trong `<main class="container">` → `section.card.shadow-sm` → `div.card-body.p-7`.
- Thanh tiêu đề `header.table-toolbar.d-flex.justify-content-between.align-items-center.flex-wrap.gap-3.mb-5`: bên trái `h4.fw-bold.mb-0` “Bảng kết quả học tập”, bên phải `span.badge.badge-lg.theme-primary` “Học kỳ 2 - 2026”.
- Bảng `div.table-responsive` → `table.table.table-striped.table-hover.align-middle.results-table.mb-0` (kèm `aria-label`), đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột `th[scope="col"]`: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`.
- Thân bảng `tbody` hiển thị 5 sinh viên:

| # | Mã SV | Họ và tên | Lớp | Điểm TB | Trạng thái |
| --- | --- | --- | --- | --- | --- |
| 1 | 2251172001 | Nguyễn Văn An | 64KTPM1 | 8.6 | `badge theme-success` Đạt |
| 2 | 2251172002 | Trần Thị Bình | 64KTPM1 | 7.9 | `badge theme-success` Đạt |
| 3 | 2251172003 | Lê Hoàng Cường | 64KTPM2 | 6.5 | `badge theme-success` Đạt |
| 4 | 2251172004 | Phạm Minh Dũng | 64KTPM2 | 4.2 | `badge theme-warning` Thi lại |
| 5 | 2251172005 | Hoàng Thu Hà | 64CNTT1 | 9.1 | `badge theme-success` Đạt |

- Chân thẻ `footer.table-footer.mt-5` chứa `nav[aria-label="Phân trang bảng kết quả học tập"]` → `ul.pagination.justify-content-center.mb-0` với 5 mục `li.page-item > a.page-link`: Trước (`.disabled`, `aria-disabled="true"`, `tabindex="-1"`), 1 (`.active`, `aria-current="page"`), 2, 3, Sau. Dưới thanh phân trang là `p#page-status[aria-live="polite"]` “Đang xem trang 1 / 3”.
- `js/main.js` (ES module: `const`, arrow function, `addEventListener`): bấm số trang hoặc Trước / Sau để chuyển `.active` và `aria-current="page"`, bật / tắt `.disabled` cho Trước / Sau ở trang đầu / cuối, cập nhật dòng trạng thái; chặn nhảy `#` bằng `preventDefault()`.

## Installation

Không cần cài đặt thêm; trang nạp Bootstrap 6 qua CDN jsDelivr nên cần Internet khi mở. Tải repository về máy:

```bash
git clone https://github.com/zaannoot/cse122-2551271207.git
cd cse122-2551271207/ex29
```

## Usage

Mở trực tiếp `ex29/index.html` bằng trình duyệt, hoặc chạy server tĩnh trong thư mục `ex29`:

```bash
python -m http.server 8000
```

Sau đó vào http://localhost:8000. Nếu có Node.js/npm:

```bash
npm install
npm start
```

Hoặc **Open with Live Server** trong VS Code. Thử bấm các nút 1, 2, 3, Trước, Sau để chuyển trang; thu hẹp trình duyệt xuống 375px để thấy `.table-responsive` xuất hiện thanh cuộn ngang.

## Cấu trúc

```
ex29/
├── index.html              # tiêu đề, bảng 5 sinh viên và phân trang
├── css/style.css           # token, bảng, huy hiệu, phân trang, responsive, dark, reduced motion
├── js/main.js              # chuyển trang active, bật/tắt Trước/Sau, cập nhật trạng thái
├── images/
│   ├── favicon.svg         # biểu tượng trang
│   ├── demo.png            # ảnh chụp giao diện thật 1280×541 (trang 1)
│   └── demo-page2.png      # ảnh chụp khi bấm trang 2
├── package.json            # lệnh npm start và devDependency serve
└── README.md
```

## Thông số

| Thành phần | Lớp / thuộc tính | Ý nghĩa |
| --- | --- | --- |
| Khung trang | `body.bg-1.py-7`, `.container` | Nền xám nhạt; `.container` mặc định của Bootstrap 6 (1200px ở màn hình ≥ 1280px) |
| Thẻ | `section.card.shadow-sm` → `div.card-body.p-7` | Nền trắng, bo góc 12px, bóng nhẹ, padding 24px |
| Thanh tiêu đề | `header.table-toolbar.d-flex.justify-content-between.align-items-center.flex-wrap.gap-3.mb-5` | Tiêu đề và huy hiệu 2 bên; CSS khai báo thêm `justify-content`, `align-items`, `flex-wrap`, `gap` |
| Tiêu đề | `h4.fw-bold.mb-0` “Bảng kết quả học tập” | 20px, đậm 700, cách bảng 16px |
| Huy hiệu học kỳ | `span.badge.badge-lg.theme-primary` “Học kỳ 2 - 2026” | Nền xanh primary, chữ trắng, padding 8px 16px, bo 12px |
| Bảng | `div.table-responsive` → `table.table.table-striped.table-hover.align-middle.results-table.mb-0` | Cuộn ngang trên màn hình nhỏ; hàng kẻ sọc, đổi màu khi hover, canh giữa theo chiều dọc; `min-width: 40rem` (36rem ở mobile) |
| Đầu bảng | `<thead data-bs-theme="dark">` | Thay `.table-dark` (đã bỏ ở v6): nền tối, chữ sáng; `th` 600, `white-space: nowrap` |
| Ô dữ liệu | `td`, `.student-code`, `.score` | Padding 12px; mã SV và điểm dùng `font-variant-numeric: tabular-nums`; điểm căn phải |
| Huy hiệu trạng thái | `span.badge.theme-success`, `span.badge.theme-warning` | `theme-*` tự chọn màu chữ tương phản (chữ trắng trên xanh, chữ tối trên vàng); rộng tối thiểu 4.25rem |
| Phân trang | `nav[aria-label]` → `ul.pagination.justify-content-center.mb-0` | Danh sách `li.page-item > a.page-link`; `.active` nền xanh chữ trắng, `.disabled` xám; CSS khai báo `justify-content: center`, `flex-wrap: wrap` |
| Trạng thái trang | `p#page-status[aria-live="polite"]` | “Đang xem trang 1 / 3”, chữ 14px màu `--bs-fg-3`, tự cập nhật khi đổi trang |
| Biến CSS | `--card-radius`, `--motion-duration`, `--focus-ring-width`, `--focus-ring-color` | Gom bo góc, thời lượng chuyển màu nút trang và vòng focus 3px |
| Chế độ tối | `:root { color-scheme: light dark }` + `@media (prefers-color-scheme: dark)` | Token `light-dark()` của Bootstrap 6 tự đổi nền / chữ; đầu bảng thành `#1b2027`, vòng focus sáng hơn `#6ea8fe` |
| Responsive | `@media (max-width: 575.98px)` | Thanh tiêu đề căn giữa và xếp dọc, tiêu đề 18px, `min-width` bảng 36rem để cuộn ngang, nút trang gọn hơn |
| Giảm chuyển động | `@media (prefers-reduced-motion: reduce)` | Tắt `transition` của `.page-link`, `scroll-behavior: auto` cho vùng cuộn bảng |

## Trích đoạn mã

```html
<div class="table-responsive">
    <table class="table table-striped table-hover align-middle results-table mb-0" aria-label="Kết quả học tập học kỳ 2 năm 2026 của 5 sinh viên">
        <thead data-bs-theme="dark">
            <tr>
                <th scope="col" class="col-index">#</th>
                <th scope="col">Mã SV</th>
                <th scope="col">Họ và tên</th>
                <th scope="col">Lớp</th>
                <th scope="col" class="text-end">Điểm TB</th>
                <th scope="col">Trạng thái</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td class="student-code">2251172001</td>
                <td>Nguyễn Văn An</td>
                <td>64KTPM1</td>
                <td class="text-end fw-semibold score">8.6</td>
                <td><span class="badge theme-success">Đạt</span></td>
            </tr>
        </tbody>
    </table>
</div>
```

```js
const setActivePage = (page) => {
    currentPage = Math.min(Math.max(page, 1), totalPages);
    pageLinks.forEach((link) => {
        if (!isPageNumber(link.dataset.page)) {
            return;
        }
        const item = link.closest(".page-item");
        const isActive = Number(link.dataset.page) === currentPage;
        item.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
    setDisabled(prevLink, currentPage === 1);
    setDisabled(nextLink, currentPage === totalPages);
    if (pageStatus) {
        pageStatus.textContent = `Đang xem trang ${currentPage} / ${totalPages}`;
    }
};
```

## Ảnh demo

![Giao diện Bài 29 – Bảng kết quả học tập và phân trang](images/demo.png)

![Bấm trang 2 – nút Trước được bật, dòng trạng thái cập nhật](images/demo-page2.png)

Hai ảnh chụp thật 1280×541 ở chế độ Sáng, đúng bố cục đề cập nhật ngày 10/12/2026 (mock đính kèm là bản cũ “Danh sách sinh viên” kiểu Bootstrap 5 nên đề PDF được ưu tiên).

## Kiểm tra

Đã kiểm chứng bằng Chrome headless qua CDP:

- Bố cục 1280px: container 1200px, thẻ 1176px bo 12px bóng nhẹ, padding thân thẻ 24px, thanh tiêu đề 2 bên (`space-between`), tiêu đề 20px đậm, huy hiệu xanh chữ trắng; bảng rộng 1126px, đầu bảng nền tối chữ sáng, 5 dòng cao 49px kẻ sọc xen kẽ, điểm căn phải, huy hiệu Đạt / Thi lại đúng màu, không có thanh cuộn dọc bên trong bảng.
- Phân trang: 5 mục đúng thứ tự, trang 1 `.active` + `aria-current="page"`, Trước `.disabled`; bấm 2 → `.active` chuyển sang 2, Trước bật lại; bấm Sau → trang 3 và Sau bị khóa; ở trang 3 bấm Sau thêm không đổi; bấm 1 quay lại đầu; URL không đổi `#`.
- Bàn phím: Tab theo thứ tự 1 → 2 → 3 → Sau (bỏ qua Trước khi còn khóa), Enter kích hoạt đổi trang; vòng focus `:focus-visible` 3px rõ ràng; hover dòng đổi nền theo `.table-hover`.
- Responsive 320–1280px: không tràn ngang toàn trang; tại 375px `.table-responsive` cuộn ngang (576px > 301px), thanh tiêu đề căn giữa xếp dọc, phân trang vẫn vừa khung.
- Chế độ Tối: nền / thẻ / bảng tối, chữ sáng, đầu bảng `#1b2027` tách khỏi nền thẻ, nút trang active xanh chữ trắng; `prefers-reduced-motion` tắt transition của `.page-link`; 0 lỗi console / mạng.

## Ghi chú

- Đề cập nhật ngày 10/12/2026 sang Bootstrap 6.0.0-alpha.2: dùng `thead[data-bs-theme="dark"]` thay `.table-dark`, `badge theme-success / theme-warning / theme-primary` thay `text-bg-*`, `mb-5` = 1rem, `p-7` = 1.5rem; JS Bootstrap chỉ có dạng module nên cả bundle và `js/main.js` đều nạp bằng `type="module"` ở cuối `<body>`.
- Bảng đặt `aria-label` thay cho `<caption class="visually-hidden">` vì caption ẩn vẫn chiếm 1px chiều cao làm `.table-responsive` sinh thanh cuộn dọc ở desktop.
- Trang không dùng ảnh ngoài; favicon là SVG trong `images/`. Hai ảnh `demo.png`, `demo-page2.png` chỉ phục vụ README / minh họa.
- Khi không có Internet, tải `bootstrap.min.css` và `bootstrap.bundle.min.js` về thư mục local rồi thay hai URL CDN trong `index.html`.

## Tác giả

Mai Thị Quyên - msv 2551271207

## Author / Contact

- Họ tên: Mai Thị Quyên
- MSSV: 2551271207
- GitHub: https://github.com/zaannoot
- Email: maiquyen120507@gmail.com
