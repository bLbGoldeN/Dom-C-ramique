import type { ComponentPropsWithoutRef } from "react";

export function HeroSection({ className = "", ...props }: ComponentPropsWithoutRef<"section">) {
  return (
    <section
      {...props}
      className={`section-padding relative isolate grid min-h-[40rem] content-end items-end py-10 md:min-h-[610px] md:py-12 ${className}`}
    />
  );
}
