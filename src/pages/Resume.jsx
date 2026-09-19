import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { experience } from "../data/experience";
import { expertise, profile } from "../data/profile";

function Resume() {
  return (
    <main className="pt-20">
      <section className="section-space">
        <PageContainer>
          <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-10 md:flex-row md:items-end">
            <SectionHeading index="08" eyebrow="Resume" title={profile.name} description={profile.role} />
            <div className="text-left md:text-right">
              <button type="button" disabled className="cursor-not-allowed border border-[var(--border)] px-5 py-3 text-sm text-[var(--muted)] opacity-70" title="Resume PDF is not available">Download resume (unavailable)</button>
              <p className="mt-3 max-w-xs text-xs leading-5 text-[var(--muted)]">A resume PDF is not available yet.</p>
            </div>
          </div>
          <div className="grid gap-16 pt-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-xl">Professional summary</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--body)]">{profile.tagline}</p>
              <h2 className="mt-14 text-xl">Experience</h2>
              <div className="mt-6 space-y-8">
                {experience.map(item => <article key={`${item.company}-${item.period}`} className="border-l border-[var(--border)] pl-5"><h3 className="text-lg">{item.company}</h3><p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{item.role || item.type} · {item.period}</p><p className="mt-3 text-sm leading-7 text-[var(--body)]">{item.description}</p></article>)}
              </div>
            </div>
            <aside>
              <h2 className="text-xl">Core areas</h2>
              <div className="mt-6 space-y-7">{expertise.map(group => <div key={group.title}><h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">{group.title}</h3><p className="mt-3 text-sm leading-7 text-[var(--body)]">{group.items.join(" · ")}</p></div>)}</div>
              <div className="mt-12 border-t border-[var(--border)] pt-7"><p className="text-sm text-[var(--muted)]">{profile.location}</p><a className="mt-2 inline-block text-sm text-[var(--heading)] hover:text-[var(--accent)]" href={`mailto:${profile.email}`}>{profile.email}</a></div>
            </aside>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Resume;
