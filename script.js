const menuToggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");
const siteNav = document.querySelector(".site-nav");
const menuLinks = document.querySelectorAll(".menu a");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
