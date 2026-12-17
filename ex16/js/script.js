const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");
const thanhNhapEl = document.getElementById("thanh-nhap");
const oNhapEl = document.getElementById("o-nhap");

let congViec = [
  { ten: "Đọc chương HTML5 cơ bản", xong: true },
  { ten: "Làm bài tập CSS Grid", xong: false },
  { ten: "Quay video OBS nộp bài", xong: false },
];

function veDanhSach() {
  danhSachEl.textContent = "";

  congViec.forEach(function (viec, viTri) {
    const dong = document.createElement("li");
    if (viec.xong) dong.classList.add("done");

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    dong.appendChild(oKiem);
    dong.appendChild(tenViec);
    dong.appendChild(nutXoa);

    dong.addEventListener("click", function () {
      congViec[viTri].xong = !congViec[viTri].xong;
      veDanhSach();
    });

    nutXoa.addEventListener("click", function (suKien) {
      suKien.stopPropagation();
      congViec.splice(viTri, 1);
      veDanhSach();
    });

    danhSachEl.appendChild(dong);
  });

  const chuaXong = congViec.filter(function (viec) {
    return !viec.xong;
  }).length;
  chanTrangEl.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

thanhNhapEl.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  const ten = oNhapEl.value.trim();
  if (ten === "") return;
  congViec.push({ ten: ten, xong: false });
  oNhapEl.value = "";
  veDanhSach();
  oNhapEl.focus();
});

veDanhSach();
