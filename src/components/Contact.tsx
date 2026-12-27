"use client";
import { useState } from "react";
import { ArrowRight, Loader2, Mail, MapPin, Phone } from "lucide-react";
import AuraCanvas from "./AuraCanvas";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import SocialIcons from "./SocialIcons";

export default function Contact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Mengirim pesan...");
    
    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "9a80acaa-0b74-42d5-b9b5-c01d05d83f7b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setResult("Pesan berhasil terkirim! Terima kasih telah menghubungi saya.");
        (event.target as HTMLFormElement).reset();
      } else {
        console.log("Error", data);
        setResult(data.message);
      }
    } catch (error) {
      console.error(error);
      setResult("Terjadi kesalahan jaringan, gagal mengirim pesan.");
    }
    
    setIsSubmitting(false);
    setTimeout(() => setResult(""), 5000); // Clear message after 5 seconds
  };

  return (
    <section id="contact" className="scroll-mt-0 p-2 sm:p-3">
      <div className="aura-bloom grain relative isolate overflow-hidden rounded-card">
        <AuraCanvas />
        <div className="shell relative z-10 grid gap-12 py-28 md:py-36 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <SectionTitle className="lg:!text-[clamp(4rem,6.4vw,7rem)]">Mari Berkolaborasi</SectionTitle>
            <Reveal>
              <p className="mt-8 max-w-[44ch] leading-relaxed md:text-xl md:leading-relaxed">
                Saat ini saya sedang mencari peluang baru. Baik Anda memiliki pertanyaan atau sekadar ingin menyapa, saya akan berusaha sebaik mungkin untuk membalasnya!
              </p>
              <address className="mt-10 flex flex-col items-start gap-3 font-medium not-italic">
                <a href="mailto:radityaysf06@gmail.com" className="glass flex items-center gap-3 rounded-full px-6 py-4 transition-colors duration-300 hover:bg-ink hover:text-white">
                  <Mail size={18} aria-hidden />
                  radityaysf06@gmail.com
                </a>
                <a href="tel:+6285600110828" className="glass flex items-center gap-3 rounded-full px-6 py-4 transition-colors duration-300 hover:bg-ink hover:text-white">
                  <Phone size={18} aria-hidden />
                  085600110828
                </a>
                <p className="glass flex items-center gap-3 rounded-full px-6 py-4">
                  <MapPin size={18} aria-hidden />
                  Banyumas, Jawa Tengah, Indonesia
                </p>
              </address>
              <SocialIcons className="mt-6" />
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <form className="glass space-y-6 rounded-card p-6 !bg-white/70 sm:p-10" onSubmit={onSubmit}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="font-medium">Nama Anda</label>
                  <input type="text" id="name" name="name" required autoComplete="name" placeholder="Nama lengkap" className="field" />
                </div>
                <div>
                  <label htmlFor="email" className="font-medium">Email Anda</label>
                  <input type="email" id="email" name="email" required autoComplete="email" placeholder="nama@email.com" className="field" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="font-medium">Subjek</label>
                <input type="text" id="subject" name="subject" required placeholder="Topik pesan" className="field" />
              </div>
              <div>
                <label htmlFor="message" className="font-medium">Pesan</label>
                <textarea id="message" name="message" required rows={5} placeholder="Ceritakan kebutuhan atau proyek Anda" className="field resize-none" />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <button type="submit" disabled={isSubmitting} className="btn">
                  {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                  <span className="btn-icon">
                    {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
                  </span>
                </button>
                <p role="status" className={`min-w-0 flex-1 basis-56 font-medium ${/berhasil|Mengirim/.test(result) ? "text-pine" : "text-red-800"}`}>
                  {result}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
