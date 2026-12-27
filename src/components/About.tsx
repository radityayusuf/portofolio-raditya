import Image from "next/image";
import Reveal from "./Reveal";
import ScrollText from "./ScrollText";

const stats = [
  { label: "IPK", value: "3.83", look: "aura-dawn" },
  { label: "Organisasi", value: "3+", look: "aura-bloom" },
  { label: "Penghargaan & Beasiswa", value: "2", look: "aura-mist" },
];

export default function About() {
  return (
    <section id="about" className="section !pt-12 md:!pt-20">
      <div className="shell">
        <Reveal>
          <h2 className="section-title md:!text-[clamp(5rem,10.4vw,10.5rem)]">
            Belajar dari{" "}
            <span className="relative inline-block h-[0.74em] w-[1.75em] overflow-hidden rounded-full align-[-0.04em]">
              <Image src="/images/experience/kkn-2.jpeg" alt="" fill className="object-cover object-[50%_35%]" />
            </span>{" "}
            pengalaman nyata.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 md:mt-20 md:gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:row-span-2">
            <div className="relative aspect-[4/5] h-full w-full overflow-hidden rounded-card bg-line lg:aspect-auto">
              <Image
                src="/images/about.jpeg"
                alt="Raditya berbicara dengan mikrofon dalam sebuah forum"
                fill
                className="origin-[42%_12%] scale-[1.35] object-cover object-[40%_0%]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <div className="h-full rounded-card border border-line bg-white p-7 sm:p-10 lg:p-12">
              <ScrollText className="font-display text-2xl font-medium leading-[1.25] tracking-[-0.025em] md:text-[2.125rem]">
                Halo, saya Raditya Yusuf Ramadhan! Saat ini saya menempuh pendidikan S1 Informatika di Universitas Jenderal Soedirman, Purwokerto, dengan IPK 3.83/4.00 dan target lulus Maret 2027.
              </ScrollText>
              <div className="mt-8 grid gap-6 leading-relaxed text-muted md:mt-12 md:grid-cols-[1.55fr_1fr] md:gap-10">
                <p>
                  Saya memiliki ketertarikan besar pada pengembangan web dan mobile, mulai dari HTML, CSS, JavaScript, PHP, Laravel, Next.js, hingga Flutter. Selain aktif di bidang teknis, saya juga terlibat dalam berbagai kegiatan sosial dan organisasi, mulai dari menjadi bagian dari Komisi Pemilihan Umum (KPPS) pada Pemilu 2024, hingga terlibat dalam program KKN sebagai bagian dari Divisi Lingkungan yang berfokus pada edukasi masyarakat.
                </p>
                <p>
                  Saya percaya bahwa pengalaman nyata di lapangan, baik teknis maupun sosial, adalah bagian penting dari proses belajar. Melalui portofolio ini, saya ingin membagikan perjalanan dan kontribusi yang telah saya jalani.
                </p>
              </div>
            </div>
          </Reveal>

          <dl className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:col-span-8">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="last:col-span-2 md:last:col-span-1">
                <div className={`${stat.look} grain relative flex h-full min-h-44 flex-col-reverse justify-between rounded-card p-6 md:min-h-64 md:p-8`}>
                  <dt className="font-medium md:text-lg">{stat.label}</dt>
                  <dd className="font-display text-7xl font-semibold leading-none tracking-[-0.045em] md:text-8xl lg:text-9xl">{stat.value}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
