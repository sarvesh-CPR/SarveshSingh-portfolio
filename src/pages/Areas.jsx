import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { expertise } from "../data/profile";

const domainDescriptions = {
  "Enterprise Integration": "Connecting applications through intentional API contracts, transformations, and reusable integration patterns.",
  Salesforce: "Working around Salesforce APIs, service workflows, and the authentication boundaries that connect them to other systems.",
  Backend: "Building a grounded understanding of Java, Spring Boot, SQL, and the application logic behind dependable services.",
  "Cloud & DevOps": "The delivery and runtime concerns around cloud platforms, containers, source control, and repeatable builds.",
};

function Areas() {
  return (
    <main className="pt-20">
      <section className="section-space">
        <PageContainer>
          <SectionHeading index="10" eyebrow="Areas of Work" title="Engineering domains I work across." description="A practical set of disciplines around integration, backend systems, and the tooling that helps them run." />
          <div className="grid gap-6 md:grid-cols-2">
            {expertise.map((area, index) => (
              <article key={area.title} className="border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
                <div className="flex items-center justify-between"><span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span><span className="h-px w-16 bg-[var(--accent)] opacity-60" /></div>
                <h2 className="mt-12 text-2xl">{area.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[var(--body)]">{domainDescriptions[area.title]}</p>
                <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">{area.items.map(item => <span key={item} className="font-mono text-[10px] text-[var(--muted)]">{item}</span>)}</div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Areas;
