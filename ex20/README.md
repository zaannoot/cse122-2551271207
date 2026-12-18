# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Mô tả

1. Khung ảnh bo góc nền tối chứa ảnh hoa hồng động `images/hoahong.gif` và tiêu đề “Special For You” màu vàng kim (chữ nghiêng, đậm, chuyển sắc bằng `background-clip: text`).
2. Thanh 13 nút chọn hiệu ứng: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha. Nút đang chọn có nền xanh `#0D6EFD`, mặc định là Gray.
3. Bấm mỗi nút sẽ đổi hiệu ứng cho ảnh với chuyển cảnh mượt 0.5s; trạng thái nút được đánh dấu bằng class `dang-chon`.

## Cấu trúc thư mục

```
ex20/
├── index.html
├── css/
│   └── style.css
└── images/
    ├── hoahong.gif
    └── demo.png
```

## Ảnh demo

![Demo](images/demo.png)

## Kỹ thuật chính

- 13 hiệu ứng bằng CSS `filter` và `transform`: `grayscale`, `invert`, `scaleX(-1)`/`scaleY(-1)`, `drop-shadow` (Glow, Shadow, Bold Shadow, DropShadow), `blur`, `opacity` (Alpha).
- Hiệu ứng Wave dùng SVG Filter (`feTurbulence` + `feDisplacementMap`) gắn qua `filter: url(#song)`.
- Hiệu ứng Mask dùng `mask-image: radial-gradient(...)` để làm mờ dần rìa ảnh.
- Tiêu đề vàng kim dùng `linear-gradient` + `-webkit-background-clip: text` để tô chữ chuyển sắc.
- JavaScript nhỏ (inline) lắng nghe sự kiện click trên thanh nút, chuyển class `dang-chon` và đổi class hiệu ứng của ảnh.
- Chuyển cảnh mềm bằng `transition: filter, transform, opacity, mask-image 0.5s ease`.

## Cách chạy

Mở trực tiếp file `index.html` bằng trình duyệt.

## Tác giả

Mai Thị Quyên - msv 2551271207
