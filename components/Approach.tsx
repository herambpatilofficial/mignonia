import { Reveal } from "@/components/Reveal";

const principles = [
  {
    title: "Signal over brute force",
    copy: "Prioritizing strong inductive biases and self-supervised pretraining over massive parameter counts.",
  },
  {
    title: "Hardware-software co-design",
    copy: "Architecting models alongside the physical constraints of memory, latency, and power.",
  },
  {
    title: "Built for the real world",
    copy: "Engineered to remain calibrated under sensor noise, domain shift, and imperfect field conditions.",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="scroll-mt-24 border-t border-hairline"
    >
      <div className="shell py-20 md:py-28">
        <div className="flex items-end justify-between gap-8">
          <h2 id="approach-title" className="section-label">
            03 / Approach
          </h2>
          <p className="mono-label hidden sm:block">Three operating principles</p>
        </div>

        <Reveal className="mt-10">
          <div className="grid border-t border-hairline md:grid-cols-3">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className={`py-8 md:py-9 ${
                  index > 0
                    ? "border-t border-hairline md:border-t-0 md:border-l md:pl-8"
                    : "md:pr-8"
                }`}
              >
                <span className="mono-label">03.{index + 1}</span>
                <h3 className="mt-10 max-w-[20ch] text-[1.0625rem] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                  {principle.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-[0.875rem] leading-[1.65] text-body">
                  {principle.copy}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
