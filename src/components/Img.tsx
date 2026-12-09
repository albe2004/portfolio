import { useState } from "react";
import Logo from "@/components/Logo";

interface ImgProps {
  src: string;
  alt: string;
  className?: string;
  /** testo mostrato al posto dell'immagine se il file manca */
  label?: string;
  /** classe extra solo per il fallback */
  fallbackClassName?: string;
  priority?: boolean;
  /** dimensioni reali del file: evitano salti di layout mentre carica */
  width?: number;
  height?: number;
  /** versioni a più larghezze, es. "img/a-600.webp 600w, img/a.webp 1000w" */
  srcSet?: string;
  sizes?: string;
}

/**
 * Immagine con fallback grafico: se il file non viene trovato
 * (es. manca in /img) viene mostrata una superficie disegnata
 * invece di un buco bianco.
 */
export default function Img({
  src,
  alt,
  className = "",
  label,
  fallbackClassName = "",
  priority,
  width,
  height,
  srcSet,
  sizes,
}: ImgProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[linear-gradient(135deg,#ece5da_0%,#e4dccf_55%,#f1ece3_100%)] ${className} ${fallbackClassName}`}
      >
        <div className="flex flex-col items-center gap-3 px-6 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet text-white">
            <Logo className="h-5 w-auto" accent={false} />
          </span>
          <span className="max-w-[16rem] text-[11px] font-bold uppercase tracking-[0.18em] text-violet">
            {label ?? alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}
