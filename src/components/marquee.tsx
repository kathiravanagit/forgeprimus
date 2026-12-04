import { LogoMark } from "@/components/logo";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  tone?: "ink" | "paper" | "crimson";
  className?: string;
  compact?: boolean;
};

const tones = {
  ink: "gradient-ink text-paper",
  paper: "bg-paper text-ink border-y border-line",
  crimson: "bg-crimson text-[#FBF6EC]",
};

export function Marquee({
  items,
  tone = "ink",
  className,
  compact = false,
}: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div
      className={cn(
        "marquee relative flex overflow-hidden",
        compact ? "py-4" : "py-5 md:py-7",
        tones[tone],
        className,
      )}
      aria-hidden="true"
    >
      <div className="marquee-track items-center">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={cn(
              "flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10",
              compact
                ? "text-[0.65rem] tracking-[0.22em] uppercase"
                : "display text-[1.5rem] uppercase tracking-[0.02em] md:text-[2.25rem]",
            )}
          >
            {item}
            <LogoMark
              className={cn(
                "shrink-0",
                compact ? "h-2 w-2" : "h-3.5 w-3.5",
                tone === "crimson" ? "text-paper" : "text-crimson",
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
