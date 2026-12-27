/** Four-petal batik kawung flower, drawn solid. The site's mark. */
export default function Flower({ className = "", petals }: { className?: string; petals?: string[] }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {[45, 135, 225, 315].map((angle, i) => (
        <ellipse key={angle} cx="24" cy="12.4" rx="8.7" ry="11.6" fill={petals?.[i] ?? "currentColor"} transform={`rotate(${angle} 24 24)`} />
      ))}
    </svg>
  );
}

export const AURA_PETALS = ["#FF92A8", "#FFB27D", "#7FD9B4", "#A993FF"];
