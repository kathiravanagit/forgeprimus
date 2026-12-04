"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Eye, Target, ArrowRight, Users, Edit, Monitor, type LucideProps } from "lucide-react";
import { cn } from "@/lib/utils";

const NODES = [
  {
    label: "Brand visibility",
    Icon: Eye,
    angle: 270,
    distance: 216,
  },
  {
    label: "Positioning",
    Icon: Target,
    angle: 209,
    distance: 230,
  },
  {
    label: "Performance ads",
    Icon: ArrowRight,
    angle: 331,
    distance: 230,
  },
  {
    label: "Leads",
    Icon: Users,
    angle: 31,
    distance: 230,
  },
  {
    label: "Brand & content",
    Icon: Edit,
    angle: 151,
    distance: 230,
  },
  {
    label: "Conversion site",
    Icon: Monitor,
    angle: 90,
    distance: 212,
  },
] as const satisfies {
  label: string;
  Icon: React.ComponentType<LucideProps>;
  angle: number;
  distance: number;
}[];

function NodeIcon({ Icon }: { Icon: React.ComponentType<LucideProps> }) {
  return (
    <span className="flex items-center justify-center size-5 text-paper">
      <Icon size={16} strokeWidth={1.7} />
    </span>
  );
}

export function GrowthSystem({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-paper/12 bg-gradient-ink text-paper",
        className ?? ""
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-crimson/10 blur-[90px]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-paper/12 px-5 py-4">
        <p className="text-[0.52rem] tracking-[0.2em] uppercase text-paper/55">
          The system
        </p>
        <p className="text-[0.52rem] tracking-[0.2em] uppercase text-crimson">
          One team
        </p>
      </div>

      <div
        role="img"
        aria-label="A diagram of six connected services - brand visibility, positioning, performance ads, leads, brand and content, and a conversion site - built around your business goals."
        className="relative z-10 px-2 py-3 sm:px-4"
      >
        <div className="relative h-[560px] w-[620px] mx-auto">

          {/* Breathing rings */}
          <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
            <div
              className="h-96 w-96 -translate-x-1/2 rounded-full border border-paper/18 animate-orbit-breathe"
              style={{ borderColor: "rgba(232,220,200,0.18)" }}
            />
            <div
              className="h-72 w-72 -translate-x-1/2 rounded-full border border-paper/13 animate-orbit-breathe-reverse"
              style={{ borderColor: "rgba(232,220,200,0.13)" }}
            />
          </div>

          {/* Center hub - Card */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Card
              className={cn(
                "bg-crimson text-paper rounded-full size-[176px] border-none shadow-[0_0_40px_rgba(200,16,46,0.35)]",
                "hub-pulse"
              )}
            >
              <CardContent className="px-0 py-0 flex flex-col items-center justify-center h-full">
                <span className="text-[0.55rem] tracking-[2.2px] uppercase opacity-70">
                  BUILT AROUND
                </span>
                <span className="text-[20px] font-bold mt-2">
                  Your business
                </span>
                <span className="text-[20px] font-bold">goals</span>
              </CardContent>
            </Card>
            <div
              className="absolute size-10 rounded-full border border-paper/16"
              style={{
                top: "-8px",
                left: "-8px",
              }}
            />
          </div>

          {/* Connecting lines */}
          {NODES.map((node) => (
            <div
              key={node.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${node.angle}deg) translateY(-${node.distance}px)`,
              }}
            >
              <div
                className="h-[56px] w-[0.5px] bg-gradient-to-b from-crimson/90 to-crimson/25"
              />
            </div>
          ))}

          {/* Nodes - Cards */}
          {NODES.map((node, i) => (
            <div
              key={node.label}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                transform: `rotate(${node.angle}deg) translateY(-${node.distance}px) rotate(${node.angle * -1}deg)`,
              }}
            >
              <Card
                className={cn(
                  "bg-gradient-ink text-paper border border-paper/12 size-14 shadow-lg"
                )}
              >
                <CardContent className="px-0 py-0 flex flex-col items-center gap-2 h-full">
                  <NodeIcon Icon={node.Icon} />
                  <span className="text-[0.75rem] font-bold text-center leading-tight">
                    {node.label}
                  </span>
                </CardContent>
              </Card>
              <div
                className="absolute size-5 rounded-full bg-crimson animate-node-pulse"
                style={{
                  top: "-5px",
                  right: "-5px",
                  animationDelay: `${i * 0.35}s`,
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-paper/12 px-5 py-4 text-[0.5rem] tracking-[0.16em] uppercase text-paper/55">
        <span>Strategy</span>
        <span aria-hidden="true" className="text-crimson">→</span>
        <span>Content</span>
        <span aria-hidden="true" className="text-crimson">→</span>
        <span>Production</span>
        <span aria-hidden="true" className="text-crimson">→</span>
        <span>Growth</span>
      </div>
    </div>
  );
}
