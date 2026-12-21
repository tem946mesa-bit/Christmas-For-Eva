<<<<<<< HEAD

// ==========================================
// CHRISTMAS FOR EVA
// Responsive JavaScript
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // WELCOME SCREEN + AUTO MUSIC
    // ======================================

    const welcomeScreen = document.getElementById("welcomeScreen");
    const enterBtn = document.getElementById("enterBtn");
    const website = document.getElementById("website");

    const music = document.getElementById("christmasMusic");
    const playBtn = document.getElementById("playBtn");
    const musicStatus = document.getElementById("musicStatus");

    let musicStarted = false;

    async function playMusic() {

        if (!music) return;

        try {

            await music.play();

            musicStarted = true;

            if (playBtn) {
                playBtn.textContent = "Ⅱ";
            }

            if (musicStatus) {
                musicStatus.textContent = "Now Playing ♫";
            }

        } catch (error) {

            musicStarted = false;

            if (musicStatus) {
                musicStatus.textContent = "Tap Play to listen ♫";
            }

            console.log("Music playback blocked:", error);

        }

    }

    if (enterBtn && welcomeScreen && website) {

        enterBtn.addEventListener("click", function () {

            welcomeScreen.classList.add("hidden");
            website.classList.add("visible");

            // ចាប់ផ្ដើមចម្រៀងបន្ទាប់ពីចុច Enter
            playMusic();

            setTimeout(function () {

                welcomeScreen.style.display = "none";

            }, 900);

        });

    }


    // ======================================
    // MUSIC PLAYER
    // ======================================

    if (music && playBtn) {

        playBtn.addEventListener("click", async function () {

            if (music.paused) {

                await playMusic();

            } else {

                music.pause();

                playBtn.textContent = "▶";

                if (musicStatus) {
                    musicStatus.textContent = "Music Paused";
                }

            }

        });

        music.addEventListener("play", function () {

            playBtn.textContent = "Ⅱ";

            if (musicStatus) {
                musicStatus.textContent = "Now Playing ♫";
            }

        });

        music.addEventListener("pause", function () {

            playBtn.textContent = "▶";

            if (musicStatus) {
                musicStatus.textContent = "Music Paused";
            }

        });

        music.addEventListener("ended", function () {

            playBtn.textContent = "▶";

        });

        music.addEventListener("error", function () {

            if (musicStatus) {
                musicStatus.textContent = "Music file not found";
            }

        });

    }


    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    if (menuToggle && nav) {

        menuToggle.addEventListener("click", function () {

            const isActive = nav.classList.toggle("active");

            menuToggle.textContent = isActive ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                String(isActive)
            );

        });

        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

        // បិទ Menu ពេលចុចក្រៅ Navigation
        document.addEventListener("click", function (event) {

            if (
                nav.classList.contains("active") &&
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                nav.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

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
    // GIFT MODAL
    // ======================================

    const giftBtn = document.getElementById("giftBtn");
    const giftModal = document.getElementById("giftModal");
    const closeGift = document.getElementById("closeGift");
    const doneBtn = document.getElementById("doneBtn");

    function openGift() {

        if (giftModal) {

            giftModal.classList.add("show");

            document.body.style.overflow = "hidden";

            if (closeGift) {
                closeGift.focus();
            }

        }

    }

    function closeGiftModal() {

        if (giftModal) {

            giftModal.classList.remove("show");

            document.body.style.overflow = "";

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

                document.body.style.overflow = "hidden";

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

            document.body.style.overflow = "";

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

            if (nav) {
                nav.classList.remove("active");
            }

            if (menuToggle) {

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            }

        }

    });


    // ======================================
    // FALLING CHRISTMAS EMOJI EFFECT
    // ======================================

    const canvas = document.getElementById("snow");

    if (canvas) {

        const ctx = canvas.getContext("2d");

        let snowflakes = [];

        let animationId = null;

        const fallingSymbols = [
            "💞",
            "🎄",
            "❄️",
            "🎁",
            "☃️",
            "✨",
            "🎅",
            "🦌"
        ];

        // កំណត់ទំហំ Canvas
        function resizeCanvas() {

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            canvas.width = window.innerWidth * dpr;

            canvas.height = window.innerHeight * dpr;

            canvas.style.width = window.innerWidth + "px";

            canvas.style.height = window.innerHeight + "px";

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            createSnowflakes();

        }

        // បង្កើត Emoji ដែលធ្លាក់
        function createSnowflakes() {

            snowflakes = [];

            const isMobile = window.innerWidth <= 600;

            const numberOfSnowflakes = isMobile ? 12 : 30;

            for (let i = 0; i < numberOfSnowflakes; i++) {

                snowflakes.push({

                    x: Math.random() * window.innerWidth,

                    y: Math.random() * window.innerHeight,

                    size: Math.random() * 10 + 12,

                    speed: Math.random() * 0.7 + 0.3,

                    wind: Math.random() * 0.4 - 0.2,

                    opacity: Math.random() * 0.4 + 0.3,

                    symbol: fallingSymbols[
                        Math.floor(
                            Math.random() * fallingSymbols.length
                        )
                    ]

                });

            }

        }

        // គូរ Emoji
        function drawSnowflakes() {

            ctx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

            snowflakes.forEach(function (snow) {

                ctx.save();

                ctx.globalAlpha = snow.opacity;

                ctx.font = `${snow.size}px Arial`;

                ctx.textAlign = "center";

                ctx.textBaseline = "middle";

                ctx.fillText(
                    snow.symbol,
                    snow.x,
                    snow.y
                );

                ctx.restore();

                // ចលនាធ្លាក់ចុះ
                snow.y += snow.speed;

                // ចលនាឆ្វេងស្ដាំ
                snow.x += snow.wind;

                // ត្រឡប់ទៅខាងលើ
                if (snow.y > window.innerHeight + 30) {

                    snow.y = -30;

                    snow.x = Math.random() * window.innerWidth;

                }

                // ចេញក្រៅខាងស្ដាំ
                if (snow.x > window.innerWidth + 30) {

                    snow.x = -30;

                }

                // ចេញក្រៅខាងឆ្វេង
                if (snow.x < -30) {

                    snow.x = window.innerWidth + 30;

                }

            });

            animationId = requestAnimationFrame(drawSnowflakes);

        }

        // ចាប់ផ្ដើម Effect
        resizeCanvas();

        drawSnowflakes();

        window.addEventListener("resize", resizeCanvas);

        // ផ្អាក Animation ពេលប្ដូរ Tab
        document.addEventListener("visibilitychange", function () {

            if (document.hidden) {

                cancelAnimationFrame(animationId);

            } else {

                cancelAnimationFrame(animationId);

                drawSnowflakes();

            }

        });

    }


    // ======================================
    // CONSOLE MESSAGE
    // ======================================

    console.log(
        "Christmas for Eva Website Loaded Successfully ♡"
    );

});
=======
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
>>>>>>> f609cde36c1a44dfbeb8c7e07e25e1f6e20aac98
