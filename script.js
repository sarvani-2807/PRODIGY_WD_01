// script.js

const navbar = document.getElementById("navbar");
const menuLinks = document.querySelectorAll("#navbar nav ul li a");

function updateNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

menuLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => {
    navbar.classList.add("hovering");
    link.classList.add("nav-hover");
  });

  link.addEventListener("mouseleave", () => {
    navbar.classList.remove("hovering");
    link.classList.remove("nav-hover");
  });
});

window.addEventListener("scroll", updateNavbarScroll);
updateNavbarScroll();