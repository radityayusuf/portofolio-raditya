import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

type Project = {
  id: number;
  title: string;
  url: string;
  image: string;
  description: string;
  tags: string[];
  look: string;
  /** lead: full-width opener. half: one of a pair. wide: full width, text beside the window. */
  layout: "lead" | "half" | "wide";
};

const projects: Project[] = [
  {
    id: 1,
    title: "Unsoed Press",
    url: "https://unsoedpress.com/",
    image: "/images/unsoedpress.png",
    description: "Website resmi untuk layanan usaha percetakan dan penerbitan Universitas Jenderal Soedirman.",
    tags: ["Company Profile", "Printing & Publishing"],
    look: "aura-bloom",
    layout: "lead",
  },
  {
    id: 2,
    title: "PKKM Unsoed",
    url: "https://pkkm.unsoed.ac.id/",
    image: "/images/pkkm.png",
    description: "Platform Program Pengembangan Karakter dan Kepribadian Mahasiswa Universitas Jenderal Soedirman.",
    tags: ["Character Building", "University Program"],
    look: "aura-dawn",
    layout: "half",
  },
  {
    id: 3,
    title: "Bimbingan.app",
    url: "https://bimbingan.app/",
    image: "/images/bimbingan-app.webp",
    description: "Platform bimbingan skripsi yang menyatukan dosen dan mahasiswa, dari revisi bab dan jadwal pertemuan hingga berita acara.",
    tags: ["Academic Platform", "Online Mentoring"],
    look: "aura-mist",
    layout: "half",
  },
  {
    id: 4,
    title: "Rampung",
    url: "https://rampung.biz/",
    image: "/images/rampung.webp",
    description: "Aplikasi manajemen proyek berbahasa Indonesia untuk mengelola tugas, klien, jam kerja, dan invoice tim dalam satu tempat.",
    tags: ["Project Management", "Team Productivity"],
    look: "aura-grove",
    layout: "wide",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section !pt-0">
      <div className="shell">
        <SectionTitle>Jejak Karya Digital</SectionTitle>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
          {projects.map((project, idx) => {
            const lead = project.layout === "lead";
            const wide = project.layout === "wide";
            const half = project.layout === "half";
            return (
              <Reveal key={project.id} delay={half ? (idx - 1) * 0.1 : 0} className={half ? "" : "md:col-span-2"}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${project.look} grain group relative flex h-full flex-col overflow-hidden rounded-card ${wide ? "lg:flex-row" : ""}`}
                >
                  <div className={`relative z-10 flex items-start justify-between gap-4 p-6 sm:gap-6 sm:p-10 ${lead ? "lg:p-14 lg:pb-12" : ""} ${half ? "md:gap-4 md:p-7 lg:gap-6 lg:p-10" : ""} ${wide ? "lg:w-[42%] lg:flex-col xl:p-14" : ""}`}>
                    <div className="min-w-0">
                      <h3 className={`card-title ${lead ? "lg:!text-8xl" : ""} ${half ? "!text-[clamp(1.5rem,8vw,1.875rem)] lg:!text-4xl xl:!text-5xl" : ""} ${wide ? "lg:!text-6xl xl:!text-7xl" : ""}`}>{project.title}</h3>
                      <p className={`mt-4 max-w-[46ch] leading-relaxed text-ink/85 ${lead ? "md:text-xl md:leading-relaxed" : ""}`}>{project.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-2 text-sm font-medium">
                        {project.tags.map((tag) => (
                          <li key={tag} className="glass rounded-full px-4 py-2">{tag}</li>
                        ))}
                      </ul>
                    </div>
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-700 ease-soft group-hover:rotate-45 group-hover:scale-110 sm:h-14 sm:w-14 ${half ? "lg:h-20 lg:w-20" : "md:h-20 md:w-20"}`}>
                      <ArrowUpRight className="h-6 w-6 md:h-8 md:w-8" strokeWidth={1.75} />
                    </span>
                  </div>

                  {/* Browser window rising from the bottom edge */}
                  <div className={`relative z-10 mt-auto px-6 sm:px-10 ${lead ? "lg:px-14" : ""} ${half ? "md:px-7 lg:px-10" : ""} ${wide ? "lg:flex-1 lg:pl-0 lg:pt-10 xl:pr-14 xl:pt-14" : ""}`}>
                    <div className="translate-y-6 overflow-hidden rounded-t-2xl border-x border-t border-white bg-white shadow-[0_-10px_60px_-15px_rgba(15,31,25,0.4)] transition-transform duration-1000 ease-soft group-hover:translate-y-0">
                      <div className="flex h-9 items-center gap-1.5 px-4" aria-hidden>
                        <span className="h-2.5 w-2.5 rounded-full bg-rose" />
                        <span className="h-2.5 w-2.5 rounded-full bg-butter" />
                        <span className="h-2.5 w-2.5 rounded-full bg-mint" />
                      </div>
                      <div className={`relative ${lead ? "aspect-[16/9] lg:aspect-[2/1]" : "aspect-[16/9]"}`}>
                        <Image src={project.image} alt={`Tampilan situs ${project.title}`} fill className="object-cover object-top" />
                      </div>
                    </div>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
