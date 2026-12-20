import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { useSite } from "../context";
import { products } from "../data";
import { PageIntro } from "../components/PageIntro";

export function CataloguePage() {
  const { language } = useSite();
  const [filter, setFilter] = useState("all");
  const [stuck, setStuck] = useState(false);
  const toolbar = useRef<HTMLDivElement>(null);
  const normalPosition = useRef<HTMLDivElement>(null);
  const fr = language === "fr";
  const visible = filter === "all" ? products : products.filter((item) => item.type === filter);

  useEffect(() => {
    document.title = fr ? "Boutique — DOM Céramique" : "Shop — DOM Céramique";
  }, [fr]);

  useEffect(() => {
    const bar = toolbar.current;
    const marker = normalPosition.current;
    if (!bar || !marker) return;
    let frame = 0;
    const update = () => {
      const top = parseFloat(getComputedStyle(bar).top);
      setStuck(marker.getBoundingClientRect().top < top && Math.abs(bar.getBoundingClientRect().top - top) < 1);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(bar);
    const page = bar.closest("main");
    if (page) observer.observe(page);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="inner-page [&_.filter-group_button:not(.active):not(:hover)]:bg-ink!">
      <PageIntro
        eyebrow={fr ? "Boutique de l’atelier" : "Studio shop"}
        title={fr ? "Boutique en ligne" : "Online store"}
        note={
          <Link className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 md:items-end md:pb-0.5" to="/contact">
            {fr ? "Une pièce sur mesure ? Contactez Dominique." : "Looking for a custom piece? Contact Dominique."}
          </Link>
        }
        description={fr
          ? "Pièces uniques et petites séries façonnées dans l’atelier de Dominique. Chaque objet est photographié et inventorié individuellement."
          : "One-of-a-kind pieces and small batches made in Dominique’s studio. Each piece is photographed and listed individually."}
        scene="meditation" color="#554a34"
      />

      <section className="catalogue-body shop-surface section-padding">
        <div ref={normalPosition} aria-hidden="true" className="h-0" />
        <div ref={toolbar} className={`catalogue-toolbar sticky top-[var(--header-height)] z-30 flex-wrap gap-3 py-4 ${stuck ? "bg-ink! shadow-md" : "bg-transparent!"}`}>
          <div className="filter-group min-w-0 flex-wrap" aria-label={fr ? "Filtrer les pièces" : "Filter pieces"}>
            {[
              ["all", fr ? "Tout" : "All"],
              ["unique", fr ? "Pièces uniques" : "One of a kind"],
              ["batch", fr ? "Petites séries" : "Small batches"],
            ].map(([value, label]) => (
              <button
                className={`min-h-11 text-sm! ${filter === value ? "active" : ""}`}
                aria-pressed={filter === value}
                key={value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <p>
            {visible.length} {fr ? "pièces" : "pieces"}
          </p>
        </div>
        <div className="catalogue-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} allowRemove />
          ))}
        </div>
        <div className="catalogue-note">
          <span>DOM Céramique · Montréal</span>
          <p>
            {fr
              ? "Toutes les pièces sont prêtes à être expédiées au Canada ou récupérées gratuitement à l’atelier."
              : "All pieces are ready to ship within Canada or be picked up at the studio free of charge."}
          </p>
        </div>
      </section>
    </main>
  );
}
