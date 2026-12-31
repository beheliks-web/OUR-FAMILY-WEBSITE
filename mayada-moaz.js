const intro = document.getElementById("intro");
const panel = intro.querySelector(".panel");
const page = document.getElementById("page");
const enter = document.getElementById("enter");
const motion = document.getElementById("motion");
const joke = document.getElementById("joke");

const jokes = [
  "إحنا لو قعدنا ساكتين خمس دقايق، يبقى بنحضّر لإفيه!",
  "معاذ، الهدوء في وجودنا مجرد إشاعة!",
  "مين فينا بيبدأ الهزار؟ الإجابة سر عسكري!",
  "لو الضحك مادة دراسية، إحنا كنا هنجيب فيها الدرجة النهائية!",
  "تنبيه: القعدة دي محتاجة زرار كتم للضحك!"
];

let index = 0;
let timer;

enter.addEventListener("click", () => {
  enter.disabled = true;

  const reduced = document.body.classList.contains("no-motion") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduced) panel.classList.add("flip");

  timer = setTimeout(() => {
    intro.hidden = true;
    page.hidden = false;
    window.scrollTo(0, 0);
  }, reduced ? 0 : 650);
});

document.getElementById("next").addEventListener("click", () => {
  joke.textContent = jokes[index];
  index = (index + 1) % jokes.length;
});

motion.addEventListener("click", () => {
  const paused = document.body.classList.toggle("no-motion");
  motion.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
  if (paused && !enter.disabled) panel.classList.remove("flip");
});