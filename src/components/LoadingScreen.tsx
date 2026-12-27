"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Flower from "./Flower";

const HOLD_MS = 1300;

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "";
    }, HOLD_MS);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ clipPath: "inset(0% 0% 0% 0% round 0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0% round 0% 0% 50% 50%)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="aura-bloom grain fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-8"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 90 }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Flower className="h-28 w-28 text-ink md:h-36 md:w-36" />
          </motion.div>
          <div className="-mb-2 overflow-hidden pb-2">
            <motion.p
              initial={{ y: "120%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-semibold tracking-[-0.04em] md:text-5xl"
            >
              Raditya Yusuf R.
            </motion.p>
          </div>
          <p className="sr-only" role="status">Memuat portofolio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
