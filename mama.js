const gate = document.getElementById("gate");
const heart = document.getElementById("heart");
const page = document.getElementById("mamaPage");

document.body.classList.add("locked");

heart.addEventListener("click", () => {
  heart.disabled = true;
  gate.classList.add("open");

  setTimeout(() => {
    gate.remove();
    page.hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
  }, 1550);
});