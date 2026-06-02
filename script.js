const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const spacing = 20;
const amplitude = 12;
const frequency = 0.1;
let time = 0;

function animate() {
  requestAnimationFrame(animate);

  ctx.fillStyle = "rgba(255, 255, 255, 1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  time += 0.04;

  const cols = Math.ceil(canvas.width / spacing);
  const rows = Math.ceil(canvas.height / spacing);

  ctx.fillStyle = "#817e7e";

  for (let i = 0; i <= cols; i++) {
    for (let j = 0; j <= rows; j++) {
      const baseX = i * spacing;
      const baseY = j * spacing;

      const yOffset = Math.sin(i * frequency + time + j * 0.2) * amplitude;

      ctx.beginPath();

      ctx.arc(baseX, baseY + yOffset, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

animate();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
