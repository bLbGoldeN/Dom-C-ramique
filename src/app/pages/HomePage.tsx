import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { useSite } from "../context";
import { Arrow } from "../components/Icons";
import { HeroSection } from "../components/HeroSection";
import { SceneAccents } from "../components/WhimsicalScene";
import { ShapeGuide } from "../components/ShapeGuide";
import { MugTree } from "../components/MugTree";
import { ShopCarousel } from "../components/ShopCarousel";
import { TinyAccents } from "../components/TinyAccents";
import { useAccentDrift } from "../components/useAccentDrift";

const gaspardPortrait = new URL("../assets/gaspard-studio-close.webp", import.meta.url).href;

const accentPaths = [
  "M8 1q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z",
  "M8 5C3-1-3 7 8 14 19 7 13-1 8 5Z",
  "M5 5h.1M11 11h.1",
  "M8 3v10M3 8h10",
  "M4 12q5-2 8-8",
];

type Accent = { x: number; y: number; size: number; angle: number; motif: number };

function HeroAccents({ language }: { language: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const drift = useAccentDrift<HTMLDivElement>();
  const attachLayer = useCallback((node: HTMLDivElement | null) => {
    layer.current = node;
    const cleanup = drift(node);
    return () => {
      cleanup?.();
      layer.current = null;
    };
  }, [drift]);
  const [marks, setMarks] = useState<Accent[]>([]);

  useEffect(() => {
    const hero = layer.current?.parentElement;
    if (!hero) return;
    const blockers = Array.from(hero.querySelectorAll("[data-accent-avoid]"));
    let frame: number;
    function measure() {
      if (!hero || !layer.current) return;
      const area = layer.current.getBoundingClientRect();
      if (area.width < 64 || area.height < 64) return setMarks([]);
      const boxes = blockers.flatMap((element) => {
        let rects: DOMRect[];
        if (element.hasAttribute("data-accent-lines")) {
          const range = document.createRange();
          range.selectNodeContents(element);
          rects = Array.from(range.getClientRects());
        } else {
          rects = [element.getBoundingClientRect()];
        }
        return rects.filter((r) => r.width && r.height).map((r) => ({
          left: r.left - area.left, right: r.right - area.left,
          top: r.top - area.top, bottom: r.bottom - area.top,
        }));
      });
      // Seeded candidates keep the scatter repeatable at the same dimensions.
      let seed = 42731;
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      };
      const gutter = Math.min(36, Math.max(18, area.width * 0.035));
      const spacing = area.width < 600 ? 34 : 51;
      const candidates: { mark: Accent; clearance: number; jitter: number }[] = [];
      for (let i = 0; i < 1100; i++) {
        const x = gutter + random() * (area.width - 2 * gutter);
        const y = 20 + random() * (area.height - 40);
        const size = 8 + random() * 7;
        const clearance = Math.min(...boxes.map((b) => Math.hypot(
          Math.max(b.left - x, x - b.right, 0),
          Math.max(b.top - y, y - b.bottom, 0),
        )));
        const mark = { x, y, size, angle: random() * 34 - 17, motif: Math.floor(random() * accentPaths.length) };
        const jitter = 0.88 + random() * 0.24;
        if (clearance >= (area.width < 600 ? 18 : 46) + size) candidates.push({ mark, clearance, jitter });
      }
      const next: Accent[] = [];
      const openArea = area.width * area.height * candidates.length / 1100;
      const target = Math.min(52, Math.round(openArea / (area.width < 600 ? 10500 : 24500)));
      const distances = candidates.map(() => Infinity);
      while (next.length < target) {
        let best = -1;
        let bestScore = 0;
        candidates.forEach(({ clearance, jitter }, i) => {
          if (distances[i] < spacing) return;
          const score = Math.min(distances[i], clearance * 1.3, 230) * jitter;
          if (score > bestScore) {
            best = i;
            bestScore = score;
          }
        });
        if (best < 0) break;
        const mark = candidates[best].mark;
        next.push(mark);
        candidates.forEach(({ mark: other }, i) => {
          distances[i] = Math.min(distances[i], Math.hypot(other.x - mark.x, other.y - mark.y));
        });
      }
      setMarks(next);
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    [hero, ...blockers].forEach((element) => observer.observe(element));
    if (layer.current) observer.observe(layer.current);
    document.fonts.addEventListener("loadingdone", schedule);
    schedule();
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", schedule);
      cancelAnimationFrame(frame);
    };
  }, [language]);

  return (
    <div ref={attachLayer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-[#e8dba6]/65">
      {marks.map(({ x, y, size, angle, motif }) => (
        <svg key={x} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="absolute" style={{ left: x, top: y, width: size, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
          <path d={accentPaths[motif]} />
        </svg>
      ))}
    </div>
  );
}

function StudioCat({ name, role, description, photo, alt, position, layout, fallback }: {
  name: string;
  role: string;
  description: string;
  photo: string;
  alt: string;
  position: string;
  layout: "landscape" | "portrait";
  fallback: string;
}) {
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const portrait = layout === "portrait";
  return (
    <figure className={`group relative z-10 min-w-0 ${portrait ? "ml-auto w-[86%] sm:ml-0 sm:mt-24 sm:w-full lg:mt-28" : "mr-auto w-[91%] sm:mr-0 sm:w-full"}`}>
      <div className={`bg-[#ded4bf] p-2 pb-3 shadow-[0_14px_28px_#0005] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:translate-y-[-4px] motion-safe:group-hover:rotate-0 ${portrait ? "rotate-[3deg]" : "-rotate-[3deg]"}`}>
        <div className={`overflow-hidden bg-[#263229] ${portrait ? "aspect-[8/9]" : "aspect-[5/4]"}`}>
          {failedPhoto === photo ? (
            <div className="grid h-full place-content-center px-4 text-center text-sm">{fallback}</div>
          ) : (
            <img alt={alt} src={photo} loading="lazy" onError={() => setFailedPhoto(photo)} className="h-full w-full object-cover" style={{ objectPosition: position }} />
          )}
        </div>
      </div>
      <figcaption className="mt-6 border-l border-[#c29879] pl-4">
        <h3 className="font-['Newsreader'] text-3xl">{name}</h3>
        <p className="mt-1 text-sm font-medium text-[#e8dba6]">{role}</p>
        <p className="mt-2 text-sm leading-6">{description}</p>
      </figcaption>
    </figure>
  );
}

export function HomePage() {
  const { language } = useSite();
  const location = useLocation();
  const fr = language === "fr";
  const studioCats = [
    {
      name: "Marguerite",
      role: fr ? "Responsable du contrôle qualité" : "Head of quality control",
      description: fr ? "Sous l’établi, elle a une vue imprenable sur les allées et venues. Côté contrôle qualité, elle vérifie surtout qu’on n’oublie pas la pause." : "From under the workbench, she has an excellent view of everyone coming and going. Her most important quality check? Making sure nobody skips a break.",
      photo: "/images/marguerite-portrait.webp",
      alt: fr ? "Marguerite sous l’établi de l’atelier" : "Marguerite under the studio workbench",
      position: "46% center",
      layout: "landscape",
    },
    {
      name: "Gaspard",
      role: fr ? "Assistant créatif officiel" : "Official Creative Assistant",
      description: fr ? "Quand Dominique sort ses pinceaux, Gaspard s’installe sur ses genoux. Il suit le travail de près, sans jamais avoir à lever la patte." : "When Dominique gets out her brushes, Gaspard settles into her lap. He likes to keep a close eye on the work without actually lifting a paw.",
      photo: gaspardPortrait,
      alt: fr ? "Gaspard sur les genoux de Dominique pendant qu’elle peint une pièce en céramique" : "Gaspard on Dominique’s lap as she paints a ceramic piece",
      position: "center",
      layout: "portrait",
    },
  ] as const;

  useEffect(() => {
    document.title = fr
      ? "DOM Céramique — Céramique contemporaine"
      : "DOM Céramique — Contemporary ceramics";
  }, [fr]);

  useEffect(() => {
    if (location.hash)
      requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
  }, [location.hash]);

  return (
    <main id="top" className="inner-page">
      <HeroSection className="gap-6 bg-[#202820] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8">
        <HeroAccents language={language} />
        <div className="relative min-w-0">
          <p data-accent-avoid data-accent-lines className="mb-6 text-sm tracking-[0.16em] uppercase">{fr ? "Atelier de poterie · Montréal" : "Pottery studio · Montréal"}</p>
          <h1 data-accent-avoid className="flex items-center gap-4 font-['Newsreader'] font-light tracking-[-0.055em] text-[#eee6c8] lg:gap-6">
            <img src="/dom-logo.svg" alt="" width="600" height="600" className="size-[clamp(3rem,5vw,4.5rem)] shrink-0 bg-[#eee6c8] p-1" />
            <span className="@container flex h-[clamp(3rem,5vw,4.5rem)] min-w-0 flex-1 items-center whitespace-nowrap">
              <span className="translate-y-[0.08em] text-[min(clamp(3rem,5vw,4.5rem),15cqi)] leading-none">DOM Céramique</span>
            </span>
          </h1>
          <p data-accent-avoid data-accent-lines className="mt-6 max-w-sm text-[15px] leading-7">
            {fr
              ? "Dominique façonne à la main des pièces uniques et de petites séries en grès. Explorez la boutique, le portfolio et les gestes derrière chaque forme."
              : "Dominique makes one-of-a-kind and small-batch stoneware by hand. Explore the shop, the portfolio, and the techniques behind each shape."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link data-accent-avoid className="button button-light text-sm!" to="/catalogue">
              {fr ? "Visiter la boutique" : "Visit the shop"}
              <Arrow />
            </Link>
            <Link data-accent-avoid className="inline-flex min-h-11 items-center gap-3 text-sm underline underline-offset-4" to="/portfolio">
              {fr ? "Voir le portfolio" : "View the portfolio"}
              <Arrow />
            </Link>
          </div>
        </div>
        <div data-accent-avoid className="relative mx-auto w-full max-w-[19rem] min-w-0 md:max-w-[600px]">
          <MugTree fr={fr} />
        </div>
      </HeroSection>

      <section className="collection-intro shop-surface section-padding gap-y-8! py-12! lg:py-18!">
        <SceneAccents layout="collection" />
        <div className="section-heading">
          <p className="eyebrow">{fr ? "Boutique" : "Shop"}</p>
          <h2 className="text-[clamp(2.5rem,4vw,4.5rem)]!">{fr ? "Des formes pour tous les jours." : "Forms for everyday life."}</h2>
        </div>
        <div className="collection-copy">
          <p className="mb-0!">
            {fr
              ? "Argile noire, engobes clairs et lignes végétales. Chaque pièce porte les traces du geste et du temps."
              : "Black clay, pale slips and botanical lines. Every piece carries the trace of the hand and of time."}
          </p>
        </div>
        <ShopCarousel fr={fr} />
        <div className="relative col-span-full flex justify-end">
          <Link className="button button-light" to="/catalogue">
            {fr ? "Visiter la boutique" : "Visit the shop"}
            <Arrow />
          </Link>
        </div>
      </section>

      <ShapeGuide fr={fr} />

      <section className="artist-intro section-padding relative scroll-mt-[var(--header-height)]" id="atelier">
        <SceneAccents sparse dark className="bottom-auto! h-20 md:left-[60%]!" />
        <div className="artist-intro-image">
          <img
            alt="Dominique travaillant dans son atelier de céramique"
            src="/images/process-detail.webp"
          />
        </div>
        <div className="artist-intro-copy">
          <p className="eyebrow">{fr ? "À propos de l’artiste" : "About the artist"}</p>
          <h2>
            {fr
              ? "Dominique façonne des objets à vivre."
              : "Dominique shapes objects made for living."}
          </h2>
          <p>
            {fr
              ? "Dans son atelier montréalais, Dominique explore ce qu’un objet du quotidien peut apporter à un repas, à une table ou à un rituel. Son travail réunit formes utiles, gestes spontanés et surfaces qui invitent au toucher."
              : "In her Montréal studio, Dominique explores what an everyday object can bring to a meal, a table, or a daily ritual. Her work brings together useful forms, spontaneous gestures, and surfaces that invite touch."}
          </p>
          <Link className="text-link" to="/a-propos">
            {fr ? "Rencontrer Dominique" : "Meet Dominique"}
            <Arrow />
          </Link>
        </div>
      </section>

      <section aria-labelledby="studio-life-title" className="section-padding relative isolate grid items-start gap-12 overflow-hidden bg-ink py-16 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-[clamp(3rem,6vw,7rem)] lg:py-24">
        <TinyAccents />
        <div className="studio-copy relative z-10 lg:pt-6">
          <p className="eyebrow">{fr ? "La vie à l’atelier" : "Studio life"}</p>
          <h2 id="studio-life-title">{fr ? "De l’argile et quatre pattes. Enfin, huit." : "Clay and four paws. Make that eight."}</h2>
          <p>
            {fr
              ? "À l’atelier, il y a le temps de l’argile et celui des chats. Une tasse sèche, une autre attend son décor, et pendant ce temps, Marguerite et Gaspard ont leurs propres priorités : trouver la meilleure place pour observer le travail, puis décider que c’est l’heure de la sieste."
              : "There’s clay time and then there’s cat time. One mug is drying, another is waiting to be painted, and meanwhile Marguerite and Gaspard have their own priorities: find the best spot to watch the work, then decide it’s time for a nap."}
          </p>
          <p className="mt-4">
            {fr
              ? "Ils ne touchent pas à l’argile. Leur spécialité, c’est de rappeler qu’entre deux pièces, il y a toujours le temps de faire une pause."
              : "Neither gets their paws in the clay. Their real contribution is the reminder that there’s always time for a pause between pieces."}
          </p>
        </div>
        <div className="grid min-w-0 items-start gap-x-8 gap-y-12 px-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-x-10">
          {studioCats.map((cat) => (
            <StudioCat key={cat.name} {...cat} fallback={fr ? "Photo non disponible" : "Photo unavailable"} />
          ))}
        </div>
      </section>

      <section className="newsletter section-padding">
        <div>
          <TinyAccents />
          <p className="eyebrow">{fr ? "Portfolio" : "Portfolio"}</p>
          <h2>{fr ? "Le travail au fil des années." : "The work over the years."}</h2>
        </div>
        <div>
          <p>
            {fr
              ? "Le portfolio rassemble des pièces choisies qui témoignent de l’évolution du travail de Dominique. Une forme dans les archives vous donne une idée? Écrivez-lui pour parler d’une pièce sur mesure."
              : "The portfolio brings together selected pieces that trace the evolution of Dominique’s work. If a piece in the archive sparks an idea, get in touch to discuss a commission."}
          </p>
          <Link className="button button-dark mt-6 text-sm!" to="/portfolio">
            {fr ? "Explorer le portfolio" : "Explore the portfolio"}
            <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
