/* ==========================================================
   ELEMENTS
   ========================================================== */
const envelope      = document.getElementById("envelope");
const mailScreen    = document.getElementById("mailScreen");
const mainWebsite   = document.getElementById("mainWebsite");
const openButton    = document.getElementById("openButton");
const ourSong       = document.getElementById("ourSong");
const musicButton   = document.getElementById("musicButton");
const roseContainer = document.getElementById("rose-container");

/* ==========================================================
   OPEN THE LOVE MAIL
   ========================================================== */
function openMail() {
    if (!envelope || !openButton) return;

    openButton.disabled = true;
    envelope.classList.add("open");
    openButton.innerText = "Opening your surprise... 💗";

    // Start music after the visitor clicks (allowed by browser autoplay policy)
    if (ourSong) {
        ourSong.volume = 0.5;
        ourSong.play().catch(() => {
            console.log("Music could not start automatically.");
        });
    }

    setTimeout(() => {
        mailScreen.classList.add("hidden");
        mainWebsite.classList.remove("hidden");
        if (musicButton) musicButton.classList.remove("hidden");

        window.scrollTo(0, 0);
        startRoses();
    }, 1500);
}

/* ==========================================================
   MUSIC PLAY / PAUSE
   ========================================================== */
function toggleMusic() {
    if (!ourSong || !musicButton) return;

    if (ourSong.paused) {
        ourSong.play().catch(() => {});
        musicButton.innerText = "🎵 Pause Music";
    } else {
        ourSong.pause();
        musicButton.innerText = "🎵 Play Music";
    }
}

/* ==========================================================
   SCROLL TO LOVE LETTER
   ========================================================== */
function scrollToLetter() {
    const letter = document.getElementById("loveLetter");
    if (letter) {
        letter.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

/* ==========================================================
   FLOATING PETALS / ROSES
   ========================================================== */
let roseIntervalId = null;

function startRoses() {
    if (!roseContainer || roseIntervalId) return;

    // Reduce density on small screens for smooth performance
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const interval  = isMobile ? 1000 : 700;
    const burst     = isMobile ? 5 : 8;

    const emojis = ["🌹", "🌷", "💗", "🌸", "❀"];
    const colors = ["#f7a8c4", "#ef7ba6", "#ffd1e3", "#e05a8c", "#ffb6d2"];

    function createRose() {
        const rose = document.createElement("div");
        rose.classList.add("floating-rose");

        const useEmoji = Math.random() > 0.35;
        if (useEmoji) {
            rose.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            rose.style.fontSize = (isMobile ? 16 : 18) + Math.random() * (isMobile ? 18 : 26) + "px";
            rose.style.filter = "drop-shadow(0 4px 8px rgba(180,60,100,.25))";
        } else {
            rose.style.width = (10 + Math.random() * 14) + "px";
            rose.style.height = (14 + Math.random() * 18) + "px";
            rose.style.background = colors[Math.floor(Math.random() * colors.length)];
            rose.style.borderRadius = "60% 40% 60% 40% / 50% 60% 40% 50%";
            rose.style.opacity = "0.8";
            rose.style.transform = `rotate(${Math.random() * 360}deg)`;
        }

        rose.style.left = Math.random() * 100 + "vw";

        const duration = 7 + Math.random() * 7;
        rose.style.animationDuration = duration + "s";
        rose.style.animationDelay = (Math.random() * 1.5) + "s";

        roseContainer.appendChild(rose);

        setTimeout(() => {
            rose.remove();
        }, (duration + 2) * 1000);
    }

    // Initial burst
    for (let i = 0; i < burst; i++) {
        setTimeout(createRose, i * 220);
    }

    // Continuous gentle fall
    roseIntervalId = setInterval(createRose, interval);
}

/* ==========================================================
   PAUSE PETALS WHEN TAB IS HIDDEN (performance)
   ========================================================== */
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        if (roseIntervalId) {
            clearInterval(roseIntervalId);
            roseIntervalId = null;
        }
    } else {
        if (!roseIntervalId && mainWebsite && !mainWebsite.classList.contains("hidden")) {
            startRoses();
        }
    }
});

/* ==========================================================
   RESIZE GUARD — prevent orphan intervals on resize
   ========================================================== */
let resizeTimer = null;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // If switching into "main" state and petals stopped, restart
        if (!roseIntervalId && mainWebsite && !mainWebsite.classList.contains("hidden")) {
            startRoses();
        }
    }, 300);
});