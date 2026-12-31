// =================================
// إنشاء النجوم في الخلفية
// =================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 4 + "s";

    star.style.opacity = Math.random();

    starsContainer.appendChild(star);

}


// =================================
// ظهور العناصر عند النزول بالصفحة
// =================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

                setTimeout(() => {

                    entry.target.classList.add("visible");

                }, index * 100);

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// =================================
// تحريك المؤشر إلى قسم العائلة
// =================================

const scrollIndicator = document.querySelector(".scroll-indicator");

if (scrollIndicator) {

    scrollIndicator.addEventListener("click", () => {

        document.getElementById("family").scrollIntoView({
            behavior: "smooth"
        });

    });

    scrollIndicator.style.cursor = "pointer";

}


// =================================
// تأثير ترحيبي عند فتح الصفحة
// =================================

window.addEventListener("load", () => {

    document.body.classList.add("page-loaded");

});
