const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

function showResult(message) {
    resultBox.textContent = message;
    resultBox.classList.remove("d-none");
}

function clearResult() {
    resultBox.classList.add("d-none");
    resultBox.textContent = "";
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
        form.reportValidity();
        clearResult();
        return;
    }
    const hoTen = form.elements.hoTen.value.trim();
    const maSv = form.elements.maSv.value.trim();
    const lop = form.elements.lop.value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;
    showResult(`Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`);
});

form.addEventListener("reset", () => {
    clearResult();
});

form.addEventListener("input", () => {
    clearResult();
});
