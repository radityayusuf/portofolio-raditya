export default function Footer() {
  return (
    <footer className="overflow-hidden pt-10 md:pt-16">
      <div className="shell flex flex-col gap-2 text-[15px] text-muted md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} Raditya Yusuf Ramadhan</p>
        <p>Didesain dan dibangun dengan Next.js, Tailwind CSS & Framer Motion.</p>
      </div>
      <p
        aria-hidden
        className="aura-bloom -mb-[0.2em] select-none bg-clip-text text-center font-display text-[30vw] font-semibold leading-[1.05] tracking-[-0.045em] text-transparent"
        style={{ WebkitBackgroundClip: "text", backgroundClip: "text" }}
      >
        Raditya
      </p>
    </footer>
  );
}
