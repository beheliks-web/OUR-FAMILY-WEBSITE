document.addEventListener("DOMContentLoaded", function () {

  const garden = document.getElementById("garden");
  const message = document.getElementById("message");
  const messageTitle = document.getElementById("messageTitle");
  const messageText = document.getElementById("messageText");
  const messageIcon = document.getElementById("messageIcon");
  const nextButton = document.getElementById("nextButton");
  const challengeTitle = document.getElementById("challengeTitle");
  const challengeText = document.getElementById("challengeText");
  const levelText = document.getElementById("levelText");
  const scoreText = document.getElementById("scoreText");
  const finalGift = document.getElementById("finalGift");

  const levels = [
    {
      target: "star",
      title: "ابحثي عن النجمة الذهبية!",
      text: "فين النجمة الذهبية؟ اضغطي عليها!",
      winTitle: "يا سلام يا تُقى!",
      winText: "وجدتِ النجمة! أنتِ شاطرة جدًا ⭐",
      icon: "🌟"
    },
    {
      target: "butterfly",
      title: "ابحثي عن الفراشة الجميلة!",
      text: "الفراشة مستخبية وسط الحديقة.. دوري عليها!",
      winTitle: "برافو يا بطلة!",
      winText: "وجدتِ الفراشة! تستحقين نجمة جديدة 🦋",
      icon: "🦋"
    },
    {
      target: "gift",
      title: "أين صندوق الكنز؟",
      text: "ابحثي عن صندوق المفاجأة!",
      winTitle: "لقد فزتِ يا تُقى!",
      winText: "وجدتِ الكنز السحري! 🎁",
      icon: "🎁"
    }
  ];

  let currentLevel = 0;
  let score = 0;
  let completed = false;

  function setupLevel() {
    const level = levels[currentLevel];

    completed = false;

    levelText.textContent = "المرحلة " + (currentLevel + 1) + " من 3";
    scoreText.textContent = "النجوم: " + score + " ⭐";

    challengeTitle.textContent = level.title;
    challengeText.textContent = level.text;

    message.hidden = true;
    finalGift.hidden = true;
    garden.hidden = false;

    const items = garden.querySelectorAll(".item");

    items.forEach(function (item) {
      item.disabled = false;
      item.style.visibility = "visible";
    });
  }

  garden.addEventListener("click", function (event) {
    const button = event.target.closest(".item");

    if (!button || completed || button.disabled) {
      return;
    }

    const level = levels[currentLevel];

    if (button.dataset.item === level.target) {
      completed = true;
      score++;

      button.disabled = true;

      messageIcon.textContent = level.icon;
      messageTitle.textContent = level.winTitle;
      messageText.textContent = level.winText;

      scoreText.textContent = "النجوم: " + score + " ⭐";

      message.hidden = false;

      if (currentLevel === 2) {
        nextButton.textContent = "افتحي هديتك";
      } else {
        nextButton.textContent = "المرحلة التالية";
      }

    } else {
      messageIcon.textContent = "💗";
      messageTitle.textContent = "حاولي مرة تانية!";
      messageText.textContent = "مش دي اللي بندور عليها، دوري كمان يا تُقى.";
      message.hidden = false;

      nextButton.textContent = "هحاول تاني";

      nextButton.onclick = function () {
        message.hidden = true;
      };
    }
  });

  nextButton.addEventListener("click", function () {
    if (!completed) {
      message.hidden = true;
      return;
    }

    currentLevel++;

    if (currentLevel >= levels.length) {
      garden.hidden = true;
      message.hidden = true;
      challengeTitle.textContent = "مبروك يا تُقى!";
      challengeText.textContent = "خلصتي المغامرة بنجاح!";
      finalGift.hidden = false;
      levelText.textContent = "اكتملت المغامرة";
      return;
    }

    setupLevel();
  });

  setupLevel();

});