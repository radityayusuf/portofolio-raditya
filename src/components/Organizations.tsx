import { organizations } from "@/data/experience";
import PhotoCollage from "./PhotoCollage";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const looks = ["aura-mist", "aura-bloom"];

export default function Organizations() {
  return (
    <section id="organizations" className="section !pt-0">
      <div className="shell">
        <SectionTitle>Pengalaman Organisasi</SectionTitle>

        <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-5">
          {organizations.map((org, idx) => (
            <Reveal key={org.id} delay={idx * 0.1}>
              <article>
                <div className={`${looks[idx % looks.length]} grain relative rounded-card px-8 py-10 sm:px-12 sm:py-14`}>
                  <div className="relative z-10">
                    <PhotoCollage images={org.images} title={org.title} />
                  </div>
                </div>
                <div className="px-2 pt-8 md:px-4">
                  <h3 className="card-title">{org.title}</h3>
                  <p className="mt-4 text-lg font-semibold text-pine">{org.role}</p>
                  <p className="mt-1 text-muted">
                    {org.period}, {org.location}
                  </p>
                  <ul className="mt-5 max-w-[60ch] space-y-3 leading-relaxed text-muted">
                    {org.description.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
