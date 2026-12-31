const voice = document.getElementById("voice");
const play = document.getElementById("play");
const statusText = document.getElementById("status");

async function playVoice() {
  try {
    await voice.play();
    statusText.textContent = "";
  } catch {
    statusText.textContent = "راجع ملف الصوت images/samira.wav";
  }
}

play.addEventListener("click", () => {
  if (voice.paused) {
    playVoice();
  } else {
    voice.pause();
  }
});

voice.addEventListener("play", () => {
  play.textContent = "⏸ إيقاف مؤقت";
});

voice.addEventListener("pause", () => {
  play.textContent = "▶ اسمع الرسالة";
});

voice.addEventListener("ended", () => {
  play.textContent = "▶ اسمع الرسالة تاني";
});

document.getElementById("restart").addEventListener("click", () => {
  voice.currentTime = 0;
  playVoice();
});

document.getElementById("gate").addEventListener("submit", (event) => {
  event.preventDefault();

  const password = document.getElementById("password").value.trim();

  if (password === "S915") {
    voice.pause();
    window.location.href = "samira-children.html";
  } else {
    document.getElementById("error").textContent =
      "الرقم السري غير صحيح، حاول تاني.";
  }
});