const classiqueMenu = document.querySelector(".classique-menu");
const classiqueMenuUl = classiqueMenu.querySelector("ul");
const burgerMenu = document.querySelector(".burger-menu");
const burger = classiqueMenu.querySelector(".burger");

function toggleBurgerMenu() {
  const width = window.innerWidth;

  if (width < 768) {
    classiqueMenuUl.style.display = "none";
    burger.style.display = "flex";
    classiqueMenu.style.justifyContent = "flex-end";
    classiqueMenu.style.width = "fit-content";
  } else {
    classiqueMenuUl.style.display = "flex";
    burger.style.display = "none";
    classiqueMenu.style.removeProperty("width");
    classiqueMenu.style.removeProperty("justify-content");
    burgerMenu.style.visibility = "hidden";
    tl2.reversed(true);
  }
}

const swiper = new Swiper(".swiper", {
  direction: "horizontal",
  loop: true,

  pagination: {
    el: ".swiper-pagination",
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

const data = {
  labels: ["2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"],
  datasets: [
    {
      label: "Consommation Ã©lectrique (en GWh)",
      data: [3211.7, 3321.5, 3546.4, 3718.4, 3842.7, 3898.5, 4415, 4449],
      borderColor: "#ff1d44",
      borderWidth: 2,
    },
  ],
};

window.addEventListener("resize", toggleBurgerMenu);
window.addEventListener("load", toggleBurgerMenu);
toggleBurgerMenu();
