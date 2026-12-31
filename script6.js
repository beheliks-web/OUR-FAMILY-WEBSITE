
const medicalQuestions = [
  {
    q: "ما العضية المسؤولة عن إنتاج معظم الطاقة في الخلية؟",
    a: ["النواة", "الميتوكوندريا", "الريبوسومات", "الغشاء الخلوي"],
    correct: 1,
    explain: "الميتوكوندريا مسؤولة عن إنتاج معظم الطاقة التي تستخدمها الخلية."
  },
  {
    q: "ما الجزء الذي ينقل الأكسجين في الدم؟",
    a: ["الصفائح الدموية", "البلازما", "الهيموجلوبين", "الأجسام المضادة"],
    correct: 2,
    explain: "الهيموجلوبين الموجود في خلايا الدم الحمراء يرتبط بالأكسجين وينقله."
  },
  {
    q: "ما الوحدة الأساسية لبناء الجهاز العصبي؟",
    a: ["الخلية العصبية", "خلية الدم", "الخلية العضلية", "الخلية العظمية"],
    correct: 0,
    explain: "الخلية العصبية أو العصبون هي الوحدة الأساسية للجهاز العصبي."
  },
  {
    q: "أين يحدث معظم امتصاص العناصر الغذائية في الجهاز الهضمي؟",
    a: ["المعدة", "الأمعاء الدقيقة", "المريء", "الأمعاء الغليظة"],
    correct: 1,
    explain: "تحدث معظم عملية امتصاص العناصر الغذائية في الأمعاء الدقيقة."
  },
  {
    q: "ما وظيفة الصفائح الدموية الأساسية؟",
    a: ["نقل الأكسجين", "مقاومة الفيروسات", "المساعدة في تجلط الدم", "إنتاج الهرمونات"],
    correct: 2,
    explain: "تساعد الصفائح الدموية في تكوين الجلطات لإيقاف النزيف."
  },
  {
    q: "أي جزء من الخلية يحتوي على معظم المادة الوراثية؟",
    a: ["النواة", "السيتوبلازم", "الغشاء", "الفجوة"],
    correct: 0,
    explain: "توجد معظم المادة الوراثية DNA داخل نواة الخلايا حقيقية النواة."
  },
  {
    q: "ما العملية التي تصنع بها النباتات غذاءها باستخدام الضوء؟",
    a: ["التنفس", "البناء الضوئي", "الهضم", "الإخراج"],
    correct: 1,
    explain: "البناء الضوئي يحول الطاقة الضوئية إلى طاقة كيميائية مخزنة في الغذاء."
  },
  {
    q: "أي الأوعية الدموية يعيد الدم من أنسجة الجسم إلى القلب؟",
    a: ["الشرايين", "الشعيرات", "الأوردة", "القنوات اللمفاوية فقط"],
    correct: 2,
    explain: "الأوردة تعيد الدم من أجزاء الجسم إلى القلب."
  },
  {
    q: "ما الجزيء الذي يحمل التعليمات الوراثية في معظم الكائنات الحية؟",
    a: ["الجلوكوز", "DNA", "الماء", "الهيموجلوبين"],
    correct: 1,
    explain: "DNA يحمل المعلومات الوراثية اللازمة لنمو الكائن الحي ووظائفه."
  },
  {
    q: "ما دور الإنزيمات في التفاعلات الحيوية؟",
    a: ["إيقاف كل التفاعلات", "رفع درجة حرارة الجسم", "تسريع التفاعلات دون استهلاكها نهائيًا", "تحويل كل المواد إلى ماء"],
    correct: 2,
    explain: "الإنزيمات محفزات حيوية تسرّع التفاعلات الكيميائية دون أن تُستهلك فيها بشكل نهائي."
  }
];

let questionIndex = 0;
let score = 0;
let answered = false;

const startQuiz = document.getElementById("startQuiz");
const quizBox = document.getElementById("quizBox");
const questionText = document.getElementById("questionText");
const answersBox = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const scoreText = document.getElementById("score");
const feedback = document.getElementById("feedback");
const nextQuestion = document.getElementById("nextQuestion");
const progressFill = document.getElementById("progressFill");
const finalResult = document.getElementById("finalResult");

startQuiz.addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  quizBox.classList.remove("hidden");
  startQuiz.classList.add("hidden");
  finalResult.classList.add("hidden");
  showQuestion();
});

function showQuestion() {
  answered = false;
  const question = medicalQuestions[questionIndex];

  questionNumber.textContent =
    `السؤال ${questionIndex + 1} من ${medicalQuestions.length}`;

  scoreText.textContent = `النتيجة: ${score}`;
  questionText.textContent = question.q;
  feedback.textContent = "";
  answersBox.innerHTML = "";
  nextQuestion.classList.add("hidden");

  progressFill.style.width =
    `${(questionIndex / medicalQuestions.length) * 100}%`;

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = answer;

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    answersBox.appendChild(button);
  });
}

function checkAnswer(selected, clickedButton) {
  if (answered) return;

  answered = true;
  const question = medicalQuestions[questionIndex];
  const buttons = answersBox.querySelectorAll("button");

  buttons.forEach(button => button.disabled = true);

  if (selected === question.correct) {
    score++;
    clickedButton.classList.add("correct");
    feedback.textContent = "إجابة صحيحة! أحسنت. " + question.explain;
  } else {
    clickedButton.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    feedback.textContent = "ليست الإجابة الصحيحة. " + question.explain;
  }

  scoreText.textContent = `النتيجة: ${score}`;
  nextQuestion.classList.remove("hidden");
}

nextQuestion.addEventListener("click", () => {
  questionIndex++;

  if (questionIndex < medicalQuestions.length) {
    showQuestion();
  } else {
    showFinalResult();
  }
});

function showFinalResult() {
  questionText.textContent = "انتهى التحدي الطبي!";
  answersBox.innerHTML = "";
  feedback.textContent = "";
  nextQuestion.classList.add("hidden");
  progressFill.style.width = "100%";

  finalResult.classList.remove("hidden");
  finalResult.innerHTML =
    `نتيجتك: ${score} من 10<br>
     ${score >= 8 ? "أداء رائع! عقل علمي مميز." :
       score >= 5 ? "نتيجة جيدة، واصل التعلم." :
       "كل تحدٍ فرصة جديدة للتعلم."}`;

  startQuiz.textContent = "إعادة الاختبار";
  startQuiz.classList.remove("hidden");
}

// ملفات الغموض والتحقيق
const cases = [
  {
    title: "الملف رقم 01: الرسالة المفقودة",
    level: "LEVEL 01 — البداية",
    story: "اختفت رسالة من مكتب مغلق. هناك ثلاثة أشخاص مروا بالمكتب، وكل واحد قدم معلومة مختلفة.",
    clues: [
      "أحمد قال: لم أدخل المكتب.",
      "سامي قال: رأيت أحمد أمام المكتب.",
      "عمر قال: سامي لم يكن موجودًا في ذلك اليوم."
    ],
    question: "أي استنتاج يمكن تأكيده من الأدلة؟",
    options: [
      "أحمد أخذ الرسالة بالتأكيد",
      "هناك تعارض بين أقوال سامي وعمر",
      "عمر هو صاحب الرسالة",
      "الرسالة لم تكن موجودة"
    ],
    correct: 1,
    explain: "قول سامي إنه رأى أحمد، وقول عمر إن سامي لم يكن موجودًا، بينهما تعارض."
  },
  {
    title: "الملف رقم 02: الشفرة الغامضة",
    level: "LEVEL 02 — الملاحظة",
    story: "وجد المحقق ورقة عليها تسلسل: 2، 4، 8، 16، ؟",
    clues: [
      "كل رقم ناتج عن ضرب الرقم السابق في 2.",
      "لا توجد أرقام مفقودة بين الحدود المعروفة."
    ],
    question: "ما الرقم التالي؟",
    options: ["18", "24", "32", "30"],
    correct: 2,
    explain: "النمط هو مضاعفة الرقم السابق، ولذلك الرقم التالي هو 32."
  },
  {
    title: "الملف رقم 03: الشهادات المتناقضة",
    level: "LEVEL 03 — الاستنتاج",
    story: "ثلاثة شهود وصفوا لوحة اختفت من معرض. نعلم أن وصفًا واحدًا فقط صحيح بالكامل.",
    clues: [
      "الأول قال: اللوحة كانت زرقاء داخل إطار ذهبي.",
      "الثاني قال: اللوحة كانت حمراء داخل إطار فضي.",
      "الثالث قال: اللوحة كانت زرقاء داخل إطار فضي."
    ],
    question: "ما المعلومة التي يمكن الجزم بها؟",
    options: [
      "اللوحة كانت زرقاء",
      "الإطار كان فضيًا",
      "لا يمكن تحديد لون اللوحة أو إطارها",
      "اللوحة كانت حمراء"
    ],
    correct: 2,
    explain: "لا توجد معلومة إضافية تحدد أي وصف هو الصحيح، لذلك لا يمكن الجزم بالتفاصيل."
  },
  {
    title: "الملف رقم 04: ترتيب الأحداث",
    level: "LEVEL 04 — التحليل",
    story: "في مسابقة علمية، انتهى أربعة متسابقين بترتيب مختلف.",
    clues: [
      "ليلى سبقت مريم.",
      "مريم سبقت نور.",
      "نور سبقت هدى."
    ],
    question: "من صاحبة المركز الأخير؟",
    options: ["ليلى", "مريم", "نور", "هدى"],
    correct: 3,
    explain: "الترتيب هو ليلى ثم مريم ثم نور ثم هدى."
  },
  {
    title: "الملف رقم 05: القضية الكبرى",
    level: "LEVEL 05 — MASTER",
    story: "في مكتبة، توجد أربعة صناديق مرقمة. مفتاح واحد فقط يفتح الصندوق المطلوب.",
    clues: [
      "المفتاح ليس في الصندوق الأول.",
      "المفتاح موجود في صندوق رقمه زوجي.",
      "المفتاح ليس في الصندوق الرابع."
    ],
    question: "في أي صندوق يوجد المفتاح؟",
    options: [
      "الصندوق الأول",
      "الصندوق الثاني",
      "الصندوق الثالث",
      "الصندوق الرابع"
    ],
    correct: 1,
    explain: "الرقم زوجي، وليس 4، وليس 1؛ إذن هو الصندوق الثاني."
  }
];

const casesGrid = document.getElementById("casesGrid");
const casePanel = document.getElementById("casePanel");
const caseTitle = document.getElementById("caseTitle");
const caseLevel = document.getElementById("caseLevel");
const caseStory = document.getElementById("caseStory");
const caseClues = document.getElementById("caseClues");
const caseAnswers = document.getElementById("caseAnswers");
const caseFeedback = document.getElementById("caseFeedback");
const closeCase = document.getElementById("closeCase");

let unlockedCases = 1;
let currentCase = 0;

function drawCases() {
  casesGrid.innerHTML = "";

  cases.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "case-card";

    const locked = index >= unlockedCases;

    card.innerHTML = `
      <div class="number">${locked ? "🔒" : "0" + (index + 1)}</div>
      <h3>${locked ? "ملف مغلق" : item.title}</h3>
      <p>${locked ? "أكمل القضية السابقة لفتح هذا الملف." : item.level}</p>
      <button ${locked ? "disabled" : ""}>
        ${locked ? "مغلق" : "افتح الملف"}
      </button>
    `;

    if (!locked) {
      card.querySelector("button").addEventListener("click", () => {
        openCase(index);
      });
    }

    casesGrid.appendChild(card);
  });
}

function openCase(index) {
  currentCase = index;
  const item = cases[index];

  casePanel.classList.remove("hidden");
  caseTitle.textContent = item.title;
  caseLevel.textContent = item.level;
  caseStory.textContent = item.story;
  caseClues.innerHTML = "";

  item.clues.forEach(clue => {
    const p = document.createElement("p");
    p.textContent = "• " + clue;
    caseClues.appendChild(p);
  });

  caseAnswers.innerHTML = "";
  caseFeedback.textContent = "";
  closeCase.classList.add("hidden");

  item.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = option;

    button.addEventListener("click", () => {
      const buttons = caseAnswers.querySelectorAll("button");
      buttons.forEach(b => b.disabled = true);

      if (optionIndex === item.correct) {
        button.classList.add("correct");
        caseFeedback.textContent = "تم حل القضية! " + item.explain;

        if (unlockedCases === index + 1 && unlockedCases < cases.length) {
          unlockedCases++;
        }

        drawCases();
      } else {
        button.classList.add("wrong");
        buttons[item.correct].classList.add("correct");
        caseFeedback.textContent = "لم تُحل القضية بعد. راجع الأدلة وحاول مجددًا.";
        buttons.forEach(b => {
          b.disabled = false;
          b.addEventListener("click", () => {
            openCase(index);
          }, { once: true });
        });
        button.disabled = true;
      }

      closeCase.classList.remove("hidden");
    });

    caseAnswers.appendChild(button);
  });

  casePanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

closeCase.addEventListener("click", () => {
  casePanel.classList.add("hidden");
  casesGrid.scrollIntoView({ behavior: "smooth" });
});

drawCases();

// معرض الصور
const imageViewer = document.getElementById("imageViewer");
const largeImage = document.getElementById("largeImage");
const closeImage = document.getElementById("closeImage");

document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    imageViewer.classList.remove("hidden");
    largeImage.src = img.src;
    largeImage.alt = img.alt;
  });
});

closeImage.addEventListener("click", () => {
  imageViewer.classList.add("hidden");
  largeImage.src = "";
});

imageViewer.addEventListener("click", event => {
  if (event.target === imageViewer) {
    imageViewer.classList.add("hidden");
    largeImage.src = "";
  }
});
