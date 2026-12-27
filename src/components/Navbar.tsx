"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Flower, { AURA_PETALS } from "./Flower";

/** `covers` lists the page sections that light up each link. */
const navLinks = [
  { name: "Beranda", href: "#home", covers: ["home"] },
  { name: "Tentang", href: "#about", covers: ["about", "education"] },
  { name: "Pengalaman", href: "#experience", covers: ["experience", "organizations"] },
  { name: "Proyek", href: "#projects", covers: ["projects"] },
  { name: "Hobi", href: "#hobbies", covers: ["hobbies"] },
  { name: "Kontak", href: "#contact", covers: ["contact"] },
];
const sectionIds = navLinks.flatMap((link) => link.covers);

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const line = window.innerHeight * 0.4;
      const passed = sectionIds.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive(passed[passed.length - 1] ?? "home");
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 768px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3.5rem) 3.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3.5rem) 3.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3.5rem) 3.5rem)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="aura-bloom grain fixed inset-0 z-40 overflow-y-auto md:hidden"
          >
            <ul className="relative z-10 flex min-h-full flex-col justify-end gap-1 px-7 pb-12 pt-28">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-1.5 font-display text-[clamp(2.75rem,13vw,4rem)] font-semibold leading-none tracking-[-0.045em]"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 pt-5 sm:px-8 sm:pt-7">
        <nav
          aria-label="Navigasi utama"
          className="glass pointer-events-auto mx-auto flex h-16 max-w-[1320px] items-center justify-between rounded-full pl-5 pr-2 md:max-w-fit md:gap-6 lg:gap-10"
        >
          <a href="#home" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-[-0.04em]">
            <Flower petals={AURA_PETALS} className="h-8 w-8" />
            Raditya
          </a>

          <ul className="hidden items-center md:flex">
            {navLinks.map((link) => {
              const isActive = link.covers.includes(active);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex h-12 items-center rounded-full px-4 text-[15px] font-medium transition-colors duration-300 lg:px-5 ${
                      isActive ? "text-white" : "text-ink hover:bg-white/60"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ink"
                      />
                    )}
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white md:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>
    </>
  );
}
