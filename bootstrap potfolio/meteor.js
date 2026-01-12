// html part
// <canvas id="meteorCanvas"></canvas>
const canvas = document.getElementById("meteorCanvas"); // Get the canvas element
const ctx = canvas.getContext("2d"); // Get 2D drawing context

// Function to resize canvas to full window
function resize() {
  canvas.width = window.innerWidth; // Set canvas width to window width
  canvas.height = window.innerHeight; // Set canvas height to window height
}
resize(); // Initial resize
window.addEventListener("resize", resize); // Resize canvas whenever window size changes

// STAR CLASS (for twinkling stars in the background)
class Star {
  constructor() {
    this.reset(); // Initialize star properties
  }
  reset() {
    this.x = Math.random() * canvas.width; // Random horizontal position
    this.y = Math.random() * canvas.height; // Random vertical position
    this.radius = Math.random() * 1.5 + 0.5; // Random size of star
    this.opacity = Math.random(); // Random initial brightness
    this.delta = Math.random() * 0.02 + 0.01; // Twinkling speed
  }
  draw() {
    ctx.beginPath(); // Start drawing a new shape
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2); // Draw a circle
    ctx.fillStyle = `rgba(255,255,255,${this.opacity})`; // White color with opacity
    ctx.fill(); // Fill the circle
  }
  update() {
    this.opacity += this.delta; // Change brightness to twinkle
    if (this.opacity > 1 || this.opacity < 0) this.delta *= -1; // Reverse when reaching bounds
  }
}

// METEOR CLASS (for falling meteors)
class Meteor {
  constructor() {
    this.reset(); // Initialize meteor properties
  }

  reset() {
    this.x = Math.random() * (canvas.width + 500) - 250; // Random starting x (some offscreen for variety)
    this.y = Math.random() * -canvas.height; // Start above the screen
    this.length = Math.random() * 100 + 50; // Length of the meteor
    this.speed = Math.random() * 2 + 1; // Speed of fall
    this.angle = Math.PI / 4; // Diagonal falling angle (45 degrees)
    this.opacity = Math.random() * 0.5 + 0.5; // Brightness of meteor
    this.width = Math.random() * 2 + 2; // Width of meteor line
  }

  draw() {
    const xHead = this.x; // Current head x position
    const yHead = this.y; // Current head y position
    const xTail = this.x - this.length * Math.cos(this.angle); // Tail x position
    const yTail = this.y + this.length * Math.sin(this.angle); // Tail y position

    // Gradient: tail bright -> middle slightly faded -> head transparent
    const gradient = ctx.createLinearGradient(xTail, yTail, xHead, yHead);
    gradient.addColorStop(0, `rgba(255,255,255,${this.opacity})`); // Tail bright
    gradient.addColorStop(0.7, `rgba(255,255,255,${this.opacity * 0.6})`); // Middle slightly faded
    gradient.addColorStop(1, "rgba(255,255,255,0)"); // Head fully transparent

    ctx.beginPath(); // Start drawing meteor
    ctx.moveTo(xHead, yHead); // Start at head
    ctx.lineTo(xTail, yTail); // Draw line to tail
    ctx.strokeStyle = gradient; // Apply gradient color
    ctx.lineWidth = this.width; // Set line width
    ctx.lineCap = "round"; // Rounded line ends for smooth look
    ctx.stroke(); // Draw the line
  }

  update() {
    // Move meteor diagonally
    this.x -= this.speed * Math.cos(this.angle);
    this.y += this.speed * Math.sin(this.angle);

    // Reset meteor if it goes out of screen
    if (this.y > canvas.height || this.x < -100) this.reset();
  }
}

// CREATE STARS ARRAY
const stars = [];
for (let i = 0; i < 150; i++) stars.push(new Star()); // 150 stars

// CREATE METEORS ARRAY
const meteors = [];
for (let i = 0; i < 20; i++) meteors.push(new Meteor()); // 20 meteors

// ANIMATION LOOP
function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.2)"; // Semi-transparent black to create fading trails
  ctx.fillRect(0, 0, canvas.width, canvas.height); // Draw background

  stars.forEach((star) => {
    star.draw(); // Draw each star
    star.update(); // Update twinkle
  });

  meteors.forEach((meteor) => {
    meteor.draw(); // Draw each meteor
    meteor.update(); // Update position
  });

  requestAnimationFrame(animate); // Loop animation
}

animate();
