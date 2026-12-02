import { DiagnosticsIcon, PerceptionIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const domains = [
  {
    index: "02.1",
    title: "Accessible Diagnostics",
    description:
      "Self-supervised representation learning and compact vision/signal models designed for point-of-care ultrasound, physiological wearables, and low-resource clinical environments.",
    tags: ["Point-of-Care Imaging", "Biosignals", "Edge Inference"],
    icon: DiagnosticsIcon,
  },
  {
    index: "02.2",
    title: "Physical Perception",
    description:
      "World models and multimodal state estimation that allow machines to infer rich tactile, spatial, and dynamic properties from minimal, low-cost sensory inputs.",
    tags: ["World Models", "Sensor Fusion", "Embedded AI"],
    icon: PerceptionIcon,
  },
];

export function Domains() {
  return (
    <section
      id="domains"
      aria-labelledby="domains-title"
      className="scroll-mt-24 border-t border-hairline"
    >
      <div className="shell py-20 md:py-28">
        <div className="flex items-end justify-between gap-8">
          <h2 id="domains-title" className="section-label">
            02 / Domains
          </h2>
          <p className="mono-label hidden sm:block">Two applied research tracks</p>
        </div>

        <Reveal className="mt-10">
          <div className="grid border-y border-hairline md:grid-cols-2">
            {domains.map((domain, index) => {
              const Icon = domain.icon;
              return (
                <article
                  key={domain.index}
                  className={`domain-card flex flex-col p-7 sm:p-9 md:p-10 lg:p-12 ${
                    index === 0
                      ? "border-b border-hairline md:border-r md:border-b-0"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="mono-label text-body">{domain.index}</span>
                    <span
                      className="h-px flex-1 bg-hairline"
                      aria-hidden="true"
                    />
                    <span className="domain-icon" aria-hidden="true">
                      <Icon />
                    </span>
                  </div>

                  <h3 className="mt-14 text-[1.45rem] font-medium leading-[1.15] tracking-[-0.028em] text-ink">
                    {domain.title}
                  </h3>
                  <p className="mt-4 max-w-[45ch] text-[0.9375rem] leading-[1.72] text-body">
                    {domain.description}
                  </p>

                  <ul
                    className="mt-auto flex flex-wrap gap-2 pt-10"
                    aria-label={`${domain.title} focus areas`}
                  >
                    {domain.tags.map((tag) => (
                      <li key={tag} className="tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
