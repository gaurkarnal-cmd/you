/* =========================================================
   💗 HER LITTLE UNIVERSE — BIRTHDAY EXPERIENCE
   21 DEC → 28 DEC
   ========================================================= */

   document.addEventListener("DOMContentLoaded", () => {
    /* =======================================================
       BASIC HELPERS
    ======================================================= */
  
    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];
  
    const birthdayMonth = 11; // December
    const birthdayDay = 28;
  
    function pad(number) {
      return String(number).padStart(2, "0");
    }
  
    function todayKey() {
      const now = new Date();
      return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    }
  
    function show(element) {
      if (element) element.style.display = "";
    }
  
    function hide(element) {
      if (element) element.style.display = "none";
    }
  
    function scrollToSection(id) {
      const section = document.getElementById(id);
      if (!section) return;
  
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  
    /* =======================================================
       LOADING SCREEN
       ======================================================= */
  
    const loadingScreen = $("#loadingScreen");
  
    function removeLoadingScreen() {
      if (!loadingScreen) return;
  
      loadingScreen.classList.add("hidden");
  
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 700);
    }
  
    setTimeout(removeLoadingScreen, 1400);
  
    window.addEventListener("load", removeLoadingScreen);
  
    /* =======================================================
       SIDE MENU
       ======================================================= */
  
    const menuButton = $("#menuButton");
    const closeMenu = $("#closeMenu");
    const sideMenu = $("#sideMenu");
  
    function openMenu() {
      if (sideMenu) sideMenu.classList.add("active");
      document.body.classList.add("menu-open");
    }
  
    function closeSideMenu() {
      if (sideMenu) sideMenu.classList.remove("active");
      document.body.classList.remove("menu-open");
    }
  
    menuButton?.addEventListener("click", openMenu);
    closeMenu?.addEventListener("click", closeSideMenu);
  
    $$(".chapter-navigation button").forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.target;
  
        if (target) {
          scrollToSection(target);
        }
  
        closeSideMenu();
      });
    });
  
    document.addEventListener("click", (event) => {
      if (!sideMenu || !sideMenu.classList.contains("active")) return;
  
      if (
        !sideMenu.contains(event.target) &&
        event.target !== menuButton
      ) {
        closeSideMenu();
      }
    });
  
    /* =======================================================
       ENTER UNIVERSE
       ======================================================= */
  
    $("#enterUniverseButton")?.addEventListener("click", () => {
      scrollToSection("countdownSection");
      createHeartBurst(window.innerWidth / 2, window.innerHeight / 2);
    });
  
    /* =======================================================
       COUNTDOWN
       ======================================================= */
  
    function getBirthdayDate() {
      const now = new Date();
  
      let year = now.getFullYear();
  
      let birthday = new Date(
        year,
        birthdayMonth,
        birthdayDay,
        0,
        0,
        0
      );
  
      if (now > birthday) {
        birthday = new Date(
          year + 1,
          birthdayMonth,
          birthdayDay,
          0,
          0,
          0
        );
      }
  
      return birthday;
    }
  
    function updateCountdown() {
      const target = getBirthdayDate();
      const now = new Date();
  
      let difference = target - now;
  
      if (difference < 0) difference = 0;
  
      const totalSeconds = Math.floor(difference / 1000);
  
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor(
        (totalSeconds % 86400) / 3600
      );
      const minutes = Math.floor(
        (totalSeconds % 3600) / 60
      );
      const seconds = totalSeconds % 60;
  
      if ($("#countDays"))
        $("#countDays").textContent = days;
  
      if ($("#countHours"))
        $("#countHours").textContent = pad(hours);
  
      if ($("#countMinutes"))
        $("#countMinutes").textContent = pad(minutes);
  
      if ($("#countSeconds"))
        $("#countSeconds").textContent = pad(seconds);
    }
  
    updateCountdown();
    setInterval(updateCountdown, 1000);
  
    /* =======================================================
       MIDNIGHT COUNTDOWN
       ======================================================= */
  
    function updateMidnightCountdown() {
      const now = new Date();
  
      const midnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
        0,
        0,
        0
      );
  
      const difference = midnight - now;
  
      const totalSeconds = Math.floor(difference / 1000);
  
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor(
        (totalSeconds % 3600) / 60
      );
      const seconds = totalSeconds % 60;
  
      if ($("#midnightHours"))
        $("#midnightHours").textContent = pad(hours);
  
      if ($("#midnightMinutes"))
        $("#midnightMinutes").textContent = pad(minutes);
  
      if ($("#midnightSeconds"))
        $("#midnightSeconds").textContent = pad(seconds);
    }
  
    updateMidnightCountdown();
    setInterval(updateMidnightCountdown, 1000);
  
    /* =======================================================
       DATE CHECKING
       ======================================================= */
  
    function getTodayDateNumber() {
      const now = new Date();
  
      if (now.getMonth() !== birthdayMonth) {
        return null;
      }
  
      return now.getDate();
    }
  
    /*
      DAILY UNLOCKS
  
      Day 1 → Dec 21
      Day 2 → Dec 22
      Day 3 → Dec 23
      Day 4 → Dec 24
      Day 5 → Dec 25
      Day 6 → Dec 26
      Day 7 → Dec 27
      Day 8 → Dec 28
    */
  
    function isDayUnlocked(day) {
      const today = getTodayDateNumber();
  
      if (!today) return false;
  
      const unlockDate = 20 + Number(day);
  
      return today >= unlockDate;
    }
  
    function isBirthdayPeriod() {
      const today = getTodayDateNumber();
  
      return today !== null && today >= 21 && today <= 28;
    }
  
    /* =======================================================
       MODAL SYSTEM
       ======================================================= */
  
    const globalModal = $("#globalModal");
    const modalTitle = $("#modalTitle");
    const modalMessage = $("#modalMessage");
    const modalIcon = $("#modalIcon");
    const modalAction = $("#modalAction");
    const modalClose = $("#modalClose");
  
    function openModal({
      title = "A little message 💗",
      message = "",
      icon = "💗",
      actionText = "Okay 💕",
      action = null
    } = {}) {
      if (!globalModal) return;
  
      if (modalTitle) modalTitle.textContent = title;
      if (modalMessage) modalMessage.textContent = message;
      if (modalIcon) modalIcon.textContent = icon;
  
      if (modalAction) {
        modalAction.textContent = actionText;
  
        modalAction.onclick = () => {
          if (typeof action === "function") {
            action();
          }
  
          closeModal();
        };
      }
  
      globalModal.classList.add("active");
      document.body.classList.add("modal-open");
    }
  
    function closeModal() {
      if (!globalModal) return;
  
      globalModal.classList.remove("active");
      document.body.classList.remove("modal-open");
    }
  
    modalClose?.addEventListener("click", closeModal);
  
    globalModal?.addEventListener("click", (event) => {
      if (event.target === globalModal) {
        closeModal();
      }
    });
  
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeModal();
        closeLetterModal();
      }
    });
  
    /* =======================================================
       DAILY JOURNEY
       ======================================================= */
  
    const journeyMessages = {
      1: {
        title: "Day 1 — The Beginning 💗",
        message:
          "Aaj se aapka birthday week officially start. Bas ek chhoti si wish hai — aap har din thoda aur smile karein, meri motuu."
      },
  
      2: {
        title: "Day 2 — Chocolate Day 🍫",
        message:
          "Aaj ka gift sweet hai, bilkul aapki smile ki tarah. Meri betu, ye chocolate day aapke naam."
      },
  
      3: {
        title: "Day 3 — Memory Day 📸",
        message:
          "Kuch moments chhote hote hain, lekin unki value bahut badi hoti hai. Aaj bas memories ko feel karna hai."
      },
  
      4: {
        title: "Day 4 — Rose Day 🌹",
        message:
          "Aaj ek virtual rose sirf isliye kyunki kuch log ordinary nahi hote. Meri jaan, aap unhi special logon mein se ho."
      },
  
      5: {
        title: "Day 5 — Dinner Night 🕯️",
        message:
          "Lights dim, candles glowing, favourite food ready... welcome to your tiny cinematic dinner night."
      },
  
      6: {
        title: "Day 6 — Cake Day 🎂",
        message:
          "Birthday cake ki practice shuru! Candles bhi ready hain. Ab bas aapki smile missing hai."
      },
  
      7: {
        title: "Day 7 — Almost Birthday ✨",
        message:
          "Bas ek raat aur... kal woh din hai jiska wait poora universe kar raha hai."
      },
  
      8: {
        title: "Day 8 — YOUR DAY 🎂💗",
        message:
          "Happy Birthday meri babuuuu! Aaj ka poora universe officially aapke naam."
      }
    };
  
    $$(".journey-card").forEach((card) => {
      const openButton = card.querySelector(".journey-open");
      const day = Number(card.dataset.day);
  
      if (!openButton || !day) return;
  
      function refreshJourneyCard() {
        if (isDayUnlocked(day)) {
          card.classList.add("unlocked");
          card.classList.remove("locked");
  
          openButton.disabled = false;
          openButton.textContent = "Open 💗";
        } else {
          card.classList.add("locked");
          card.classList.remove("unlocked");
  
          openButton.disabled = false;
          openButton.textContent = "Locked 🔒";
        }
      }
  
      refreshJourneyCard();
  
      openButton.addEventListener("click", () => {
        if (!isDayUnlocked(day)) {
          const unlockDate = 20 + day;
  
          openModal({
            title: "Not yet, meri jaan 🌙",
            icon: "🔒",
            message:
              `Ye surprise ${unlockDate} December ko unlock hoga. Thoda sa wait... surprise aur special ho jayega 💗`,
            actionText: "I'll wait 🥹"
          });
  
          return;
        }
  
        const data = journeyMessages[day];
  
        openModal({
          title: data?.title || `Day ${day} 💗`,
          icon: "🎁",
          message:
            data?.message ||
            "Aaj ka little surprise aapke liye.",
          actionText: "Awww 💕"
        });
  
        createConfetti(35);
        createHeartBurst(
          window.innerWidth / 2,
          window.innerHeight / 2
        );
      });
    });
  
    /* =======================================================
       GIFT ROOM
       ======================================================= */
  
    const gifts = {
      1: {
        title: "A Tiny Hug 🎀",
        text:
          "Ye gift simple hai — ek virtual warm hug. Jab bhi aapko lage ki day thoda difficult hai, isse yaad kar lena."
      },
  
      2: {
        title: "Chocolate Box 🍫",
        text:
          "Aapke liye ek imaginary chocolate box. Rule simple hai: pehla piece aapka, doosra bhi aapka."
      },
  
      3: {
        title: "Memory Polaroid 📸",
        text:
          "Aaj ka gift ek memory hai. Photos change hoti rehti hain, but special moments apni jagah bana ke rakhte hain."
      },
  
      4: {
        title: "A Rose 🌹",
        text:
          "Ek virtual rose — because today deserves something pretty."
      },
  
      5: {
        title: "Candlelight Dinner 🕯️",
        text:
          "Soft lights, candles, favourite food aur ek peaceful little evening. Aaj ki dinner table sirf happiness ke liye reserved hai."
      },
  
      6: {
        title: "Birthday Cake 🎂",
        text:
          "Cake is ready! Candles blow karke wish karna mat bhoolna."
      },
  
      7: {
        title: "Midnight Letter 💌",
        text:
          "Birthday se ek raat pehle ka little letter: kal ka din special hai, but aap khud usse bhi zyada special ho."
      },
  
      8: {
        title: "The Final Surprise 💗",
        text:
          "Happy Birthday meri jaan. Aaj ka final gift ek reminder hai — aap deserve karti ho ki aapko har beautiful cheez mile."
      }
    };
  
    const giftModal = $("#giftModal");
    const giftModalTitle = $("#giftModalTitle");
    const giftModalText = $("#giftModalText");
    const giftModalClose = $("#giftModalClose");
    const giftModalButton = $("#giftModalButton");
  
    function openGiftModal(day) {
      const gift = gifts[day];
  
      if (!gift) return;
  
      if (!isDayUnlocked(day)) {
        openModal({
          title: "Gift locked 🎁",
          icon: "🔐",
          message:
            `Ye gift ${20 + day} December ko open hoga. Thoda wait karo meri betu 💗`,
          actionText: "Okay"
        });
  
        return;
      }
  
      if (!giftModal) return;
  
      if (giftModalTitle)
        giftModalTitle.textContent = gift.title;
  
      if (giftModalText)
        giftModalText.textContent = gift.text;
  
      giftModal.classList.add("active");
  
      createConfetti(25);
    }
  
    $$(".gift-box").forEach((giftBox) => {
      giftBox.addEventListener("click", () => {
        const day = Number(giftBox.dataset.gift);
  
        if (!day) return;
  
        openGiftModal(day);
      });
    });
  
    giftModalClose?.addEventListener("click", () => {
      giftModal?.classList.remove("active");
    });
  
    giftModalButton?.addEventListener("click", () => {
      giftModal?.classList.remove("active");
      createHeartBurst(
        window.innerWidth / 2,
        window.innerHeight / 2
      );
    });
  
    /* =======================================================
       POLAROID PHOTOS
       ======================================================= */
  
    const photoPaths = [
      "images/photo1.jpg",
      "images/photo2.jpg",
      "images/photo3.jpg",
      "images/photo4.jpg",
      "images/photo5.jpg"
    ];
  
    $$(".polaroid img").forEach((image, index) => {
      if (!image.getAttribute("src")) {
        image.src = photoPaths[index] || "";
      }
  
      image.addEventListener("error", () => {
        image.style.opacity = "0.2";
      });
    });
  
    $$(".memory-card, .polaroid").forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.toggle("selected");
  
        createHeartBurst(
          window.innerWidth / 2,
          window.innerHeight / 2
        );
      });
    });
  
    /* =======================================================
       CHOCOLATES
       ======================================================= */
  
    const chocolateMessages = [
      "One chocolate for that cute smile 🍫",
      "Aapko chocolate dena officially compulsory hai.",
      "Sweetness level: aapki smile 💗",
      "Ek aur? Obviously yes.",
      "Last chocolate... okay maybe not."
    ];
  
    $$(".chocolate-piece").forEach((piece, index) => {
      piece.addEventListener("click", () => {
        const message =
          chocolateMessages[index % chocolateMessages.length];
  
        openModal({
          title: "Chocolate for you 🍫",
          icon: "🍫",
          message,
          actionText: "Yummm 💗"
        });
  
        createChocolateBurst(
          window.innerWidth / 2,
          window.innerHeight / 2
        );
      });
    });
  
    $("#anotherChocolateButton")?.addEventListener(
      "click",
      () => {
        const random =
          chocolateMessages[
            Math.floor(
              Math.random() * chocolateMessages.length
            )
          ];
  
        openModal({
          title: "Another one? 😭🍫",
          icon: "🍫",
          message: random,
          actionText: "Moreee!"
        });
      }
    );
  
    /* =======================================================
       LOVE REASONS
       ======================================================= */
  
    const reasons = [
      "Because your smile can make an ordinary day feel special.",
      "Because aapki little little बातें bhi memorable ho jaati hain.",
      "Because you deserve to be celebrated.",
      "Because your presence itself is comforting.",
      "Because aapki happiness genuinely matters.",
      "Because you are simply... you. 💗",
      "Because every beautiful memory deserves another beautiful memory."
    ];
  
    let reasonIndex = 0;
  
    function showReason() {
      const message = $("#loveMessage");
  
      if (!message) return;
  
      message.classList.remove("reason-pop");
  
      void message.offsetWidth;
  
      message.textContent = reasons[reasonIndex];
  
      message.classList.add("reason-pop");
  
      reasonIndex =
        (reasonIndex + 1) % reasons.length;
  
      createHeartBurst(
        window.innerWidth / 2,
        window.innerHeight / 2
      );
    }
  
    $("#bigHeart")?.addEventListener("click", showReason);
  
    $("#anotherReasonButton")?.addEventListener(
      "click",
      showReason
    );
  
    /* =======================================================
       OPEN WHEN LETTERS
       ======================================================= */
  
    const letters = {
      sad: {
        title: "Open when you're sad 💗",
        text:
          "Hey meri jaan, agar aaj ka day heavy lag raha hai, thoda pause karo. Deep breath lo. Aapko har waqt strong rehna zaroori nahi. Rest karna bhi okay hai."
      },
  
      miss: {
        title: "Open when you miss me 🥺",
        text:
          "Aaj bas ek reminder: distance ya busy days special memories ko erase nahi karte. Smile karo, favourite song lagao aur ek cute memory yaad karo."
      },
  
      happy: {
        title: "Open when you're happy ✨",
        text:
          "Yesss! Aaj ki happiness ko full volume pe enjoy karo. Aap happy ho — bas ye hi kaafi reason hai celebrate karne ka."
      },
  
      birthday: {
        title: "Open on your birthday 🎂",
        text:
          "Happy Birthday meri babuuuu! Aaj ka din aapka hai. Cake khao, smile karo, photos lo aur apne day ko beautiful banao."
      }
    };
  
    const letterModal = $("#letterModal");
    const letterModalTitle = $("#letterModalTitle");
    const letterModalText = $("#letterModalText");
    const letterModalClose = $("#letterModalClose");
  
    function closeLetterModal() {
      letterModal?.classList.remove("active");
    }
  
    $$(".envelope-card").forEach((envelope) => {
      envelope.addEventListener("click", () => {
        const type = envelope.dataset.letter;
        const letter = letters[type];
  
        if (!letter) return;
  
        if (type === "birthday" && !isBirthdayPeriod()) {
          openModal({
            title: "Not yet 🎂",
            icon: "🔒",
            message:
              "Birthday letter 28 December ko unlock hogi 💗",
            actionText: "Okay"
          });
  
          return;
        }
  
        if (!letterModal) return;
  
        if (letterModalTitle)
          letterModalTitle.textContent = letter.title;
  
        if (letterModalText)
          letterModalText.textContent = letter.text;
  
        letterModal.classList.add("active");
      });
    });
  
    letterModalClose?.addEventListener(
      "click",
      closeLetterModal
    );
  
    letterModal?.addEventListener("click", (event) => {
      if (event.target === letterModal) {
        closeLetterModal();
      }
    });
  
    /* =======================================================
       ROSE GARDEN
       ======================================================= */
  
    const roseMessages = [
      "One rose for your smile 🌹",
      "One rose for your kindness 🌹",
      "One rose for your beautiful heart 🌹",
      "One rose because today deserves flowers 🌹",
      "One rose for my favourite human 💗"
    ];
  
    $$(".rose").forEach((rose, index) => {
      rose.addEventListener("click", () => {
        const message =
          roseMessages[index % roseMessages.length];
  
        const roseMessage = $("#roseMessage");
  
        if (roseMessage) {
          roseMessage.textContent = message;
          roseMessage.classList.add("show");
        }
  
        createPetals();
      });
    });
  
    /* =======================================================
       MIDNIGHT GIFT
       ======================================================= */
  
    $("#midnightGift")?.addEventListener("click", () => {
      const today = new Date();
  
      if (
        today.getMonth() !== birthdayMonth ||
        today.getDate() !== birthdayDay
      ) {
        openModal({
          title: "This is a midnight surprise 🌙",
          icon: "🎁",
          message:
            "Isse 28 December ko open karna. Tab iska magic aur special hoga.",
          actionText: "Okay 💗"
        });
  
        return;
      }
  
      openModal({
        title: "Happy Birthday! 🎂",
        icon: "🌙",
        message:
          "Midnight has arrived. Happy Birthday meri jaan! Aaj ka poora day aapke naam.",
        actionText: "Let's celebrate 🎉",
        action: () => {
          createFireworks();
          createConfetti(120);
        }
      });
    });
  
    /* =======================================================
       CANDLELIGHT DINNER
       ======================================================= */
  
    const dinnerMessages = {
      pizza:
        "Pizza night 🍕 — simple, cozy and perfect.",
      pasta:
        "Pasta night 🍝 — candlelight dinner officially approved.",
      noodles:
        "Noodles 🍜 — comfort food wins.",
      dessert:
        "Dessert first? Absolutely. 🍰"
    };
  
    $$(".food-option").forEach((food) => {
      food.addEventListener("click", () => {
        const type = food.dataset.food;
        const message =
          dinnerMessages[type] ||
          "Dinner choice selected 💗";
  
        $$(".food-option").forEach((item) =>
          item.classList.remove("selected")
        );
  
        food.classList.add("selected");
  
        openModal({
          title: "Dinner selected 🕯️",
          icon: "🍽️",
          message,
          actionText: "Perfect 💗"
        });
      });
    });
  
    /* =======================================================
       CAKE + CANDLES
       ======================================================= */
  
    $$(".cake-flame").forEach((flame) => {
      flame.addEventListener("click", () => {
        flame.classList.toggle("blown");
      });
    });
  
    $("#blowCandlesButton")?.addEventListener(
      "click",
      () => {
        $$(".cake-flame").forEach((flame) => {
          flame.classList.add("blown");
        });
  
        createConfetti(90);
        createFireworks();
  
        openModal({
          title: "Wish made 🎂✨",
          icon: "🕯️",
          message:
            "Candles are out! Ab wish quietly kar lo. No peeking. 🤫💗",
          actionText: "Done 💕"
        });
      }
    );
  
    /* =======================================================
       BALLOON GAME
       ======================================================= */
  
    let balloonScore = 0;
  
    function updateBalloonScore() {
      if ($("#balloonScore")) {
        $("#balloonScore").textContent = balloonScore;
      }
    }
  
    $$(".game-balloon").forEach((balloon) => {
      balloon.addEventListener("click", () => {
        if (balloon.classList.contains("popped")) return;
  
        balloon.classList.add("popped");
  
        balloonScore += 1;
  
        updateBalloonScore();
  
        createPopParticles(
          balloon.getBoundingClientRect().left +
            balloon.offsetWidth / 2,
          balloon.getBoundingClientRect().top +
            balloon.offsetHeight / 2
        );
  
        setTimeout(() => {
          balloon.style.visibility = "hidden";
        }, 300);
      });
    });
  
    $(".special-game-balloon")?.addEventListener(
      "click",
      () => {
        balloonScore += 5;
  
        updateBalloonScore();
  
        openModal({
          title: "SPECIAL BALLOON 🎈",
          icon: "🎉",
          message:
            "Bonus points! Aapne secret balloon pakad liya.",
          actionText: "Yayyy!"
        });
  
        createConfetti(50);
      }
    );
  
    /* =======================================================
       LOVE WHEEL
       ======================================================= */
  
    const wheelResults = [
      "Aap deserve karti ho aaj ek giant smile. 💗",
      "Chocolate break! 🍫",
      "Aaj ek favourite song full volume pe. 🎵",
      "Ek cute memory yaad karo. 📸",
      "Cake time! 🎂",
      "Aaj khud ko extra credit do. ✨",
      "Aap officially birthday queen ho. 👑"
    ];
  
    $("#spinWheelButton")?.addEventListener(
      "click",
      () => {
        const wheel = $("#loveWheel");
  
        if (wheel) {
          const randomRotation =
            720 + Math.floor(Math.random() * 720);
  
          wheel.style.transform =
            `rotate(${randomRotation}deg)`;
        }
  
        setTimeout(() => {
          const result =
            wheelResults[
              Math.floor(
                Math.random() * wheelResults.length
              )
            ];
  
          if ($("#wheelResult")) {
            $("#wheelResult").textContent = result;
          }
  
          createConfetti(30);
        }, 1800);
      }
    );
  
    /* =======================================================
       TIME CAPSULE
       ======================================================= */
  
    $("#openCapsuleButton")?.addEventListener(
      "click",
      () => {
        openModal({
          title: "Time Capsule 📦",
          icon: "🕰️",
          message:
            "Dear future you — I hope you're still smiling, still dreaming, and still proud of how far you've come. Keep this little memory safe. 💗",
          actionText: "Seal it 💌",
          action: () => {
            createHeartBurst(
              window.innerWidth / 2,
              window.innerHeight / 2
            );
          }
        });
      }
    );
  
    /* =======================================================
       SECRET HEART
       ======================================================= */
  
    $("#secretHeart")?.addEventListener("click", () => {
      openModal({
        title: "You found it! 👀💗",
        icon: "💖",
        message:
          "Secret message: aap bahut special ho. Never forget that.",
        actionText: "Awww 🥹"
      });
  
      createConfetti(50);
      createHeartBurst(
        window.innerWidth / 2,
        window.innerHeight / 2
      );
    });
  
    /* =======================================================
       MUSIC
       ======================================================= */
  
    const backgroundMusic = $("#backgroundMusic");
    const musicButton = $("#musicButton");
    const musicLabel = $(".music-label");
  
    if (backgroundMusic) {
      backgroundMusic.src = "music/our-song.mp3";
      backgroundMusic.loop = true;
      backgroundMusic.preload = "auto";
    }
  
    let musicPlaying = false;
  
    async function toggleMusic() {
      if (!backgroundMusic) return;
  
      try {
        if (musicPlaying) {
          backgroundMusic.pause();
          musicPlaying = false;
  
          if (musicLabel)
            musicLabel.textContent = "Play our song 🎵";
  
          musicButton?.classList.remove("playing");
  
          return;
        }
  
        await backgroundMusic.play();
  
        musicPlaying = true;
  
        if (musicLabel)
          musicLabel.textContent = "Our song is playing 💗";
  
        musicButton?.classList.add("playing");
      } catch (error) {
        openModal({
          title: "Music needs one click 🎵",
          icon: "🎵",
          message:
            "Browser autoplay block kar raha hai. Button ko ek baar phir press karo.",
          actionText: "Okay"
        });
      }
    }
  
    musicButton?.addEventListener(
      "click",
      toggleMusic
    );
  
    /* =======================================================
       FLOATING HEARTS
       ======================================================= */
  
    function createFloatingHeart() {
      const container = $("#floatingHearts");
  
      if (!container) return;
  
      const heart = document.createElement("span");
  
      const hearts = ["💗", "💖", "💕", "💓", "♡"];
  
      heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];
  
      heart.className = "floating-heart";
  
      heart.style.left =
        `${Math.random() * 100}%`;
  
      heart.style.animationDuration =
        `${5 + Math.random() * 6}s`;
  
      heart.style.fontSize =
        `${12 + Math.random() * 20}px`;
  
      container.appendChild(heart);
  
      setTimeout(() => {
        heart.remove();
      }, 12000);
    }
  
    setInterval(createFloatingHeart, 900);
  
    /* =======================================================
       SPARKLES
       ======================================================= */
  
    function createSparkle() {
      const container = $("#sparkleLayer");
  
      if (!container) return;
  
      const sparkle = document.createElement("span");
  
      sparkle.className = "sparkle";
  
      sparkle.style.left =
        `${Math.random() * 100}%`;
  
      sparkle.style.top =
        `${Math.random() * 100}%`;
  
      container.appendChild(sparkle);
  
      setTimeout(() => {
        sparkle.remove();
      }, 1500);
    }
  
    setInterval(createSparkle, 350);
  
    /* =======================================================
       HEART BURST
       ======================================================= */
  
    function createHeartBurst(x, y) {
      const container = $("#floatingHearts");
  
      if (!container) return;
  
      for (let i = 0; i < 14; i++) {
        const heart = document.createElement("span");
  
        heart.className = "burst-heart";
  
        heart.textContent =
          ["💗", "💖", "💕", "✨"][
            Math.floor(Math.random() * 4)
          ];
  
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
  
        const angle =
          Math.random() * Math.PI * 2;
  
        const distance =
          50 + Math.random() * 150;
  
        heart.style.setProperty(
          "--x",
          `${Math.cos(angle) * distance}px`
        );
  
        heart.style.setProperty(
          "--y",
          `${Math.sin(angle) * distance}px`
        );
  
        container.appendChild(heart);
  
        setTimeout(() => {
          heart.remove();
        }, 1200);
      }
    }
  
    /* =======================================================
       CONFETTI
       ======================================================= */
  
    function createConfetti(amount = 50) {
      const container = $("#confettiContainer");
  
      if (!container) return;
  
      for (let i = 0; i < amount; i++) {
        const piece =
          document.createElement("span");
  
        piece.className = "confetti-piece";
  
        piece.style.left =
          `${Math.random() * 100}%`;
  
        piece.style.animationDelay =
          `${Math.random() * 0.8}s`;
  
        piece.style.animationDuration =
          `${2 + Math.random() * 2}s`;
  
        piece.style.transform =
          `rotate(${Math.random() * 360}deg)`;
  
        container.appendChild(piece);
  
        setTimeout(() => {
          piece.remove();
        }, 5000);
      }
    }
  
    /* =======================================================
       FIREWORKS
       ======================================================= */
  
    function createFireworks() {
      const container = $("#fireworkContainer");
  
      if (!container) return;
  
      for (let i = 0; i < 7; i++) {
        setTimeout(() => {
          const firework =
            document.createElement("div");
  
          firework.className = "firework";
  
          firework.style.left =
            `${15 + Math.random() * 70}%`;
  
          firework.style.top =
            `${15 + Math.random() * 45}%`;
  
          container.appendChild(firework);
  
          setTimeout(() => {
            firework.remove();
          }, 1800);
        }, i * 250);
      }
    }
  
    /* =======================================================
       CHOCOLATE PARTICLES
       ======================================================= */
  
    function createChocolateBurst(x, y) {
      for (let i = 0; i < 12; i++) {
        const particle =
          document.createElement("span");
  
        particle.textContent = "🍫";
  
        particle.style.position = "fixed";
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.zIndex = "9999";
        particle.style.pointerEvents = "none";
  
        const angle =
          Math.random() * Math.PI * 2;
  
        const distance =
          40 + Math.random() * 120;
  
        particle.style.setProperty(
          "--x",
          `${Math.cos(angle) * distance}px`
        );
  
        particle.style.setProperty(
          "--y",
          `${Math.sin(angle) * distance}px`
        );
  
        particle.style.animation =
          "particleFly 1s ease forwards";
  
        document.body.appendChild(particle);
  
        setTimeout(() => {
          particle.remove();
        }, 1100);
      }
    }
  
    /* =======================================================
       ROSE PETALS
       ======================================================= */
  
    function createPetals() {
      for (let i = 0; i < 18; i++) {
        const petal =
          document.createElement("span");
  
        petal.textContent = "🌸";
  
        petal.style.position = "fixed";
        petal.style.top = "-30px";
        petal.style.left =
          `${Math.random() * 100}%`;
  
        petal.style.fontSize =
          `${14 + Math.random() * 20}px`;
  
        petal.style.zIndex = "9998";
        petal.style.pointerEvents = "none";
  
        petal.style.animation =
          `petalFall ${4 + Math.random() * 4}s linear forwards`;
  
        document.body.appendChild(petal);
  
        setTimeout(() => {
          petal.remove();
        }, 8500);
      }
    }
  
    /* =======================================================
       BALLOON POP PARTICLES
       ======================================================= */
  
    function createPopParticles(x, y) {
      const symbols = ["✨", "💗", "🎈"];
  
      for (let i = 0; i < 8; i++) {
        const particle =
          document.createElement("span");
  
        particle.textContent =
          symbols[
            Math.floor(Math.random() * symbols.length)
          ];
  
        particle.style.position = "fixed";
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.zIndex = "9999";
        particle.style.pointerEvents = "none";
  
        const angle =
          Math.random() * Math.PI * 2;
  
        const distance =
          40 + Math.random() * 80;
  
        particle.style.setProperty(
          "--x",
          `${Math.cos(angle) * distance}px`
        );
  
        particle.style.setProperty(
          "--y",
          `${Math.sin(angle) * distance}px`
        );
  
        particle.style.animation =
          "particleFly .8s ease forwards";
  
        document.body.appendChild(particle);
  
        setTimeout(() => {
          particle.remove();
        }, 900);
      }
    }
  
    /* =======================================================
       TOAST
       ======================================================= */
  
    const toastMessage = $("#toastMessage");
  
    let toastTimer;
  
    function showToast(message) {
      if (!toastMessage) return;
  
      toastMessage.textContent = message;
  
      toastMessage.classList.add("show");
  
      clearTimeout(toastTimer);
  
      toastTimer = setTimeout(() => {
        toastMessage.classList.remove("show");
      }, 2800);
    }
  
    window.showBirthdayToast = showToast;
  
    /* =======================================================
       REPLAY EXPERIENCE
       ======================================================= */
  
    $("#replayButton")?.addEventListener(
      "click",
      () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
  
        createConfetti(70);
  
        showToast(
          "Let's start the little universe again 💗"
        );
      }
    );
  
    /* =======================================================
       MIDNIGHT OVERLAY
       ======================================================= */
  
    function checkBirthdayMidnight() {
      const now = new Date();
  
      const isBirthday =
        now.getMonth() === birthdayMonth &&
        now.getDate() === birthdayDay;
  
      if (!isBirthday) return;
  
      const overlay = $("#midnightOverlay");
  
      if (!overlay) return;
  
      if (sessionStorage.getItem("birthdayOverlayShown")) {
        return;
      }
  
      const hour = now.getHours();
  
      if (hour === 0) {
        sessionStorage.setItem(
          "birthdayOverlayShown",
          "true"
        );
  
        showBirthdayOverlay();
      }
    }
  
    function showBirthdayOverlay() {
      const overlay = $("#midnightOverlay");
  
      if (!overlay) return;
  
      overlay.classList.add("active");
  
      let number = 3;
  
      if ($("#midnightNumber")) {
        $("#midnightNumber").textContent = number;
      }
  
      const interval = setInterval(() => {
        number--;
  
        if ($("#midnightNumber")) {
          $("#midnightNumber").textContent =
            number;
        }
  
        if (number <= 0) {
          clearInterval(interval);
  
          if ($("#midnightNumber"))
            $("#midnightNumber").textContent = "🎂";
  
          if ($("#midnightTitle"))
            $("#midnightTitle").textContent =
              "HAPPY BIRTHDAY 💗";
  
          if ($("#midnightSubtitle"))
            $("#midnightSubtitle").textContent =
              "Today is officially yours.";
  
          createConfetti(120);
          createFireworks();
  
          setTimeout(() => {
            overlay.classList.remove("active");
          }, 4500);
        }
      }, 1000);
    }
  
    checkBirthdayMidnight();
  
    /* =======================================================
       SMOOTH NAVIGATION
       ======================================================= */
  
    $$("[data-scroll]").forEach((element) => {
      element.addEventListener("click", () => {
        const target = element.dataset.scroll;
  
        if (target) {
          scrollToSection(target);
        }
      });
    });
  
    /* =======================================================
       INTERSECTION OBSERVER
       ======================================================= */
  
    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          });
        },
        {
          threshold: 0.12
        }
      );
  
    $$(
      ".journey-card, .memory-card, .polaroid, .envelope-card, .gift-box, .rose"
    ).forEach((element) => {
      observer.observe(element);
    });
  
    /* =======================================================
       PREVENT BROKEN IMAGE EXPERIENCE
       ======================================================= */
  
    $$("img").forEach((image) => {
      image.addEventListener("error", () => {
        image.classList.add("image-missing");
      });
    });
  
    /* =======================================================
       INITIAL TOAST
       ======================================================= */
  
    setTimeout(() => {
      showToast(
        "Welcome to her little universe 💗"
      );
    }, 2200);
  
    /* =======================================================
       GLOBAL CLICK HEART EFFECT
       ======================================================= */
  
    document.addEventListener("click", (event) => {
      const target = event.target;
  
      if (
        target.closest("button") ||
        target.closest(".gift-box") ||
        target.closest(".journey-card") ||
        target.closest(".chocolate-piece") ||
        target.closest(".rose")
      ) {
        const rect =
          target.getBoundingClientRect();
  
        createHeartBurst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2
        );
      }
    });
  
    /* =======================================================
       DEBUG / READY
       ======================================================= */
  
    console.log(
      "💗 Her Little Universe loaded successfully."
    );
  
    console.log(
      "🎵 Music:",
      "music/our-song.mp3"
    );
  
    console.log(
      "🎁 Daily unlock system:",
      "Dec 21 → Dec 28"
    );
  });