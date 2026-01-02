const envelope = document.getElementById("envelope");
const parchment = document.getElementById("parchment");
const bgMusic = document.getElementById("backgroundMusic");
const openSound = document.getElementById("openSound");
const closeSound = document.getElementById("closeSound");

let isOpen = false;
let isAnimating = false;

// Detect if it's a touch device
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

// Add visual feedback for touch devices
if (isTouchDevice) {
  envelope.addEventListener('touchstart', () => {
    envelope.style.opacity = '0.8';
  });

  envelope.addEventListener('touchend', () => {
    envelope.style.opacity = '1';
  });
}

envelope.addEventListener("click", () => {
  if (isAnimating) return;

  isAnimating = true;

  if (!isOpen) {
    // Opening sequence
    envelope.classList.add("open");

    openSound.volume = 0.7;
    openSound.play().catch(() => {
      // Handle autoplay restrictions on mobile
      console.log("Audio autoplay prevented");
    });

    bgMusic.volume = 0.25;
    bgMusic.play().catch(() => {
      console.log("Background music autoplay prevented");
    });

    setTimeout(() => {
      parchment.classList.remove("hidden");
      parchment.classList.add("visible");
      isOpen = true;
      isAnimating = false;
    }, 700);

  } else {
    // Closing sequence
    parchment.classList.add("closing");

    closeSound.volume = 0.5;
    closeSound.play().catch(() => {
      console.log("Close sound prevented");
    });

    setTimeout(() => {
      parchment.classList.remove("visible", "closing");
      parchment.classList.add("hidden");
      envelope.classList.remove("open");

      bgMusic.pause();
      bgMusic.currentTime = 0;

      isOpen = false;
      isAnimating = false;
    }, 800);
  }
});

// Prevent double-tap zoom on mobile
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    event.preventDefault();
  }
  lastTouchEnd = now;
}, false);