import { setupCanvas } from "../render/canvas";
import { runLoop } from "../render/loop";

export function mount(canvas: HTMLCanvasElement) {
  const draw = setupCanvas(canvas);

  // ===== State =====
  let x = 1, y = 8;     // position (m)
  let vx = 3, vy = 0;   // velocity (m/s)
  const g = -9.8;       // gravity (m/s²), negative because y is up
  const R = 0.2;        // radius (m)
  const BOUNCE = 0.8;   // fraction of speed kept after a bounce
  const m = 1;          // mass (kg)

  // ===== Physics (Emir writes this) =====
  function step(dt: number) {
    vy += g * dt;       // acceleration changes velocity
    x += vx * dt;       // velocity changes position
    y += vy * dt;

    if (y < R) { y = R; vy = -vy * BOUNCE; }                           // floor
    if (x < R) { x = R; vx = -vx * BOUNCE; }                           // left wall
    if (x > draw.width - R) { x = draw.width - R; vx = -vx * BOUNCE; } // right wall
  }

  // ===== Drawing =====
  function render() {
    draw.clear();
    draw.circle(x, y, R);
    const KE = 0.5 * m * (vx * vx + vy * vy);
    const PE = m * -g * y;
    draw.text(`KE ${KE.toFixed(1)}  PE ${PE.toFixed(1)}  Total ${(KE + PE).toFixed(1)} J`, 10, 20);
  }

  runLoop(step, render);
}
