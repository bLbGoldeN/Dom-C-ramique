import { useState } from "react";

const shapes = [
  { name: ["Petite tasse", "Small mug"], method: ["Anse étirée", "Pulled handle"], note: ["Étirer l’anse à la main, puis l’attacher lorsque la tasse et l’anse ont une fermeté comparable. Le raccord sèche ainsi plus uniformément.", "Pull the handle by hand, then attach it when the mug and handle are similarly firm so the join dries more evenly."], path: "M110 95q70-24 140 0-70 26-140 0Zm0 0 10 79q60 29 119 0l11-79m-3 21c66-25 63 60-6 45m4-35c42-17 38 37-3 26m-107 19q46 15 90 0" },
  { name: ["Grande tasse", "Large mug"], method: ["Parois régulières", "Even walls"], note: ["Monter les parois par passes successives et garder un fond assez épais pour tournasser le pied sans l’amincir à l’excès.", "Lift the walls in several passes and leave enough clay at the base to trim a foot without thinning it too much."], path: "M103 58q68-24 137 0-69 29-137 0Zm0 0 12 127q59 25 113 0l12-127m-4 29c70-24 72 74-7 75m6-63c47-18 48 51-5 52m-101 20q40 14 84 0" },
  { name: ["Petit bol", "Small bowl"], method: ["Pincé", "Pinching"], note: ["Creuser une boule d’argile avec le pouce, puis tourner la pièce entre les doigts pour affiner la paroi sans perdre son contour vivant.", "Press a thumb into a ball of clay, then rotate it between your fingers to thin the wall while keeping its lively contour."], path: "M110 119c5-24 144-25 151-2 6 29-155 29-151 2Zm0 0c9 43 31 64 73 66 38-1 65-23 78-68m-101 67-4 8q27 7 54-1l-5-8m-80-59q53 14 120-2" },
  { name: ["Bol moyen", "Medium bowl"], method: ["Courbe à l’estèque", "Shaping with a rib"], note: ["Passer une estèque souple de l’intérieur du fond vers le bord pour obtenir une courbe continue, sans angle où la cuillère accroche.", "Sweep a flexible rib from the inside base to the rim to make one continuous curve a spoon can follow."], path: "M82 99q103-32 201 0-100 34-201 0Zm0 0q20 81 99 91 77-9 102-91m-124 87-4 11q26 6 51 0l-4-11m-103-83q83-20 166-1" },
  { name: ["Grand bol", "Large bowl"], method: ["Pied tournassé", "Trimmed foot"], note: ["Retourner le bol raffermi sur le tour pour retirer l’excès d’argile sous la base. Un pied bien proportionné allège la pièce et la stabilise.", "Turn the firm bowl upside down on the wheel and trim excess clay from the base. A well-proportioned foot lightens the bowl and steadies it."], path: "M66 78q114-38 227 0-113 39-227 0Zm0 0c17 68 54 104 112 111 57-6 97-40 115-111m-145 105-2 14q32 11 66 0l-3-14m-126-101q97-24 193 0" },
  { name: ["Saladier", "Salad bowl"], method: ["Ouverture progressive", "Opening the rim"], note: ["Évaser le bord peu à peu en soutenant la paroi de l’autre main. Une lèvre légèrement arrondie garde le bord confortable en main.", "Flare the rim gradually while supporting the wall with your other hand. A gently rounded lip makes the rim comfortable to hold."], path: "M40 100c0-35 280-35 280 0s-280 36-280 0Zm0 0c24 48 64 78 140 82 75-4 117-33 140-82m-174 77-3 11q37 10 74 0l-4-11M52 100c17-24 239-24 256 0" },
  { name: ["Salière", "Salt shaker"], method: ["Perçage à consistance cuir", "Piercing at leather-hard"], note: ["Percer les petits trous lorsque l’argile est encore assez souple pour être travaillée, mais assez ferme pour ne pas se déformer.", "Pierce the small holes once the clay is still soft enough to work but firm enough to hold its shape."], path: "M128 175v-56c0-39 20-65 52-65 31 0 52 25 52 65v56q-51 22-104 0Zm0-18q51 18 104 0m-85-60q32 13 64 0M170 71h.1m14-2h.1m-7 12h.1m16-2h.1" },
];

export function ShapeGuide({ fr }: { fr: boolean }) {
  const [index, setIndex] = useState(0);
  const direction = fr ? 0 : 1;
  const shape = shapes[index];
  const move = (delta: number) => setIndex((current) => (current + delta + shapes.length) % shapes.length);
  return (
    <section className="section-padding bg-[#263229] py-16 lg:py-24" aria-labelledby="shape-guide">
      <p className="text-sm font-medium uppercase tracking-widest">{fr ? "Carnet de formes" : "Shape notebook"}</p>
      <h2 id="shape-guide" className="mt-4 font-['Newsreader'] text-5xl leading-none md:text-6xl">{fr ? "Le geste derrière la forme." : "The gesture behind the shape."}</h2>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={fr ? "Choisir une forme" : "Choose a shape"}>
        {shapes.map((entry, i) => (
          <button key={entry.name[1]} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`min-h-11 border border-linen/40 px-3 text-sm ${i === index ? "bg-linen text-ink" : "hover:bg-linen/10"}`}>
            {entry.name[direction]}
          </button>
        ))}
      </div>
      <div className="mt-8 grid border border-linen/25 md:grid-cols-[1.15fr_1fr]" aria-live="polite" aria-atomic="true">
        <div className="bg-ink/30 p-5 sm:p-8">
          <svg aria-hidden="true" viewBox="0 0 360 230" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="mx-auto w-full max-w-sm text-[#e8dba6]">
            <path d="M69 52q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Zm218-17v12m-6-6h12m20 118q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6ZM43 155l6-4m-3 10 7-2M113 215q67 5 134-1" strokeWidth="1" />
            <circle cx="105" cy="32" r="1.5" /><circle cx="280" cy="185" r="1.5" />
            <path d={shape.path} strokeWidth="1.6" />
          </svg>
        </div>
        <div className="self-center p-6 sm:p-10">
          <p className="text-sm tracking-widest text-[#e8dba6]">{String(index + 1).padStart(2, "0")} / {String(shapes.length).padStart(2, "0")}</p>
          <h3 className="mt-3 font-['Newsreader'] text-4xl">{shape.name[direction]}</h3>
          <p className="mt-4 text-sm font-medium">{shape.method[direction]}</p>
          <p className="mt-2 max-w-md text-sm leading-7">{shape.note[direction]}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => move(-1)} className="min-h-11 border border-linen/40 px-4 text-sm hover:bg-linen/10">← {fr ? "Précédente" : "Previous"}</button>
        <button type="button" onClick={() => move(1)} className="min-h-11 border border-linen/40 px-4 text-sm hover:bg-linen/10">{fr ? "Suivante" : "Next"} →</button>
      </div>
    </section>
  );
}
