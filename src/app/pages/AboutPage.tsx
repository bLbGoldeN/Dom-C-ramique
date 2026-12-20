import { useEffect } from "react";
import { Link } from "react-router";
import { Arrow } from "../components/Icons";
import { useSite } from "../context";
import { SceneAccents } from "../components/WhimsicalScene";
import { TinyAccents } from "../components/TinyAccents";
import { PageIntro } from "../components/PageIntro";

function CeramicSymbol({ kind, className = "" }: { kind: "white" | "black" | "wheel" | "hand" | "spark"; className?: string }) {
  const paths = {
    white: "M9 31 17 17l14-5 16 12 7 17-13 9-22-3ZM17 17l9 16 21-9M26 33l-7 14m7-14 15 17",
    black: "M11 38q-4-20 13-25 16-6 27 13l2 16-14 9-22-3ZM18 39l9-16m5 19 7-23m4 19 3-7",
    wheel: "M17 15q15 6 30 0l-5 23q-10 7-20 0ZM17 15q15-6 30 0M9 43q23-10 46 0-23 11-46 0ZM32 49v8m-12 0h24M6 33l5-3m42 0 5 3",
    hand: "M18 48 9 35q-3-7 3-8l10 10-5-19q-1-6 4-5l8 19-2-24q1-5 5-2l5 26 2-18q2-5 5-1l-1 25 5-8q6-4 6 2L44 50q-12 11-26-2Z",
    spark: "m32 9 5 17 17 6-17 5-5 18-6-18-17-5 17-6ZM50 6v9m-4-4h9M10 49v7m-3-3h7",
  };
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-12 w-12 shrink-0 ${className}`}>
      <path d={paths[kind]} />
    </svg>
  );
}

export function AboutPage() {
  const { language } = useSite();
  const fr = language === "fr";

  useEffect(() => {
    document.title = fr ? "À propos — DOM Céramique" : "About — DOM Céramique";
  }, [fr]);

  const groups = [
    {
      title: fr ? "Les matières" : "Materials",
      subtitle: fr ? "Deux terres, deux caractères." : "Two clays, two characters.",
      items: [
        { kind: "white" as const, title: fr ? "Argile blanche" : "White clay", text: fr ? "Claire et lumineuse, elle met en valeur les courbes et les nuances des émaux." : "Light and luminous, it brings out the curves of each piece and the subtle variations in the glaze." },
        { kind: "black" as const, title: fr ? "Argile noire" : "Black clay", text: fr ? "Profonde et minérale, elle fait ressortir les textures, les décors incisés et le contraste des émaux clairs." : "Deep and mineral, it highlights textures, incised decoration and the contrast of pale glazes." },
      ],
    },
    {
      title: fr ? "Les techniques" : "Techniques",
      subtitle: fr ? "Entre rythme et liberté." : "Between rhythm and freedom.",
      items: [
        { kind: "wheel" as const, title: fr ? "Tournage" : "Wheel throwing", text: fr ? "La terre se centre et s’élève sur le tour. Le tournassage affine ensuite le pied, la courbe et l’équilibre de chaque pièce." : "Clay is centred and lifted on the wheel. Trimming then refines each piece’s foot, curve and balance." },
        { kind: "hand" as const, title: fr ? "Façonnage" : "Hand-building", text: fr ? "Pincé, plaque et assemblage : les mains construisent librement des formes organiques, des contenants et de petites architectures." : "Pinching, slab work and assembly: hands freely build organic forms, vessels and small architectures." },
      ],
    },
  ];

  return (
    <main className="inner-page about-page">
      <PageIntro
        eyebrow={fr ? "Dominique · Céramiste" : "Dominique · Ceramic artist"}
        title={fr ? ["Créer des objets simples,", "vivants et faits pour durer."] : ["Creating simple, living", "objects made to last."]}
        description={fr
          ? "Découvrez le travail de Dominique : des pièces façonnées à la main à Montréal, entre tournage, façonnage libre et recherche sur les matières."
          : "Get to know Dominique’s practice: ceramics made by hand in Montréal through wheel throwing, hand-building, and experimentation with clay."}
        scene="cats"
        color="#263b32"
      />
      <section className="about-story shop-surface section-padding relative py-16! lg:py-20!">
        <p className="story-lead max-w-[980px]! text-[clamp(1.8rem,2.8vw,3rem)]! leading-[1.18]!">
          {fr
            ? "Dans son atelier montréalais, Dominique façonne des céramiques qui trouvent leur place dans les gestes du quotidien, du premier café aux repas partagés."
            : "In her Montréal studio, Dominique makes ceramics for everyday rituals, from the first coffee of the day to meals shared around a table."}
        </p>
        <div className="mt-10 grid min-w-0 gap-8 md:grid-cols-[0.6fr_1fr_1fr] lg:gap-12">
          <div className="flex items-center justify-start gap-7 text-[#e8dba6] md:flex-col md:items-start md:justify-around">
            <CeramicSymbol kind="spark" className="h-7! w-7! md:ml-16" />
            <CeramicSymbol kind="wheel" className="h-14! w-14!" />
            <CeramicSymbol kind="white" className="h-9! w-9! md:ml-28" />
          </div>
          <p className="text-sm leading-8">
            {fr
              ? "Sa pratique est née d’une curiosité pour les objets du quotidien : ceux que l’on prend en main sans y penser, qui portent les traces des repas, des saisons et des habitudes. Elle apprend d’abord par le façonnage, puis développe une pratique du tournage qui conserve la souplesse et l’irrégularité du geste."
              : "Her practice grew from a curiosity for everyday objects: those we pick up without thinking, which carry the traces of meals, seasons, and habits. She began with hand-building before developing a wheel practice that preserves the gesture’s flexibility and irregularity."}
          </p>
          <p className="text-sm leading-8">
            {fr
              ? "Dans son propre atelier, Dominique travaille en petites quantités. Elle travaille exclusivement avec des argiles blanche et noire, accompagnées d’émaux sobres qui laissent la matière visible. Chaque collection est une recherche, et chaque objet demeure unique."
              : "In her studio, Dominique works in small batches using only white and black clay, paired with understated glazes that let the material show through. Each collection is an experiment, and every object remains unique."}
          </p>
        </div>
      </section>
      <section className="section-padding relative bg-[#263229] py-16 lg:py-20">
        <SceneAccents sparse className="bottom-auto! h-16 md:left-[60%]!" />
        <p className="mb-5 text-xs uppercase tracking-[0.16em]">{fr ? "Approche et matières" : "Approach and materials"}</p>
        <h2 className="max-w-2xl font-['Newsreader'] text-4xl leading-none tracking-tight md:text-5xl">{fr ? "Laisser une place à l’inattendu." : "Making room for the unexpected."}</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {groups.map((group) => (
            <section key={group.title} className="min-w-0 border-t border-linen/30 pt-6">
              <h3 className="font-['Newsreader'] text-3xl">{group.title}</h3>
              <p className="mt-2 text-sm leading-6">{group.subtitle}</p>
              <div className="mt-8 space-y-8">
                {group.items.map((item) => (
                  <article key={item.kind} className="flex items-start gap-5">
                    <CeramicSymbol kind={item.kind} className="text-[#e8dba6]" />
                    <div className="min-w-0">
                      <h4 className="mb-2 font-['Newsreader'] text-2xl">{item.title}</h4>
                      <p className="max-w-md text-sm leading-7">{item.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <section className="about-cta section-padding relative py-20! lg:py-28! [&>[data-section-scatter]]:text-[#f1e4b6] [&>[data-section-scatter]]:opacity-80">
        <TinyAccents />
        <p className="eyebrow">{fr ? "Visiter le travail" : "Explore the work"}</p>
        <h2 className="text-[clamp(1.75rem,4vw,40px)]!">
          {fr
            ? "Chaque pièce commence ici, puis poursuit sa vie ailleurs."
            : "Every piece begins here, then continues its life elsewhere."}
        </h2>
        <Link className="button button-light" to="/catalogue">
          {fr ? "Visiter la boutique" : "Visit the shop"}
          <Arrow />
        </Link>
      </section>
    </main>
  );
}
