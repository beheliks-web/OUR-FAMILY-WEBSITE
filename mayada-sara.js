
const questions = [
  {
    q: "في تجربة، ثُبِّط إنزيم نهائي في سلسلة نقل الإلكترونات بالميتوكوندريا. أي تغير يُتوقّع حدوثه مباشرة؟",
    a: [
      "زيادة ضخ البروتونات إلى الحيز بين الغشائين",
      "انخفاض تكوين ATP بسبب تعطل التدرج البروتوني تدريجيًا",
      "زيادة اختزال الأكسجين إلى ماء",
      "تسارع الفسفرة التأكسدية"
    ],
    c: 1,
    why: "تعطل انتقال الإلكترونات يوقف أو يقلل ضخ البروتونات، فيضعف التدرج الذي تعتمد عليه إنزيمات تصنيع ATP."
  },

  {
    q: "إذا ارتفع تركيز ثاني أكسيد الكربون في الدم، فأي استجابة تنظيمية تحدث غالبًا للمساعدة في إعادته نحو المستوى الطبيعي؟",
    a: [
      "انخفاض نشاط مراكز التنفس ومعدل التهوية",
      "زيادة التهوية الرئوية بفعل تنبيه مراكز التنفس",
      "توقف تبادل الغازات في الحويصلات",
      "انخفاض حاجة الخلايا إلى الأكسجين فورًا"
    ],
    c: 1,
    why: "ارتفاع CO₂ وما يصاحبه من تغير في درجة الحموضة ينبه مستقبلات كيميائية ومراكز التنفس، فتزداد التهوية للمساعدة على طرحه."
  },

  {
    q: "أبوان كلاهما متغايرا الزيجوت لجين جسمي متنحٍ (Aa × Aa). ما احتمال أن يكون طفل لهما غير مصاب بالصفة المتنحية، مع افتراض نفاذية كاملة؟",
    a: [
      "25%",
      "50%",
      "75%",
      "100%"
    ],
    c: 2,
    why: "النسب الجينية المتوقعة هي AA وAa وAa وaa؛ ثلاثة من أربعة لا يظهرون الصفة المتنحية، أي 75%."
  },

  {
    q: "وُضعت خلايا نباتية في محلول أعلى تركيزًا بالمواد الذائبة من عصارتها الخلوية. ما التفسير الأدق لما قد يحدث؟",
    a: [
      "يدخل الماء إلى الخلايا بالخاصية الأسموزية فتنتفخ",
      "يخرج الماء من الخلايا وقد يحدث انكماش للبروتوبلاست",
      "لا يتحرك الماء لأن الغشاء شبه منفذ",
      "تزداد صلابة الجدار بسبب دخول الأملاح فقط"
    ],
    c: 1,
    why: "الماء ينتقل أسموزيًا من الوسط الأقل تركيزًا بالذائبات إلى الأعلى تركيزًا، لذلك قد تفقد الخلية النباتية ماءها ويحدث لها تبلزم."
  },

  {
    q: "عند نقص الأكسجين الواصل إلى نسيج عضلي أثناء مجهود شديد، ما المسار الذي يمكن أن يساهم في استمرار إنتاج قدر محدود من ATP؟",
    a: [
      "التخمر اللبني بعد التحلل السكري",
      "دورة كربس وحدها دون أي ناقل إلكترونات",
      "الفسفرة التأكسدية بمعدل أعلى",
      "إيقاف التحلل السكري تمامًا"
    ],
    c: 0,
    why: "يسمح التخمر اللبني بإعادة أكسدة +NAD ليستمر التحلل السكري وإنتاج كمية محدودة من ATP دون اعتماد مباشر على الأكسجين."
  },

  {
    q: "إذا انخفضت كفاءة امتصاص الأمعاء الدقيقة بسبب تلف الزغابات، فما النتيجة الأكثر مباشرة؟",
    a: [
      "زيادة مساحة سطح الامتصاص",
      "انخفاض انتقال المغذيات المهضومة إلى الدم واللمف",
      "توقف إفراز العصارة الصفراوية من الكبد",
      "زيادة ترشيح الدم في الكليتين"
    ],
    c: 1,
    why: "الزغابات والزغيبات تزيد مساحة السطح، وتلفها يقلل كفاءة امتصاص نواتج الهضم."
  },

  {
    q: "في نبات أخضر، أُغلقت الثغور لفترة طويلة في يوم حار. أي أثر متوقع يرتبط مباشرة بهذا الإغلاق؟",
    a: [
      "زيادة دخول CO₂ وارتفاع معدل البناء الضوئي حتمًا",
      "تقليل فقد الماء، مع احتمال انخفاض دخول CO₂ ومعدل البناء الضوئي",
      "توقف امتصاص الماء من الجذور فورًا",
      "تحول الكلوروفيل إلى هيموجلوبين"
    ],
    c: 1,
    why: "إغلاق الثغور يقلل النتح وفقد الماء، لكنه يحد أيضًا من دخول CO₂ اللازم للبناء الضوئي."
  },

  {
    q: "أي وصف يفسر بصورة صحيحة دور الكلية في المحافظة على ثبات البيئة الداخلية؟",
    a: [
      "ترشيح البلازما ثم إعادة امتصاص مواد نافعة وإفراز بعض الفضلات",
      "إنتاج الأكسجين من ثاني أكسيد الكربون",
      "تحويل كل الجلوكوز إلى يوريا",
      "منع مرور الماء والأملاح إلى الراشح تمامًا"
    ],
    c: 0,
    why: "تكوّن الكلية الراشح بالترشيح، ثم تعدّل تركيبه بإعادة الامتصاص والإفراز لتنظيم الماء والأملاح والتخلص من الفضلات."
  },

  {
    q: "في سلسلة غذائية، تناقصت أعداد الكائنات المنتجة بشدة مع ثبات العوامل الأخرى مبدئيًا. أي تغير يُرجّح أن يظهر لاحقًا؟",
    a: [
      "زيادة الطاقة المتاحة لكل المستويات الغذائية",
      "انخفاض الطاقة المتاحة للمستهلكات عبر السلسلة",
      "اختفاء انتقال الطاقة بين الكائنات",
      "تحول المستهلكات إلى كائنات ذاتية التغذية"
    ],
    c: 1,
    why: "المنتِجات تمثل المدخل الأساسي للطاقة في معظم السلاسل الغذائية؛ تناقصها يقلل الطاقة المتاحة للمستويات الأعلى."
  },

  {
    q: "إذا حدث طفرة استبدال قاعدة في جزء من DNA لكنها لم تغيّر الحمض الأميني الناتج، فكيف تُصنّف غالبًا؟",
    a: [
      "طفرة صامتة بسبب ترادف الشفرة الوراثية",
      "طفرة انزياح إطار القراءة بالضرورة",
      "طفرة حذف كروموسوم كامل",
      "طفرة تمنع تضاعف DNA دائمًا"
    ],
    c: 0,
    why: "قد يرمّز أكثر من كودون للحمض الأميني نفسه؛ لذلك يمكن لاستبدال قاعدة أن لا يغير تسلسل البروتين، وتسمى طفرة صامتة."
  }
];

let current = 0;
let score = 0;
let answered = false;

const $ = id => document.getElementById(id);

function renderQuestion() {
  const item = questions[current];

  answered = false;

  $("questionCount").textContent =
    `السؤال ${current + 1} من ${questions.length}`;

  $("questionText").textContent = item.q;
  $("score").textContent = score;

  $("progressBar").style.width =
    `${(current + 1) / questions.length * 100}%`;

  $("achievementCount").textContent =
    `${current} / ${questions.length}`;

  $("feedback").textContent = "";
  $("nextQuestion").disabled = true;

  $("nextQuestion").textContent =
    current === questions.length - 1
      ? "عرض النتيجة"
      : "السؤال التالي ←";

  $("answers").innerHTML = "";

  item.a.forEach((answer, index) => {
    const btn = document.createElement("button");

    btn.className = "answer-btn";
    btn.textContent = answer;

    btn.addEventListener("click", () => {
      chooseAnswer(index, btn);
    });

    $("answers").appendChild(btn);
  });
}

function chooseAnswer(index, button) {
  if (answered) return;

  answered = true;

  const item = questions[current];

  [...$("answers").children].forEach((btn, i) => {
    btn.disabled = true;

    if (i === item.c) {
      btn.classList.add("correct");
    }

    if (i === index && index !== item.c) {
      btn.classList.add("wrong");
    }
  });

  if (index === item.c) {
    score++;

    $("feedback").textContent =
      `إجابة صحيحة! ${item.why}`;
  } else {
    $("feedback").textContent =
      `مش مشكلة، المعلومة الصحيحة: ${item.why}`;
  }

  $("score").textContent = score;

  $("achievementCount").textContent =
    `${current + 1} / ${questions.length}`;

  $("nextQuestion").disabled = false;
}

$("nextQuestion").addEventListener("click", () => {
  if (!answered) return;

  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    $("questionCount").textContent = "انتهى التحدي";

    $("questionText").textContent =
      `نتيجتك ${score} من ${questions.length}.`;

    $("answers").innerHTML =
      '<p class="feedback">شكرًا لمشاركتك! راجعي المعلومات وتذكري أن التعلّم رحلة مستمرة.</p>';

    $("feedback").textContent =
      "كل محاولة تضيف لك معرفة جديدة.";

    $("nextQuestion").disabled = true;
    $("nextQuestion").textContent = "اكتمل التحدي";
  }
});

$("restartQuiz").addEventListener("click", () => {
  current = 0;
  score = 0;
  renderQuestion();
});

renderQuestion();

/* ملفات التفكير العلمي */

const caseData = [
  {
    title: "سرّ النبات",

    q: "نباتان من النوع نفسه؛ حصل الأول على ضوء كافٍ، بينما وُضع الثاني في مكان مظلم مدة طويلة. ما التفسير العلمي الأقرب لاختلاف نموهما؟",

    opts: [
      "الضوء يساعد النبات على البناء الضوئي",
      "النبات لا يحتاج إلى الماء",
      "الظلام يصنع غذاء أكثر",
      "نوع التربة لا يؤثر أبدًا"
    ],

    correct: 0,

    explain: "الضوء مصدر الطاقة اللازمة لعملية البناء الضوئي."
  },

  {
    title: "رحلة الهواء",

    q: "أي ترتيب يصف بصورة مبسطة انتقال الأكسجين إلى الجسم؟",

    opts: [
      "الأنف ثم المعدة ثم القلب",
      "الممرات التنفسية ثم الرئتان ثم الدم",
      "الفم ثم الكبد ثم العظام",
      "الرئتان ثم المعدة ثم الجلد"
    ],

    correct: 1,

    explain: "يدخل الهواء عبر الممرات التنفسية، ويصل الأكسجين من الحويصلات الهوائية إلى الدم."
  },

  {
    title: "لغز الضوء",

    q: "يسقط ضوء أبيض على ورقة خضراء. لماذا تبدو الورقة خضراء غالبًا؟",

    opts: [
      "لأنها تمتص كل الألوان",
      "لأنها تعكس الضوء الأخضر أكثر من غيره",
      "لأنها تصدر ضوءًا من داخلها",
      "لأن الضوء الأبيض لا يحتوي ألوانًا"
    ],

    correct: 1,

    explain: "تبدو الأجسام بلون الضوء الذي تعكسه إلى أعيننا بدرجة أكبر."
  }
];

let activeCase = 0;

document.querySelectorAll(".case-btn").forEach(btn => {
  btn.addEventListener("click", () => {

    activeCase = Number(btn.dataset.case);

    const item = caseData[activeCase];

    $("modalTag").textContent =
      `SCIENTIFIC FILE 0${activeCase + 1}`;

    $("modalTitle").textContent = item.title;
    $("modalQuestion").textContent = item.q;

    $("modalFeedback").textContent = "";
    $("modalOptions").innerHTML = "";

    item.opts.forEach((opt, i) => {

      const b = document.createElement("button");

      b.className = "answer-btn";
      b.textContent = opt;

      b.addEventListener("click", () => {

        [...$("modalOptions").children].forEach(x => {
          x.disabled = true;
        });

        b.classList.add(
          i === item.correct ? "correct" : "wrong"
        );

        $("modalFeedback").textContent =
          (i === item.correct
            ? "استنتاج صحيح! "
            : "حاولي التفكير مرة أخرى في المعلومة. ")
          + item.explain;
      });

      $("modalOptions").appendChild(b);
    });

    $("caseModal").classList.add("open");

    $("caseModal").setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  $("caseModal").classList.remove("open");

  $("caseModal").setAttribute("aria-hidden", "true");
}

$("closeModal").addEventListener("click", closeModal);

$("caseModal").addEventListener("click", e => {
  if (e.target === $("caseModal")) {
    closeModal();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeModal();
  }
});

/* قائمة الهاتف */

$("menuToggle").addEventListener("click", () => {
  $("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach(a => {
  a.addEventListener("click", () => {
    $("mainNav").classList.remove("open");
  });
});
