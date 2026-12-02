import { ArrowDown, ArrowRight } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SignalFigure } from "@/components/SignalFigure";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="scroll-mt-24 pb-16 md:pb-24"
    >
      <div className="shell pt-16 md:pt-24">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-rule" aria-hidden="true" />
            Applied AI research &amp; systems
          </p>
        </Reveal>

        <Reveal delay={70}>
          <h1
            id="hero-title"
            className="mt-8 max-w-[20ch] text-[clamp(2.75rem,7.1vw,5.15rem)] font-medium leading-[0.96] tracking-[-0.042em] text-ink md:mt-10"
          >
            Extracting expensive insights from cheap signals.
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[minmax(0,1fr)_13.5rem] lg:items-end lg:gap-16">
          <Reveal delay={140}>
            <p className="max-w-[58ch] text-[0.9375rem] leading-[1.68] text-body sm:text-base">
              We build label-efficient, edge-capable AI systems that turn noisy,
              low-cost sensor data into clinical and physical intelligence across
              healthcare and robotics.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a href="mailto:hello@mignonia.com" className="btn btn-primary">
                Get in touch
                <ArrowRight />
              </a>
              <a href="#thesis" className="btn btn-ghost">
                Explore thesis
                <ArrowDown />
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={210}
            className="hidden lg:block"
          >
            <p className="mono-label">Research tracks</p>
            <div className="mt-3 border-t border-hairline">
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline py-3">
                <span className="text-sm text-ink">Healthcare</span>
                <span className="mono-label">01</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-hairline py-3">
                <span className="text-sm text-ink">Robotics</span>
                <span className="mono-label">02</span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={280} className="mt-14 md:mt-20">
          <SignalFigure />
        </Reveal>
      </div>
    </section>
  );
}
