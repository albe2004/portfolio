/**
 * Sezione "Nel tempo libero": poster e grafiche fatti per piacere.
 *
 * COME AGGIUNGERE UN POSTER
 *  1. Metti l'originale in  materiale-originale/img/posters/  (non viene pubblicato).
 *  2. Crea due WebP in  public/img/posters/ :
 *       poster-N.webp        alto 1000 px (miniatura nella fila)
 *       poster-N-large.webp  lato lungo 2000 px (ingrandimento)
 *     Va bene squoosh.app: formato WebP, qualità 75-80.
 *  3. Aggiungi una riga qui sotto con larghezza (w) e altezza (h) della miniatura.
 *     title è facoltativo e compare quando lo ingrandisci.
 *
 * L'elenco è scritto a mano apposta: il sito non deve più "indovinare"
 * quali file esistono (ogni tentativo a vuoto era un errore 404 in console).
 */
export interface SideWork {
  /** miniatura per la fila */
  src: string;
  /** versione grande per l'ingrandimento */
  large: string;
  /** dimensioni della miniatura in pixel */
  w: number;
  h: number;
  title?: string;
}

export const sideWorks: SideWork[] = [
  { src: "img/posters/poster-1.webp", large: "img/posters/poster-1-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-2.webp", large: "img/posters/poster-2-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-3.webp", large: "img/posters/poster-3-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-4.webp", large: "img/posters/poster-4-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-5.webp", large: "img/posters/poster-5-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-6.webp", large: "img/posters/poster-6-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-7.webp", large: "img/posters/poster-7-large.webp", w: 800, h: 1000 },
  { src: "img/posters/poster-8.webp", large: "img/posters/poster-8-large.webp", w: 1600, h: 900 },
  { src: "img/posters/poster-9.webp", large: "img/posters/poster-9-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-10.webp", large: "img/posters/poster-10-large.webp", w: 707, h: 1000 },
  { src: "img/posters/poster-11.webp", large: "img/posters/poster-11-large.webp", w: 707, h: 1000 },
  { src: "img/posters/poster-12.webp", large: "img/posters/poster-12-large.webp", w: 1600, h: 900 },
  { src: "img/posters/poster-13.webp", large: "img/posters/poster-13-large.webp", w: 707, h: 1000 },
  { src: "img/posters/poster-14.webp", large: "img/posters/poster-14-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-15.webp", large: "img/posters/poster-15-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-16.webp", large: "img/posters/poster-16-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-17.webp", large: "img/posters/poster-17-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-18.webp", large: "img/posters/poster-18-large.webp", w: 714, h: 1000 },
  { src: "img/posters/poster-19.webp", large: "img/posters/poster-19-large.webp", w: 563, h: 1000 },
];
