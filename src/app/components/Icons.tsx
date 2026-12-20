export function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "down" ? "rotate-90" : ""}
      fill="none"
      height="16"
      viewBox="0 0 16 16"
      width="16"
    >
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 20 20" width="20">
      <path d="m4 4 12 12M16 4 4 16" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function BagIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 18 18" width="18">
      <path d="M3.5 6h11l-.5 9H4L3.5 6Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function SmallSymbol({ kind }: { kind: "maple" | "lys" | "home" }) {
  return (
    <svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill={kind === "home" ? "none" : "currentColor"}>
      {kind === "maple" && (
        <path d="m12 1 2.1 4.6 2-1-.7 5 3.7-2 .4 2.6 3 .3-4.8 5 .9 2.3-5.6-.7.4 5h-1.8l.4-5-5.6.7.9-2.3-4.8-5 3-.3.4-2.6 3.7 2-.7-5 2 1Z" />
      )}
      {kind === "lys" && (
        <path d="M12 1c-1.8 2.2-3.5 4.6-3.5 7 0 2 1.3 3.8 2.4 6H9.4c-.2-3.7-2-6.3-4.7-6.3C1.1 7.7.6 12.5 3 14c-.2-2.2 1.9-3.2 3.1-1.3.5.8.7 1.5.8 2.3H5.5v2h4.3c-.4 1.4-1.4 2.1-3.1 2.2 1 1.6 2.8 1.7 4 .8L12 23l1.3-3c1.2.9 3 .8 4-.8-1.7-.1-2.7-.8-3.1-2.2h4.3v-2h-1.4c.1-.8.3-1.5.8-2.3 1.2-1.9 3.3-.9 3.1 1.3 2.4-1.5 1.9-6.3-1.7-6.3-2.7 0-4.5 2.6-4.7 6.3h-1.5c1.1-2.2 2.4-4 2.4-6C15.5 5.6 13.8 3.2 12 1Z" />
      )}
      {kind === "home" && (
        <path d="m3 10 9-7 9 7M5.5 8.5V21h5v-7h3v7h5V8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
