(() => {
    "use strict";

    const body = document.body;
    const congGat = document.querySelector(".cong-gat");
    const trangThai = document.getElementById("theme-status");
    const KHOA = "bai22-che-do";
    const heThongToi = Boolean(
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    );

    const capNhat = () => {
        const toi = body.classList.contains("toi");
        congGat.setAttribute("aria-checked", String(toi));
        congGat.setAttribute("aria-label", toi ? "Tắt chế độ tối" : "Bật chế độ tối");
        trangThai.textContent = toi
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
    };

    const doiCheDo = () => {
        const toi = !body.classList.contains("toi");
        body.classList.toggle("toi", toi);
        body.classList.toggle("sang", !toi);
        try {
            localStorage.setItem(KHOA, toi ? "toi" : "sang");
        } catch (e) {
            /* Trình duyệt chặn localStorage: bỏ qua, vẫn đổi chế độ trong phiên */
        }
        capNhat();
    };

    let daLuu = null;
    try {
        daLuu = localStorage.getItem(KHOA);
    } catch (e) {
        /* Không đọc được lựa chọn đã lưu: dùng mặc định theo hệ điều hành */
    }

    if (daLuu === "toi" || (!daLuu && heThongToi)) {
        body.classList.add("toi");
    } else if (daLuu === "sang") {
        body.classList.add("sang");
    }

    congGat.addEventListener("click", doiCheDo);
    capNhat();
})();
