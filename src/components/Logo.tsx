/**
 * Logo personale di Andrea (SVG incorporato nel codice).
 * Le due frecce prendono il colore del testo intorno (currentColor),
 * la barra è in Rosso redline (accent={false} per toglierla):
 *  - su sfondo chiaro basta text-ink
 *  - su sfondo scuro o colorato basta text-white
 * La grandezza si cambia con l'altezza, es. className="h-7 w-auto".
 *
 * Geometria simmetrica: apice e barra sono centrati su x = 161.6105,
 * i due bracci di ogni freccia sono identici.
 */
interface LogoProps {
  className?: string;
  /** barra orizzontale in Rosso redline (false = tutto dello stesso colore) */
  accent?: boolean;
}

export default function Logo({ className = "h-7 w-auto", accent = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 323.221 282.31125"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Andrea Alberici"
      className={className}
    >
      <path d="M14.52075 176.13125L0 161.6105L161.6105 0L323.221 161.6105L308.70025 176.13125L161.6105 29.04L14.52075 176.13125Z" />
      <path d="M14.52075 282.31125L0 267.79075L161.6105 106.18L323.221 267.79075L308.70025 282.31125L161.6105 135.22L14.52075 282.31125Z" />
      <path d="M267.7655 217.56H55.4555V238.09H267.7655V217.56Z" fill={accent ? "var(--color-violet)" : undefined} />
    </svg>
  );
}
