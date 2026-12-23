import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ProductCard } from "../components/ProductCard";
import { useSite } from "../context";
import { products } from "../data";
import { PageIntro } from "../components/PageIntro";
import { shapes } from "../shapes";

const sortOptions = [
  ["featured", "En vedette", "Featured"],
  ["newest", "Plus récentes", "Newest"],
  ["price-asc", "Prix croissant", "Price: low to high"],
  ["price-desc", "Prix décroissant", "Price: high to low"],
  ["name", "Nom : A à Z", "Name: A to Z"],
] as const;

export function CataloguePage() {
  const { language, selectedShape, setSelectedShape } = useSite();
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("featured");
  const [stuck, setStuck] = useState(false);
  const toolbar = useRef<HTMLDivElement>(null);
  const normalPosition = useRef<HTMLDivElement>(null);
  const fr = language === "fr";
  const visible = products.filter((item) => (type === "all" || item.type === type) && (!selectedShape || item.shape === selectedShape));
  if (sort === "price-asc") visible.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") visible.sort((a, b) => b.price - a.price);
  if (sort === "newest") visible.sort((a, b) => b.id.localeCompare(a.id));
  if (sort === "name") visible.sort((a, b) => (fr ? a.name : a.nameEn).localeCompare(fr ? b.name : b.nameEn, fr ? "fr-CA" : "en-CA"));
  const selectClass = "min-h-11 w-full min-w-0 border border-linen/40 bg-ink px-2 text-sm text-linen focus-visible:ring-2 focus-visible:ring-linen sm:px-3";
  const clearFilters = () => { setType("all"); setSelectedShape(null); };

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
    <main className="inner-page">
      <PageIntro
        eyebrow={fr ? "Boutique de l’atelier" : "Studio shop"}
        title={fr ? "Boutique en ligne" : "Online store"}
        note={
          <Link className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 md:items-end md:pb-0.5" to="/contact">
            {fr ? "Une pièce sur mesure ? Contactez Dominique." : "Looking for a custom piece? Contact Dominique."}
          </Link>
        }
        description={fr
          ? "Explorez les pièces uniques et les petites séries de Dominique. Les pièces marquées « Démo » sont des exemples illustrés, non offertes à la vente."
          : "Explore Dominique’s one-of-a-kind pieces and small batches. Pieces marked “Demo” are illustrated samples, not for sale."}
        scene="meditation" color="#554a34"
      />

      <section className="catalogue-body shop-surface section-padding">
        <div ref={normalPosition} aria-hidden="true" className="h-0" />
        <div ref={toolbar} className={`catalogue-toolbar sticky top-[var(--header-height)] z-30 flex-wrap gap-3 py-4 ${stuck ? "bg-ink! shadow-md" : "bg-transparent!"}`}>
          <div className="grid w-full min-w-0 grid-cols-2 gap-3 md:w-auto md:flex-1 md:grid-cols-[repeat(3,minmax(0,1fr))] lg:max-w-3xl">
            <label className="grid min-w-0 gap-1 text-sm">
              Type
              <select className={selectClass} value={type} onChange={(event) => setType(event.target.value)}>
                <option value="all">{fr ? "Tous les types" : "All types"}</option>
                <option value="unique">{fr ? "Pièce unique" : "One of a kind"}</option>
                <option value="batch">{fr ? "Petite série" : "Small batch"}</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-1 text-sm">
              {fr ? "Forme" : "Shape"}
              <select className={selectClass} value={selectedShape ?? ""} onChange={(event) => setSelectedShape(shapes.find((shape) => shape.id === event.target.value)?.id ?? null)}>
                <option value="">{fr ? "Toutes les formes" : "All shapes"}</option>
                {shapes.map(({ id, name }) => <option key={id} value={id}>{name[fr ? 0 : 1]}</option>)}
              </select>
            </label>
            <label className="col-span-2 grid min-w-0 gap-1 text-sm md:col-span-1">
              {fr ? "Trier par" : "Sort by"}
              <select className={selectClass} value={sort} onChange={(event) => setSort(event.target.value)}>
                {sortOptions.map(([id, labelFr, labelEn]) => <option key={id} value={id}>{fr ? labelFr : labelEn}</option>)}
              </select>
            </label>
          </div>
          <p role="status">
            {visible.length} {visible.length === 1 ? (fr ? "pièce" : "piece") : (fr ? "pièces" : "pieces")}
          </p>
        </div>
        {visible.length ? <div className="catalogue-grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} allowRemove />
          ))}
        </div> : (
          <div className="grid justify-items-start gap-3 border border-linen/25 p-6">
            <p>{fr ? "Aucune pièce ne correspond à ces filtres." : "No pieces match these filters."}</p>
            <button type="button" className="min-h-11 text-sm underline underline-offset-4" onClick={clearFilters}>{fr ? "Effacer les filtres" : "Clear filters"}</button>
          </div>
        )}
        <div className="catalogue-note">
          <span>DOM Céramique · Montréal</span>
          <p>
            {fr
              ? "Les pièces marquées « Démo » sont des exemples fictifs, non offertes à la vente. Pour les pièces en vente, la livraison est offerte au Canada et la cueillette à l’atelier est gratuite. Le paiement est sécurisé par Stripe."
              : "Pieces marked “Demo” are fictional examples, not for sale. For pieces offered for sale, shipping is available within Canada and studio pickup is free. Payment is securely handled by Stripe."}
          </p>
        </div>
      </section>
    </main>
  );
}
