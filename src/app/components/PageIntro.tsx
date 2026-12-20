import type { ReactNode } from "react";
import { HeroSection } from "./HeroSection";
import { SceneAccents, WhimsicalScene } from "./WhimsicalScene";

export function PageIntro({ eyebrow, title, description, note, scene, color }: {
  eyebrow: string;
  title: string | readonly [string, string];
  description?: string;
  note?: ReactNode;
  scene: "meditation" | "ladder" | "letter" | "cats";
  color: string;
}) {
  return (
    <HeroSection style={{ background: color }}>
      <SceneAccents layout={scene === "cats" ? "about" : "default"} />
      <div className="relative grid min-w-0 items-end gap-x-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-x-16">
        <div className={`min-w-0 ${description ? "md:row-span-2 md:pb-2" : ""}`}>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em]">{eyebrow}</p>
          <h1 className="font-['Newsreader'] text-[clamp(2.75rem,5.3vw,68px)] leading-[0.95] font-light tracking-[-0.04em] md:[text-box:trim-end_cap_alphabetic]">
            {typeof title === "string" ? title : <>{title[0]}<br className="hidden md:block" />{" "}{title[1]}</>}
          </h1>
          {note && <div className="mt-3 text-sm">{note}</div>}
        </div>
        <div className="mx-auto mt-8 w-full min-w-0 max-w-lg md:mt-0">
          <WhimsicalScene scene={scene} className="block w-full!" />
        </div>
        {description && <p className="mx-auto mt-4 w-full max-w-lg text-sm leading-7 md:col-start-2">{description}</p>}
      </div>
    </HeroSection>
  );
}
