import { PageMeta } from "../lib/meta";
import { Reveal } from "../components/Reveal";
import { Gold, SectionHeading } from "../components/SectionHeading";
import { PageHero } from "../components/PageHero";
import { EnquiryForm } from "../components/EnquiryForm";
import { site } from "../data/site";

const channels = [
  { label: "Call Us", value: site.contact.phone, action: "CALL NOW", href: site.contact.phoneHref },
  { label: "WhatsApp", value: site.contact.whatsapp, action: "WHATSAPP US", href: site.contact.whatsappHref },
  { label: "Email", value: site.contact.email, action: "WRITE TO US", href: site.contact.email.includes("@") ? `mailto:${site.contact.email}` : "#" },
  { label: "Office", value: site.contact.office, action: "GET DIRECTIONS", href: site.contact.mapLink },
];

export default function Contact() {
  PageMeta(
    "Contact",
    "Contact ARV Constructions — call, WhatsApp or visit our office to discuss your next project.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s Discuss
            <br />
            <em className="italic text-gold-400">Your Next Project.</em>
          </>
        }
        intro="Planning a home? Holding land? Need approvals? Reach out — a short conversation is the best first step."
        image="/assets/img/dusk-9_4.jpg"
      />

      {/* Channels */}
      <section className="bg-ink-900 py-24 lg:py-32" aria-label="Contact channels">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 90}>
              <div className="group hairline-y flex h-full flex-col bg-ink-850/60 p-8 transition-colors duration-500 hover:bg-gold-500/[0.05]">
                <p className="eyebrow !text-[10px]">{c.label}</p>
                <p className="mt-4 flex-1 font-serif text-lg leading-snug text-bone-50">{c.value}</p>
                <a
                  href={c.href}
                  className="mt-6 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-gold-500 transition-colors duration-300 hover:text-gold-300"
                  aria-label={`${c.action} — ${c.label}`}
                >
                  {c.action}
                  <span aria-hidden className="h-px w-5 bg-current transition-all duration-300 group-hover:w-8" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Map */}
        <div className="container-x mt-16">
          <Reveal variant="img">
            <div className="blueprint-grid hairline-y relative flex min-h-[380px] items-center justify-center bg-ink-950 text-center">
              {site.contact.mapEmbedUrl ? (
                <iframe
                  title="Office location map"
                  src={site.contact.mapEmbedUrl}
                  className="h-[460px] w-full grayscale-[35%]"
                  loading="lazy"
                />
              ) : (
                <div className="px-6 py-20">
                  <span aria-hidden className="mx-auto block h-3 w-3 rotate-45 border border-gold-500 bg-gold-500/30" />
                  <p className="mt-6 font-serif text-xl italic text-bone-100/80">ARV Constructions Office</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.22em] text-mist/45">
                    {site.contact.office}
                  </p>
                  <a href={site.contact.mapLink} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs uppercase tracking-[0.22em] text-gold-500 hover:text-gold-300">
                    Get Directions →
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry */}
      <section className="hairline-t blueprint-grid bg-ink-950 py-24 lg:py-32" aria-label="Project enquiry">
        <div className="container-x max-w-4xl">
          <SectionHeading
            align="center"
            eyebrow="Start Here"
            title={
              <>
                Tell Us What
                <br />
                You’re <Gold>Planning.</Gold>
              </>
            }
          />
          <div className="mt-14">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
