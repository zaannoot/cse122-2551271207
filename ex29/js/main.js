const pagination = document.querySelector(".pagination");
const pageLinks = [...document.querySelectorAll(".page-link[data-page]")];
const pageStatus = document.getElementById("page-status");
const isPageNumber = (value) => /^\d+$/.test(value);
const totalPages = pageLinks.filter((link) => isPageNumber(link.dataset.page)).length;

let currentPage = 1;

const setActivePage = (page) => {
    currentPage = page;
    pageLinks.forEach((link) => {
        if (!isPageNumber(link.dataset.page)) {
            return;
        }
        const item = link.closest(".page-item");
        const isActive = Number(link.dataset.page) === currentPage;
        item.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
    if (pageStatus) {
        pageStatus.textContent = `Đang xem trang ${currentPage} / ${totalPages}`;
    }
};

pagination.addEventListener("click", (event) => {
    const link = event.target.closest(".page-link[data-page]");
    if (!link) {
        return;
    }
    event.preventDefault();
    if (isPageNumber(link.dataset.page)) {
        setActivePage(Number(link.dataset.page));
    }
});
