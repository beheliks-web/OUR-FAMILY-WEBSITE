const entrance = document.getElementById("entrance");
const gate = document.getElementById("gate");
const button = document.getElementById("openGate");
const kingdom = document.getElementById("kingdom");
const pageTitle = document.getElementById("pageTitle");

button.addEventListener("click", () => {
  button.disabled = true;
  gate.classList.add("open");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  window.setTimeout(() => {
    entrance.hidden = true;
    kingdom.hidden = false;
    window.scrollTo(0, 0);
    pageTitle.focus({ preventScroll: true });
  }, reducedMotion ? 0 : 1400);
});