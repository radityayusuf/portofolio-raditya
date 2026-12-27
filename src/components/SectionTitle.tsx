"use client";
import { motion } from "framer-motion";

/** Oversized heading whose words rise into place one after another. */
export default function SectionTitle({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.h2
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "100000px 0px -80px 0px" }}
      transition={{ staggerChildren: 0.08 }}
      className={`section-title ${className}`}
    >
      {children.split(" ").map((word, i) => (
        <span key={i}>
          <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-bottom">
            <motion.span
              variants={{ hidden: { y: "120%", rotate: 6 }, shown: { y: 0, rotate: 0 } }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="inline-block origin-bottom-left"
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </motion.h2>
  );
}
