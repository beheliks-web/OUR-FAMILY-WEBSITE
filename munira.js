
const audio = document.getElementById("muniraAudio");

const playButton = document.getElementById("playButton");
const stopButton = document.getElementById("stopButton");

playButton.addEventListener("click", function () {
    audio.play().catch(function () {
        alert("تعذر تشغيل الصوت. تأكد من وجود ملف munira.mp3");
    });
});

stopButton.addEventListener("click", function () {
    audio.pause();
    audio.currentTime = 0;
});
