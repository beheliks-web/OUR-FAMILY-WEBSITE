document.addEventListener("DOMContentLoaded", function () {

  const levels = [
    {
      title: "شفرة الأرقام",
      question: "اكتشف الرقم الناقص في السلسلة:\n2 - 6 - 12 - 20 - 30 - ؟",
      answers: ["36", "40", "42", "44"],
      correct: "42",
      hint: "بص على الفرق بين كل رقم واللي بعده: 4 ثم 6 ثم 8 ثم 10.",
      success: "ممتاز! اكتشفت النمط الرياضي."
    },
    {
      title: "الرسالة المشفرة",
      question: "رتّب الحروف التالية لتكوين كلمة مفيدة:\nب - ا - ك - ت",
      answers: ["كاتب", "كتاب", "باتك", "كبتا"],
      correct: "كتاب",
      hint: "الكلمة دي بنستخدمها علشان نقرأ ونتعلم.",
      success: "رائع! قدرت تفك الشفرة."
    },
    {
      title: "اختبار المنطق",
      question: "أنت في سباق، وتجاوزت الشخص صاحب المركز الثاني.\nأصبحت في أي مركز؟",
      answers: ["الأول", "الثاني", "الثالث", "الرابع"],
      correct: "الثاني",
      hint: "لما تتجاوز صاحب المركز الثاني، أنت بتاخد مكانه هو.",
      success: "مذهل! التفكير الهادئ وصلك للإجابة."
    }
  ];

  const startButton = document.getElementById("startMission");
  const mission = document.getElementById("mission");
  const levelNumber = document.getElementById("levelNumber");
  const progressText = document.getElementById("progressText");
  const progressFill = document.getElementById("progressFill");
  const levelTag = document.getElementById("levelTag");
  const puzzleTitle = document.getElementById("puzzleTitle");
  const puzzleQuestion = document.getElementById("puzzleQuestion");
  const answerOptions = document.getElementById("answerOptions");
  const hintButton = document.getElementById("hintButton");
  const hintText = document.getElementById("hintText");
  const feedback = document.getElementById("feedback");
  const nextButton = document.getElementById("nextLevel");
  const successCard = document.getElementById("successCard");

  let currentLevel = 0;
  let solved = false;

  startButton.addEventListener("click", function () {
    mission.scrollIntoView({ behavior: "smooth" });
  });

  function showLevel() {
    const level = levels[currentLevel];

    solved = false;

    levelNumber.textContent =
      "المرحلة " + (currentLevel + 1) + " من 3";

    levelTag.textContent =
      "LEVEL 0" + (currentLevel + 1);

    progressText.textContent =
      "التقدم: " + (currentLevel * 33) + "%";

    progressFill.style.width =
      (currentLevel * 33) + "%";

    puzzleTitle.textContent = level.title;
    puzzleQuestion.textContent = level.question;

    answerOptions.innerHTML = "";
    feedback.textContent = "";
    hintText.textContent = "";
    hintText.hidden = true;
    hintButton.disabled = false;
    nextButton.hidden = true;

    level.answers.forEach(function (answer) {
      const button = document.createElement("button");

      button.className = "answer-button";
      button.textContent = answer;
      button.type = "button";

      button.addEventListener("click", function () {
        checkAnswer(button, answer);
      });

      answerOptions.appendChild(button);
    });
  }

  function checkAnswer(button, answer) {
    if (solved) return;

    if (answer === levels[currentLevel].correct) {
      solved = true;

      button.classList.add("correct");

      feedback.textContent =
        "✓ " + levels[currentLevel].success;

      feedback.style.color = "#69dda4";

      const buttons =
        answerOptions.querySelectorAll("button");

      buttons.forEach(function (item) {
        item.disabled = true;
      });

      hintButton.disabled = true;
      nextButton.hidden = false;

      if (currentLevel === 2) {
        nextButton.textContent = "إنهاء المهمة";
      } else {
        nextButton.textContent = "المرحلة التالية";
      }

    } else {
      button.classList.add("wrong");

      feedback.textContent =
        "الإجابة مش صحيحة.. فكّر مرة تانية!";

      feedback.style.color = "#ff9999";

      button.disabled = true;
    }
  }

  hintButton.addEventListener("click", function () {
    hintText.textContent =
      "تلميح: " + levels[currentLevel].hint;

    hintText.hidden = false;
    hintButton.disabled = true;
  });

  nextButton.addEventListener("click", function () {
    if (!solved) return;

    if (currentLevel < 2) {
      currentLevel++;
      showLevel();
    } else {
      progressText.textContent = "التقدم: 100%";
      progressFill.style.width = "100%";
      levelNumber.textContent = "اكتملت المهمة";

      answerOptions.innerHTML = "";
      puzzleTitle.textContent = "تم اجتياز التحديات";
      puzzleQuestion.textContent =
        "أثبتَّ قدرتك على التركيز وحل الألغاز.";

      hintButton.hidden = true;
      nextButton.hidden = true;
      feedback.textContent = "";

      successCard.hidden = false;

      successCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  });

  showLevel();

});