
const voice = document.getElementById("voice");
const play = document.getElementById("play");
const symbol = document.getElementById("symbol");
const label = document.getElementById("playLabel");
const restart = document.getElementById("restart");
const status = document.getElementById("status");

function playVoice() {
  voice.play().catch(() => {
    status.textContent = "اتأكد إن fadel.wav موجود جوه images.";
  });
}

play.addEventListener("click", () => {
  if (voice.paused) {
    if (voice.ended) voice.currentTime = 0;
    playVoice();
  } else {
    voice.pause();
  }
});

voice.addEventListener("play", () => {
  symbol.textContent = "Ⅱ";
  label.textContent = "إيقاف مؤقت";
  play.setAttribute("aria-label", "إيقاف مؤقت");
  restart.hidden = false;
  status.textContent = "";
});

voice.addEventListener("pause", () => {
  if (voice.ended) return;
  symbol.textContent = "▶";
  label.textContent = "كمّل الرسالة";
  play.setAttribute("aria-label", "كمّل الرسالة");
});

voice.addEventListener("ended", () => {
  symbol.textContent = "▶";
  label.textContent = "اسمع الرسالة تاني";
  play.setAttribute("aria-label", "اسمع الرسالة تاني");
});

restart.addEventListener("click", () => {
  voice.currentTime = 0;
  playVoice();
});

const openAya = document.getElementById("openAya");
const gate = document.getElementById("gate");
const code = document.getElementById("code");
const message = document.getElementById("message");

openAya.addEventListener("click", () => {
  gate.hidden = !gate.hidden;
  openAya.setAttribute("aria-expanded", String(!gate.hidden));
  code.value = "";
  message.textContent = "";
});

document.querySelectorAll("[data-digit]").forEach((button) => {
  button.addEventListener("click", () => {
    if (code.value.length < 4) {
      code.value += button.dataset.digit;
    }
    message.textContent = "";
  });
});

document.getElementById("clear").addEventListener("click", () => {
  code.value = code.value.slice(0, -1);
  message.textContent = "";
});

gate.addEventListener("submit", (event) => {
  event.preventDefault();

  if (code.value === "5559") {
    window.location.href = "aya.html";
  } else {
    message.textContent = "الرقم مش صحيح، جرّب تاني.";
    code.value = "";
  }
});