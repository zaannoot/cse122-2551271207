(() => {
    "use strict";

    const body = document.body;
    const congGat = document.querySelector(".cong-gat");
    const trangThai = document.getElementById("theme-status");

    const capNhat = () => {
        const toi = body.classList.contains("toi");
        congGat.setAttribute("aria-checked", String(toi));
        congGat.setAttribute("aria-label", toi ? "Tắt chế độ tối" : "Bật chế độ tối");
        trangThai.textContent = toi
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
    };

    const doiCheDo = () => {
        body.classList.toggle("toi");
        capNhat();
    };

    congGat.addEventListener("click", doiCheDo);
    capNhat();
})();
