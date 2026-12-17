# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu? ..."

## Mô tả

Trang `ex08/index.html` là cổng thông tin nhiều chuyên mục theo bố cục trong đề:

1. **Header**: tiêu đề "Ai? Cái gì? Ở đâu? ..." màu xanh `#1668C1`, gạch chân bằng đường viền `3px solid #1668C1`.
2. **Menu dọc bên trái (`<nav>`)**: nhãn "CHUYÊN MỤC" và 5 liên kết neo `href="#tinh-yeu"`, `href="#suc-khoe"`, `href="#du-lich"`, `href="#am-thuc"`, `href="#am-nhac"`.
3. **Vùng nội dung chính (`<main>`)**: 4 chuyên mục, mỗi chuyên mục có thanh tiêu đề nền xanh `#1668C1` chữ trắng, các bài viết gồm tiêu đề xanh + đoạn tóm tắt bên trái, ảnh minh họa rộng `140px` bên phải và liên kết "Về đầu trang" (`href="#top"`) ở cuối chuyên mục:
   - Tình yêu và gia đình: "Trầu cau" (`traucau.jpg`), "Xây dựng hạnh phúc gia đình qua những bữa cơm hàng ngày" (`comtrua.jpg`).
   - Sức khỏe: "10 lời khuyên trong dinh dưỡng" (`Suc_khoe_03.jpg`), "Làm sao để bỏ thuốc lá?" (`nosmoke.jpg`).
   - Ẩm thực: "Các món ăn dân dã" (`Am_thuc.jpg`).
   - Âm nhạc: "Nhạc thiếu nhi" (`nhac_thieu_nhi.jpg`), "Dân ca" (`Nhac_dan_ca.jpg`).
4. Cuộn mượt giữa các neo nhờ `scroll-behavior: smooth` trên thẻ `html`.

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

- HTML5 ngữ nghĩa: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<h1>`–`<h3>`.
- Bố cục 2 cột `.bo-cuc` dùng CSS Grid `grid-template-columns: 210px 1fr`; mỗi bài viết `.bai` dùng grid `1fr 140px` (chữ bên trái, ảnh `140px` bên phải), `align-items: start`.
- Liên kết neo nội bộ tới từng chuyên mục (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`) và `#top` cho "Về đầu trang"; `html { scroll-behavior: smooth; }` cho cuộn mượt.
- Thanh tiêu đề chuyên mục `h2`: nền `#1668C1`, chữ trắng, `padding: 6px 12px`, bo góc `3px`; tiêu đề bài `h3` 14px in đậm màu `#1668C1`.
- Đường phân cách giữa các bài: `border-bottom: 1px dashed #DCE4F0`.
- Trang giới hạn `max-width: 960px` căn giữa trên nền `#EAEFF4`, font Arial 12px/14px, chữ màu đen.
- Responsive: dưới `700px` chuyển 1 cột, ảnh thu còn `100px`.

## Cách chạy

Không cần cài đặt. Mở `ex08/index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
