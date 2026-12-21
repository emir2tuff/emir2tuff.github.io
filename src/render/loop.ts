// Fixed-timestep loop: physics advances in equal steps of dt,
// however fast the screen refreshes.
export function runLoop(step: (dt: number) => void, render: () => void, dt = 1 / 120) {
  let acc = 0;
  let last = performance.now();
  function frame(now: number) {
    acc += Math.min((now - last) / 1000, 0.25); // no huge catch-up after tab switches
    last = now;
    while (acc >= dt) { step(dt); acc -= dt; }
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
