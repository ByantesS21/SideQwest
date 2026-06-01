const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const NUM_PARTICLES = 100;
const CONNECTION_DISTANCE = 200;
const SPEED = 2;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;

    this.vx = (Math.random() - 0.5) * SPEED;
    this.vy = (Math.random() - 0.5) * SPEED;

    this.radius = Math.random() * 4 + 2;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#333333";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
}

for (let i = 0; i < NUM_PARTICLES; i++) {
  particles.push(new Particle());
}

function animate() {
  requestAnimationFrame(animate);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const minDistance = particles[i].radius + particles[j].radius;
      if (distance < minDistance) {
        const overlap = minDistance - distance;
        const nx = dx / distance;
        const ny = dy / distance;

        particles[i].x += (nx * overlap) / 2;
        particles[i].y += (ny * overlap) / 2;
        particles[j].x -= (nx * overlap) / 2;
        particles[j].y -= (ny * overlap) / 2;

        const v1n = particles[i].vx * nx + particles[i].vy * ny;
        const v2n = particles[j].vx * nx + particles[j].vy * ny;

        particles[i].vx += (v2n - v1n) * nx;
        particles[i].vy += (v2n - v1n) * ny;
        particles[j].vx += (v1n - v2n) * nx;
        particles[j].vy += (v1n - v2n) * ny;
      }

      if (distance < CONNECTION_DISTANCE) {
        ctx.beginPath();
        const opacity = 1 - distance / CONNECTION_DISTANCE;
        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });
}

particles.forEach((particle) => {
  particle.update();
  particle.draw();
});

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
