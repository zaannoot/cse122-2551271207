const theDk = document.getElementById("the-dk");
const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

const theDuyetEmail = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function kiemTraHoTen(giaTri) {
    const ten = giaTri.trim();
    if (ten === "") {
        return { hopLe: false, thongBao: "Họ và tên không được để trống" };
    }
    if (ten.length < 2) {
        return { hopLe: false, thongBao: "Họ và tên phải có ít nhất 2 ký tự" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraEmail(giaTri) {
    const diaChi = giaTri.trim();
    if (diaChi === "") {
        return { hopLe: false, thongBao: "Email không được để trống" };
    }
    if (!diaChi.includes("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu ký tự @)" };
    }
    if (diaChi.startsWith("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên người dùng)" };
    }
    const tenMien = diaChi.slice(diaChi.indexOf("@") + 1);
    if (tenMien === "" || !tenMien.includes(".")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!theDuyetEmail.test(diaChi)) {
        return { hopLe: false, thongBao: "Email không hợp lệ (sai định dạng)" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraMatKhau(giaTri) {
    if (giaTri === "") {
        return { hopLe: false, thongBao: "Mật khẩu không được để trống" };
    }
    if (giaTri.length < 6) {
        return { hopLe: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function kiemTraXacNhan(giaTri) {
    if (giaTri === "") {
        return { hopLe: false, thongBao: "Vui lòng xác nhận mật khẩu" };
    }
    if (giaTri !== matKhau.value) {
        return { hopLe: false, thongBao: "Mật khẩu xác nhận không khớp" };
    }
    return { hopLe: true, thongBao: "Hợp lệ" };
}

function hienThiKetQua(oNhap, oThongBao, ketQua) {
    oNhap.classList.toggle("ok", ketQua.hopLe);
    oNhap.classList.toggle("loi", !ketQua.hopLe);
    oNhap.setAttribute("aria-invalid", String(!ketQua.hopLe));
    oThongBao.className = ketQua.hopLe ? "tb ok" : "tb loi";
    oThongBao.textContent = (ketQua.hopLe ? "\u2713 " : "\u2717 ") + ketQua.thongBao;
}

function kiemTraHoTenVaHienThi() {
    hienThiKetQua(hoTen, document.getElementById("tb-ho-ten"), kiemTraHoTen(hoTen.value));
}

function kiemTraEmailVaHienThi() {
    hienThiKetQua(email, document.getElementById("tb-email"), kiemTraEmail(email.value));
}

function kiemTraMatKhauVaHienThi() {
    hienThiKetQua(matKhau, document.getElementById("tb-mat-khau"), kiemTraMatKhau(matKhau.value));
}

function kiemTraXacNhanVaHienThi() {
    hienThiKetQua(xacNhan, document.getElementById("tb-xac-nhan"), kiemTraXacNhan(xacNhan.value));
}

const tbThanhCong = document.getElementById("tb-thanh-cong");

[hoTen, email, matKhau, xacNhan].forEach((oNhap) => {
    oNhap.addEventListener("input", () => {
        tbThanhCong.hidden = true;
    });
});

hoTen.addEventListener("input", kiemTraHoTenVaHienThi);
email.addEventListener("input", kiemTraEmailVaHienThi);

matKhau.addEventListener("input", () => {
    kiemTraMatKhauVaHienThi();
    if (xacNhan.value !== "") {
        kiemTraXacNhanVaHienThi();
    }
});

xacNhan.addEventListener("input", kiemTraXacNhanVaHienThi);

theDk.addEventListener("submit", (suKien) => {
    suKien.preventDefault();

    const ketQuaHoTen = kiemTraHoTen(hoTen.value);
    const ketQuaEmail = kiemTraEmail(email.value);
    const ketQuaMatKhau = kiemTraMatKhau(matKhau.value);
    const ketQuaXacNhan = kiemTraXacNhan(xacNhan.value);

    hienThiKetQua(hoTen, document.getElementById("tb-ho-ten"), ketQuaHoTen);
    hienThiKetQua(email, document.getElementById("tb-email"), ketQuaEmail);
    hienThiKetQua(matKhau, document.getElementById("tb-mat-khau"), ketQuaMatKhau);
    hienThiKetQua(xacNhan, document.getElementById("tb-xac-nhan"), ketQuaXacNhan);

    const tatCaHopLe =
        ketQuaHoTen.hopLe && ketQuaEmail.hopLe && ketQuaMatKhau.hopLe && ketQuaXacNhan.hopLe;

    if (tatCaHopLe) {
        tbThanhCong.hidden = false;
        tbThanhCong.textContent =
            "\u2713 Đăng ký thành công! Chào mừng " + hoTen.value.trim() + ".";
        return;
    }

    tbThanhCong.hidden = true;
    const oNhapLoi = [hoTen, email, matKhau, xacNhan].find((oNhap) =>
        oNhap.classList.contains("loi")
    );
    if (oNhapLoi) {
        oNhapLoi.focus();
    }
});
