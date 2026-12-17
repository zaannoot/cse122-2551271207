const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");

const TOAN_TU = ["+", "−", "×", "÷"];

let cacPhanTu = [];
let vuaTinhXong = false;

function laSo(phanTu) {
  return phanTu !== undefined && /^[0-9.]+$/.test(phanTu);
}

function demNgoacMo() {
  let dem = 0;
  cacPhanTu.forEach(function (pt) {
    if (pt === "(") dem++;
    if (pt === ")") dem--;
  });
  return dem;
}

function dinhDang() {
  return cacPhanTu
    .join(" ")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")");
}

function capNhatManHinh() {
  phepTinhEl.textContent = dinhDang();
  if (cacPhanTu.length === 0) return;
  const chuoi = cacPhanTu.join("") + ")".repeat(demNgoacMo());
  try {
    ketQuaEl.textContent = String(lamTron(tinhBieuThuc(chuoi)));
  } catch (loi) {
    // biểu thức chưa hoàn chỉnh: giữ nguyên kết quả trước đó
  }
}

function themChuSo(chuSo) {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi)) {
    if (cuoi === "0" && chuSo !== ".") {
      cacPhanTu[cacPhanTu.length - 1] = chuSo;
    } else {
      cacPhanTu[cacPhanTu.length - 1] = cuoi + chuSo;
    }
  } else if (cuoi === ")") {
    cacPhanTu.push("×", chuSo);
  } else {
    cacPhanTu.push(chuSo);
  }
}

function themDauCham() {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi)) {
    if (!cuoi.includes(".")) cacPhanTu[cacPhanTu.length - 1] = cuoi + ".";
  } else if (cuoi === ")") {
    cacPhanTu.push("×", "0.");
  } else {
    cacPhanTu.push("0.");
  }
}

function themToanTu(toanTu) {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (cuoi === undefined || cuoi === "(") {
    if (toanTu === "−") cacPhanTu.push("−");
    return;
  }
  if (!TOAN_TU.includes(cuoi)) {
    cacPhanTu.push(toanTu);
    return;
  }
  const truoc = cacPhanTu[cacPhanTu.length - 2];
  const laTruDon = cuoi === "−" && (truoc === undefined || truoc === "(" || TOAN_TU.includes(truoc));
  if (toanTu === "−") {
    if (cuoi !== "−") cacPhanTu.push("−");
    return;
  }
  if (laTruDon) cacPhanTu.pop();
  if (cacPhanTu.length && TOAN_TU.includes(cacPhanTu[cacPhanTu.length - 1])) {
    cacPhanTu[cacPhanTu.length - 1] = toanTu;
  } else {
    cacPhanTu.push(toanTu);
  }
}

function themNgoac() {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (cuoi === undefined || cuoi === "(" || TOAN_TU.includes(cuoi)) {
    cacPhanTu.push("(");
  } else if (demNgoacMo() > 0) {
    cacPhanTu.push(")");
  } else {
    cacPhanTu.push("×", "(");
  }
}

function themPhanTram() {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi) || cuoi === ")") cacPhanTu.push("%");
}

function tinhBieuThuc(chuoi) {
  const s = chuoi
    .replace(/\s+/g, "")
    .replace(/−/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/");
  let i = 0;

  function xem() {
    return s[i];
  }

  function docSo() {
    const batDau = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (batDau === i) throw new Error("Thiếu số");
    const giaTri = Number(s.slice(batDau, i));
    if (!isFinite(giaTri)) throw new Error("Số không hợp lệ");
    return giaTri;
  }

  function donThuc() {
    let giaTri;
    if (xem() === "(") {
      i++;
      giaTri = bieuThucCong();
      if (xem() !== ")") throw new Error("Thiếu ngoặc đóng");
      i++;
    } else if (xem() === "-") {
      i++;
      giaTri = -donThuc();
    } else {
      giaTri = docSo();
    }
    while (xem() === "%") {
      i++;
      giaTri = giaTri / 100;
    }
    return giaTri;
  }

  function bieuThucNhan() {
    let giaTri = donThuc();
    while (xem() === "*" || xem() === "/") {
      const op = s[i++];
      const phai = donThuc();
      giaTri = op === "*" ? giaTri * phai : giaTri / phai;
    }
    return giaTri;
  }

  function bieuThucCong() {
    let giaTri = bieuThucNhan();
    while (xem() === "+" || xem() === "-") {
      const op = s[i++];
      const phai = bieuThucNhan();
      giaTri = op === "+" ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  if (s === "") throw new Error("Biểu thức rỗng");
  const ketQua = bieuThucCong();
  if (i < s.length) throw new Error("Ký tự không hợp lệ");
  if (!isFinite(ketQua)) throw new Error("Không tính được");
  return ketQua;
}

function lamTron(giaTri) {
  return Math.round(giaTri * 1e10) / 1e10;
}

function tinhKetQua() {
  if (cacPhanTu.length === 0) return;
  if (demNgoacMo() > 0) cacPhanTu.push(")");
  try {
    const giaTri = tinhBieuThuc(cacPhanTu.join(""));
    const hienThi = String(lamTron(giaTri));
    capNhatManHinh();
    ketQuaEl.textContent = hienThi;
    cacPhanTu = [hienThi];
  } catch (loi) {
    ketQuaEl.textContent = "Lỗi";
    cacPhanTu = [];
  }
  vuaTinhXong = true;
}

function xoaHet() {
  cacPhanTu = [];
  vuaTinhXong = false;
  phepTinhEl.textContent = "";
  ketQuaEl.textContent = "0";
}

function xoaKyTu() {
  if (vuaTinhXong) {
    xoaHet();
    return;
  }
  if (cacPhanTu.length === 0) return;
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi) && cuoi.length > 1) {
    cacPhanTu[cacPhanTu.length - 1] = cuoi.slice(0, -1);
  } else {
    cacPhanTu.pop();
  }
  capNhatManHinh();
}

function bamNut(giaTri) {
  if (giaTri === "C") {
    xoaHet();
    return;
  }
  if (giaTri === "=") {
    tinhKetQua();
    return;
  }
  const laSoHoacDauCham = /^[0-9.]$/.test(giaTri);
  if (vuaTinhXong) {
    if (laSoHoacDauCham) {
      cacPhanTu = [];
      vuaTinhXong = false;
    } else {
      vuaTinhXong = false;
    }
  }
  if (giaTri === ".") {
    themDauCham();
  } else if (laSo(giaTri)) {
    themChuSo(giaTri);
  } else if (giaTri === "()") {
    themNgoac();
  } else if (giaTri === "%") {
    themPhanTram();
  } else if (TOAN_TU.includes(giaTri)) {
    themToanTu(giaTri);
  }
  capNhatManHinh();
}

document.querySelectorAll(".nut").forEach(function (nut) {
  nut.addEventListener("click", function () {
    bamNut(nut.dataset.giaTri);
  });
});

document.addEventListener("keydown", function (suKien) {
  const phim = suKien.key;
  if (/^[0-9.]$/.test(phim)) {
    bamNut(phim);
  } else if (phim === "+") {
    bamNut("+");
  } else if (phim === "-") {
    bamNut("−");
  } else if (phim === "*") {
    bamNut("×");
  } else if (phim === "/") {
    bamNut("÷");
  } else if (phim === "%") {
    bamNut("%");
  } else if (phim === "(" || phim === ")") {
    bamNut("()");
  } else if (phim === "Enter" || phim === "=") {
    bamNut("=");
  } else if (phim === "Backspace") {
    xoaKyTu();
  } else if (phim === "Escape" || phim === "c" || phim === "C") {
    bamNut("C");
  } else {
    return;
  }
  suKien.preventDefault();
});
