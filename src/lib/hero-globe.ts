// Orthographic projection. Precompute the grid and batch the two dot colours.
const points = Array.from({ length: 73 }, (_, row) => {
  const latitude = (row - 36) * Math.PI / 74;
  const radius = Math.cos(latitude);
  const count = Math.round(155 * radius);
  return Array.from({ length: count }, (_, i) => {
    const longitude = 2 * Math.PI * i / count;
    const bright = Math.sin(6 * longitude + 4 * latitude) + Math.cos(8 * latitude)
      + Math.sin(13 * longitude - 6 * latitude) > .4;
    return {
      x: radius * Math.sin(longitude), y: Math.sin(latitude),
      z: radius * Math.cos(longitude), bright
    };
  });
}).flat();

export function drawGlobe(ctx: CanvasRenderingContext2D, angle: number) {
  const tau = 2 * Math.PI;
  const sin = Math.sin(angle), cos = Math.cos(angle);
  ctx.save();
  ctx.setTransform(2, 0, 0, 2, 600, 525);
  ctx.clearRect(-300, -263, 600, 526);
  ctx.rotate(-.32);
  const glow = ctx.createRadialGradient(-60, -70, 30, 0, 0, 208);
  glow.addColorStop(0, "#132253");
  glow.addColorStop(.8, "#102d67");
  glow.addColorStop(1, "#365cec");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 208, 0, tau);
  ctx.fill();

  const bright = new Path2D(), dim = new Path2D();
  for (const p of points) {
    if (p.z * cos < p.x * sin) continue;
    const x = 208 * (p.x * cos + p.z * sin);
    const r = p.bright ? 2.2 : 1.15;
    const path = p.bright ? bright : dim;
    path.moveTo(x + r, 208 * p.y);
    path.arc(x, 208 * p.y, r, 0, tau);
  }
  ctx.fillStyle = "#809fff";
  ctx.fill(dim);
  ctx.fillStyle = "#7bfbff";
  ctx.fill(bright);

  // Hide the far side of each orbit behind the sphere.
  const edge = Math.acos(Math.sqrt((208 ** 2 - 79 ** 2) / (281 ** 2 - 79 ** 2)));
  for (const tilt of [0, .55, .75]) {
    ctx.rotate(tilt);
    ctx.strokeStyle = "#669fea";
    ctx.beginPath();
    ctx.ellipse(0, 0, 281, 79, 0, -edge, Math.PI + edge);
    ctx.stroke();
    const phase = angle * 2 + tilt * 2;
    const x = 281 * Math.cos(phase), y = 79 * Math.sin(phase);
    if (y < 0 && Math.hypot(x, y) < 208) continue;
    for (const [size, colour] of [[17, "#76faff36"], [7, "#64edff"], [3, "white"]] as const) {
      ctx.fillStyle = colour;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, tau);
      ctx.fill();
    }
  }
  ctx.restore();
}
