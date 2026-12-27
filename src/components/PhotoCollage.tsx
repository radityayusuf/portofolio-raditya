"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

const POSES = [
  "left-0 top-0 w-[56%] -rotate-[5deg] group-hover/collage:-translate-x-1 group-hover/collage:-rotate-[2deg]",
  "bottom-0 right-0 w-[52%] rotate-[6deg] group-hover/collage:translate-x-1 group-hover/collage:rotate-[2deg]",
];

const SOLO = "left-[14%] top-0 w-[72%] rotate-[3deg] group-hover/collage:rotate-0";

/** One print, or two overlapping prints, that straighten on hover; clicking one opens it full screen. */
export default function PhotoCollage({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const photos = images.map((src, i) => ({ src, alt: `${title}, foto ${i + 1}` }));

  return (
    <>
      <div className="group/collage relative mx-auto aspect-[10/9] w-full max-w-[34rem]">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Perbesar ${photo.alt}`}
            className={`absolute aspect-[4/5] overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-white shadow-[0_28px_50px_-22px_rgba(15,31,25,0.5)] transition-transform duration-700 ease-soft hover:z-10 hover:scale-[1.04] focus-visible:z-10 ${photos.length === 1 ? SOLO : POSES[i % POSES.length]}`}
          >
            <Image src={photo.src} alt={photo.alt} fill className="rounded-[1.1rem] object-cover" />
          </button>
        ))}
      </div>
      <Lightbox images={photos} index={index} onChange={setIndex} />
    </>
  );
}
