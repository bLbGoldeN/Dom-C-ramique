import { useSite } from "../context";
import { shapes } from "../shapes";

export function ShapeGuide({ fr }: { fr: boolean }) {
  const { selectedShape, setSelectedShape } = useSite();
  const index = shapes.findIndex(({ id }) => id === selectedShape);
  const direction = fr ? 0 : 1;
  const shape = shapes[index < 0 ? 0 : index];
  const move = (delta: number) => setSelectedShape(shapes[(index < 0 ? (delta > 0 ? 0 : shapes.length - 1) : (index + delta + shapes.length) % shapes.length)].id);
  return (
    <section className="section-padding bg-[#263229] py-16 lg:py-24" aria-labelledby="shape-guide">
      <p className="text-sm font-medium uppercase tracking-widest">{fr ? "Carnet de formes" : "Shape notebook"}</p>
      <h2 id="shape-guide" className="mt-4 font-['Newsreader'] text-5xl leading-none md:text-6xl">{fr ? "Le geste derrière la forme." : "The gesture behind the shape."}</h2>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={fr ? "Choisir une forme" : "Choose a shape"}>
        <button type="button" aria-pressed={index < 0} onClick={() => setSelectedShape(null)} className={`min-h-11 border border-linen/40 px-3 text-sm ${index < 0 ? "bg-linen text-ink" : "hover:bg-linen/10"}`}>
          {fr ? "Toutes les formes" : "All shapes"}
        </button>
        {shapes.map((entry, i) => (
          <button key={entry.id} type="button" aria-pressed={i === index} onClick={() => setSelectedShape(entry.id)} className={`min-h-11 border border-linen/40 px-3 text-sm ${i === index ? "bg-linen text-ink" : "hover:bg-linen/10"}`}>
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
          <p className="text-sm tracking-widest text-[#e8dba6]">{index < 0 ? (fr ? "Aperçu du carnet" : "Notebook preview") : `${String(index + 1).padStart(2, "0")} / ${String(shapes.length).padStart(2, "0")}`}</p>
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
