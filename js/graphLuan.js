const titleDisplay = document.getElementById("title-display");
const valueDisplay = document.getElementById("value-display");

const sections = document.querySelectorAll("g[data-value]");

sections.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    const title = element.dataset.title;
    const value = element.dataset.value;

    titleDisplay.textContent = title;
    valueDisplay.textContent = `${value}%`;

    titleDisplay.setAttribute("opacity", "1");
    valueDisplay.setAttribute("opacity", "1");
  });

  element.addEventListener("mouseleave", () => {
    titleDisplay.setAttribute("opacity", "0");
    valueDisplay.setAttribute("opacity", "0");
  });
});
