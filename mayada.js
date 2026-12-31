const motion = document.getElementById("motion");
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let stopped = reducedMotion.matches;

function updateMotion() {
  document.body.classList.toggle("no-motion", stopped);
  motion.textContent = stopped ? "تشغيل الحركة" : "إيقاف الحركة";
  motion.setAttribute("aria-pressed", String(stopped));
}

updateMotion();

motion.addEventListener("click", () => {
  stopped = !stopped;
  updateMotion();
});