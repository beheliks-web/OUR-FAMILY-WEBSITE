const cards = document.querySelectorAll(".card");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reduceMotion && "animate" in Element.prototype) {
  cards.forEach((card, index) => {
    card.animate(
      [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" }
      ],
      {
        duration: 650,
        delay: index * 150,
        easing: "ease-out",
        fill: "backwards"
      }
    );
  });
}