"use client";
import { useEffect, useRef, useState } from "react";
import { loadArt } from "./art";

// Drawings from the game's Krita files, 512 x 448 each, four to a row.
const W = 512;
const H = 448;
const LOOPS = {
  idle: { file: "sipu-idle.webp", frames: 32, fps: 18 },
  run: { file: "sipu-run.webp", frames: 16, fps: 15 },
  win: { file: "sipu-win.webp", frames: 32, fps: 15 },
};
// One-off moves: [frame, milliseconds].
const POWER_ON = { file: "sipu-power.webp", steps: [[0, 700], [1, 240], [2, 420], [3, 300], [4, 150]] };
const JUMP = { file: "sipu-jump.webp", steps: [[0, 80], [1, 90], [2, 80], [3, 110], [4, 160], [5, 130], [6, 80], [7, 90], [8, 100]] };
const JUMP_MS = JUMP.steps.reduce((sum, step) => sum + step[1], 0);

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// One clock draws one frame at a time, so the picture never slips between drawings.
export function Sipu({ loop = "idle", className = "", action }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const { file, frames, fps } = LOOPS[loop];
    const still = calm();
    const sheets = {};
    const load = (name) => loadArt(name).then((img) => { sheets[name] = img; });
    let raf = 0;
    let shown = "";
    let loopStart = null;

    // Until a sheet has arrived, the last drawing simply stays up.
    const draw = (name, n) => {
      const img = sheets[name];
      const key = `${name}#${n}`;
      if (!img?.naturalWidth || key === shown) return;
      shown = key;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, (n % 4) * W, Math.floor(n / 4) * H, W, H, 0, 0, W, H);
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const act = action?.current;
      if (act && !still) {
        if (!sheets[act.file]) return void load(act.file);
        act.start ??= now;
        let t = now - act.start;
        const step = act.steps.find(([, ms]) => (t -= ms) < 0);
        if (step) return draw(act.file, step[0]);
        action.current = null;
        loopStart = now;
      }
      loopStart ??= now;
      draw(file, still ? 0 : Math.floor(((now - loopStart) / 1000) * fps) % frames);
    };

    // Load and animate only while he is on screen.
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      load(file);
      raf = requestAnimationFrame(tick);
    }, { rootMargin: "200px" });
    watcher.observe(el);
    return () => { watcher.disconnect(); cancelAnimationFrame(raf); };
  }, [loop, action]);

  return <canvas ref={canvas} width={W} height={H} aria-hidden="true" className={`sipu ${className}`} />;
}

// The hero version powers on when the page opens and jumps when clicked.
export function LiveSipu({ label, open }) {
  const action = useRef({ ...POWER_ON });
  const [jumping, setJumping] = useState(false);

  const jump = () => {
    if (jumping || calm()) return;
    setJumping(true); // the jump sheet was loaded after the page opened
    action.current = { ...JUMP };
    setTimeout(() => setJumping(false), JUMP_MS);
  };

  return (
    <button type="button" className={`live ${jumping ? "up" : ""}`} onClick={jump} aria-label={label}>
      {open && <Sipu action={action} />}
    </button>
  );
}
