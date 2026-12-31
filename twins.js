
const motionButton = document.getElementById("motion");

motionButton.addEventListener("click", () => {
  const paused = document.body.classList.toggle("no-motion");

  motionButton.textContent = paused
    ? "تشغيل الحركة"
    : "إيقاف الحركة";
});
