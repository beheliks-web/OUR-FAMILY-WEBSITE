const petals = document.getElementById("petals");
const motion = document.getElementById("motion");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

let paused = reduced.matches;

for (let i = 0; i < 16; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = i % 3 === 0 ? "❀" : "✿";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${12 + Math.random() * 15}px`;
    petal.style.animationDuration = `${12 + Math.random() * 12}s`;
    petal.style.animationDelay = `${-Math.random() * 20}s`;
    petals.appendChild(petal);
}

function updateMotion() {
    document.body.classList.toggle("paused", paused);
    motion.textContent = paused
        ? "تشغيل حركة الورد"
        : "إيقاف حركة الورد";
    motion.setAttribute("aria-pressed", String(paused));
}

motion.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
});

updateMotion();