import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { CountUp } from "@/components/count-up";
import { FunnelLeak } from "@/components/funnel-leak";
import { GrowthSystem } from "@/components/growth-system";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { ServiceIndex } from "@/components/service-index";
import { SplitHeading } from "@/components/split-heading";
import { LogoMark } from "@/components/logo";
import {
  differentiators,
  process,
  services,
  site,
  stats,
  testimonials,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-wash relative overflow-hidden border-b border-line">
        <div className="container-x pt-10 pb-16 md:pt-14 md:pb-24">
          <div className="flex items-center justify-between gap-4 text-[0.6rem] tracking-[0.2em] uppercase text-ink/60">
            <p>Digital marketing · Branding · Growth</p>
            <p className="hidden sm:block">Pondicherry</p>
          </div>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow flex items-center gap-3 text-crimson">
                <span className="h-1.5 w-1.5 bg-crimson" />
                For founders, experts &amp; small teams
              </p>

              <SplitHeading
                lines={[
                  "Grow your brand",
                  { text: "online, the", accent: true },
                  "right way.",
                ]}
                className="mt-6 text-[clamp(2rem,5vw,4.6rem)]"
              />

              <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <p className="lede max-w-[36ch]">
                  ForgePrimus is a digital marketing and personal branding
                  studio for people with real expertise — and something worth
                  saying.
                </p>
                <div className="flex shrink-0 flex-col gap-3">
                  <Link href="/contact#book" className="btn btn-primary group">
                    {site.bookingLabel}
                    <span className="arrow-move" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                  <Link
                    href="/services"
                    className="link-underline self-start text-[0.68rem] tracking-[0.16em] uppercase"
                  >
                    See the services
                    <span aria-hidden="true">↘</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 border border-crimson/45"
              />
              <GrowthSystem />
              <div className="absolute -top-5 -left-4 hidden border border-line bg-card px-4 py-3 shadow-[0_1px_0_rgba(17,17,17,0.04)] md:block">
                <p className="display text-[1.7rem] leading-none">30 min</p>
                <p className="mt-1 text-[0.5rem] tracking-[0.18em] uppercase text-ink/62">
                  Free strategy call
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Digital marketing",
          "Personal branding",
          "Content",
          "Video",
          "Websites",
        ]}
      />

      {/* Stats */}
      <section className="border-b border-line">
        <div className="container-x grid grid-cols-2 gap-y-10 py-14 md:grid-cols-4 md:gap-y-0 md:py-16">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.06}
              className={
                i === 0
                  ? "md:pr-8"
                  : "border-l border-line pl-5 md:pl-8 md:pr-8"
              }
            >
              <p className="display text-[clamp(2.2rem,4vw,3.4rem)] leading-none text-ink">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-[0.72rem] tracking-[0.12em] uppercase">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[0.66rem] tracking-[0.02em] text-ink/60">
                {stat.note}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            index="01"
            label="Why ForgePrimus"
            title={
              <>
                Why brands
                <br />
                choose us<span className="text-crimson">.</span>
              </>
            }
            intro={
              <p>
                Most brands stall for the same reason: the work is competent,
                but the position is vague. We fix the position first, then make
                everything else impossible to scroll past.
              </p>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" y={34}>
            <FunnelLeak />
          </Reveal>

          <div className="lg:col-span-7">
            <div className="border-t border-line">
              {[
                {
                  k: "01",
                  t: "A position you can defend",
                  b: "We find the sharpest true thing about you and build the story around it. Not a niche, not a slogan — a point of view your customer can repeat.",
                },
                {
                  k: "02",
                  t: "Content that keeps up",
                  b: "Posts, videos, ads and your website run on one calendar. Your online presence stops looking like a side project and starts looking like a business.",
                },
                {
                  k: "03",
                  t: "A review you can act on",
                  b: "Every month you get the numbers that matter and a short list of what changes next. No 40-slide deck, no vanity metrics.",
                },
              ].map((item, i) => (
                <Reveal
                  key={item.k}
                  delay={i * 0.05}
                  className="group border-b border-line py-7 first:pt-0 md:py-8"
                >
                  <div className="flex gap-5 md:gap-8">
                    <span className="mt-1.5 text-[0.62rem] tracking-[0.18em] text-crimson">
                      {item.k}
                    </span>
                    <div>
                      <h3 className="display text-[1.35rem] leading-tight md:text-[1.6rem]">
                        {item.t}
                      </h3>
                      <p className="mt-3 max-w-xl text-[0.86rem] leading-[1.75] text-ink/66">
                        {item.b}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/about"
                className="link-underline text-[0.68rem] tracking-[0.16em] uppercase"
              >
                How we work
                <span aria-hidden="true">↗</span>
              </Link>
              <p className="text-[0.66rem] tracking-[0.02em] text-ink/58">
                One team, from first idea to published work.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Differentiators */}
      <section className="border-y border-line bg-paper-deep/35">
        <div className="container-x py-20 md:py-24">
          <Reveal>
            <SectionHead
              index="02"
              label="The difference"
              title="What makes us different?"
              intro="Five things we refuse to compromise on, even when it would be easier to."
            />
          </Reveal>

          <div className="mt-12 border-t border-line">
            {differentiators.map((item, i) => (
              <Reveal key={item.n} delay={i * 0.04}>
                <div className="group grid gap-3 border-b border-line py-6 transition-colors duration-500 hover:bg-paper/60 md:grid-cols-12 md:items-baseline md:gap-8 md:py-7">
                  <span className="text-[0.6rem] tracking-[0.18em] text-crimson md:col-span-1">
                    {item.n}
                  </span>
                  <h3 className="display text-[1.3rem] leading-tight md:col-span-5 md:text-[1.55rem]">
                    {item.title}
                  </h3>
                  <p className="text-[0.86rem] leading-[1.75] text-ink/66 md:col-span-5">
                    {item.body}
                  </p>
                  <span
                    aria-hidden="true"
                    className="hidden justify-self-end text-crimson opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:col-span-1 md:block"
                  >
                    <LogoMark className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <SectionHead
            index="03"
            label="Services"
            title={
              <>
                Everything you need
                <br />
                to grow online<span className="text-crimson">.</span>
              </>
            }
            intro="Start with one service, or run the whole system. Every engagement begins with the same question: what should people believe about you?"
            action={
              <Link
                href="/services"
                className="link-underline hidden text-[0.62rem] tracking-[0.16em] uppercase sm:inline-flex"
              >
                All services <span aria-hidden="true">↗</span>
              </Link>
            }
          />
        </Reveal>

        <div className="mt-12">
          <ServiceIndex services={services} />
        </div>
      </section>

      {/* Process */}
      <section className="gradient-ink relative overflow-hidden text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson/10 blur-[130px]"
        />
        <div className="container-x relative z-10 py-20 md:py-28">
          <Reveal>
            <SectionHead
              index="04"
              label="The method"
              title={
                <>
                  A route, not a
                  <br />
                  list of tactics<span className="text-crimson">.</span>
                </>
              }
              intro="Four phases. Each one has an output you can hold us to."
              invert
            />
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.06}>
                <div className="border-t border-paper/20 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="display text-[3.4rem] leading-none text-paper/15">
                      {step.n}
                    </span>
                    <span className="text-[0.56rem] tracking-[0.16em] uppercase text-crimson">
                      {step.meta}
                    </span>
                  </div>
                  <h3 className="display mt-6 text-[1.45rem]">{step.title}</h3>
                  <p className="mt-3 text-[0.82rem] leading-[1.75] text-paper/66">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-paper/20 pt-6">
            <p className="text-[0.66rem] tracking-[0.12em] uppercase text-paper/60">
              Strategy calls every day, 7–10 pm IST
            </p>
            <Link
              href="/contact#book"
              className="link-underline text-[0.68rem] tracking-[0.16em] text-paper uppercase"
            >
              Start with a call <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-20 md:py-28">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-ink/60">
            <span className="text-crimson">05</span>
            <span className="h-px w-6 bg-line-strong" />
            In their words
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <blockquote>
              <p className="display text-[clamp(1.7rem,3.2vw,2.9rem)] leading-[1.15]">
                <span className="text-crimson">“</span>
                {testimonials[0].quote}
                <span className="text-crimson">”</span>
              </p>
              <footer className="mt-8 flex items-center gap-3">
                <span className="h-px w-10 bg-crimson" />
                <span className="text-[0.7rem] tracking-[0.1em] uppercase">
                  {testimonials[0].name}
                </span>
                <span className="text-[0.7rem] text-ink/60">
                  {testimonials[0].role}
                </span>
              </footer>
            </blockquote>
          </Reveal>

          <div className="flex flex-col gap-8 lg:col-span-4 lg:col-start-9">
            {testimonials.slice(1).map((item, i) => (
              <Reveal key={item.name} delay={0.08 + i * 0.06}>
                <blockquote className="border-t border-line pt-5">
                  <p className="text-[0.9rem] leading-[1.75] text-ink/72">
                    “{item.quote}”
                  </p>
                  <footer className="mt-4 text-[0.62rem] tracking-[0.12em] uppercase text-ink/60">
                    {item.name} · {item.role}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
