const menuLinks = [...document.querySelectorAll(".menu a[href^='#']")];
const sections = menuLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

const setActiveLink = (id) => {
    menuLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
};

const updateActiveLink = () => {
    if (sections.length === 0) return;
    const activationOffset = 120;
    let current = sections[0];
    sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= activationOffset) current = section;
    });
    const canScroll = document.documentElement.scrollHeight > window.innerHeight + 2;
    const atPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (canScroll && atPageBottom) current = sections[sections.length - 1];
    setActiveLink(current.id);
};

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveLink(link.getAttribute("href").slice(1));
    });
});

let ticking = false;
window.addEventListener(
    "scroll",
    () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            updateActiveLink();
            ticking = false;
        });
    },
    { passive: true }
);
window.addEventListener("resize", updateActiveLink);

updateActiveLink();
