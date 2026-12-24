const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

function hienKetQua(noiDung) {
    ketQua.textContent = noiDung;
    ketQua.classList.remove("d-none");
}

function anKetQua() {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
        form.reportValidity();
        anKetQua();
        return;
    }
    const hoTen = form.elements.hoTen.value.trim();
    const maSv = form.elements.maSv.value.trim();
    const lop = form.elements.lop.value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;
    hienKetQua(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
});

form.addEventListener("reset", () => {
    anKetQua();
});
