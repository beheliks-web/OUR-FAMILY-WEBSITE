document.querySelectorAll(".gallery img").forEach((img, i) => {
    function showPlaceholder() {
        const label = document.createElement("span");
        label.className = "placeholder";
        label.textContent = `أضف الصورة ${i + 1}`;
        img.replaceWith(label);
    }

    img.addEventListener("error", showPlaceholder, { once: true });

    if (img.complete && img.naturalWidth === 0) {
        showPlaceholder();
    }
});

const motion = document.getElementById("motion");
let paused = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function updateMotion() {
    document.body.classList.toggle("paused", paused);
    motion.textContent = paused
        ? "تشغيل المؤثرات"
        : "إيقاف المؤثرات";
}

motion.addEventListener("click", () => {
    paused = !paused;
    updateMotion();
});

updateMotion();