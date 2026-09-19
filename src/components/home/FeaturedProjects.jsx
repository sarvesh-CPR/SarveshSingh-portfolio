import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

function ProjectVisual({ featured }) {
  return <div className={`project-visual relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] ${featured ? "min-h-[280px] sm:min-h-[380px]" : "min-h-[190px]"}`}><div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(135deg, transparent 48%, rgba(108,92,231,.24) 49%, transparent 50%), linear-gradient(45deg, transparent 48%, rgba(255,255,255,.08) 49%, transparent 50%)", backgroundSize: "42px 42px" }} /><div className="absolute left-8 top-8 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">project / system</div><div className="absolute bottom-7 left-8 right-8 flex items-end justify-between"><span className="h-px w-1/2 bg-[var(--accent)] opacity-60" /><span className="font-mono text-[10px] text-[var(--muted)]">01—{featured ? "featured" : "selected"}</span></div></div>;
}

function FeaturedProjects() {
  const [featured, ...rest] = projects;
  return (
    <section className="section-space" id="projects">
      <PageContainer>
        <SectionHeading index="03" eyebrow="Selected Work" title="Systems I've built." />
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <article className="group"><ProjectVisual featured /><div className="mt-6 flex items-start justify-between gap-5"><div><p className="font-mono text-xs tracking-[0.18em] text-[var(--accent)]">{featured.name}</p><h3 className="mt-3 text-2xl sm:text-3xl">{featured.title}</h3><p className="mt-3 max-w-xl text-sm leading-7 text-[var(--body)]">{featured.description}</p><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{featured.technologies.map(technology => <span key={technology} className="font-mono text-[10px] text-[var(--muted)]">{technology}</span>)}</div></div><ArrowUpRight size={20} className="shrink-0 text-[var(--accent)]" aria-hidden="true" /></div></article>
          <div className="grid gap-8">{rest.map(project => <article key={project.name} className="group"><ProjectVisual /><div className="mt-5 flex items-start justify-between gap-4"><div><p className="font-mono text-xs tracking-[0.18em] text-[var(--accent)]">{project.name}</p><h3 className="mt-2 text-xl">{project.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--body)]">{project.description}</p></div><ArrowUpRight size={17} className="shrink-0 text-[var(--muted)] transition group-hover:text-[var(--accent)]" aria-hidden="true" /></div></article>)}</div>
        </div>
        <Link to="/projects" className="mt-10 inline-flex items-center gap-2 text-sm text-[var(--heading)] transition hover:text-[var(--accent)]">View all projects <ArrowUpRight size={16} /></Link>
      </PageContainer>
    </section>
  );
}

export default FeaturedProjects;
