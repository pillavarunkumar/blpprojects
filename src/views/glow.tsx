"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, useVelocity } from "motion/react";

/** A soft gold light that trails the mouse and fades when it rests, and stays off the sand page tops, where it looks like a stain. Touch screens and people who prefer less motion never see it. */
export function Glow() {
  const still = useReducedMotion(), x = useMotionValue(-300), y = useMotionValue(-300), on = useMotionValue(0);
  const gx = useSpring(x, { stiffness: 140, damping: 24, mass: 0.6 }), gy = useSpring(y, { stiffness: 140, damping: 24, mass: 0.6 }), opacity = useSpring(on, { stiffness: 120, damping: 24 });
  const vx = useVelocity(gx), vy = useVelocity(gy);
  const rotate = useTransform(() => (Math.atan2(vy.get(), vx.get()) * 180) / Math.PI);
  const scaleX = useTransform(() => 1 + Math.min(Math.hypot(vx.get(), vy.get()) / 1100, 1.4));
  useEffect(() => {
    let rest: ReturnType<typeof setTimeout>;
    if (still || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => { if (!on.get()) { gx.jump(e.clientX); gy.jump(e.clientY); } x.set(e.clientX); y.set(e.clientY); on.set((e.target as Element | null)?.closest?.(".hero-open") ? 0 : 0.7); clearTimeout(rest); rest = setTimeout(leave, 220); };
    const leave = () => on.set(0);
    addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { clearTimeout(rest); removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, [still, x, y, on, gx, gy]);
  return <motion.span aria-hidden="true" className="pointer-events-none motion-reduce:hidden fixed top-0 left-0 z-30 -mt-10 -ml-10 size-20 rounded-full mix-blend-multiply blur-xl [background:radial-gradient(closest-side,var(--honey),transparent)]" style={{ x: gx, y: gy, rotate, scaleX, opacity }} />;
}
