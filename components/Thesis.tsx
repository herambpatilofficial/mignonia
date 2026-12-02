import { Reveal } from "@/components/Reveal";

export function Thesis() {
  return (
    <section
      id="thesis"
      aria-labelledby="thesis-title"
      className="scroll-mt-24 border-t border-hairline"
    >
      <div className="shell py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-14 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-20">
          <div className="md:sticky md:top-28 md:self-start">
            <p className="section-label">01 / Thesis</p>
          </div>

          <div>
            <Reveal>
              <h2
                id="thesis-title"
                className="max-w-[27ch] text-[clamp(1.8rem,3.35vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.032em] text-ink"
              >
                High-value intelligence shouldn&rsquo;t require prohibitive
                hardware.
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-8 max-w-[61ch] space-y-5 text-[0.9375rem] leading-[1.75] text-body sm:text-base">
                <p>
                  Modern sensing is abundant, yet actionable perception remains
                  locked behind expensive instrumentation, massive labeled
                  datasets, and heavy compute.
                </p>
                <p>
                  Mignonia focuses on representation learning and hardware-aware
                  model architectures—bridging the gap between accessible
                  physical sensors and high-precision decision systems.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
