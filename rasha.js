const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {
  const items = document.querySelectorAll(".message, .cards a");

  items.forEach((item, index) => {
    item.style.animationDelay = `${index * 100}ms`;
    item.classList.add("enter");
  });
}