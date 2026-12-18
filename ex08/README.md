# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu? ..."

## Mô tả

Trang `ex08/index.html` là cổng thông tin nhiều chuyên mục theo bố cục trong đề:

1. **Header**: tiêu đề "Ai? Cái gì? Ở đâu? ..." màu xanh `#1668C1`, gạch chân bằng đường viền `3px solid #1668C1`.
2. **Menu dọc bên trái (`<nav aria-label="Chuyên mục">`)**: nhãn "CHUYÊN MỤC" và 5 liên kết neo `href="#tinh-yeu"`, `href="#suc-khoe"`, `href="#du-lich"`, `href="#am-thuc"`, `href="#am-nhac"`; tất cả đều trỏ tới section có thật trong bài. Mục đang xem được tô đậm bằng JavaScript (theo dõi vị trí cuộn) kèm `aria-current="location"`.
3. **Vùng nội dung chính (`<main id="main-content">`)**: 5 chuyên mục, mỗi chuyên mục có thanh tiêu đề nền xanh `#1668C1` chữ trắng, các bài viết gồm tiêu đề xanh + đoạn tóm tắt bên trái, ảnh minh họa rộng `140px` bên phải và liên kết "Về đầu trang" (`href="#top"`) ở cuối chuyên mục:
   - Tình yêu và gia đình: "Trầu cau" (`traucau.jpg`), "Xây dựng hạnh phúc gia đình qua những bữa cơm hàng ngày" (`comtrua.jpg`).
   - Sức khỏe: "10 lời khuyên trong dinh dưỡng" (`Suc_khoe_03.jpg`), "Làm sao để bỏ thuốc lá?" (`nosmoke.jpg`).
   - Du lịch: "Đà Nẵng – thành phố đáng sống" (bài viết ngắn, không có ảnh trong đề).
   - Ẩm thực: "Các món ăn dân dã" (`Am_thuc.jpg`).
   - Âm nhạc: "Nhạc thiếu nhi" (`nhac_thieu_nhi.jpg`), "Dân ca" (`Nhac_dan_ca.jpg`).
4. Cuộn mượt giữa các neo nhờ `scroll-behavior: smooth` trên thẻ `html`; mỗi section có `scroll-margin-top: 12px` để tiêu đề không dính sát mép trên khi nhảy neo.
5. Liên kết "Bỏ qua tới nội dung" (`.skip-link`) là phần tử đầu tiên trong trang, ẩn khỏi giao diện và chỉ hiện khi nhận focus bàn phím; hỗ trợ dark mode bằng `@media (prefers-color-scheme: dark)`.

## Cấu trúc thư mục

```
ex08/
├── README.md
├── .gitignore
├── index.html
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── Nhac_dan_ca.jpg
    ├── Suc_khoe_03.jpg
    ├── comtrua.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── traucau.jpg
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- HTML5 ngữ nghĩa: `<header>`, `<nav aria-label="Chuyên mục">`, `<main id="main-content" tabindex="-1">`, `<section>`, `<article>`, `<h1>`–`<h3>`.
- Bố cục 2 cột `.bo-cuc` dùng CSS Grid `grid-template-columns: 210px 1fr`; mỗi bài viết `.bai` dùng grid `1fr 140px` (chữ bên trái, ảnh `140px` bên phải), `align-items: start`.
- Liên kết neo nội bộ tới từng chuyên mục (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`) và `#top` cho "Về đầu trang"; `html { scroll-behavior: smooth; }` cho cuộn mượt.
- Mục menu đang xem: script nhỏ (inline) theo dõi sự kiện `scroll` (rAF-throttled) và `resize`, xác định section cuối cùng có mép trên đã vượt qua mốc 30% chiều cao màn hình (khi cuộn chạm cuối trang thì chọn section cuối), rồi gắn class `.active` + `aria-current="location"` cho liên kết tương ứng.
- Biến CSS tập trung trong `:root` (`--primary`, `--page-bg`, `--surface`, `--nav-bg`, `--border`, `--divider`, `--text`, `--muted`, `--shadow`, …); bộ màu tối khai báo lại trong `@media (prefers-color-scheme: dark)`.
- Ảnh minh họa có đủ thuộc tính `width`/`height` đúng kích thước gốc (`traucau.jpg` 90×90, `Suc_khoe_03.jpg` 90×77, `nhac_thieu_nhi.jpg` 118×63, …) để trình duyệt giữ chỗ trước khi ảnh tải xong.
- Skip link `.skip-link` ẩn bằng `position: absolute; left: -9999px` và hiện ra khi `:focus`.
- Thanh tiêu đề chuyên mục `h2`: nền `var(--section-bg)`, chữ trắng, `padding: 6px 12px`, bo góc `3px`; tiêu đề bài `h3` 14px in đậm; đoạn tóm tắt `.bai p` 14px/1.6.
- Đường phân cách giữa các bài: `border-bottom: 1px dashed var(--divider)`.
- Trang giới hạn `max-width: 960px` căn giữa trên nền `var(--page-bg)`, font Arial.
- Responsive: dưới `700px` chuyển 1 cột, ảnh thu còn `100px`.

## Cách chạy

Không cần cài đặt. Mở `ex08/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
