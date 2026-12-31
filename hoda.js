const motion = document.getElementById("motion");

motion.addEventListener("click", () => {
  const paused = document.body.classList.toggle("paused");
  motion.setAttribute("aria-pressed", String(paused));
  motion.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
});