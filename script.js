/* =================================
   1. العناصر الأساسية
================================= */

const introScreen = document.getElementById("introScreen");
const mainPage = document.getElementById("mainPage");
const effectsLayer = document.getElementById("effectsLayer");

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");


/* =================================
   2. تجهيز الكلام للتكوين المتحرك
================================= */

function prepareText(element) {

    if (element.dataset.prepared === "true") return;

    const originalText = element.textContent;

    const parts = originalText.split(/(\s+)/);

    element.textContent = "";

    parts.forEach((part) => {

        if (part.trim() === "") {

            element.appendChild(
                document.createTextNode(part)
            );

        } else {

            const word = document.createElement("span");

            word.className = "word-piece";
            word.textContent = part;

            element.appendChild(word);
        }

    });

    element.dataset.prepared = "true";
}


/* تجهيز جميع النصوص */

const animatedTexts = document.querySelectorAll("[data-assemble]");

animatedTexts.forEach(prepareText);


/* =================================
   3. ترتيب ظهور كلام الافتتاحية
================================= */

const introTexts = introScreen.querySelectorAll("[data-assemble]");

let introDelay = 0;

introTexts.forEach((element) => {

    const words = element.querySelectorAll(".word-piece");

    words.forEach((word) => {

        word.style.animationDelay = introDelay + "ms";

        introDelay += 220;

    });

    introDelay += 300;

});


/* =================================
   4. تشغيل الصفحة بعد الافتتاحية
================================= */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const introDuration = prefersReducedMotion
    ? 500
    : Math.max(6500, introDelay + 2200);

function startMainPage() {

    if (introScreen) {
        introScreen.classList.add("intro-finished");
    }

    if (mainPage) {
        mainPage.classList.add("page-visible");
    }

    revealVisibleTexts();

}

window.setTimeout(startMainPage, introDuration);


/* =================================
   5. ظهور النصوص عند الوصول إليها
================================= */

const textObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("assembled");

                textObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


function observeTexts() {

    animatedTexts.forEach((element) => {

        if (
            !element.closest("#introScreen") &&
            !element.classList.contains("assembled")
        ) {

            textObserver.observe(element);

        }

    });

}


function revealVisibleTexts() {

    observeTexts();

}


/* =================================
   6. ظهور المربعات الخمسة
================================= */

const familyCards = document.querySelectorAll(
    ".family-card, .saif-card"
);

const cardObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const card = entry.target;

                const index = Array.from(familyCards).indexOf(card);

                window.setTimeout(() => {

                    card.classList.add("card-visible");

                }, Math.max(0, index) * 180);

                cardObserver.unobserve(card);

            }

        });

    },
    {
        threshold: 0.18
    }
);


familyCards.forEach((card) => {

    cardObserver.observe(card);

});


/* =================================
   7. المؤثرات الضوئية المستمرة
================================= */

const particleColors = [
    "green",
    "blue",
    "red"
];

function createParticle() {

    if (!effectsLayer || prefersReducedMotion) return;

    const particle = document.createElement("span");

    const randomColor = particleColors[
        Math.floor(Math.random() * particleColors.length)
    ];

    particle.className = "light-particle " + randomColor;

    particle.style.left = Math.random() * 100 + "%";

    particle.style.top =
        (45 + Math.random() * 55) + "%";

    particle.style.animationDelay =
        (Math.random() * 1.5) + "s";

    particle.style.animationDuration =
        (4 + Math.random() * 3) + "s";

    effectsLayer.appendChild(particle);

    window.setTimeout(() => {

        particle.remove();

    }, 8000);

}


/* تشغيل الجزيئات بشكل متواصل */

if (!prefersReducedMotion) {

    window.setInterval(createParticle, 450);

}


/* =================================
   8. قائمة الموبايل
================================= */

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("menu-open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    const navLinks = navigation.querySelectorAll("a");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navigation.classList.remove("menu-open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =================================
   9. إعادة تشغيل الافتتاحية عند فتح الموقع
================================= */

window.addEventListener("pageshow", () => {

    if (introScreen && mainPage) {

        if (!introScreen.classList.contains("intro-finished")) {

            mainPage.classList.remove("page-visible");

        }

    }

});