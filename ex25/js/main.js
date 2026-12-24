const menu = document.getElementById("menu");
const toggler = document.querySelector(".navbar-toggler");
const links = [...document.querySelectorAll(".navbar-nav .nav-link")];
const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

function syncMenuState() {
    if (menu && toggler) {
        toggler.setAttribute("aria-expanded", String(menu.open));
    }
}

function closeMenu() {
    const dismiss = menu?.querySelector('[data-bs-dismiss="drawer"]');
    if (menu?.open && dismiss) {
        dismiss.click();
    }
}

function setActiveLink(id) {
    links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

let manualUntil = 0;

function updateActiveLink() {
    if (Date.now() < manualUntil || sections.length === 0) {
        return;
    }
    const atBottom = window.scrollY > 0
        && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) {
        setActiveLink(sections[sections.length - 1].id);
        return;
    }
    const offset = 120;
    let current = sections[0];
    for (const section of sections) {
        if (section.getBoundingClientRect().top <= offset) {
            current = section;
        }
    }
    setActiveLink(current.id);
}

if (menu && toggler) {
    menu.addEventListener("toggle", syncMenuState);
    syncMenuState();
}

links.forEach((link) => {
    link.addEventListener("click", () => {
        const id = link.getAttribute("href")?.slice(1);
        if (id) {
            manualUntil = Date.now() + 800;
            setActiveLink(id);
        }
        closeMenu();
    });
});

let ticking = false;
window.addEventListener("scroll", () => {
    if (ticking) {
        return;
    }
    ticking = true;
    requestAnimationFrame(() => {
        updateActiveLink();
        ticking = false;
    });
}, { passive: true });

window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    if (sections.some((section) => section.id === id)) {
        setActiveLink(id);
    }
});

updateActiveLink();
