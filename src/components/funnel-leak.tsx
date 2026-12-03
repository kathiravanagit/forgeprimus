"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const rows = [
  { label: "Audience reached", value: 100, leak: "" },
  { label: "Website visits", value: 82, leak: "Untracked ad spend" },
  { label: "Enquiries", value: 58, leak: "Slow, unclear website" },
  { label: "Followed up", value: 36, leak: "Delayed responses" },
  { label: "Customers", value: 20, leak: "No nurturing" },
];

export function FunnelLeak({ className }: { className?: string }) {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const bars = el.querySelectorAll<HTMLElement>("[data-funnel-bar]");
    const chips = el.querySelectorAll<HTMLElement>("[data-funnel-chip]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(bars, { width: (i) => `${rows[i].value}%` });
      gsap.set(chips, { opacity: 1, x: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(bars, {
        width: 0,
        duration: 1.15,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
      gsap.from(chips, {
        opacity: 0,
        x: -6,
        duration: 0.6,
        delay: 0.45,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      className={`relative overflow-hidden border border-paper/12 bg-[radial-gradient(120%_110%_at_10%_0%,#211013_0%,#101010_55%,#0b0b0b_100%)] p-6 text-paper md:p-8 ${className ?? ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-crimson/15 blur-[80px]"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <h3 className="display max-w-[22ch] text-[1.15rem] leading-tight md:text-[1.4rem]">
          Where a disconnected system leaks growth
        </h3>
        <span className="shrink-0 text-[0.48rem] tracking-[0.2em] uppercase text-paper/40">
          Illustrative
        </span>
      </div>

      <div className="relative z-10 mt-8 space-y-5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-[5.4rem_1fr] items-center gap-x-3 gap-y-2 md:grid-cols-[7rem_1fr_10.5rem]"
          >
            <p className="text-[0.66rem] leading-tight font-bold tracking-[0.02em] text-paper/80">
              {row.label}
            </p>
            <div className="h-8 overflow-hidden bg-white/[0.045]">
              <div
                data-funnel-bar
                style={{ width: `${row.value}%` }}
                className="h-full bg-[linear-gradient(90deg,#6f0a18_0%,#a20d25_45%,#c8102e_75%,#ef3b52_100%)] shadow-[0_0_20px_-4px_rgba(200,16,46,0.55)]"
              />
            </div>
            {row.leak ? (
              <p
                data-funnel-chip
                className="col-start-2 flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.04em] text-[#ff6b7d] md:col-start-3"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#ff6b7d]" />
                {row.leak}
              </p>
            ) : (
              <span className="hidden md:block" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <p className="relative z-10 mt-7 border-t border-paper/10 pt-5 text-[0.62rem] leading-relaxed text-paper/50">
        A simple picture of common bottlenecks — not client data. Your growth
        audit maps where your own funnel loses customers.
      </p>
    </div>
  );
}
