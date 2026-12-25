"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { art } from "./art";

// Each sheet is a 4 x 4 grid of 512 x 448 drawings from the game's Krita files.
const LOOPS = { idle: "sipu-idle.webp", run: "sipu-run.webp", win: "sipu-win.webp" };
// Frames in sipu-act.webp: 0-4 the screen powers on, 5-13 a full jump.
const POWER_ON = [[0, 420], [1, 160], [0, 90], [1, 160], [2, 170], [3, 170], [4, 110]];
const JUMP = [[5, 60], [6, 70], [7, 60], [8, 80], [9, 110], [10, 90], [11, 60], [12, 70], [13, 80]];

const cell = (n) => `${((n % 4) / 3) * 100}% ${(Math.floor(n / 4) / 3) * 100}%`;

export function Sipu({ loop = "idle", className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`sipu loop ${className}`}
      style={{ backgroundImage: `url(${art(LOOPS[loop])})` }}
    />
  );
}

// The hero version powers on when the page opens and jumps when clicked.
export function LiveSipu({ label }) {
  const [frame, setFrame] = useState(0);
  const [jumping, setJumping] = useState(false);
  const timer = useRef(null);

  const play = useCallback((steps) => {
    clearTimeout(timer.current);
    const next = (i) => {
      if (i === steps.length) return setFrame(null);
      setFrame(steps[i][0]);
      timer.current = setTimeout(() => next(i + 1), steps[i][1]);
    };
    next(0);
  }, []);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    play(calm ? [] : POWER_ON);
    return () => clearTimeout(timer.current);
  }, [play]);

  const jump = () => {
    if (jumping) return;
    setJumping(true);
    play(JUMP);
    setTimeout(() => setJumping(false), 680);
  };

  return (
    <button type="button" className={`live ${jumping ? "up" : ""}`} onClick={jump} aria-label={label}>
      <span className="sipu loop" style={{ backgroundImage: `url(${art(LOOPS.idle)})`, opacity: frame === null ? 1 : 0 }} />
      <span
        className="sipu"
        style={{ backgroundImage: `url(${art("sipu-act.webp")})`, backgroundPosition: cell(frame ?? 4), opacity: frame === null ? 0 : 1 }}
      />
    </button>
  );
}
