"use client"; // needed in Next.js App Router, harmless elsewhere
import { useEffect, useRef } from "react";

const CELL = 44; // grid square size
const R = 200; // cursor effect radius
const BULGE = 0.55; // how much the grid swells near the cursor (0 = none)
const BASE_ALPHA = 0.03; // grid visibility away from the cursor (dull)
const STEP = 11; // line smoothness for the bulge

export default function TechGridBackground({ isEditor = false }) {
  const canvasRef = useRef(null);
  const editorRef = useRef(isEditor);

  // keep the latest value without restarting the animation
  useEffect(() => {
    editorRef.current = isEditor;
  }, [isEditor]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const x = cv.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ACCENT = "#a855f7"; // purple
    const GRID = "#b9a8ff"; // grid lines
    const GLOW = "196,150,255"; // cursor light (R,G,B)

    let W, H, dpr, raf;
    let nodes = [];
    let seen = false;
    const m = { x: 0, y: 0, k: 0, on: false }; // real cursor
    const sm = { x: 0, y: 0 }; // smoothed cursor

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(40, Math.floor((W * H) / 38000));
      nodes = Array.from({ length: n }, () => ({
        gx: Math.floor(Math.random() * (W / CELL)),
        gy: Math.floor(Math.random() * (H / CELL)),
        p: Math.random() * 6,
      }));
    };

    // push points outward from the cursor, like a lens
    const warp = (px, py) => {
      if (m.k < 0.01) return [px, py];
      const dx = px - sm.x;
      const dy = py - sm.y;
      if (Math.abs(dx) > R || Math.abs(dy) > R) return [px, py];
      const d = Math.hypot(dx, dy);
      if (d >= R) return [px, py];
      const s = 1 + BULGE * m.k * Math.pow(1 - d / R, 2);
      return [sm.x + dx * s, sm.y + dy * s];
    };

    const gridPath = () => {
      if (m.k < 0.01) {
        // no cursor: plain straight lines (cheap)
        for (let i = 0; i <= W; i += CELL) {
          x.moveTo(i, 0);
          x.lineTo(i, H);
        }
        for (let j = 0; j <= H; j += CELL) {
          x.moveTo(0, j);
          x.lineTo(W, j);
        }
        return;
      }
      for (let i = 0; i <= W; i += CELL) {
        for (let y = 0; y <= H; y += STEP) {
          const [px, py] = warp(i, y);
          y === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
        }
      }
      for (let j = 0; j <= H; j += CELL) {
        for (let xx = 0; xx <= W; xx += STEP) {
          const [px, py] = warp(xx, j);
          xx === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
        }
      }
    };

    const draw = (ms) => {
      const t = ms / 1000;
      const strength = editorRef.current ? 0.5 : 0.38; // light strength near cursor
      x.clearRect(0, 0, W, H);

      // ease the cursor so the bulge glides
      m.k += ((m.on ? 1 : 0) - m.k) * 0.08;
      if (m.on && !seen) {
        sm.x = m.x;
        sm.y = m.y;
        seen = true;
      }
      sm.x += (m.x - sm.x) * 0.2;
      sm.y += (m.y - sm.y) * 0.2;

      // 1) dull grid everywhere (bulges near the cursor)
      x.beginPath();
      gridPath();
      x.globalAlpha = BASE_ALPHA;
      x.strokeStyle = GRID;
      x.lineWidth = 1;
      x.stroke();

      // 2) same path again, lit only around the cursor
      if (m.k > 0.01) {
        const g1 = x.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, R);
        g1.addColorStop(0, `rgba(${GLOW},${strength})`);
        g1.addColorStop(1, `rgba(${GLOW},0)`);
        x.globalAlpha = m.k;
        x.strokeStyle = g1;
        x.lineWidth = 1.2;
        x.stroke();

        const g2 = x.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, R);
        g2.addColorStop(0, "rgba(139,92,246,.14)");
        g2.addColorStop(1, "rgba(59,130,246,0)");
        x.fillStyle = g2;
        x.fillRect(sm.x - R, sm.y - R, R * 2, R * 2);
      }

      // nodes: dim by default, brighter and swollen near the cursor
      nodes.forEach((n) => {
        const ox = n.gx * CELL;
        const oy = n.gy * CELL;
        const [px, py] = warp(ox, oy);
        const near =
          m.k > 0.01
            ? Math.max(0, 1 - Math.hypot(ox - sm.x, oy - sm.y) / R)
            : 0;
        x.globalAlpha =
          0.1 + 0.2 * Math.abs(Math.sin(t * 1.2 + n.p)) + near * m.k * 0.6;
        x.fillStyle = near > 0 ? `rgb(${GLOW})` : ACCENT;
        x.shadowColor = ACCENT;
        x.shadowBlur = 6 + near * 10;
        x.beginPath();
        x.arc(px, py, 2 + near * 1.4, 0, 7);
        x.fill();
      });
      x.shadowBlur = 0;
      x.globalAlpha = 1;

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      m.x = e.clientX;
      m.y = e.clientY;
      m.on = true;
    };
    const onLeave = () => {
      m.on = false;
    };
    const onVisible = () => {
      if (!document.hidden && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <>
      {/* dark violet gradient base */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: "linear-gradient(#0c0a1c 20%, #1a1040)" }}
      />
      {/* tech grid + nodes + cursor light */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    </>
  );
}
