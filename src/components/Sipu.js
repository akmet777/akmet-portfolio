"use client";
import { useEffect, useRef, useState } from "react";
import { art } from "./art";

// Drawings from the game's Krita files, 512 x 448 each, four to a row.
const W = 512;
const H = 448;
const LOOPS = {
  idle: { file: "sipu-idle.webp", frames: 32, fps: 18 },
  run: { file: "sipu-run.webp", frames: 16, fps: 15 },
  win: { file: "sipu-win.webp", frames: 32, fps: 15 },
};
// Frames in sipu-act.webp: 0-4 the screen powers on, 5-13 a full jump.
const POWER_ON = [[0, 700], [1, 240], [2, 420], [3, 300], [4, 150]];
const JUMP = [[5, 80], [6, 90], [7, 80], [8, 110], [9, 160], [10, 130], [11, 80], [12, 90], [13, 100]];
const JUMP_MS = JUMP.reduce((sum, step) => sum + step[1], 0);

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// One clock draws one frame at a time, so the picture never slips between drawings.
export function Sipu({ loop = "idle", className = "", action }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const { file, frames, fps } = LOOPS[loop];
    const still = calm();
    const load = (name) => Object.assign(new Image(), { src: art(name) });
    let sheet = null;
    let acts = null;
    let raf = 0;
    let shown = "";
    let loopStart = null;

    const draw = (img, n) => {
      const key = `${img.src}#${n}`;
      if (!img.complete || !img.naturalWidth || key === shown) return;
      shown = key;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, (n % 4) * W, Math.floor(n / 4) * H, W, H, 0, 0, W, H);
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const act = action?.current;
      if (act && !still) {
        act.start ??= now;
        let t = now - act.start;
        const step = act.steps.find(([, ms]) => (t -= ms) < 0);
        if (step) return draw(acts, step[0]);
        action.current = null;
        loopStart = now;
      }
      loopStart ??= now;
      draw(sheet, still ? 0 : Math.floor(((now - loopStart) / 1000) * fps) % frames);
    };

    // Load and animate only while he is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      sheet ??= load(file);
      if (action) acts ??= load("sipu-act.webp");
      raf = requestAnimationFrame(tick);
    }, { rootMargin: "200px" });
    watcher.observe(el);
    return () => { watcher.disconnect(); cancelAnimationFrame(raf); };
  }, [loop, action]);

  return <canvas ref={canvas} width={W} height={H} aria-hidden="true" className={`sipu ${className}`} />;
}

// The hero version powers on when the page opens and jumps when clicked.
export function LiveSipu({ label }) {
  const action = useRef({ steps: POWER_ON });
  const [jumping, setJumping] = useState(false);

  const jump = () => {
    if (jumping || calm()) return;
    setJumping(true);
    action.current = { steps: JUMP };
    setTimeout(() => setJumping(false), JUMP_MS);
  };

  return (
    <button type="button" className={`live ${jumping ? "up" : ""}`} onClick={jump} aria-label={label}>
      <Sipu action={action} />
    </button>
  );
}
