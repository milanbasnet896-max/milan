const STANZA_DURATION_MS = 5000;

const slides = Array.isArray(window.POEM_SLIDES) ? window.POEM_SLIDES : [];

const fallbackSlides = [
  {
    stanza: "Add your poem in poem-data.js",
    background: "assets/dawn.svg",
  },
];

const safeSlides = slides.length > 0 ? slides : fallbackSlides;

const videoStage = document.getElementById("videoStage");
const stanzaNumber = document.getElementById("stanzaNumber");
const stanzaText = document.getElementById("stanzaText");
const togglePlaybackBtn = document.getElementById("togglePlayback");
const timelineProgress = document.getElementById("timelineProgress");

let currentIndex = 0;
let stanzaStartedAt = performance.now();
let isPaused = false;
let rafId;

function renderSlide(index) {
  const slide = safeSlides[index];
  stanzaNumber.textContent = String(index + 1);
  stanzaText.textContent = slide.stanza;
  videoStage.style.backgroundImage = slide.background ? `url('${slide.background}')` : "none";
}

function updateProgress(now) {
  const elapsed = now - stanzaStartedAt;
  const percent = Math.min((elapsed / STANZA_DURATION_MS) * 100, 100);
  timelineProgress.style.width = `${percent}%`;

  if (elapsed >= STANZA_DURATION_MS) {
    currentIndex = (currentIndex + 1) % safeSlides.length;
    stanzaStartedAt = now;
    renderSlide(currentIndex);
    timelineProgress.style.width = "0%";
  }

  if (!isPaused) {
    rafId = requestAnimationFrame(updateProgress);
  }
}

function setPaused(nextPaused) {
  isPaused = nextPaused;
  togglePlaybackBtn.textContent = isPaused ? "Play" : "Pause";
  togglePlaybackBtn.setAttribute("aria-pressed", String(isPaused));

  if (!isPaused) {
    const completedPercent = parseFloat(timelineProgress.style.width || "0");
    stanzaStartedAt = performance.now() - (completedPercent / 100) * STANZA_DURATION_MS;
    rafId = requestAnimationFrame(updateProgress);
  } else {
    cancelAnimationFrame(rafId);
  }
}

togglePlaybackBtn.addEventListener("click", () => {
  setPaused(!isPaused);
});

renderSlide(currentIndex);
rafId = requestAnimationFrame(updateProgress);
