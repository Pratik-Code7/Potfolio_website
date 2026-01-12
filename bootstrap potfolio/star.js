// Use the existing canvas ID
const canvas = document.getElementById("meteorCanvas");
const ctx = canvas.getContext("2d");

// Resize canvas to full window
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// STAR CLASS
class Star {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random();
    this.delta = Math.random() * 0.02 + 0.01;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;
    ctx.fill();
  }

  update() {
    this.opacity += this.delta;
    if (this.opacity > 1 || this.opacity < 0) this.delta *= -1;
  }
}

// CREATE STARS ARRAY
const stars = [];
for (let i = 0; i < 150; i++) stars.push(new Star());

// STAR ANIMATION LOOP
function animateStars() {
  ctx.fillStyle = "rgba(0,0,0,0.2)"; // semi-transparent black for fading effect
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star) => {
    star.draw();
    star.update();
  });

  requestAnimationFrame(animateStars);
}

// Start animation
animateStars();
