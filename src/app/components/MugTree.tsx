export function MugTree({ fr }: { fr: boolean }) {
  const pieces = [
    [192, 130, -13, "bowl"], [255, 88, 7, "vase"], [327, 109, -8, "mug"],
    [362, 152, 13, "bowl"], [145, 170, 12, "mug"],
  ] as const;
  const profiles = {
    bowl: "M-13 0q13-6 26 0-13 6-26 0Zm0 0q3 12 13 13 10-1 13-13m-17 12v2q4 2 8 0v-2",
    vase: "M-5 0q5-3 10 0-5 3-10 0Zm0 0v5c0 4-6 6-6 12 0 7 22 7 22 0 0-6-6-8-6-12V0m-12 18q7 3 14 0",
  };
  return (
    <svg viewBox="0 16 460 382" className="mx-auto h-auto w-full max-w-[625px] text-[#e8dba6]" role="img" aria-label={fr ? "Une fille cueille une tasse à un arbre sous un arc-en-ciel" : "A girl picks a mug from a tree beneath a rainbow"} fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth=".95">
        <path stroke="#c8a18c" d="M31 196a198 175 0 0 1 396 0" />
        <path stroke="#dbc58f" d="M41 196a188 165 0 0 1 376 0" />
        <path stroke="#aebaa1" d="M51 196a178 155 0 0 1 356 0" />
      </g>
      <path d="M240 377c28-22 29-72 32-115-35-38-71-63-111-72m112 54c-10-40-35-72-68-94m69 69c0-39-6-77-17-107m28 262c-8-27-4-62 1-94 6-41 17-97 39-148m-33 116c19-33 42-54 68-73m-56 25q2-5 3-9" />
      <path d="M223 165q-3-14 7-22 5 13-7 22Zm-14 51q-16-2-23-15 15 0 23 15Zm124-22q14 0 22-11-14-2-22 11Zm-70 6q-14-6-16-18 14 3 16 18Z" strokeWidth="1" />
      {pieces.map(([x, y, angle, form]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          {form === "mug" ? <><ellipse rx="10" ry="3" />
          <path d="M-10 0q0 9 2 14 8 5 16 0 2-5 2-14m0 4c11-5 13 9-1 9m1-7c7-3 8 5 0 5m-15 1q5 2 10 0" />
          </> : <path d={profiles[form]} />}
        </g>
      ))}
      <path d="M109 248c-4-11 4-22 14-22 11 0 16 8 14 17l5 3-6 3q-2 11-11 10m-15-13q-11-5-14 4c-2 9-8 13-14 12 5 8 18 5 23-4m6-14q14-4 21-13M120 258l-3 10m10-8 2 10" />
      <path d="M117 268c-9 10-14 29-17 48 15 6 31 6 45-1q-8-18-12-34m-5-10q7 0 14-1 13-11 26-27 3-5 8-5m-44 43q9 4 17 0 12-12 24-34l5-6m-66 78-2 37-15 13m37-50 8 34 16 9m-61 7q9 4 15 0l11-9m19-7q13 0 23 9-3 5-8 3l-17-7" />
      <path d="M117 285q-4 11-6 21m-4 5q13 5 30 0M271 351q-2 12-8 22" strokeWidth=".75" />
      <g transform="translate(184 222) rotate(16)">
        <ellipse rx="10" ry="3" />
        <path d="M-10 0l2 15q8 5 16 0l2-15m0 3c13-4 11 11-1 10" />
      </g>
      <path d="M64 380q52-8 109 0m43 0q76-11 137 0m-31-4q8-15 17-17m-19 15q-3-11-12-15M70 342q8-14 16-11-2 10-16 11Zm284-28q-6-11 4-13 5 0 7 6 5-9 12-4 5 7-12 13" strokeWidth="1" />
      <g strokeWidth="1">
        <path d="M91 149q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8Zm303 72q0 8 8 8-8 0-8 8 0-8-8-8 8 0 8-8ZM62 285v10m-5-5h10m302-30v10m-5-5h10M127 122q6-4 11-3m65 174 5-5m1 10 7-2" />
        <circle cx="74" cy="223" r="1.5" /><circle cx="350" cy="223" r="1.5" />
        <circle cx="224" cy="112" r="1.5" /><circle cx="403" cy="292" r="1.5" />
      </g>
    </svg>
  );
}
