const stars = document.querySelector(".stars");
const motion = document.getElementById("motion");

for (let i = 0; i < 18; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = "✦";
  star.style.left = Math.random() * 100 + "%";
  star.style.fontSize = 12 + Math.random() * 12 + "px";
  star.style.animationDelay = -Math.random() * 9 + "s";
  stars.appendChild(star);
}

motion.addEventListener("click", () => {
  const paused = stars.classList.toggle("paused");
  motion.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
});