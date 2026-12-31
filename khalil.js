const voice = document.getElementById("voice");
const play = document.getElementById("play");
const symbol = document.getElementById("symbol");
const label = document.getElementById("playLabel");
const restart = document.getElementById("restart");
const status = document.getElementById("status");

function playVoice() {
  voice.play().catch(() => {
    status.textContent = "اتأكد إن ملف khalil.mp3 موجود جوه images.";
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
  status.textContent = "الرسالة شغالة";
  restart.hidden = false;
});

voice.addEventListener("pause", () => {
  if (voice.ended) return;
  symbol.textContent = "▶";
  label.textContent = "كمّل الرسالة";
  status.textContent = "الصوت متوقف مؤقتًا";
});

voice.addEventListener("ended", () => {
  symbol.textContent = "▶";
  label.textContent = "اسمع الرسالة تاني";
  status.textContent = "انتهت الرسالة";
});

restart.addEventListener("click", () => {
  voice.currentTime = 0;
  playVoice();
});