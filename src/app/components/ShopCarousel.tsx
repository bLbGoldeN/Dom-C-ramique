import { useEffect, useState } from "react";

const photos = [
  { src: "/images/clay-table.webp", fr: "Bols en argile claire sur une table de travail", en: "Pale clay bowls on a worktable", captionFr: "Série 26-A · Études de formes", captionEn: "Series 26-A · Studies in form" },
  { src: "/images/grey-series.webp", fr: "Céramiques en grès noir sur une tablette", en: "Black stoneware ceramics on a shelf", captionFr: "Grès noir · avant cuisson", captionEn: "Black stoneware · before firing" },
];

export function ShopCarousel({ fr }: { fr: boolean }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const photo = photos[index];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % photos.length), 20000);
    return () => window.clearTimeout(timer);
  }, [playing, hovered, index]);

  function move(delta: number) {
    setPlaying(false);
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }

  const control = "inline-flex min-h-11 min-w-11 items-center justify-center border border-linen/40 px-3 text-sm hover:bg-linen/10 focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <div role="region" aria-label={fr ? "Photos de la boutique" : "Shop photos"} className="relative col-span-full min-w-0" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <figure aria-live={playing ? "off" : "polite"}>
        <div className="grid h-[clamp(220px,36vw,460px)] place-items-center overflow-hidden bg-[#263229]">
          {failed.includes(photo.src) ? <p className="p-4 text-sm">{fr ? "Photo indisponible" : "Photo unavailable"}</p> : (
            <img key={photo.src} src={photo.src} alt={fr ? photo.fr : photo.en} className="size-full min-h-0 object-cover" onError={() => setFailed((current) => [...current, photo.src])} />
          )}
        </div>
        <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 text-sm">
          <span>{fr ? photo.captionFr : photo.captionEn}</span>
          <span>{index + 1} / {photos.length}</span>
        </figcaption>
      </figure>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={control} onClick={() => setPlaying(!playing)}>
          {playing ? (fr ? "Pause" : "Pause") : (fr ? "Lecture" : "Play")}
        </button>
        <button type="button" className={control} aria-label={fr ? "Photo précédente" : "Previous photo"} onClick={() => move(-1)}><span aria-hidden="true">←</span></button>
        <button type="button" className={control} aria-label={fr ? "Photo suivante" : "Next photo"} onClick={() => move(1)}><span aria-hidden="true">→</span></button>
      </div>
    </div>
  );
}
