"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CountUpProps = {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
};

function format(value: number) {
  return value >= 1000 ? value.toLocaleString("en-US") : String(value);
}

export function CountUp({
  value,
  suffix = "",
  className,
  duration = 1.8,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = format(value);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    el.textContent = "0";
    const counter = { current: 0 };

    const ctx = gsap.context(() => {
      gsap.to(counter, {
        current: value,
        duration,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: () => {
          el.textContent = format(Math.round(counter.current));
        },
      });
    }, el);

    return () => ctx.revert();
  }, [duration, value]);

  return (
    <span className={className} aria-label={`${format(value)}${suffix}`}>
      <span ref={ref} aria-hidden="true">
        {format(value)}
      </span>
      <span aria-hidden="true">{suffix}</span>
    </span>
  );
}
