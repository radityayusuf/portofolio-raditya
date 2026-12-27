import { experiences } from "@/data/experience";
import PhotoCollage from "./PhotoCollage";
import SectionTitle from "./SectionTitle";

const looks = ["aura-dawn", "aura-mist", "aura-bloom"];

export default function Experience() {
  return (
    <section id="experience" className="section !pt-0">
      <div className="shell">
        <SectionTitle>Pengalaman</SectionTitle>

        {/* On tall desktop screens the cards pin and stack over each other */}
        <div className="mt-12 space-y-5 md:mt-16 lg:space-y-10">
          {experiences.map((exp, i) => (
            <article
              key={exp.id}
              style={{ "--pin": `${6.5 + i * 1.25}rem` } as React.CSSProperties}
              className={`${looks[i % looks.length]} grain relative overflow-hidden rounded-card shadow-[0_-20px_50px_-30px_rgba(15,31,25,0.35)] lg:[@media(min-height:780px)]:sticky lg:[@media(min-height:780px)]:top-[var(--pin)]`}
            >
              <div className="relative z-10 grid gap-12 p-6 pb-10 sm:p-10 lg:min-h-[38rem] lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-14">
                <div className="lg:col-span-7">
                  {(exp.period || exp.location) && (
                    <p className="mb-7 flex flex-wrap gap-2 text-[15px] font-medium">
                      {exp.period && <span className="glass rounded-full px-4 py-2">{exp.period}</span>}
                      {exp.location && <span className="glass rounded-full px-4 py-2">{exp.location}</span>}
                    </p>
                  )}
                  <h3 className="card-title lg:!text-6xl">{exp.title}</h3>
                  <p className="mt-4 text-lg font-semibold md:text-xl">{exp.role}</p>
                  <ul className="mt-6 max-w-[62ch] space-y-3 leading-relaxed text-ink/85">
                    {exp.description.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="px-3 lg:col-span-5 lg:px-0">
                  <PhotoCollage images={exp.images} title={exp.title} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
