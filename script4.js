// ======================================
// نجوم الخلفية
// ======================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 60; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 5 + "s";

    starsContainer.appendChild(star);

}


// ======================================
// ظهور العناصر
// ======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach((element, index) => {

    element.style.transitionDelay = (index * 0.08) + "s";

    observer.observe(element);

});


// ======================================
// التكبير والتصغير
// ======================================

const treeCanvas = document.getElementById("treeCanvas");

const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");
const resetZoom = document.getElementById("resetZoom");

let zoomLevel = 1;

function updateZoom() {

    treeCanvas.style.transform = `scale(${zoomLevel})`;

}

zoomIn.addEventListener("click", () => {

    zoomLevel = Math.min(zoomLevel + 0.1, 1.6);

    updateZoom();

});

zoomOut.addEventListener("click", () => {

    zoomLevel = Math.max(zoomLevel - 0.1, 0.5);

    updateZoom();

});

resetZoom.addEventListener("click", () => {

    zoomLevel = 1;

    updateZoom();

});