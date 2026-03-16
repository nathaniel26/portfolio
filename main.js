// Gerenciamento do Menu Mobile
const menuBtn = document.querySelector("#mobile-menu");
const navLinksContainer = document.querySelector(".nav-list");
const navLinks = document.querySelectorAll(".nav-list a");

const toggleMenu = () => {
  menuBtn.classList.toggle("is-active");
  navLinksContainer.classList.toggle("active");
};

menuBtn.addEventListener("click", toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("is-active");
    navLinksContainer.classList.remove("active");
  });
});

// Lógica dos Carrosséis
let slideIndexes = {
  projects: 0,
  certs: 0,
};

window.moveSlide = (type, direction) => {
  const carouselId =
    type === "projects" ? "projects-carousel" : "certs-carousel";
  const carousel = document.getElementById(carouselId);
  const slides = carousel.getElementsByClassName("card");

  slides[slideIndexes[type]].classList.remove("active");

  slideIndexes[type] =
    (slideIndexes[type] + direction + slides.length) % slides.length;

  slides[slideIndexes[type]].classList.add("active");
};
