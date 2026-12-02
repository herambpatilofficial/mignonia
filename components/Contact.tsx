import { MignoniaGlyph } from "@/components/BrandMark";
import { CopyEmail } from "@/components/CopyEmail";
import { ArrowUpRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-24 border-t border-hairline"
    >
      <div className="shell py-16 md:py-24">
        <Reveal>
          <div className="contact-panel px-7 py-9 sm:px-10 sm:py-12 md:px-12 md:py-14 lg:px-16">
            <MignoniaGlyph className="contact-watermark" />

            <div className="relative z-10 grid gap-10 md:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] md:items-end md:gap-14">
              <div>
                <p className="mono-label">04 / Contact</p>
                <h2
                  id="contact-title"
                  className="mt-7 max-w-[21ch] text-[clamp(1.65rem,2.9vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.032em] text-ink"
                >
                  Interested in collaborating or following our work?
                </h2>
                <p className="mt-5 max-w-[49ch] text-[0.9375rem] leading-[1.7] text-body">
                  Currently exploring foundational prototypes and research
                  partnerships in embedded perception.
                </p>
              </div>

              <div className="md:border-l md:border-hairline md:pl-12">
                <p className="mono-label">Direct</p>
                <a href="mailto:hello@mignonia.com" className="email-link mt-4">
                  hello@mignonia.com
                  <ArrowUpRight />
                </a>
                <div className="mt-4">
                  <CopyEmail />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
