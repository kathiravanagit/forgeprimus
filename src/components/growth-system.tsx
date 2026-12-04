"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Eye, Target, Users, Edit, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

const NODES = [
  { label: "Positioning", Icon: Target },
  { label: "Brand visibility", Icon: Eye },
  { label: "Performance ads", Icon: ArrowRight },
  { label: "Leads", Icon: Users },
  { label: "Brand & content", Icon: Edit },
  { label: "Conversion site", Icon: Monitor },
] as const satisfies {
  label: string;
  Icon: React.ComponentType<import("lucide-react").LucideProps>;
}[];

function NodeIcon({ Icon }: { Icon: React.ComponentType<import("lucide-react").LucideProps> }) {
  return (
    <span className="flex items-center justify-center size-5 text-cream">
      <Icon size={14} strokeWidth={1.5} />
    </span>
  );
}

function CornerTick({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "absolute block size-2 border border-red border-t-0 border-l-0",
        className
      )}
    />
  );
}

export function GrowthSystem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-line-cream bg-cream text-charcoal",
        className ?? ""
      )}
    >
      {/* Top header bar */}
      <div className="flex items-center justify-between border-b border-line-cream px-6 py-4">
        <span className="text-[0.6rem] tracking-[0.2em] uppercase text-red font-bold">
          One Team
        </span>
        <span className="text-[0.6rem] tracking-[0.2em] uppercase text-charcoal/50">
          Forgexmedia
        </span>
      </div>

      <div className="grid grid-cols-2 gap-6 p-6">
        {/* Left column - Hub card */}
        <div className="flex flex-col h-full">
          <Card
            className={cn(
              "bg-charcoal text-cream border-none flex-1 shadow-[4px_4px_0_#c81e3a] relative animate-[card-enter_0.7s_ease-out_both]"
            )}
          >
            <CornerTick className="top-0 left-0" />
            <CornerTick className="bottom-0 right-0" />
            <CardContent className="p-8 flex flex-col justify-between h-full">
              <div>
                <p className="text-[0.55rem] tracking-[0.25em] uppercase text-red/50 mb-3">
                  Built around
                </p>
                <h2 className="text-[clamp(1.5rem,3.2vw,2.2rem)] font-bold leading-[1.05] text-cream">
                  Your business
                  <br />
                  goals
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[0.58rem] tracking-[0.18em] uppercase text-cream/60 border-t border-line-cream pt-4">
                <div className="flex flex-col">
                  <span className="text-cream font-bold text-sm">Founded</span>
                  <span>2026</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-cream font-bold text-sm">Team</span>
                  <span>Six</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column - 2x3 grid */}
        <div className="grid grid-cols-2 gap-4 h-full">
          {NODES.map((node, i) => (
            <Card
              key={node.label}
              className={cn(
                "bg-charcoal text-cream border border-line-cream hover:border-red/40 transition-all duration-300 hover:shadow-[2px_2px_0_#c81e3a] animate-[card-enter_0.6s_ease-out_both]",
                i % 2 === 0 ? "shadow-[2px_2px_0_#c81e3a]" : ""
              )}
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <CardContent className="p-4 flex flex-col items-center justify-center gap-2 h-full">
                <NodeIcon Icon={node.Icon} />
                <span className="text-[0.75rem] font-bold text-center leading-tight text-cream">
                  {node.label}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer pipeline */}
      <div className="border-t border-line-cream px-6 py-4">
        <div className="flex items-center gap-2 text-[0.5rem] tracking-[0.16em] uppercase text-charcoal/50">
          <span>Strategy</span>
          <span className="text-red">→</span>
          <span>Content</span>
          <span className="text-red">→</span>
          <span>Production</span>
          <span className="text-red">→</span>
          <span>Growth</span>
        </div>
      </div>
    </div>
  );
}
