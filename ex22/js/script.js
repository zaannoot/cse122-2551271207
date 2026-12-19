(() => {
    "use strict";

    const body = document.body;
    const congGat = document.querySelector(".cong-gat");
    const trangThai = document.getElementById("theme-status");
    const KHOA = "bai22-che-do";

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
        try {
            localStorage.setItem(KHOA, body.classList.contains("toi") ? "toi" : "sang");
        } catch (e) {
            /* Trình duyệt chặn localStorage: bỏ qua, vẫn đổi chế độ trong phiên */
        }
        capNhat();
    };

    try {
        if (localStorage.getItem(KHOA) === "toi") {
            body.classList.add("toi");
        }
    } catch (e) {
        /* Không đọc được lựa chọn đã lưu: giữ chế độ Sáng mặc định */
    }

    congGat.addEventListener("click", doiCheDo);
    capNhat();
})();
