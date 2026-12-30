const burgerBtn = document.getElementById("burger-btn");
const nav = document.querySelector(".nav");
const updateMenuState = () => {
  const isOpen = nav.classList.contains("is-open");
  nav.classList.toggle("is-open", isOpen);
  burgerBtn.classList.toggle("is-open", isOpen);
  burgerBtn.setAttribute("aria-label", isOpen ? "Закрити меню" : "Відкрити меню");
  burgerBtn.setAttribute("aria-expanded", String(isOpen));
};
burgerBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = nav.classList.toggle("is-open");
  burgerBtn.classList.toggle("is-open", isOpen);
  updateMenuState();
});
document.addEventListener("click", (event) => {
  const clickedBurger = event.target.closest("#burger-btn");
  const isClickInsideNav = nav.contains(event.target);
  if (clickedBurger) {
    return;
  }
  if (!isClickInsideNav) {
    nav.classList.remove("is-open");
    burgerBtn.classList.remove("is-open");
    updateMenuState();
  }
});