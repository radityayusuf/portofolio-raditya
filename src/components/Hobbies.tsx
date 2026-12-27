"use client";
import { useState } from "react";
import Image from "next/image";
import { hobbies } from "@/data/skills";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const photos = hobbies.map((hobby) => ({ src: hobby.image, alt: hobby.name }));

/** Five capsules; hovering one widens it. On phones they scroll sideways. */
export default function Hobbies() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="hobbies" className="section !pt-0">
      <div className="shell">
        <SectionTitle>Hobi & Ketertarikan</SectionTitle>
      </div>

      <Reveal className="no-scrollbar mx-auto mt-12 flex max-w-[1480px] snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:scroll-px-8 sm:px-8 md:mt-16 md:gap-4 lg:px-12">
        {hobbies.map((hobby, i) => (
          <button
            key={hobby.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Perbesar foto ${hobby.name}`}
            className="group relative h-[24rem] w-[13rem] shrink-0 snap-start overflow-hidden rounded-[7rem] bg-line md:h-[30rem] md:w-auto md:min-w-0 md:flex-1 md:shrink md:transition-[flex-grow] md:duration-700 md:ease-soft md:hover:flex-[2.1] md:focus-visible:flex-[2.1] lg:h-[36rem]"
          >
            <Image src={hobby.image} alt="" fill className={`object-cover ${hobby.crop ?? ""}`} />
            <span className="glass absolute inset-x-4 bottom-8 mx-auto w-fit rounded-full !bg-white/85 px-4 py-2.5 text-sm font-semibold leading-tight lg:bottom-10 lg:px-5 lg:text-[15px]">
              {hobby.name}
            </span>
          </button>
        ))}
      </Reveal>
      <Lightbox images={photos} index={index} onChange={setIndex} />
    </section>
  );
}
