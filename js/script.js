// ==========================================
// CHRISTMAS FOR EVA
// JavaScript - Soft Pink Christmas Theme
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
  // ======================================
  // WELCOME SCREEN
  // ======================================

  const welcomeScreen = document.getElementById("welcomeScreen");
  const enterBtn = document.getElementById("enterBtn");
  const website = document.getElementById("website");

  if (enterBtn && welcomeScreen && website) {
    enterBtn.addEventListener("click", function () {
      welcomeScreen.classList.add("hidden");
      website.classList.add("visible");

      setTimeout(function () {
        welcomeScreen.style.display = "none";
      }, 900);
    });
  }

  // ======================================
  // MOBILE NAVIGATION
  // ======================================

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", function () {
      nav.classList.toggle("active");

      menuToggle.textContent = nav.classList.contains("active") ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
      });
    });
  }

  // ======================================
  // HERO IMAGE FALLBACK
  // ======================================

  const heroPhoto = document.getElementById("heroPhoto");

  if (heroPhoto) {
    heroPhoto.addEventListener("error", function () {
      heroPhoto.style.display = "none";

      console.warn("Hero image could not be loaded.");
    });
  }

  // ======================================
  // MUSIC PLAYER
  // ======================================

  const music = document.getElementById("christmasMusic");
  const playBtn = document.getElementById("playBtn");
  const musicStatus = document.getElementById("musicStatus");

  if (music && playBtn && musicStatus) {
    playBtn.addEventListener("click", async function () {
      if (music.paused) {
        try {
          await music.play();

          playBtn.textContent = "Ⅱ";
          musicStatus.textContent = "Now Playing ♫";
        } catch (error) {
          musicStatus.textContent =
            "Unable to play music. Check the audio file.";

          console.error("Music error:", error);
        }
      } else {
        music.pause();

        playBtn.textContent = "▶";
        musicStatus.textContent = "Music Paused";
      }
    });

    

    // បង្ហាញ Error ប្រសិនបើមិនមានបទចម្រៀង
    music.addEventListener("error", function () {
      musicStatus.textContent = "Music file not found";
    });
  }

  // ======================================
  // GIFT MODAL
  // ======================================

  const giftBtn = document.getElementById("giftBtn");
  const giftModal = document.getElementById("giftModal");
  const closeGift = document.getElementById("closeGift");
  const doneBtn = document.getElementById("doneBtn");

  function openGift() {
    if (giftModal) {
      giftModal.classList.add("show");
    }
  }

  function closeGiftModal() {
    if (giftModal) {
      giftModal.classList.remove("show");
    }
  }

  if (giftBtn) {
    giftBtn.addEventListener("click", openGift);
  }

  if (closeGift) {
    closeGift.addEventListener("click", closeGiftModal);
  }

  if (doneBtn) {
    doneBtn.addEventListener("click", closeGiftModal);
  }

  // ចុចក្រៅប្រអប់ដើម្បីបិទ
  if (giftModal) {
    giftModal.addEventListener("click", function (event) {
      if (event.target === giftModal) {
        closeGiftModal();
      }
    });
  }

  // ======================================
  // PHOTO GALLERY VIEWER
  // ======================================

  const galleryPhotos = document.querySelectorAll(".gallery-photo");
  const photoModal = document.getElementById("photoModal");
  const fullPhoto = document.getElementById("fullPhoto");
  const closePhoto = document.getElementById("closePhoto");

  galleryPhotos.forEach(function (photo) {
    photo.addEventListener("click", function () {
      if (fullPhoto && photoModal) {
        fullPhoto.src = photo.src;
        fullPhoto.alt = photo.alt;

        photoModal.classList.add("show");
      }
    });

    // លាក់រូបភាពដែលរកមិនឃើញ
    photo.addEventListener("error", function () {
      photo.style.display = "none";
    });
  });

  function closePhotoViewer() {
    if (photoModal && fullPhoto) {
      photoModal.classList.remove("show");
      fullPhoto.src = "";
    }
  }

  if (closePhoto) {
    closePhoto.addEventListener("click", closePhotoViewer);
  }

  if (photoModal) {
    photoModal.addEventListener("click", function (event) {
      if (event.target === photoModal) {
        closePhotoViewer();
      }
    });
  }

  // ======================================
  // KEYBOARD ESCAPE
  // ======================================

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeGiftModal();
      closePhotoViewer();
    }
  });

  // ======================================
  // FALLING EMOJI EFFECT
  // ======================================

  const canvas = document.getElementById("snow");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    let snowflakes = [];

    // ប្ដូររូបដែលធ្លាក់នៅទីនេះ
    const fallingSymbols = ["💞", "🎄", "❄️", "🎁", "☃️", "✨", "🎅", "🦌"];

    // កំណត់ទំហំ Canvas
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      createSnowflakes();
    }

    // បង្កើតរូបដែលធ្លាក់
    function createSnowflakes() {
      snowflakes = [];

      // កំណត់ចំនួនរូបដែលធ្លាក់
      const numberOfSnowflakes = 30;

      for (let i = 0; i < numberOfSnowflakes; i++) {
        snowflakes.push({
          x: Math.random() * canvas.width,

          y: Math.random() * canvas.height,

          // ទំហំរូប
          size: Math.random() * 12 + 12,

          // ល្បឿនធ្លាក់
          speed: Math.random() * 0.8 + 0.4,

          // ចលនាផ្ដេក
          wind: Math.random() * 0.5 - 0.25,

          // ភាពស្រអាប់
          opacity: Math.random() * 0.5 + 0.4,

          // ជ្រើសរើសរូបដោយចៃដន្យ
          symbol:
            fallingSymbols[Math.floor(Math.random() * fallingSymbols.length)],
        });
      }
    }

    // គូររូបដែលធ្លាក់
    function drawSnowflakes() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      snowflakes.forEach(function (snow) {
        ctx.save();

        ctx.globalAlpha = snow.opacity;

        ctx.font = `${snow.size}px Arial`;

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        // បង្ហាញ Emoji
        ctx.fillText(snow.symbol, snow.x, snow.y);

        ctx.restore();

        // ចលនាធ្លាក់ចុះ
        snow.y += snow.speed;

        // ចលនាឆ្វេងស្ដាំ
        snow.x += snow.wind;

        // បើធ្លាក់ដល់បាត ឱ្យត្រឡប់ទៅខាងលើ
        if (snow.y > canvas.height + 30) {
          snow.y = -30;

          snow.x = Math.random() * canvas.width;
        }

        // បើចេញក្រៅខាងស្ដាំ
        if (snow.x > canvas.width + 30) {
          snow.x = -30;
        }

        // បើចេញក្រៅខាងឆ្វេង
        if (snow.x < -30) {
          snow.x = canvas.width + 30;
        }
      });

      // ធ្វើឱ្យរូបបន្តធ្លាក់រហូត
      requestAnimationFrame(drawSnowflakes);
    }

    // ចាប់ផ្ដើម Effect
    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();

    drawSnowflakes();
  }

  // ======================================
  // CONSOLE MESSAGE
  // ======================================

  console.log("Christmas for Eva Website Loaded Successfully ♡");
});
