import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { experience } from "../data/experience";

function Experience() {
  return (
    <main className="pt-20">
      <section className="section-space pb-16">
        <PageContainer>
          <SectionHeading
            index="03"
            eyebrow="Experience"
            title="A practical path through application and integration engineering."
            description="A timeline of roles that shaped how I approach systems, APIs, and software delivery."
          />
          <div className="border-t border-[var(--border)]">
            {experience.map((item, index) => (
              <article key={`${item.company}-${item.period}`} className="grid gap-6 border-b border-[var(--border)] py-9 md:grid-cols-[80px_1fr_190px]">
                <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">{item.type}</p>
                  <h2 className="mt-3 text-2xl">{item.company}</h2>
                  {item.role && <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>}
                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--body)]">{item.description}</p>
                  {index === 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {["MuleSoft", "RAML", "DataWeave", "REST APIs", "Salesforce", "JWT", "Jenkins", "Git", "Maven", "Postman"].map(itemName => (
                        <span key={itemName} className="border border-[var(--border)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">{itemName}</span>
                      ))}
                    </div>
                  )}
                </div>
                <time className="font-mono text-[10px] uppercase leading-6 tracking-[0.12em] text-[var(--muted)] md:text-right">{item.period}</time>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Experience;
