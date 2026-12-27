"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface LightboxProps {
  images: LightboxImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

const control =
  "flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white";

export default function Lightbox({ images, index, onChange }: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = index !== null;
  const count = images.length;

  useEffect(() => setMounted(true), []);

  // Lock scrolling, move focus into the dialog, and give it back on close.
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    return () => {
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange((index + 1) % count);
      if (e.key === "ArrowLeft") onChange((index - 1 + count) % count);
      if (e.key === "Tab") {
        const buttons = dialogRef.current?.querySelectorAll("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onChange]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {index !== null && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={images[index].alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-paper/95 p-4 backdrop-blur-md md:p-8"
          onClick={() => onChange(null)}
        >
          <div className="flex justify-end">
            <button type="button" className={control} aria-label="Tutup" onClick={() => onChange(null)}>
              <X size={20} />
            </button>
          </div>

          <div className="relative my-4 min-h-0 flex-1">
            <Image src={images[index].src} alt={images[index].alt} fill className="object-contain" />
          </div>

          <div className="flex min-h-12 items-center justify-between gap-6" onClick={(e) => e.stopPropagation()}>
            <p className="text-sm text-muted">{images[index].alt}</p>
            {count > 1 && (
              <div className="flex gap-2">
                <button type="button" className={control} aria-label="Foto sebelumnya" onClick={() => onChange((index - 1 + count) % count)}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" className={control} aria-label="Foto berikutnya" onClick={() => onChange((index + 1) % count)}>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
