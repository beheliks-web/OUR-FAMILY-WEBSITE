const gate = document.getElementById("gate");
const shoot = document.getElementById("shoot");
const family = document.getElementById("family");

shoot.addEventListener("click", () => {
  shoot.disabled = true;
  gate.classList.add("firing");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  setTimeout(() => {
    gate.classList.add("hit");

    setTimeout(() => {
      gate.hidden = true;
      family.hidden = false;
      family.querySelector("a").focus();
    }, reducedMotion ? 0 : 500);
  }, reducedMotion ? 0 : 650);
});