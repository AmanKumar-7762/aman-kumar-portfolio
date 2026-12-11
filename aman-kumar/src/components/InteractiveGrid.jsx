import React, { useEffect, useRef } from "react";
import "./InteractiveGrid.css";

/* ---------- SETTINGS ---------- */

const SPACING = 65;        // distance between grid points (px)
const RADIUS = 190;        // how far the mouse pushes the grid (px)
const MAX_PUSH = 48;       // maximum displacement of a point (px)

// WHITE grid (change the numbers to recolour it)
const IDLE_LINE = "rgba(255, 255, 255, 0.14)";   // calm lines
const IDLE_DOT = "rgba(255, 255, 255, 0.4)";     // calm dots
const ACTIVE_RGB = "255, 255, 255";              // lines + dots near the mouse
const SPOTLIGHT_RGB = "255, 255, 255";           // soft light under the cursor
const DOT_GLOW = "#00e6c3";                      // glow around active dots
const TAU = Math.PI * 2;

/**
 * Warping dot-grid background.
 * Put it as the FIRST child of a `position: relative` section.
 * - grid points are pushed away from the mouse and glow teal
 * - the mouse movement is eased, so everything moves smoothly
 * - draws only while something is moving, and only while visible
 */
function InteractiveGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let raf = 0;
    let visible = true;

    let xs = new Float32Array(0); // displaced x of every point
    let ys = new Float32Array(0); // displaced y of every point
    let str = new Float32Array(0); // glow strength (0..1) of every point

    const target = { x: -1000, y: -1000, on: false }; // real mouse
    const mouse = { x: -1000, y: -1000, power: 0 };   // eased mouse

    const activeSegments = []; // reused every frame: [a, b, strength, ...]

    /* ---------- maths ---------- */

    const compute = () => {
      const radiusSq = RADIUS * RADIUS;
      const live = mouse.power > 0.002;

      for (let r = 0; r < rows; r += 1) {
        const by = (r - 1) * SPACING;

        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c;
          const bx = (c - 1) * SPACING;

          let x = bx;
          let y = by;
          let s = 0;

          if (live) {
            const dx = bx - mouse.x;
            const dy = by - mouse.y;
            const dSq = dx * dx + dy * dy;

            if (dSq > 0 && dSq < radiusSq) {
              const d = Math.sqrt(dSq);
              const t = 1 - d / RADIUS;
              const push = t * t * MAX_PUSH * mouse.power;

              x = bx + (dx / d) * push;
              y = by + (dy / d) * push;
              s = t * mouse.power;
            }
          }

          xs[i] = x;
          ys[i] = y;
          str[i] = s;
        }
      }
    };

    /* ---------- drawing ---------- */

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      compute();

      // 1) all calm lines in ONE path (fast)
      ctx.lineWidth = 1;
      ctx.strokeStyle = IDLE_LINE;
      ctx.beginPath();
      activeSegments.length = 0;

      const segment = (a, b) => {
        const s = Math.max(str[a], str[b]);
        if (s > 0.05) {
          activeSegments.push(a, b, s);
        } else {
          ctx.moveTo(xs[a], ys[a]);
          ctx.lineTo(xs[b], ys[b]);
        }
      };

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c;
          if (c < cols - 1) segment(i, i + 1);
          if (r < rows - 1) segment(i, i + cols);
        }
      }
      ctx.stroke();

      // 2) glowing lines near the mouse
      for (let k = 0; k < activeSegments.length; k += 3) {
        const a = activeSegments[k];
        const b = activeSegments[k + 1];
        const s = activeSegments[k + 2];

        ctx.beginPath();
        ctx.moveTo(xs[a], ys[a]);
        ctx.lineTo(xs[b], ys[b]);
        ctx.strokeStyle = `rgba(${ACTIVE_RGB}, ${0.16 + s * 0.6})`;
        ctx.stroke();
      }

      // 3) calm dots in ONE path
      ctx.fillStyle = IDLE_DOT;
      ctx.beginPath();
      for (let i = 0; i < xs.length; i += 1) {
        if (str[i] <= 0.05) {
          ctx.moveTo(xs[i] + 1.5, ys[i]);
          ctx.arc(xs[i], ys[i], 1.5, 0, TAU);
        }
      }
      ctx.fill();

      // 4) glowing dots near the mouse
      ctx.shadowColor = DOT_GLOW;
      ctx.shadowBlur = 12;
      for (let i = 0; i < xs.length; i += 1) {
        if (str[i] > 0.05) {
          ctx.beginPath();
          ctx.arc(xs[i], ys[i], 2.1, 0, TAU);
          ctx.fillStyle = `rgba(${ACTIVE_RGB}, ${0.55 + str[i] * 0.45})`;
          ctx.fill();
        }
      }
      ctx.shadowBlur = 0;

      // 5) soft glow under the cursor
      if (mouse.power > 0.01) {
        const glow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0, mouse.x, mouse.y, RADIUS
        );
        glow.addColorStop(0, `rgba(${SPOTLIGHT_RGB}, ${0.07 * mouse.power})`);
        glow.addColorStop(1, `rgba(${SPOTLIGHT_RGB}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }
    };

    /* ---------- animation loop (runs only when needed) ---------- */

    const frame = () => {
      raf = 0;
      if (!visible) return;

      // ease the mouse so the grid glides instead of jumping
      mouse.x += (target.x - mouse.x) * 0.2;
      mouse.y += (target.y - mouse.y) * 0.2;
      mouse.power += ((target.on ? 1 : 0) - mouse.power) * 0.12;
      if (!target.on && mouse.power < 0.004) mouse.power = 0;

      draw();

      const settled = !target.on && mouse.power === 0;
      if (!settled) raf = requestAnimationFrame(frame);
    };

    const schedule = () => {
      if (reduceMotion) {
        draw(); // static grid only
        return;
      }
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    /* ---------- sizing ---------- */

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / SPACING) + 2;
      rows = Math.ceil(height / SPACING) + 2;

      xs = new Float32Array(cols * rows);
      ys = new Float32Array(cols * rows);
      str = new Float32Array(cols * rows);

      draw();
    };

    /* ---------- mouse / touch ---------- */

    const onMove = (event) => {
      if (reduceMotion) return;

      const rect = section.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;

      if (!target.on) {
        // first move: start under the cursor (no long glide from nowhere)
        mouse.x = target.x;
        mouse.y = target.y;
      }

      target.on = true;
      schedule();
    };

    const onLeave = () => {
      target.on = false;
      schedule(); // let it fade out smoothly
    };

    /* ---------- start ---------- */

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);

    // do nothing while the section is off-screen
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(section);

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="interactive-grid-canvas"
      aria-hidden="true"
    />
  );
}

export default InteractiveGrid;