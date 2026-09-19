import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { expertise, learningTopics } from "../data/profile";
import { knowledge } from "../data/knowledge";

function Knowledge() {
  return (
    <main className="pt-20">
      <section className="section-space pb-16">
        <PageContainer>
          <SectionHeading index="05" eyebrow="Knowledge" title="The engineering map I keep building." description="A working reference of technologies, patterns, and questions that shape my practice." />
          <div className="grid gap-px border border-[var(--border)] bg-[var(--border)] md:grid-cols-2">
            {expertise.map(group => (
              <section key={group.title} className="bg-[var(--background)] p-7 sm:p-9">
                <h2 className="text-xl">{group.title}</h2>
                <ul className="mt-6 space-y-3">
                  {group.items.map(item => <li key={item} className="flex items-center gap-3 text-sm text-[var(--body)]"><span className="h-1 w-1 bg-[var(--accent)]" aria-hidden="true" />{item}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </PageContainer>
      </section>
      <section className="border-t border-[var(--border)] py-20">
        <PageContainer>
          <SectionHeading index="06" eyebrow="Notes" title="Questions worth returning to." />
          <div className="grid gap-0 border-t border-[var(--border)] md:grid-cols-2">
            {knowledge.map(note => (
              <article key={note.title} className="border-b border-[var(--border)] py-7 md:px-7 md:odd:border-r md:first:pl-0">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent)]">{note.category}</p>
                <h3 className="mt-5 text-xl">{note.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--body)]">{note.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-16 border-t border-[var(--border)] pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">Currently learning</p>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {learningTopics.map(topic => <article key={topic.title}><h3 className="text-lg">{topic.title}</h3><p className="mt-2 text-sm leading-7 text-[var(--body)]">{topic.description}</p></article>)}
            </div>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Knowledge;
