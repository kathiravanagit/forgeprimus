import Link from "next/link";
import { Marquee } from "@/components/marquee";
import { site, whatsappHref } from "@/lib/site";

type CtaBandProps = {
  kicker?: string;
  title?: string;
  body?: string;
  word?: string;
  bookLabel?: string;
};

export function CtaBand({
  kicker = "Next step",
  title = "Ready to grow your brand online?",
  body = "Book a free 30-minute strategy call. We will look at what you have, tell you what we would change first, and be honest about whether we are the right team for it.",
  word = "Strategy call",
  bookLabel = site.bookingLabel,
}: CtaBandProps) {
  return (
    <section className="relative">
      <Marquee
        items={[word, "ForgePrimus Digital Marketing", "Book a call"]}
        tone="crimson"
        compact
      />
      <div className="gradient-ink relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-crimson/20 blur-[110px]"
        />
        <div className="container-x relative z-10 grid gap-10 py-20 md:py-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-crimson">{kicker}</p>
            <h2 className="display mt-6 max-w-[20ch] text-[clamp(1.95rem,5.4vw,4.8rem)] text-paper">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="lede lede-light">{body}</p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact#book"
                className="btn btn-primary w-full justify-between"
              >
                {bookLabel}
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full justify-between border-paper/25 text-paper hover:bg-paper hover:text-ink"
              >
                WhatsApp us
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
