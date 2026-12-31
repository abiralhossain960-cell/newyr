
const intro = document.getElementById("intro");
const countdown = document.getElementById("countdown");
const celebration = document.getElementById("celebration");
const footer = document.getElementById("footer");

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const millisecondsEl = document.getElementById("milliseconds");

const wishEl = document.getElementById("wish");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let animationStarted = false;
let musicPlaying = false;

const wishes = [
  "A New Year, A New Beginning.",
  "365 New Days, 365 New Chances.",
  "Dream Bigger. Shine Brighter.",
  "May Your Dreams Come True.",
  "New Memories, New Hopes, New Happiness.",
  "Let Happiness Find Its Way To You.",
  "Make Every Moment Count. ❤️"
];

// Create floating background particles
const particleColors = [
  "#ffd166", "#00d9ff", "#ff4e9b",
  "#b45cff", "#00ff9d", "#ffffff"
];

for (let i = 0; i < 45; i++) {
  const p = document.createElement("div");
  p.className = "particle";

  p.style.left = Math.random() * 100 + "%";
  p.style.animationDelay = Math.random() * 6 + "s";
  p.style.animationDuration = 4 + Math.random() * 5 + "s";

  const color = particleColors[
    Math.floor(Math.random() * particleColors.length)
  ];

  p.style.background = color;
  p.style.color = color;

  document.getElementById("particles").appendChild(p);
}

// Show a section
function showSection(section) {
  [intro, countdown, celebration, footer].forEach(el => {
    el.classList.remove("active");
  });

  section.classList.add("active");
}

// Resize canvas
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Fireworks
const colors = [
  "#FFD166",
  "#FF4E9B",
  "#00D9FF",
  "#B45CFF",
  "#00FF9D",
  "#FF7043",
  "#FFFFFF"
];

class Firework {
  constructor() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    this.x = Math.random() * w;
    this.y = h + 10;

    this.targetX = Math.random() * w;
    this.targetY = h * (0.12 + Math.random() * 0.5);

    this.speed = 5 + Math.random() * 3;
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.done = false;
  }

  update() {
    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < this.speed) {
      this.done = true;
      explode(this.targetX, this.targetY, this.color);
    } else {
      this.x += dx / distance * this.speed;
      this.y += dy / distance * this.speed;
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 15;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

function explode(x, y, color) {
  const count = 65 + Math.floor(Math.random() * 45);

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.2 + Math.random() * 5;

    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.008 + Math.random() * 0.012,
      color,
      size: 1.5 + Math.random() * 2.5
    });
  }
}

function animateFireworks() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  ctx.clearRect(0, 0, w, h);

  // Automatic fireworks
  if (animationStarted && Math.random() < 0.09) {
    fireworks.push(new Firework());
  }

  fireworks.forEach((fw, index) => {
    fw.update();
    fw.draw();

    if (fw.done) {
      fireworks.splice(index, 1);
    }
  });

  particles.forEach((p, index) => {
    p.x += p.vx;
    p.y += p.vy;

    p.vx *= 0.985;
    p.vy *= 0.985;
    p.vy += 0.025;

    p.alpha -= p.decay;

    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = p.color;
    ctx.fill();

    if (p.alpha <= 0) {
      particles.splice(index, 1);
    }
  });

  ctx.globalAlpha = 1;
  ctx.shadowBlur = 0;

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// Countdown
function startCountdown() {
  showSection(intro);

  setTimeout(() => {
    showSection(countdown);

    const duration = 10000;
    const startTime = performance.now();

    function updateTimer(now) {
      const remaining = Math.max(
        0,
        duration - (now - startTime)
      );

      const totalSeconds = Math.ceil(remaining / 1000);

      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = String(totalSeconds).padStart(2, "0");

      millisecondsEl.textContent = String(
        Math.floor(remaining % 1000)
      ).padStart(3, "0");

      if (remaining > 0) {
        requestAnimationFrame(updateTimer);
      } else {
        reveal2027();
      }
    }

    requestAnimationFrame(updateTimer);

  }, 3000);
}

// Reveal 2027
function reveal2027() {
  showSection(celebration);

  animationStarted = true;

  // Start the message sequence
  let index = 0;

  wishEl.textContent = wishes[index];

  const messageInterval = setInterval(() => {
    index++;

    if (index < wishes.length) {
      wishEl.style.opacity = 0;

      setTimeout(() => {
        wishEl.textContent = wishes[index];
        wishEl.style.opacity = 1;
      }, 300);

    } else {
      clearInterval(messageInterval);
    }

  }, 3000);

  // Final screen
  setTimeout(() => {
    showSection(footer);
  }, 22000);
}

// Music button
musicBtn.addEventListener("click", async () => {
  try {
    if (!musicPlaying) {
      await music.play();
      musicPlaying = true;
      musicBtn.textContent = "♫ PAUSE MUSIC";
    } else {
      music.pause();
      musicPlaying = false;
      musicBtn.textContent = "♫ PLAY MUSIC";
    }
  } catch (error) {
    musicBtn.textContent = "♫ TRY AGAIN";
  }
});

// Start automatically
startCountdown();
