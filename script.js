const filterButtons = document.querySelectorAll(".filter");
const animalCards = document.querySelectorAll(".animal-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.filter;
    animalCards.forEach((card) => {
      card.classList.toggle(
        "hidden",
        category !== "all" && card.dataset.category !== category
      );
    });
  });
});

document.querySelectorAll(".favorite").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.classList.toggle("selected");
    button.textContent = selected ? "♥" : "♡";
    button.setAttribute(
      "aria-label",
      selected ? "Удалить из избранного" : "Добавить в избранное"
    );
  });
});

document.querySelectorAll(".habitat").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".habitat").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

const menuButton = document.querySelector("#menuButton");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
