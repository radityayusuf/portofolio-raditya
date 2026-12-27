import { education } from "@/data/experience";
import Flower from "./Flower";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";

const FLOWERS = ["text-apricot", "text-rose", "text-lilac"];

export default function Education() {
  return (
    <section id="education" className="section !pt-0">
      {education.map((edu) => (
        <div key={edu.id} className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionTitle className="lg:!text-[clamp(4rem,6.2vw,6.5rem)]">Pendidikan</SectionTitle>
            {edu.achievements.length > 0 && (
              <Reveal>
                <h3 className="mt-10 text-lg font-semibold">Pencapaian</h3>
                <ul className="mt-4 space-y-4">
                  {edu.achievements.map((achievement, i) => (
                    <li key={achievement.text} className="flex gap-4 leading-relaxed md:text-lg md:leading-relaxed">
                      <span className={FLOWERS[i % FLOWERS.length]}>
                        <Flower className="mt-0.5 h-7 w-7" />
                      </span>
                      <div>
                        {achievement.text}
                        {achievement.detail && (
                          <cite className="mt-1.5 block text-base leading-relaxed text-muted">“{achievement.detail}”</cite>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>

          {/* A holographic student pass */}
          <Reveal className="lg:col-span-7">
            <TiltCard className="aura-bloom grain rounded-card border border-white/80 shadow-[0_50px_90px_-40px_rgba(195,120,150,0.65)] sm:aspect-[1.6]">
              <Flower className="absolute -bottom-[30%] -right-[14%] w-[72%] text-white/40" />
              <div className="relative flex h-full flex-col justify-between gap-20 p-7 sm:p-10 lg:p-12">
                <div className="flex items-start justify-between gap-6">
                  <p className="glass rounded-full px-5 py-2.5 font-medium">{edu.degree}</p>
                  <Flower className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
                </div>
                <div>
                  <p className="font-display text-4xl font-semibold leading-[0.98] tracking-[-0.035em] md:text-6xl">{edu.institution}</p>
                  <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1 font-medium">
                    <span>{edu.period}</span>
                    <span>{edu.location}</span>
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
