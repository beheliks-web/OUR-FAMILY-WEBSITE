// ==================================
// نجوم السماء
// ==================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";

    starsContainer.appendChild(star);

}


// ==================================
// ظهور العناصر أثناء النزول
// ==================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


document.querySelectorAll(".reveal").forEach((element, index) => {

    element.style.transitionDelay = (index * 0.08) + "s";

    observer.observe(element);

});