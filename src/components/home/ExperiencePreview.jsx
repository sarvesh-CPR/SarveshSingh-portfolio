import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import CareerEvolution from "../three/CareerEvolution";
import { experience } from "../../data/experience";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

const stageIds = ["aisero", "aam", "ducat", "rsb"];
const previousExperience = experience.slice(1);
const previousFocus = [
  "Java Full Stack Intern",
  "Frontend Developer Intern",
  "IT Intern — Cloud & IT Systems",
];

function PreviousExperience({ activeStage, onActivate }) {
  return (
    <div className="border border-[var(--border)] bg-[rgba(19,17,31,0.62)] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
          02 / Previous experience
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
          2024 — 2025
        </span>
      </div>
      <div className="mt-4 divide-y divide-[var(--border)]">
        {previousExperience.map((item, index) => {
          const stageId = stageIds[index + 1];
          const active = activeStage === stageId;
          return (
            <button
              key={`${item.company}-${item.period}`}
              type="button"
              onMouseEnter={() => onActivate(stageId)}
              onFocus={() => onActivate(stageId)}
              className={`group flex w-full items-start justify-between gap-4 py-3 text-left transition first:pt-0 last:pb-0 ${
                active ? "text-[var(--heading)]" : "text-[var(--body)]"
              }`}
              aria-label={`Highlight ${item.company}`}
            >
              <span className="min-w-0">
                <span className="block font-heading text-sm">{item.company}</span>
                <span className="mt-1 block text-xs text-[var(--muted)]">
                  {previousFocus[index]}
                </span>
              </span>
              <span className="shrink-0 pt-0.5 text-right font-mono text-[9px] uppercase leading-4 tracking-[0.08em] text-[var(--muted)]">
                {item.period.replace(" – ", " — ").replace(" ", "\n")}
              </span>
              <span
                className={`absolute hidden h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition sm:block ${
                  active ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
      <p className="mt-5 border-t border-[var(--border)] pt-4 font-mono text-[10px] uppercase leading-5 tracking-[0.1em] text-[var(--muted)]">
        Java · Spring Boot &nbsp; React · Tailwind &nbsp; Azure · RBAC
      </p>
    </div>
  );
}

function ExperiencePreview() {
  const [activeStage, setActiveStage] = useState("aisero");
  const current = experience[0];

  return (
    <section className="border-t border-[var(--border)] py-16 lg:py-20" id="experience">
      <PageContainer>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            index="06"
            eyebrow="Experience"
            title="An engineering journey in motion."
          />
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 text-sm text-[var(--heading)] transition hover:text-[var(--accent)] sm:mb-1"
          >
            Full experience <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-7 border-t border-[var(--border)] pt-7 lg:grid-cols-[1.5fr_1fr] lg:items-stretch lg:gap-10">
          <CareerEvolution activeStage={activeStage} />

          <div className="space-y-3">
            <button
              type="button"
              onMouseEnter={() => setActiveStage("aisero")}
              onFocus={() => setActiveStage("aisero")}
              className={`relative w-full border p-5 text-left transition sm:p-6 ${
                activeStage === "aisero"
                  ? "border-[rgba(108,92,231,0.6)] bg-[rgba(19,17,31,0.94)]"
                  : "border-[var(--border)] bg-[var(--surface)]"
              }`}
              aria-label="Highlight Aisero Consulting LLP"
            >
              <span className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent)]" />
              <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[var(--accent)]">01 / Current</span>
                <span className="text-[var(--muted)]">{current.period}</span>
              </span>
              <span className="mt-5 block font-mono text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                {current.company}
              </span>
              <span className="mt-2 block font-heading text-xl text-[var(--heading)]">
                {current.role}
              </span>
              <span className="mt-3 block text-sm text-[var(--body)]">
                Enterprise Integration &amp; APIs
              </span>
              <span className="mt-4 block font-mono text-[10px] leading-5 text-[var(--muted)]">
                MuleSoft · Salesforce · REST APIs · RAML · DataWeave
              </span>
            </button>

            <PreviousExperience
              activeStage={activeStage}
              onActivate={setActiveStage}
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export default ExperiencePreview;
