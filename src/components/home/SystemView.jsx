import { useState } from "react";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

const systems = [
  "Salesforce",
  "MuleSoft",
  "APIs",
  "Java / Spring Boot",
  "Database / External Systems",
];

function SystemView() {
  const [active, setActive] = useState(1);

  return (
    <section className="section-space border-y border-[var(--border)] bg-[rgba(19,17,31,0.38)]">
      <PageContainer className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          index="04"
          eyebrow="System View"
          title="How I think about integration."
          description="A conceptual view of how business systems can communicate through intentional integration layers."
        />
        <div className="relative flex flex-col justify-center border-l border-[var(--border)] pl-7 sm:pl-14">
          {systems.map((system, index) => (
            <button
              key={system}
              className="group relative flex items-center gap-5 py-5 text-left"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              type="button"
              aria-label={`Highlight ${system}`}
            >
              {index < systems.length - 1 && (
                <span className="absolute left-[5px] top-[52px] h-10 w-px bg-[var(--border)] sm:left-[13px]" />
              )}
              <span
                className={`relative z-10 h-3 w-3 rounded-full border transition ${
                  active === index
                    ? "border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_20px_rgba(108,92,231,.7)]"
                    : "border-[var(--muted)] bg-[var(--background)]"
                }`}
              />
              <span
                className={`font-heading text-xl transition sm:text-2xl ${
                  active === index
                    ? "text-[var(--heading)]"
                    : "text-[var(--muted)] group-hover:text-[var(--heading)]"
                }`}
              >
                {system}
              </span>
              <span className="ml-auto font-mono text-[10px] text-[var(--muted)]">
                0{index + 1}
              </span>
            </button>
          ))}
          <p className="mt-8 max-w-md font-mono text-[10px] uppercase leading-6 tracking-[0.14em] text-[var(--muted)]">
            Conceptual architecture — not an exact production topology.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}

export default SystemView;
