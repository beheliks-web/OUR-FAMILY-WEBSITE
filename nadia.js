const motion = document.getElementById("motion");

motion.addEventListener("click", () => {
  const paused = document.body.classList.toggle("paused");
  motion.setAttribute("aria-pressed", String(paused));
  motion.textContent = paused
    ? "تشغيل الحركة"
    : "إيقاف الحركة";

  if (!paused) {
    const seal = document.querySelector(".seal");
    seal.animate(
      [
        { opacity: 0, transform: "scale(1.2)" },
        { opacity: 1, transform: "scale(1)" }
      ],
      { duration: 700, easing: "ease-out" }
    );
  }
});