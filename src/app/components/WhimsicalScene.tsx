import { useAccentDrift } from "./useAccentDrift";

type Scene = "mug" | "meditation" | "ladder" | "cats" | "letter";

// Keep the lower edge close to each drawing’s ground line, not its original canvas.
const sceneViewBoxes: Record<Scene, string> = {
  mug: "0 0 320 180",
  meditation: "0 0 320 168",
  ladder: "0 0 320 167",
  cats: "0 0 320 172",
  letter: "24 0 284 166",
};

export function SceneAccents({ className = "", sparse = false, dark = false, layout = "default" }: { className?: string; sparse?: boolean; dark?: boolean; layout?: "default" | "photo" | "collection" | "about" | "home" }) {
  const drift = useAccentDrift<HTMLSpanElement>();
  const standard = [
    ["left-[12%] top-[9%] size-3", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"],
    ["left-[47%] top-[13%] size-2.5", "M12 3v18M3 12h18"],
    ["right-[9%] top-[10%] size-4", "M12 7C4-2-5 10 12 21 29 10 20-2 12 7Z"],
    ["left-[33%] bottom-[8%] size-3", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"],
    ["right-[17%] bottom-[5%] size-2.5", "M8 8h.1M17 15h.1M7 20h.1"],
    ["left-[7%] top-[23%] size-2", "M7 7h.1M17 16h.1"],
    ["left-[26%] top-[17%] size-3", "M12 7C4-2-5 10 12 21 29 10 20-2 12 7Z"],
    ["left-[35%] top-[6%] size-2", "M12 4v16M4 12h16"],
    ["right-[34%] top-[19%] size-2", "M6 16q7-1 11-10M10 19l9-6"],
    ["right-[23%] top-[7%] size-3", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"],
    ["right-[4%] top-[31%] size-2.5", "M8 8h.1M17 15h.1M7 20h.1"],
    ["left-[5%] bottom-[18%] size-3", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"],
    ["left-[18%] bottom-[6%] size-2.5", "M12 7C4-2-5 10 12 21 29 10 20-2 12 7Z"],
    ["left-[51%] bottom-[12%] size-2", "M12 4v16M4 12h16"],
    ["right-[5%] bottom-[16%] size-3", "M12 2q0 10 10 10-10 0-10 10 0-10-10-10 10 0 10-10Z"],
  ];
  const placements = {
    home: [
      [0, "left-[12%] top-9 size-3"], [4, "left-[24%] top-6 size-2.5"],
      [2, "left-[41%] top-11 size-4"], [7, "left-[55%] top-6 size-2"],
      [0, "right-[19%] top-8 size-3"], [8, "right-[9%] top-10 size-3"],
      [4, "left-[13%] bottom-[43%] size-2 md:left-[53%] md:bottom-[46%]"],
      [2, "right-[13%] bottom-[39%] size-3 md:right-[11%] md:bottom-[53%]"],
      [0, "left-[16%] bottom-[30%] size-3 md:left-[56%] md:bottom-[34%]"],
      [1, "right-[16%] bottom-[28%] size-2.5 md:right-[8%] md:bottom-[35%]"],
      [2, "left-[13%] bottom-5 size-3"], [8, "left-[29%] bottom-6 size-2.5"],
      [0, "left-[49%] bottom-5 size-4"], [4, "right-[25%] bottom-6 size-3"],
      [2, "right-[10%] bottom-5 size-3"],
      [7, "left-[18%] top-12 size-2"], [2, "left-[33%] top-7 size-3"],
      [4, "left-[48%] top-5 size-3"], [0, "right-[27%] top-12 size-3"],
      [4, "right-[14%] top-5 size-2"], [8, "left-[22%] bottom-[34%] size-2.5 md:left-[58%] md:bottom-[39%]"],
      [7, "left-[19%] bottom-[37%] size-2 md:left-[55%] md:bottom-[41%]"],
      [2, "left-[26%] bottom-[39%] size-2.5 md:left-[59%] md:bottom-[44%]"],
      [0, "right-[23%] bottom-[45%] size-3 md:right-[11%] md:bottom-[67%]"],
      [4, "right-[10%] bottom-[20%] size-2.5 md:right-[14%] md:bottom-[25%]"],
      [8, "right-[19%] bottom-[13%] size-2"], [4, "left-[21%] bottom-[12%] size-2"],
      [7, "left-[36%] bottom-[9%] size-2.5 md:left-[40%]"], [2, "right-[35%] bottom-[10%] size-2.5"],
      [0, "right-[29%] bottom-[17%] size-3"],
    ],
    about: [
      [0, "left-[9%] top-[6%] size-4"], [4, "left-[28%] top-[10%] size-3"],
      [2, "left-[44%] top-[5%] size-3"], [1, "left-[62%] top-[9%] size-3"],
      [0, "right-[17%] top-[6%] size-4"], [8, "right-[6%] top-[16%] size-3"],
      [4, "left-[3%] top-[34%] size-3"], [0, "left-[48%] top-[32%] size-3"],
      [2, "right-[12%] top-[38%] size-4"], [3, "right-[4%] top-[56%] size-4"],
      [2, "left-[5%] top-[63%] size-3"], [4, "left-[42%] top-[65%] size-3"],
      [0, "left-[60%] top-[73%] size-3"], [1, "right-[19%] top-[80%] size-3"],
      [0, "left-[12%] bottom-[7%] size-4"], [2, "left-[35%] bottom-[5%] size-3"],
      [4, "left-[55%] bottom-[6%] size-3"], [0, "right-[7%] bottom-[5%] size-3"],
    ],
    photo: [
      [0, "left-[8%] top-[17%] size-4"], [3, "left-[27%] top-[22%] size-2"],
      [2, "left-[48%] top-[14%] size-3"], [4, "left-[68%] top-[22%] size-4"],
      [0, "right-[9%] top-[16%] size-5"], [1, "right-[19%] top-[34%] size-3"],
      [8, "right-[6%] top-[46%] size-3"], [2, "right-[12%] top-[62%] size-4"],
      [4, "right-[24%] top-[73%] size-2.5"], [0, "right-[7%] bottom-[8%] size-3"],
    ],
    collection: [
      [0, "left-[8%] top-[4%] size-4"], [4, "left-[37%] top-[5%] size-3"],
      [2, "right-[19%] top-[4%] size-5"], [8, "right-[8%] top-[11%] size-3"],
      [0, "left-[53%] top-[16%] size-4"], [1, "right-[30%] top-[18%] size-2.5"],
      [3, "left-[2%] top-[29%] size-3"], [4, "right-[4%] top-[38%] size-3"],
      [2, "right-[12%] top-[48%] size-4"], [1, "right-[6%] top-[57%] size-2"],
      [0, "left-[10%] bottom-[5%] size-3"], [2, "left-[32%] bottom-[3%] size-4"],
      [4, "left-[56%] bottom-[6%] size-2.5"], [3, "right-[14%] bottom-[4%] size-5"],
    ],
  } satisfies Record<string, [number, string][]>;
  const marks = layout === "default"
    ? standard
    : placements[layout].map(([motif, position]) => [position, standard[motif][1]]);
  return (
    <span ref={drift} aria-hidden="true" className={`pointer-events-none absolute inset-0 block overflow-hidden ${dark ? "text-[#554337]/50" : layout === "photo" || layout === "about" ? "text-[#f1e4b6]/85" : "text-[#e8dba6]/60"} ${className}`}>
      {(sparse ? marks.slice(0, 5) : marks).map(([position, path], index) => (
        <svg key={position} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" className={`absolute ${position} ${layout !== "home" && index >= 9 && (layout !== "about" || index % 2 === 1) ? "hidden sm:block" : ""}`}>
          <path d={path} />
        </svg>
      ))}
    </span>
  );
}

export function WhimsicalScene({ scene, className = "" }: { scene: Scene; className?: string }) {
  return (
    <svg
      viewBox={sceneViewBoxes[scene]}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`pointer-events-none h-auto w-112 max-w-full shrink-0 text-[#e8dba6] ${className}`}
    >
      {scene === "mug" && <>
        <ellipse cx="211" cy="69" rx="53" ry="12" />
        <path d="M158 69c2 28 5 60 9 75 7 16 72 17 82 0 6-19 11-49 15-75m-2 17c43-13 49 36-9 43m7-34c27-9 30 22-6 25M187 45c-15-14 12-19 1-32M222 44c-14-14 13-18 4-29" />
        <circle cx="90" cy="84" r="9" />
        <path d="M81 82c-13-21-28 3-17 13M83 94l-12 35 31-3-6-31M79 105l22 9 23-19M94 105l19-8 8-16M79 129l-9 25-17 5M96 128l15 16 19-7M42 163q46-5 90 0M156 161q57 7 115-2M126 66l5-7m4 16 8-2" />
        <path d="M172 70c10-8 60-10 78-2M179 136q30 10 59-1M207 126c-12-11-15-26-4-32 13 3 17 16 4 32Zm0 0-3-22m3 13q-7-2-11-9m10 4q5-4 7-9M88 88q2 2 5 0m-13 31 17-2" strokeWidth=".75" />
      </>}
      {scene === "meditation" && <>
        <path d="M150 52c-4-12 2-22 12-22 12 0 18 10 14 22m-20-21c-5-8 8-13 12-1M150 49q1 22 12 22t14-22m-26 0q11-1 17-9 3 6 9 9M146 54q-2 10-9 16m43-16q2 10 8 16" />
        <path d="M154 55q2 2 5 0m7 0q2 2 5 0m-12 8q3 2 6 0M156 70v7m12-7v7M156 77q-14 1-19 14l-9 15q-5 6-14 2l-6-2m60-29q14 1 19 14l9 15q5 6 13 2l6-2M141 94q-1 12-5 22m47-22q1 12 5 22M156 80q6 6 12 0M108 106q-5-5-8-1m115 1q5-5 8-1" />
        <path d="M136 116c-21-5-34 3-34 13 0 8 9 13 23 14h72c14-1 23-6 23-14 0-10-13-18-32-13m-52 0q17 3 25 12m27-12q-13 3-27 12-15 13-34 14m34-14q16 11 33 14M122 153q39 5 78 0" />
        <ellipse cx="67" cy="113" rx="18" ry="4" />
        <path d="M49 113q2 28 18 28t18-28M57 130q10 5 20 0" />
        <ellipse cx="247" cy="79" rx="10" ry="3" />
        <path d="M237 79v16c0 10-15 17-15 30 0 21 49 21 49 0 0-13-14-20-14-30V79m-26 54q15 6 31 0" />
        <ellipse cx="276" cy="149" rx="19" ry="4" />
        <path d="M257 149q4 17 19 17t19-17M38 150h44m144 17h15" />
        <path d="M232 124q15-14 30 0M60 124l3 5m4-4 3 5m4-6 3 4" strokeWidth=".75" />
        <g strokeWidth=".85">
          <path d="M61 66q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Zm23-22q-4-5-7 0-2 3 7 9 9-6 7-9-3-5-7 0Zm37-21v8m-4-4h8m37-23q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Zm41 19v8m-4-4h8m28 17q-4-5-7 0-2 3 7 9 9-6 7-9-3-5-7 0Zm28 22q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z" />
        </g>
      </>}
      {scene === "ladder" && <>
        <ellipse cx="208" cy="55" rx="34" ry="8" />
        <path d="M174 55v26c0 20-24 27-24 52 0 37 119 38 119 1 0-26-27-33-27-53V55M158 141q49 18 101-1M174 98q33 12 69 0M96 163l48-117m-30 117 48-117M104 144h18m-10-19h18m-10-20h18m-10-20h18m-10-20h18" />
        <path d="M112 64c1-12 18-12 19 0 0 8-7 13-13 9m-6-9q7 0 13-5m-12 1c-9-9-18 0-19 10 7-3 12-3 16-1M118 74q-9 7-15 26l19 6q4-11 5-21m-5-9 7 5q9-1 13-15m-25 16q2 10 12 12l13-8m-36 15-6 13 9 11h7m5-20 3 10-6 9h-6" />
        <path d="M220 43c1-12 10-19 21-17-5 6-12 7-17 6 6 2 9 5 10 10m-10-7q-7-4-13-1m-94 35 3 1m-12 25 12 4M89 149q-7-2-8-9 9 0 11 7m-21 17q12-3 20-1m38 2q13-3 23-1" strokeWidth=".75" />
        <path d="M183 55q25-7 49 0M188 73q20 4 39 0M199 129c-18-18-11-28 0-26 14 10 12 19 0 26Zm0 0 1-18M216 128c-1-15 8-22 15-21 2 11-4 18-15 21Zm0 0 10-13M121 66l3 1" strokeWidth=".75" />
      </>}
      {scene === "cats" && <>
        <path d="M65 106c3-5 16-9 34-12m46-4q8-1 15-1m39 1q7 0 14 2m37 4q12 4 14 9M65 106c10 13 186 14 199-1-9 29-37 48-72 53-19 3-37 3-55 0-35-5-62-24-72-52Zm72 52-4 6q32 7 64 0l-5-6" />
        <path d="M98 100q-6-9-1-20l-2-20 15 11q11-4 23 0l14-11-1 20q4 11-2 20m17 1q-6-9-2-19l-3-20 16 10q9-3 18 0l14-11-1 21q5 11-2 19m13 1q-6-7-2-15l-1-16 12 8q9-3 17 0l12-8-1 16q4 8-2 15" />
        <path d="M106 85q3-3 6 0m17 0q3-3 6 0m-16 8h4m44-5q3 3 6 0m16 0q3 3 6 0m-16 6h4m34-3 4 1m18 0 4-1m-13 6h4M107 92l-7-2m35 2 7-2m25 5-7 1m35-1 6 1M83 126q82 17 163 0m-151 7q70 17 141 0M151 145q13 10 26 0m-21 5q8-12 16 0M63 167q23-3 49 0m101 2q25 3 49-2" strokeWidth=".75" />
        <path d="M53 78q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Zm27-34c-7-8-15 0 0 9 15-9 7-17 0-9Zm70-19v8m-4-4h8m62 7q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Zm55 30c-6-7-12 0 0 8 12-8 6-15 0-8Zm15 43v8m-4-4h8" strokeWidth=".85" />
      </>}
      {scene === "letter" && <>
        <path d="M153 69q55-9 112-14l10 84q-55 10-113 15Z M153 69q29 22 58 39 29-26 54-53 M162 154q19-25 38-46 M275 139q-25-16-48-32" />
        <path d="M86 76a9 9 0 1 1 18 0 9 9 0 0 1-18 0Zm1-4c-9-10-22-1-17 9m21 5q-4 14-14 37l30-2q-4-12-5-22m-4-13 5 6 17 2 17-19m-49 21 26 11 27-19m-57 36-9 29-16 4m42-35 13 27 17 1M54 165q38-4 77-1m29 1q53-1 105-9" />
        <path d="m247 86 12-2 1 11-12 2Z m4 4 4 3m-163-13q3 2 5 0m-9 33 13-1M211 121c-6-7-12 0 0 7 12-7 6-14 0-7Z" strokeWidth=".75" />
        <g strokeWidth=".85">
          <path d="M48 66q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6ZM82 40c-6-7-13 1 0 9 13-8 6-16 0-9ZM168 31l3-4m4 10 5-1M231 32q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8ZM291 98c-5-6-11 1 0 7 11-6 5-13 0-7ZM43 128l4 4m-4 0 4-4M294 147v7m-3-3h6" />
          <circle cx="125" cy="47" r="1.2" />
        </g>
      </>}
      {(scene === "mug" || scene === "ladder") && <g strokeWidth="1">
        <path d="m27 69 2-6 2 6 6 2-6 2-2 6-2-6-6-2ZM280 31l2-7 2 7 7 2-7 2-2 7-2-7-7-2Z" />
        <path d="M48 37c-6-8-15 1-1 10 14-9 6-18 1-10Z" />
        <path d="m295 64 3-4m-2 13 5-1" />
        <circle cx="81" cy="27" r="1.3" />
      </g>}
    </svg>
  );
}
