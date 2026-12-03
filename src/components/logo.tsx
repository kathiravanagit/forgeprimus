import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "ink" | "paper";
  className?: string;
  href?: string;
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn("h-6 w-6", className)}
      fill="none"
    >
      <path
        d="M16 1v30M1 16h30M5.4 5.4l21.2 21.2M26.6 5.4L5.4 26.6"
        stroke="currentColor"
        strokeWidth="3.2"
      />
    </svg>
  );
}

export function Logo({ tone = "ink", className, href = "/" }: LogoProps) {
  const ink = tone === "ink";
  return (
    <Link
      href={href}
      aria-label="ForgePrimus Digital Marketing — home"
      className={cn(
        "group inline-flex items-center gap-3",
        ink ? "text-ink" : "text-paper",
        className,
      )}
    >
      <LogoMark
        className={cn(
          "h-[22px] w-[22px] shrink-0 transition-transform duration-700 ease-out group-hover:rotate-90",
          ink ? "text-crimson" : "text-crimson",
        )}
      />
      <span className="flex flex-col leading-none">
        <span className="display text-[0.98rem] tracking-[0.08em] uppercase sm:text-[1.08rem]">
          ForgePrimus
        </span>
        <span
          className={cn(
            "mt-1 text-[0.38rem] font-bold tracking-[0.22em] uppercase sm:text-[0.42rem]",
            ink ? "text-ink/66" : "text-paper/66",
          )}
        >
          Digital Marketing
        </span>
      </span>
    </Link>
  );
}
