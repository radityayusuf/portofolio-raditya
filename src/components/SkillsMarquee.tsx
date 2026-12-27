import Flower, { AURA_PETALS } from "./Flower";

const skills = ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "Next.js", "Flutter"];

/** A tilted ribbon of the technologies named in the About text. */
export default function SkillsMarquee() {
  return (
    <div className="overflow-x-clip py-10 md:py-14">
      <p className="sr-only">Teknologi: {skills.join(", ")}</p>
      <div aria-hidden className="group -mx-4 -rotate-[1.5deg] overflow-hidden bg-ink py-5 text-white md:py-7">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {skills.map((skill, i) => (
                <li key={skill} className="flex items-center font-display text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
                  {skill}
                  <span style={{ color: AURA_PETALS[(i + copy) % AURA_PETALS.length] }}>
                    <Flower className="mx-7 h-8 w-8 md:mx-10 md:h-12 md:w-12" />
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
