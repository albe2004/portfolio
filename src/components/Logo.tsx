/**
 * Logo personale di Andrea (SVG incorporato nel codice).
 * Le due frecce prendono il colore del testo intorno (currentColor),
 * la barra è in Rosso redline (accent={false} per toglierla):
 *  - su sfondo chiaro basta text-ink
 *  - su sfondo scuro o colorato basta text-white
 * La grandezza si cambia con l'altezza, es. className="h-7 w-auto".
 */
interface LogoProps {
  className?: string;
  /** barra orizzontale in Rosso redline (false = tutto dello stesso colore) */
  accent?: boolean;
}

export default function Logo({ className = "h-7 w-auto", accent = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 324 283"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Andrea Alberici"
      className={className}
    >
      <path d="M14.5205 176.81L0 162.29L162.29 0L323.221 160.93L308.7 175.45L162.29 29.04L14.5205 176.81Z" />
      <path d="M14.5205 282.99L0 268.47L162.29 106.18L323.221 267.11L308.7 281.63L162.29 135.22L14.5205 282.99Z" />
      <path d="M267.5 217.56H55.1904V238.09H267.5V217.56Z" fill={accent ? "var(--color-violet)" : undefined} />
    </svg>
  );
}
