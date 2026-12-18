const hamburger = document.getElementById("hamburger");
const menu = document.querySelector(".menu");
const close = document.getElementById("close");
const logo = document.getElementById("logo");

if (logo && !logo.closest(".brand")) {
    const headerContainer = logo.parentNode;
    const brand = document.createElement("a");
    brand.className = "brand";
    brand.href = "index.html";
    brand.setAttribute("aria-label", "EtudesMali - Accueil");
    logo.setAttribute("alt", "");
    brand.appendChild(logo);
    const name = document.createElement("span");
    name.innerHTML = "Etudes<span>Mali</span>";
    brand.appendChild(name);
    headerContainer.prepend(brand);
}

if (hamburger) {
    hamburger.setAttribute("role", "button");
    hamburger.setAttribute("tabindex", "0");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Ouvrir le menu");
    hamburger.innerHTML = "<span></span><span></span><span></span>";
    hamburger.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            hamburger.click();
        }
    });
}

const currentPage = location.pathname.split("/").pop() || "index.html";
menu?.querySelectorAll("a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});

function setMenu(open) {
    if (!menu || !hamburger) return;
    menu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
}

if (hamburger && menu) {
    hamburger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
}

close?.addEventListener("click", () => setMenu(false));

document.addEventListener("keydown", event => {
    if (event.key === "Escape") setMenu(false);
});
