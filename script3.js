const cards = document.querySelectorAll(".memorial");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.animate(
        [
          { opacity: 0.4, transform: "translateY(14px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 650,
          easing: "ease-out"
        }
      );

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  cards.forEach((card) => observer.observe(card));
}