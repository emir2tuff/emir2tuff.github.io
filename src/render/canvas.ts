// Drawing helpers. The engine never imports this: physics knows nothing about pixels.
export const SCALE = 50; // pixels per metre

export function setupCanvas(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;

  // Physics uses y-up; canvas uses y-down. This flips and scales.
  const toScreen = (x: number, y: number) =>
    [x * SCALE, canvas.height - y * SCALE] as const;

  const ink = () => getComputedStyle(document.documentElement).getPropertyValue("--fg").trim() || "#333";

  return {
    ctx, toScreen,
    width: canvas.width / SCALE,   // world width (m)
    height: canvas.height / SCALE, // world height (m)
    clear: () => ctx.clearRect(0, 0, canvas.width, canvas.height),
    circle(x: number, y: number, r: number, color = ink()) {
      const [sx, sy] = toScreen(x, y);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(sx, sy, r * SCALE, 0, Math.PI * 2);
      ctx.fill();
    },
    text(s: string, px: number, py: number) {
      ctx.fillStyle = ink();
      ctx.font = "14px monospace";
      ctx.fillText(s, px, py);
    },
  };
}
