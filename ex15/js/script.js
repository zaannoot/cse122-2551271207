const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");

const TOAN_TU = ["+", "−", "×", "÷"];

let cacPhanTu = [];
let vuaTinhXong = false;

const laSo = (phanTu) => phanTu !== undefined && /^[0-9.]+$/.test(phanTu);

const demNgoacMo = () => {
  let dem = 0;
  cacPhanTu.forEach((pt) => {
    if (pt === "(") dem++;
    if (pt === ")") dem--;
  });
  return dem;
};

const dinhDang = () =>
  cacPhanTu
    .join(" ")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")");

const capNhatManHinh = () => {
  phepTinhEl.textContent = dinhDang();
  if (cacPhanTu.length === 0) return;
  const chuoi = cacPhanTu.join("") + ")".repeat(demNgoacMo());
  try {
    ketQuaEl.textContent = String(lamTron(tinhBieuThuc(chuoi)));
  } catch (loi) {
    // biểu thức chưa hoàn chỉnh: giữ nguyên kết quả trước đó
  }
};

const themChuSo = (chuSo) => {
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
};

const themDauCham = () => {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi)) {
    if (!cuoi.includes(".")) cacPhanTu[cacPhanTu.length - 1] = cuoi + ".";
  } else if (cuoi === ")") {
    cacPhanTu.push("×", "0.");
  } else {
    cacPhanTu.push("0.");
  }
};

const themToanTu = (toanTu) => {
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
};

const themNgoac = () => {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (cuoi === undefined || cuoi === "(" || TOAN_TU.includes(cuoi)) {
    cacPhanTu.push("(");
  } else if (demNgoacMo() > 0) {
    cacPhanTu.push(")");
  } else {
    cacPhanTu.push("×", "(");
  }
};

const themPhanTram = () => {
  const cuoi = cacPhanTu[cacPhanTu.length - 1];
  if (laSo(cuoi) || cuoi === ")") cacPhanTu.push("%");
};

const tinhBieuThuc = (chuoi) => {
  const s = chuoi
    .replace(/\s+/g, "")
    .replace(/−/g, "-")
    .replace(/×/g, "*")
    .replace(/÷/g, "/");
  let i = 0;

  const xem = () => s[i];

  const docSo = () => {
    const batDau = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    if (batDau === i) throw new Error("Thiếu số");
    const giaTri = Number(s.slice(batDau, i));
    if (!isFinite(giaTri)) throw new Error("Số không hợp lệ");
    return giaTri;
  };

  const donThuc = () => {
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
  };

  const bieuThucNhan = () => {
    let giaTri = donThuc();
    while (xem() === "*" || xem() === "/") {
      const op = s[i++];
      const phai = donThuc();
      giaTri = op === "*" ? giaTri * phai : giaTri / phai;
    }
    return giaTri;
  };

  const bieuThucCong = () => {
    let giaTri = bieuThucNhan();
    while (xem() === "+" || xem() === "-") {
      const op = s[i++];
      const phai = bieuThucNhan();
      giaTri = op === "+" ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  };

  if (s === "") throw new Error("Biểu thức rỗng");
  const ketQua = bieuThucCong();
  if (i < s.length) throw new Error("Ký tự không hợp lệ");
  if (!isFinite(ketQua)) throw new Error("Không tính được");
  return ketQua;
};

const lamTron = (giaTri) => Math.round(giaTri * 1e10) / 1e10;

const tinhKetQua = () => {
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
};

const xoaHet = () => {
  cacPhanTu = [];
  vuaTinhXong = false;
  phepTinhEl.textContent = "";
  ketQuaEl.textContent = "0";
};

const xoaKyTu = () => {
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
};

const bamNut = (giaTri) => {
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
};

document.querySelectorAll(".nut").forEach((nut) => {
  nut.addEventListener("click", () => {
    bamNut(nut.dataset.giaTri);
  });
});

document.addEventListener("keydown", (suKien) => {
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
