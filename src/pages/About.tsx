import { Counter } from "../components/Counter";
import { FinalCTA } from "../components/FinalCTA";
import { PageMeta } from "../lib/meta";
import { Reveal } from "../components/Reveal";
import { Gold, SectionHeading } from "../components/SectionHeading";
import { PageHero } from "../components/PageHero";

const pillars = [
  {
    title: "Our Mission",
    text: "To make building approvals faster, clearer, and more predictable — so builders can build with confidence. We combine approval expertise, project coordination and development insight to help builders and landowners make informed decisions, avoid unnecessary delays and move viable projects forward.",
  },
  {
    title: "Our Vision",
    text: "To be the region's most trusted planning and construction partner, known for integrity, craftsmanship and end-to-end capability — from initial feasibility to finished structure.",
  },
];

const values = [
  "Regulatory awareness in every plan",
  "Transparent communication at every stage",
  "One accountable team, concept to completion",
  "Craftsmanship over shortcuts",
];

export default function About() {
  PageMeta("About Us", "Learn about ARV Constructions — our story, mission, vision and why property owners choose us.");

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title={
          <>
            Building Better.
            <br />
            <em className="italic text-gold-400">Planning Smarter.</em>
          </>
        }
        intro="A planning and construction practice built on one belief: a property deserves careful thought before it receives concrete."
        image="/assets/img/plan-1_5.jpg"
      />

      {/* Story split */}
      <section className="hairline-t bg-ink-900 py-28 lg:py-36" aria-label="Company story">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Reveal variant="img">
              <div className="img-zoom-wrap relative overflow-hidden" style={{ aspectRatio: "3/4" }}>
                <img
                  src="/assets/img/plan-4_5.jpg"
                  alt="Architectural planning work in progress"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={200} variant="img" className="-mt-16 ml-auto w-[55%] border-[10px] border-ink-900 sm:-mt-24">
              <div className="img-zoom-wrap overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src="/assets/img/dusk-6_5.jpg" alt="Completed development at dusk" loading="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="Our Story"
              title={
                <>
                  One Roof.
                  <br />
                  <Gold>Every Stage.</Gold>
                </>
              }
            />
            <Reveal delay={220}>
              <p className="mt-9 text-[15px] leading-[1.95] text-mist/85">
                ARV Constructions brings planning and construction together with over 23 years of expertise.
                We simplify the path from property to project — combining approval expertise, project
                coordination and development insight to help builders and landowners make informed decisions,
                avoid unnecessary delays and move viable projects forward with confidence. From planning and
                documentation to approval assistance, joint venture development and construction delivery —
                we handle the entire arc under one accountable roof.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <p className="mt-6 text-[15px] leading-[1.95] text-mist/85">
                We believe the fastest approval is a well-prepared approval. Instead of waiting for problems to appear
                during scrutiny, we identify them early, prepare the application carefully, and keep the
                entire approval journey under one transparent system. Our focus is simple: fewer mistakes,
                less uncertainty, faster progress.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <ul className="mt-10 space-y-4">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-4 text-sm text-bone-100/85">
                    <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-500" />
                    {v}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-ink-950 py-24 lg:py-32" aria-label="Mission and vision">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="group hairline-y h-full bg-ink-900 p-10 transition-colors duration-500 hover:bg-gold-500/[0.05] lg:p-14">
                <span aria-hidden className="font-serif text-xl italic text-gold-600">0{i + 1}</span>
                <h2 className="display-2 mt-5 text-3xl text-bone-50">{p.title}</h2>
                <p className="mt-5 max-w-md text-sm leading-[1.9] text-mist/75">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Founder */}
      <section className="blueprint-grid hairline-t bg-ink-900 py-24 lg:py-32" aria-label="Founder message">
        <div className="container-x">
          <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[280px_1fr] md:items-center">
            <Reveal>
              <div className="relative mx-auto w-56 md:w-full">
                <div className="flex aspect-square items-center justify-center border border-gold-600/25 bg-ink-850">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" aria-hidden className="text-gold-700/70">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1" />
                    <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </div>
                <span aria-hidden className="absolute -bottom-3 -right-3 h-10 w-10 rotate-45 border-r border-b border-gold-500" />
              </div>
            </Reveal>
            <div>
              <Reveal variant="fade">
                <p className="eyebrow">Founder &amp; Managing Director</p>
                <blockquote className="mt-6 font-serif text-2xl italic leading-snug text-bone-100/90 lg:text-[2rem]">
                  "The fastest approval is a well-prepared approval. Instead of waiting for problems to appear
                  during scrutiny, we identify them early, prepare the application carefully, and keep the
                  entire approval journey under one transparent system."
                </blockquote>
                <p className="mt-7 text-sm text-mist/60">
                  R.C. Raviraj, B.E.
                  <span className="mt-2 block text-xs text-mist/40">
                    Founder & Managing Director — 23+ years of expertise in building planning, approvals and construction.
                  </span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-ink-950 py-20" aria-label="Key figures">
        <div className="container-x grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {[
            [23, "+", "Years Experience"],
            [120, "+", "Projects"],
            [80, "+", "Clients"],
            [12, "+", "Ongoing Projects"],
          ].map(([v, suf, label], i) => (
            <Reveal key={label as string} delay={i * 90} className="text-center">
              <p className="font-serif text-5xl font-light text-gold-400 lg:text-6xl">
                <Counter value={v as number} suffix={suf as string} />
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-mist/70">{label}</p>
            </Reveal>
          ))}
        </div>

      </section>

      <FinalCTA />
    </>
  );
}
