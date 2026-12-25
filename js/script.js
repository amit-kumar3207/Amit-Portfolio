const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");

// Mobile menu open and close
function closeMenu() {
    navbar.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
}

menuBtn.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Close menu when clicking a navigation link
navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
    if (!navbar.contains(event.target) && !menuBtn.contains(event.target)) {
        closeMenu();
    }
});

// Close menu when pressing Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

// Active navigation link on scroll
function updateActiveLink() {
    let current = "home";

    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// Automatically update footer year
document.getElementById("footerYear").textContent =
    new Date().getFullYear();