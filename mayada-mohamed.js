const peanut = document.getElementById("peanut");
const entrance = document.getElementById("entrance");
const content = document.getElementById("content");
const motion = document.getElementById("motion");

const original = peanut.querySelector("svg");
const drawing = original.outerHTML;
original.remove();

["left", "right"].forEach(side => {
  const half = document.createElement("span");
  half.className = "half " + side;
  half.innerHTML = drawing;
  peanut.prepend(half);
});

// إزالة تكرار معرّفات SVG باستخدام نسخة واحدة مقسومة بصريًا
// تُستخدم معرّفات التعريفات الأصلية من أول نسخة.
let opened = false;
let timer;

function finish() {
  clearTimeout(timer);
  entrance.hidden = true;
  content.hidden = false;
  content.scrollIntoView({ behavior: "auto" });
}

peanut.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  peanut.disabled = true;
  peanut.classList.add("open");
  const reduced = document.body.classList.contains("no-motion") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  timer = setTimeout(finish, reduced ? 0 : 1200);
});

motion.addEventListener("click", () => {
  const paused = document.body.classList.toggle("no-motion");
  motion.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
  if (paused && opened) finish();
});