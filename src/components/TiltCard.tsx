"use client";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

const spring = { stiffness: 140, damping: 18, mass: 0.6 };

/** Card that leans toward the pointer while a holographic sheen slides across it. */
export default function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0.5), spring);
  const y = useSpring(useMotionValue(0.5), spring);
  const rotateY = useTransform(x, [0, 1], [-11, 11]);
  const rotateX = useTransform(y, [0, 1], [9, -9]);
  const sheenX = useTransform(x, [0, 1], [10, 90]);
  const sheen = useMotionTemplate`linear-gradient(115deg, transparent calc(${sheenX}% - 28%), rgb(255 255 255 / 0.15) calc(${sheenX}% - 12%), rgb(255 255 255 / 0.75) ${sheenX}%, rgb(255 255 255 / 0.15) calc(${sheenX}% + 12%), transparent calc(${sheenX}% + 28%))`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left) / box.width);
    y.set((e.clientY - box.top) / box.height);
  };
  const onLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <div className="[perspective:1400px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div style={{ rotateX, rotateY }} className={`relative overflow-hidden ${className}`}>
        <motion.div aria-hidden style={{ background: sheen }} className="pointer-events-none absolute inset-0" />
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}
