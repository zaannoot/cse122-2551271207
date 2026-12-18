const danhSachEl = document.getElementById("danh-sach");
const trongRongEl = document.getElementById("trong-rong");
const chanTrangEl = document.getElementById("chan-trang");
const thanhNhapEl = document.getElementById("thanh-nhap");
const oNhapEl = document.getElementById("o-nhap");

let idTiepTheo = 0;

const congViec = [
  { id: idTiepTheo++, ten: "Đọc chương HTML5 cơ bản", xong: true },
  { id: idTiepTheo++, ten: "Làm bài tập CSS Grid", xong: false },
  { id: idTiepTheo++, ten: "Quay video OBS nộp bài", xong: false },
];

const taoDong = (viec) => {
  const dong = document.createElement("li");
  dong.dataset.id = viec.id;
  dong.classList.toggle("done", viec.xong);

  const oKiem = document.createElement("span");
  oKiem.className = "o-kiem";
  oKiem.setAttribute("role", "checkbox");
  oKiem.setAttribute("tabindex", "0");
  oKiem.setAttribute("aria-checked", String(viec.xong));
  oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);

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
  return dong;
};

const timViTri = (dong) => congViec.findIndex((viec) => viec.id === Number(dong.dataset.id));

const capNhatChanTrang = () => {
  const chuaXong = congViec.filter((viec) => !viec.xong).length;
  chanTrangEl.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
  trongRongEl.hidden = congViec.length > 0;
};

const danhDau = (dong) => {
  const viTri = timViTri(dong);
  if (viTri === -1) return;
  const viec = congViec[viTri];
  viec.xong = !viec.xong;
  dong.classList.toggle("done", viec.xong);
  dong.querySelector(".o-kiem").setAttribute("aria-checked", String(viec.xong));
  capNhatChanTrang();
};

danhSachEl.addEventListener("click", (suKien) => {
  const dong = suKien.target.closest("li");
  if (!dong) return;
  if (suKien.target.closest(".nut-xoa")) {
    const viTri = timViTri(dong);
    if (viTri === -1) return;
    congViec.splice(viTri, 1);
    dong.remove();
    capNhatChanTrang();
    return;
  }
  danhDau(dong);
});

danhSachEl.addEventListener("keydown", (suKien) => {
  const oKiem = suKien.target.closest(".o-kiem");
  if (!oKiem) return;
  if (suKien.key !== " " && suKien.key !== "Enter") return;
  suKien.preventDefault();
  const dong = oKiem.closest("li");
  if (dong) danhDau(dong);
});

thanhNhapEl.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const ten = oNhapEl.value.trim();
  if (ten === "") return;
  const viec = { id: idTiepTheo++, ten: ten, xong: false };
  congViec.push(viec);
  danhSachEl.appendChild(taoDong(viec));
  oNhapEl.value = "";
  capNhatChanTrang();
  oNhapEl.focus();
});

congViec.forEach((viec) => danhSachEl.appendChild(taoDong(viec)));
capNhatChanTrang();
