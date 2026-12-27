"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import AuraCanvas from "./AuraCanvas";
import Flower from "./Flower";
import SocialIcons from "./SocialIcons";

const ease = [0.16, 1, 0.3, 1] as const;
/** The loading screen starts to lift at about this time. */
const START = 1.45;

function NameLine({ children, order }: { children: string; order: number }) {
  return (
    <span className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
      <motion.span
        initial={{ y: "125%", rotate: 5 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 1.2, delay: START + order * 0.1, ease }}
        className="block origin-bottom-left"
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Moves its children with the pointer; a larger depth travels further. */
function Layer({ x, y, depth, className, children }: { x: MotionValue<number>; y: MotionValue<number>; depth: number; className?: string; children: React.ReactNode }) {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth);
  return (
    <motion.div style={{ x: tx, y: ty }} className={className}>
      {children}
    </motion.div>
  );
}

function Fact({ children, delay, className }: { children: React.ReactNode; delay: number; className: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16, delay: START + delay }}
      className={`glass !bg-white/90 whitespace-nowrap rounded-full px-5 py-3 text-sm font-medium lg:text-base ${className}`}
    >
      {children}
    </motion.p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const flowerTurn = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const onMove = (e: React.PointerEvent) => {
    if (still || e.pointerType !== "mouse") return;
    x.set(e.clientX / window.innerWidth - 0.5);
    y.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section id="home" ref={ref} onPointerMove={onMove} className="p-2 sm:p-3">
      <div className="aura-dawn grain relative isolate flex min-h-[calc(100svh-1rem)] flex-col overflow-hidden rounded-card sm:min-h-[calc(100svh-1.5rem)] lg:justify-end">
        <AuraCanvas />

        <div className="relative z-20 px-5 pt-32 sm:px-10 sm:pt-40 lg:w-[60%] lg:px-14 lg:pb-12 lg:pt-32">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: START + 0.3, ease }}
            className="glass mb-6 inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-[15px] font-medium"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-pine/60 motion-reduce:hidden" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-pine" />
            </span>
            Siap Menerima Proyek
          </motion.p>

          <h1 className="font-display text-[clamp(4rem,19vw,7rem)] font-semibold leading-[0.95] tracking-[-0.042em] lg:text-[clamp(4rem,min(9.4vw,14.8svh),11.5rem)]">
            <NameLine order={0}>Raditya</NameLine>
            <NameLine order={1}>Yusuf</NameLine>
            <NameLine order={2}>Ramadhan</NameLine>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: START + 0.45, ease }}
          >
            <p className="mt-7 text-lg font-semibold md:text-xl">Mahasiswa Informatika dan Pengembang Perangkat Lunak</p>
            <p className="mt-2 max-w-[34rem] leading-relaxed text-ink/85 md:text-lg md:leading-relaxed">
              &ldquo;Dedicated to continuous growth, embracing every challenge as a stepping stone, and striving to leave a positive impact.&rdquo;
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn group">
                Mari Berdiskusi
                <span className="btn-icon">
                  <ArrowRight size={18} />
                </span>
              </a>
              <SocialIcons />
            </div>
          </motion.div>
        </div>

        {/* Portrait, standing in front of a slowly turning flower */}
        <div className="relative z-10 mt-auto h-[30rem] w-full sm:h-[38rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-auto lg:w-[50%]">
          <div className="absolute inset-x-0 bottom-[-6%] flex h-[104%] justify-center lg:bottom-[-4%] lg:h-[92%]">
            <motion.div
              initial={{ scale: 0, rotate: -120 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1.6, delay: START + 0.05, ease }}
              className="aspect-square h-full shrink-0"
            >
              <Layer x={x} y={y} depth={-26} className="h-full w-full">
                <motion.div style={{ rotate: flowerTurn }} className="h-full w-full">
                  <Flower className="h-full w-full animate-spin-slow text-white/50 motion-reduce:animate-none" />
                </motion.div>
              </Layer>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: START + 0.2, ease }}
            className="absolute inset-x-0 bottom-0 h-full lg:h-[86%]"
          >
            <Layer x={x} y={y} depth={18} className="absolute inset-x-0 -bottom-3 top-0">
              <Image
                src="/images/profile-cartoon.webp"
                alt="Raditya Yusuf Ramadhan dengan badan ilustrasi kartun berjas hitam dan berdasi"
                fill
                priority
                className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(15,31,25,0.28)]"
              />
            </Layer>
          </motion.div>

          <Layer x={x} y={y} depth={52} className="absolute bottom-[34%] left-3 sm:left-[14%] lg:bottom-[42%] lg:left-[2%]">
            <Fact delay={0.8} className="-rotate-6">Intern PT Pertamina RU IV</Fact>
          </Layer>
          <Layer x={x} y={y} depth={70} className="absolute bottom-[12%] right-3 sm:right-[14%] lg:bottom-[16%] lg:right-[5%]">
            <Fact delay={0.95} className="rotate-3">BSI Scholarship Batch 4</Fact>
          </Layer>
        </div>
      </div>
    </section>
  );
}
