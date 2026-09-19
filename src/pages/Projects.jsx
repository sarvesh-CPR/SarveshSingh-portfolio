import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { projects } from "../data/projects";

function ProjectVisual({ name, featured }) {
  return (
    <div className={`project-visual relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] ${featured ? "min-h-[250px] sm:min-h-[340px]" : "min-h-[190px]"}`}>
      <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(108,92,231,.25) 49%, transparent 50%), linear-gradient(45deg, transparent 48%, rgba(255,255,255,.08) 49%, transparent 50%)", backgroundSize: "42px 42px" }} />
      <div className="absolute left-7 top-7 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">visual placeholder</div>
      <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono text-[10px] text-[var(--muted)]">
        <span>{name.toLowerCase()} / system</span><span>screenshots unavailable</span>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <main className="pt-20">
      <section className="section-space">
        <PageContainer>
          <SectionHeading index="04" eyebrow="Projects" title="Work explored as systems, not just screens." description="Selected projects and the engineering questions behind them. Visuals are intentionally marked where project screenshots are not available." />
          <div className="space-y-16">
            {projects.map((project, index) => (
              <article key={project.name} className="grid gap-8 border-t border-[var(--border)] pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                <ProjectVisual name={project.name} featured={project.featured} />
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent)]">{project.name}</p>
                  <h2 className="mt-4 text-2xl sm:text-3xl">{project.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-[var(--body)]">{project.description}</p>
                  <div className="mt-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Technical areas</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                      {project.technologies.map(technology => <span key={technology} className="text-sm text-[var(--heading)]">{technology}</span>)}
                    </div>
                  </div>
                  <p className="mt-8 border-l border-[var(--accent)] pl-4 text-sm italic leading-7 text-[var(--muted)]">Detailed implementation notes and screenshots are not available for this project.</p>
                </div>
                <span className="hidden font-mono text-xs text-[var(--muted)] lg:block">0{index + 1}</span>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Projects;
