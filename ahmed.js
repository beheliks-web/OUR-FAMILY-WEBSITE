const gate = document.getElementById("gate");
const enter = document.getElementById("enter");
const typed = document.getElementById("typed");
const motion = document.getElementById("motion");
const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");

let effects = !window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let timer;
let frame;
let points = [];
let width = 0;
let height = 0;

const message =
    "يا أحمد، جميل إنك بدأت تتعلم من بدري، " +
    "وإنك فضلت تكمل كورساتك جنب دراستك. " +
    "ربنا يوفقك في شغلك في الإمارات، " +
    "ويبارك لك ولندى في بيتكم وحياتكم، " +
    "ويزيدك علمًا ونجاحًا. " +
    "مهما بعدت المسافات، ليك مكانك وسط عيلتنا.";

function typeMessage() {
    clearInterval(timer);

    if (!effects) {
        typed.textContent = message;
        return;
    }

    typed.textContent = "";
    let i = 0;

    timer = setInterval(() => {
        typed.textContent += message.charAt(i);
        i++;

        if (i >= message.length) {
            clearInterval(timer);
        }
    }, 35);
}

document.body.classList.add("locked");

if (!effects) {
    document.body.classList.add("no-motion");
    motion.textContent = "تشغيل المؤثرات";
}

enter.addEventListener("click", () => {
    gate.classList.add("open");
    document.body.classList.remove("locked");
    gate.setAttribute("aria-hidden", "true");
    enter.blur();
    typeMessage();
});

document.getElementById("replay")
    .addEventListener("click", typeMessage);

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = width < 600 ? 25 : 48;

    points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35
    }));
}

function draw() {
    ctx.clearRect(0, 0, width, height);

    for (const p of points) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#39baff99";
        ctx.fill();
    }

    for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
            const a = points[i];
            const b = points[j];
            const distance = Math.hypot(a.x - b.x, a.y - b.y);

            if (distance < 125) {
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.strokeStyle =
                    `rgba(57, 186, 255, ${0.22 * (1 - distance / 125)})`;
                ctx.lineWidth = 1;
                ctx.stroke();
            }
        }
    }

    if (effects) frame = requestAnimationFrame(draw);
}

motion.addEventListener("click", () => {
    effects = !effects;
    document.body.classList.toggle("no-motion", !effects);

    if (effects) {
        motion.textContent = "إيقاف المؤثرات";
        cancelAnimationFrame(frame);
        draw();
    } else {
        motion.textContent = "تشغيل المؤثرات";
        cancelAnimationFrame(frame);
        clearInterval(timer);
        typed.textContent = message;
        ctx.clearRect(0, 0, width, height);
    }
});

window.addEventListener("resize", resize);
resize();
if (effects) draw();