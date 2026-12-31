"use client";
import { useEffect } from "react";
import { shouldWelcome, WELCOME_KEY } from "@/models/welcome";

const COLOURS = ["#c4953a", "#dcc48c", "#54727a", "#a9c4c0", "#e08a6d", "#26343b"];
const BLASTS = [0, 0.7]; // seconds
const LAST = 7;
interface Piece { x: number; y: number; vx: number; vy: number; w: number; h: number; turn: number; spin: number; flip: number; colour: string; ribbon: boolean; at: number }
const between = (a: number, b: number) => a + Math.random() * (b - a);

/** Paper from a popper in each bottom corner, thrown up and in. */
function load(W: number, H: number): Piece[] {
  const each = W < 768 ? 45 : 80;
  return BLASTS.flatMap((at) => [0, 1].flatMap((side) => Array.from({ length: each }, () => {
    const angle = between(0.95, 1.5), speed = Math.sqrt(H) * between(28, 62), ribbon = Math.random() < 0.15;
    return { x: side ? W - 34 : 34, y: H - 60, vx: Math.cos(angle) * speed * (side ? -1 : 1) * Math.min(1.6, Math.max(0.7, W / H)), vy: -Math.sin(angle) * speed, w: ribbon ? 4 : between(7, 12), h: ribbon ? between(22, 34) : between(5, 9), turn: between(0, 6.3), spin: between(-7, 7), flip: between(4, 11), colour: COLOURS[Math.floor(Math.random() * COLOURS.length)], ribbon, at };
  })));
}
function cone(g: CanvasRenderingContext2D, x: number, y: number, lean: number) {
  g.save(); g.translate(x, y); g.rotate(lean);
  g.fillStyle = "#54727a"; g.beginPath(); g.moveTo(0, 34); g.lineTo(-17, -22); g.lineTo(17, -22); g.fill();
  g.strokeStyle = "#dcc48c"; g.lineWidth = 4; g.beginPath(); g.moveTo(-11, -3); g.lineTo(11, -3); g.moveTo(-6, 13); g.lineTo(6, 13); g.stroke();
  g.fillStyle = "#c4953a"; g.beginPath(); g.ellipse(0, -22, 17, 6, 0, 0, 6.3); g.fill();
  g.restore();
}

/** Party poppers, once, the first time someone opens the site. They never block a tap, and stay off for anyone who asks for less motion. */
export function WelcomePoppers() {
  useEffect(() => {
    const wanted = () => {
      // A browser that cannot remember the visit would repeat this on every page, so it gets none.
      try { return shouldWelcome(Date.now(), localStorage.getItem(WELCOME_KEY)); } catch { return false; }
    };
    if (!wanted() || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0, canvas: HTMLCanvasElement | null = null;
    const stop = () => { cancelAnimationFrame(frame); canvas?.remove(); canvas = null; };
    const start = () => {
      if (!wanted()) return;
      try { localStorage.setItem(WELCOME_KEY, "1"); } catch { return; }
      const W = window.innerWidth, H = window.innerHeight, ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas = document.createElement("canvas");
      canvas.width = W * ratio; canvas.height = H * ratio;
      canvas.setAttribute("aria-hidden", "true"); canvas.dataset.welcome = "";
      canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:60;pointer-events:none";
      const g = canvas.getContext("2d");
      if (!g) return;
      document.body.append(canvas);
      const pieces = load(W, H);
      let time = 0, before = performance.now();
      const draw = (now: number) => {
        const dt = Math.min(0.05, Math.max(0, (now - before) / 1000)); before = now; time += dt;
        g.setTransform(ratio, 0, 0, ratio, 0, 0); g.clearRect(0, 0, W, H);
        for (const p of pieces) {
          if (time < p.at || p.y > H + 40) continue;
          const drag = Math.exp(-1.7 * dt);
          p.vx *= drag; p.vy = p.vy * drag + 620 * dt; p.x += p.vx * dt + Math.sin(time * 3 + p.turn) * 0.5; p.y += p.vy * dt; p.turn += p.spin * dt;
          g.save(); g.globalAlpha = Math.min(1, Math.max(0, LAST - time)); g.translate(p.x, p.y); g.rotate(p.turn); g.fillStyle = g.strokeStyle = p.colour;
          if (p.ribbon) { g.lineWidth = p.w; g.lineCap = "round"; g.beginPath(); g.moveTo(0, -p.h / 2); g.bezierCurveTo(12, -p.h / 4, -12, p.h / 4, 0, p.h / 2); g.stroke(); }
          else { g.scale(1, Math.cos(time * p.flip)); g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
          g.restore();
        }
        // The poppers kick back at each blast, then drop out of sight.
        const kick = BLASTS.reduce((k, at) => k + (time >= at ? 12 * Math.exp(-9 * (time - at)) : 0), 0), drop = Math.max(0, time - 1.6) * 160;
        if (drop < 130) { cone(g, 30 - kick, H - 36 + kick + drop, 0.45); cone(g, W - 30 + kick, H - 36 + kick + drop, -0.45); }
        if (time < LAST && pieces.some((p) => p.y <= H + 40)) frame = requestAnimationFrame(draw); else stop();
      };
      frame = requestAnimationFrame(draw);
    };
    // Opened in a background tab, it waits until someone is looking.
    const look = () => { if (document.visibilityState === "visible") { document.removeEventListener("visibilitychange", look); start(); } };
    const wait = setTimeout(() => { document.addEventListener("visibilitychange", look); look(); }, 500);
    return () => { clearTimeout(wait); document.removeEventListener("visibilitychange", look); stop(); };
  }, []);
  return null;
}
