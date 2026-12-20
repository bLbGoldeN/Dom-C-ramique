import { useEffect, useState } from "react";
import { useSite } from "../context";
import { portfolioPieces } from "../data";
import { PageIntro } from "../components/PageIntro";

function ArchivePiece({ piece }: { piece: (typeof portfolioPieces)[number] }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className={`art-${piece.ratio} min-w-0`}>
      <div className="art-image">
        {failed ? (
          <svg viewBox="0 0 300 300" role="img" aria-label={piece.title} className="h-full w-full">
            <rect width="300" height="300" fill="#aaa395" />
            <path d="M90 100h120l-15 110q-45 25-90 0Z" fill="#ded6c8" />
            <ellipse cx="150" cy="100" rx="60" ry="15" fill="#55493f" />
          </svg>
        ) : (
          <img
            alt={piece.title}
            src={piece.image}
            loading="lazy"
            onError={() => setFailed(true)}
            style={{ objectPosition: piece.position }}
          />
        )}
      </div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-4">
        <h3 className="font-['Newsreader'] text-2xl">{piece.title}</h3>
        <p className="text-xs tracking-wider">{piece.id} · {piece.year}</p>
      </div>
    </article>
  );
}

export function PortfolioPage() {
  const { language } = useSite();
  const [year, setYear] = useState("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const fr = language === "fr";
  const years = [...new Set(portfolioPieces.map((piece) => piece.year))]
    .sort((a, b) => newestFirst ? Number(b) - Number(a) : Number(a) - Number(b));
  const visibleYears = year === "all" ? years : years.filter((value) => value === year);
  const buttonClass = "min-h-11 shrink-0 whitespace-nowrap border border-linen/40 px-4 py-3 text-sm focus-visible:ring-2 focus-visible:ring-linen focus-visible:outline-none";

  useEffect(() => {
    document.title = "Portfolio — DOM Céramique";
  }, []);

  return (
    <main className="inner-page portfolio-page">
      <PageIntro
        eyebrow={fr ? "Archives · Pièces choisies" : "Archive · Selected work"}
        title={fr ? ["Collections et pièces", "antérieures"] : ["Previous collections", "and pieces"]}
        description={fr
          ? "Explorez les formes, les couleurs et les textures des collections passées. Si une pièce vous inspire, demandez à Dominique si elle peut en façonner une nouvelle version."
          : "Explore the shapes, colours, and textures of past collections. If a piece inspires you, ask Dominique whether she can make a new version for you."}
        scene="ladder" color="#484541"
      />
      <section className="portfolio-gallery shop-surface section-padding">
        <div className="sticky top-[var(--header-height)] z-30 mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-linen/25 bg-ink py-4">
          <div className="flex min-w-0 gap-2 overflow-x-auto" aria-label={fr ? "Filtrer par année" : "Filter by year"}>
            {["all", ...[...years].sort((a, b) => Number(b) - Number(a))].map((value) => (
              <button
                className={`${buttonClass} ${year === value ? "bg-linen text-ink" : "hover:bg-linen/10"}`}
                aria-pressed={year === value}
                key={value}
                onClick={() => setYear(value)}
              >
                {value === "all" ? (fr ? "Toutes les années" : "All years") : value}
              </button>
            ))}
          </div>
          <button
            className={`${buttonClass} flex items-center gap-3 hover:bg-linen/10`}
            aria-pressed={newestFirst}
            onClick={() => setNewestFirst((value) => !value)}
          >
            <span aria-hidden="true">{newestFirst ? "↓" : "↑"}</span>
            {newestFirst
              ? (fr ? "Plus récentes d’abord" : "Newest first")
              : (fr ? "Plus anciennes d’abord" : "Oldest first")}
          </button>
        </div>
        <div>
          <div className="min-w-0 space-y-20 md:space-y-28">
            {visibleYears.map((value) => {
              const pieces = portfolioPieces.filter((piece) => piece.year === value);
              return (
                <section id={`annee-${value}`} key={value} aria-labelledby={`heading-${value}`} className="scroll-mt-8">
                  <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-linen/25 pb-4">
                    <h2 id={`heading-${value}`} className="font-['Newsreader'] text-5xl md:text-6xl">{value}</h2>
                    <p className="text-sm">{pieces.length} {fr ? (pieces.length > 1 ? "pièces" : "pièce") : (pieces.length > 1 ? "pieces" : "piece")}</p>
                  </div>
                  <div className="grid min-w-0 grid-cols-1 items-start gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
                    {pieces.map((piece) => <ArchivePiece key={piece.id} piece={piece} />)}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
