const menuLinks = [...document.querySelectorAll(".menu a[href^='#']")];
const sections = menuLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

let scrollSpyPausedUntil = 0;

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
    const activationOffset = 96;
    let current = sections[0];
    let bestDistance = Infinity;
    sections.forEach((section) => {
        const distance = Math.abs(section.getBoundingClientRect().top - activationOffset);
        if (distance < bestDistance) {
            bestDistance = distance;
            current = section;
        }
    });
    setActiveLink(current.id);
};

menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setActiveLink(link.getAttribute("href").slice(1));
        scrollSpyPausedUntil = performance.now() + 800;
    });
});

let ticking = false;
window.addEventListener(
    "scroll",
    () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            if (performance.now() >= scrollSpyPausedUntil) updateActiveLink();
            ticking = false;
        });
    },
    { passive: true }
);
window.addEventListener("resize", () => {
    if (performance.now() >= scrollSpyPausedUntil) updateActiveLink();
});

const initialTarget = location.hash ? document.querySelector(location.hash) : null;
if (initialTarget && initialTarget.classList.contains("lesson-section")) {
    setActiveLink(initialTarget.id);
    scrollSpyPausedUntil = performance.now() + 800;
} else {
    updateActiveLink();
}
