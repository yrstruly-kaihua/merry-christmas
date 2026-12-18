// ==========================================
// 1. PAGE NAVIGATION HELPER
// ==========================================
const pages = {
    welcome: document.getElementById("page-welcome"),
    invite: document.getElementById("page-invite"),
    q1: document.getElementById("page-q1"),
    q2: document.getElementById("page-q2"),
    q3: document.getElementById("page-q3"),
    completed: document.getElementById("page-completed"),
    note: document.getElementById("page-note"),
    collage: document.getElementById("page-collage"),
    delivery: document.getElementById("page-delivery"),
    finalMessage: document.getElementById("page-final-message")
};

const heroBgLayer = document.getElementById("hero-bg-layer");
let currentPage = pages.welcome;

function goToPage(targetPage) {
    if (!targetPage || targetPage === currentPage) return;

    if (heroBgLayer) {
        // Hide the blurred hero photo when entering the animated collage wallpaper
        if (targetPage === pages.collage) {
            heroBgLayer.style.opacity = "0";
        } else {
            heroBgLayer.style.opacity = "";
            heroBgLayer.classList.toggle("dimmed", targetPage !== pages.welcome);
        }
    }

    currentPage.classList.remove("active");
    setTimeout(() => {
        currentPage.style.display = "none";
        targetPage.style.display = "flex";
        void targetPage.offsetWidth;
        targetPage.classList.add("active");
        currentPage = targetPage;
    }, 260);
}

// ==========================================
// 2. WELCOME, INVITATION & CONTINUE FLOW
// ==========================================
const thankYouBtn = document.getElementById("thank-you-btn");
const inviteAskBox = document.getElementById("invite-ask-box");
const inviteSadBox = document.getElementById("invite-sad-box");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const jokeYesBtn = document.getElementById("joke-yes-btn");
const continueBtn = document.getElementById("continue-btn");
const noteContinueBtn = document.getElementById("note-continue-btn");
const proceedBtn = document.getElementById("proceed-btn");

if (thankYouBtn) {
    thankYouBtn.addEventListener("click", () => {
        if (inviteAskBox) inviteAskBox.classList.remove("hidden");
        if (inviteSadBox) inviteSadBox.classList.add("hidden");
        goToPage(pages.invite);
    });
}

if (noBtn) {
    noBtn.addEventListener("click", () => {
        if (inviteAskBox) inviteAskBox.classList.add("hidden");
        if (inviteSadBox) inviteSadBox.classList.remove("hidden");
    });
}

if (yesBtn) yesBtn.addEventListener("click", () => goToPage(pages.q1));
if (jokeYesBtn) jokeYesBtn.addEventListener("click", () => goToPage(pages.q1));
if (continueBtn) continueBtn.addEventListener("click", () => goToPage(pages.note));
if (noteContinueBtn) noteContinueBtn.addEventListener("click", () => goToPage(pages.collage));
if (proceedBtn) proceedBtn.addEventListener("click", () => goToPage(pages.delivery));

// ==========================================
// 3. 3-QUESTION QUIZ LOGIC (Page-by-Page)
// ==========================================
const quizRules = {
    "1": {
        correct: "A",
        nextPage: pages.q2,
        feedbackEl: document.getElementById("feedback-q1"),
        retryText: "Not quite! Try answering again 🥺"
    },
    "2": {
        correct: "B",
        nextPage: pages.q3,
        feedbackEl: document.getElementById("feedback-q2"),
        retryText: "Wrong date! Think again and retry 💭"
    },
    "3": {
        correct: "A",
        nextPage: pages.completed,
        feedbackEl: document.getElementById("feedback-q3"),
        retryText: "Nope! Try again ✨"
    }
};

document.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const qNum = btn.dataset.question;
        const choice = btn.dataset.choice;
        const rule = quizRules[qNum];
        if (!rule) return;

        const parentPage = btn.closest(".page");

        if (choice === rule.correct) {
            btn.classList.remove("wrong");
            btn.classList.add("correct");
            if (rule.feedbackEl) {
                rule.feedbackEl.textContent = "Correct! ♥";
                rule.feedbackEl.className = "quiz-feedback success";
            }

            parentPage.querySelectorAll(".option-btn").forEach(b => (b.disabled = true));

            setTimeout(() => {
                goToPage(rule.nextPage);
            }, 650);
        } else {
            btn.classList.remove("wrong");
            void btn.offsetWidth;
            btn.classList.add("wrong");
            if (rule.feedbackEl) {
                rule.feedbackEl.textContent = rule.retryText;
                rule.feedbackEl.className = "quiz-feedback error";
            }
        }
    });
});

// ==========================================
// 4. ANIMATED SLIDING PHOTO COLLAGE BUILDER
// ==========================================
const collageWallpaper = document.getElementById("collage-wallpaper");
const collagePhotos = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"];

function buildCollageWallpaper() {
    if (!collageWallpaper) return;
    collageWallpaper.innerHTML = "";

    const rowConfigs = [
        { order: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"], direction: "slide-left" },
        { order: ["4.jpg", "5.jpg", "6.jpg", "1.jpg", "2.jpg", "3.jpg"], direction: "slide-right" },
        { order: ["2.jpg", "4.jpg", "6.jpg", "1.jpg", "3.jpg", "5.jpg"], direction: "slide-left" }
    ];

    rowConfigs.forEach(cfg => {
        const row = document.createElement("div");
        row.className = `collage-row ${cfg.direction}`;

        const repeatedList = [...cfg.order, ...cfg.order];

        repeatedList.forEach(fileName => {
            const tile = document.createElement("div");
            tile.className = "collage-tile";

            const img = document.createElement("img");
            img.src = `images/${fileName}`;
            img.alt = "Our Memory";
            img.loading = "eager";

            img.addEventListener("error", () => {
                if (!img.dataset.triedRoot) {
                    img.dataset.triedRoot = "true";
                    img.src = fileName;
                }
            });

            tile.appendChild(img);
            row.appendChild(tile);
        });

        collageWallpaper.appendChild(row);
    });
}

buildCollageWallpaper();

// ==========================================
// 5. SMOOTH SNOWFALL PARTICLE ANIMATION
// ==========================================
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");
let flakes = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function initSnow(count = 110) {
    flakes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3.5 + 1.5,
        speedY: Math.random() * 1.1 + 0.45,
        speedX: Math.random() * 0.6 - 0.3,
        opacity: Math.random() * 0.55 + 0.4
    }));
}

function animateSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const f of flakes) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 252, 245, ${f.opacity})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();

        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.012) * 0.3;

        if (f.y > canvas.height + 10) {
            f.y = -10;
            f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.x < -10) f.x = canvas.width + 10;
    }

    requestAnimationFrame(animateSnow);
}

initSnow();
animateSnow();

// ==========================================
// 6. AUTO-DETECT EXTENSION FOR "meandyou"
// ==========================================
const heroPhoto = document.getElementById("hero-photo");
const extensions = ["jpg", "png", "jpeg", "webp"];
let extIndex = 0;

if (heroPhoto) {
    heroPhoto.addEventListener("error", () => {
        extIndex++;
        if (extIndex < extensions.length) {
            heroPhoto.src = `images/meandyou.${extensions[extIndex]}`;
        }
    });
}

// ==========================================
// 7. BACKGROUND MUSIC CONTROLLER (Mistletoe)
// ==========================================
const bgMusic = document.getElementById("bg-music");
const musicWidget = document.getElementById("music-widget");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");
const volumeSlider = document.getElementById("volume-slider");

if (bgMusic && musicWidget && musicToggle && volumeSlider) {
    bgMusic.loop = true;
    bgMusic.volume = parseFloat(volumeSlider.value);

    function updateMusicUI(isPlaying) {
        musicWidget.classList.toggle("playing", isPlaying);
        if (musicLabel) {
            musicLabel.textContent = isPlaying ? "Mistletoe" : "Tap to Play";
        }
    }

    function tryPlayMusic() {
        if (!bgMusic.paused) {
            updateMusicUI(true);
            return;
        }
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => updateMusicUI(true))
                .catch(() => updateMusicUI(false));
        }
    }

    tryPlayMusic();
    window.addEventListener("DOMContentLoaded", tryPlayMusic);
    bgMusic.addEventListener("canplaythrough", tryPlayMusic, { once: true });

    const unlockEvents = ["click", "touchstart", "keydown"];
    function unlockAudio() {
        if (bgMusic.paused && !musicWidget.dataset.userPaused) {
            tryPlayMusic();
        }
        if (!bgMusic.paused) {
            unlockEvents.forEach(evt => document.removeEventListener(evt, unlockAudio));
        }
    }
    unlockEvents.forEach(evt => document.addEventListener(evt, unlockAudio));

    musicToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            delete musicWidget.dataset.userPaused;
            tryPlayMusic();
        } else {
            bgMusic.pause();
            musicWidget.dataset.userPaused = "true";
            updateMusicUI(false);
        }
    });

    volumeSlider.addEventListener("input", (e) => {
        bgMusic.volume = parseFloat(e.target.value);
    });

    bgMusic.addEventListener("error", () => {
        if (musicLabel) musicLabel.textContent = "File Not Found";
    });
}

// ==========================================
// 8. PAGE 9 COUNTDOWN (Ends 12/30/2026)
// ==========================================
const targetDate = new Date("2026-12-30T23:59:59").getTime();

function updateDeliveryCountdown() {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minutesEl = document.getElementById("cd-minutes");
    const secondsEl = document.getElementById("cd-seconds");
    const noteEl = document.getElementById("delivery-note");

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        if (noteEl) noteEl.textContent = "Your package should be here! Keep an eye out ♥";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateDeliveryCountdown();
setInterval(updateDeliveryCountdown, 1000);

// ==========================================
// 9. "REALLY?" BUTTON & GIFT WRAP ANIMATION
// ==========================================
const reallyBtn = document.getElementById("really-btn");
const giftOverlay = document.getElementById("gift-wrap-overlay");

if (reallyBtn && giftOverlay) {
    reallyBtn.addEventListener("click", () => {
        reallyBtn.disabled = true;

        // 1. Trigger the wrapping paper + ribbons + bow closing in
        giftOverlay.classList.add("wrapping");

        // 2. While screen is fully wrapped, swap Page 9 -> Page 10 behind it
        setTimeout(() => {
            if (pages.delivery) {
                pages.delivery.classList.remove("active");
                pages.delivery.style.display = "none";
            }
            if (pages.finalMessage) {
                pages.finalMessage.style.display = "flex";
                void pages.finalMessage.offsetWidth;
                pages.finalMessage.classList.add("active");
                currentPage = pages.finalMessage;
            }
        }, 1250);

        // 3. Gently unwrap / fade open the gift to reveal the message
        setTimeout(() => {
            giftOverlay.classList.add("unwrapping");
        }, 1550);

        // 4. Clean up overlay classes after animation finishes
        setTimeout(() => {
            giftOverlay.classList.remove("wrapping", "unwrapping");
        }, 2400);
    });
}

const finalBackBtn = document.getElementById("final-back-btn");
if (finalBackBtn) {
    finalBackBtn.addEventListener("click", () => {
        if (reallyBtn) reallyBtn.disabled = false;
        goToPage(pages.delivery);
    });
}

