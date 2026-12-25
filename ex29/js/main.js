const pagination = document.querySelector(".pagination");
const pageLinks = [...document.querySelectorAll(".page-link[data-page]")];
const pageStatus = document.getElementById("page-status");
const isPageNumber = (value) => /^\d+$/.test(value);
const totalPages = Math.max(...pageLinks.filter((link) => isPageNumber(link.dataset.page)).map((link) => Number(link.dataset.page)));
const prevLink = pageLinks.find((link) => link.dataset.page === "prev");
const nextLink = pageLinks.find((link) => link.dataset.page === "next");

let currentPage = 1;

const setDisabled = (link, disabled) => {
    const item = link.closest(".page-item");
    item.classList.toggle("disabled", disabled);
    link.setAttribute("aria-disabled", String(disabled));
    if (disabled) {
        link.setAttribute("tabindex", "-1");
    } else {
        link.removeAttribute("tabindex");
    }
};

const setActivePage = (page) => {
    currentPage = Math.min(Math.max(page, 1), totalPages);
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
    setDisabled(prevLink, currentPage === 1);
    setDisabled(nextLink, currentPage === totalPages);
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
    if (link.getAttribute("aria-disabled") === "true") {
        return;
    }
    const { page } = link.dataset;
    if (page === "prev") {
        setActivePage(currentPage - 1);
    } else if (page === "next") {
        setActivePage(currentPage + 1);
    } else {
        setActivePage(Number(page));
    }
});

setActivePage(currentPage);
