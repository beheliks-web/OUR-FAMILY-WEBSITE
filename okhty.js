
const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("passwordInput");
const passwordButton = document.getElementById("passwordButton");
const errorMessage = document.getElementById("errorMessage");

const butterflyScreen = document.getElementById("butterflyScreen");
const butterflyGate = document.getElementById("butterflyGate");
const mainContent = document.getElementById("mainContent");
const motionButton = document.getElementById("motionButton");

const correctPassword = "hmb1";

let opened = false;

passwordButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkPassword();
});

function checkPassword() {
  if (passwordInput.value === correctPassword) {
    passwordScreen.hidden = true;
    butterflyScreen.hidden = false;
    motionButton.hidden = false;
    errorMessage.textContent = "";
  } else {
    errorMessage.textContent = "كلمة المرور غير صحيحة، حاولي مرة أخرى.";
    passwordInput.value = "";
    passwordInput.focus();
  }
}

butterflyGate.addEventListener("click", () => {
  if (opened) return;

  opened = true;
  butterflyGate.classList.add("open");

  const reduced =
    document.body.classList.contains("no-motion") ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  setTimeout(() => {
    butterflyScreen.hidden = true;
    mainContent.hidden = false;
    window.scrollTo(0, 0);
  }, reduced ? 0 : 1550);
});

motionButton.addEventListener("click", () => {
  const paused = document.body.classList.toggle("no-motion");

  motionButton.textContent = paused
    ? "تشغيل الحركة"
    : "إيقاف الحركة";

  if (paused && opened) {
    butterflyScreen.hidden = true;
    mainContent.hidden = false;
    window.scrollTo(0, 0);
  }
});
