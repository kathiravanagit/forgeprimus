"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type HeadlineLine = {
  text: string;
  accent?: boolean;
};

type SplitHeadingProps = {
  lines: (HeadlineLine | string)[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
};

export function SplitHeading({
  lines,
  className,
  lineClassName,
  delay = 0.12,
  as: Tag = "h1",
}: SplitHeadingProps) {
  const root = useRef<HTMLHeadingElement | null>(null);

  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    const inners = el.querySelectorAll<HTMLElement>("[data-line-inner]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(inners, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(inners, {
        yPercent: 112,
        duration: 1.1,
        delay,
        stagger: 0.085,
        ease: "power4.out",
      });
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <Tag ref={root} className={cn("display", className)}>
      {lines.map((line, i) => {
        const item = typeof line === "string" ? { text: line } : line;
        return (
          <span
            key={`${item.text}-${i}`}
            className="-mb-[0.18em] block overflow-hidden pb-[0.18em]"
          >
            <span
              data-line-inner
              className={cn("block", item.accent && "text-crimson", lineClassName)}
            >
              {item.text}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
