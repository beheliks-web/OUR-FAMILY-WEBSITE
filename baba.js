const entrance = document.getElementById("entrance");
const openPage = document.getElementById("openPage");
const fatherPage = document.getElementById("fatherPage");
const replay = document.getElementById("replay");

openPage.addEventListener("click", () => {
  if (openPage.disabled) return;

  openPage.disabled = true;
  entrance.classList.add("opening");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  setTimeout(() => {
    entrance.hidden = true;
    fatherPage.hidden = false;
    window.scrollTo(0, 0);
  }, reducedMotion ? 0 : 1000);
});

replay.addEventListener("click", () => {
  fatherPage.hidden = true;
  entrance.classList.remove("opening");
  entrance.hidden = false;
  openPage.disabled = false;
  window.scrollTo(0, 0);
  openPage.focus();
});