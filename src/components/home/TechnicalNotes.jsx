import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { knowledge } from "../../data/knowledge";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

function TechnicalNotes() {
  return (
    <section className="section-space" id="knowledge">
      <PageContainer>
        <SectionHeading index="07" eyebrow="Technical Notes" title="Thinking in systems." />
        <div className="grid gap-0 border-t border-[var(--border)] md:grid-cols-2">
          {knowledge.slice(0, 4).map((note) => (
            <Link
              key={note.title}
              to="/blog"
              className="group border-b border-[var(--border)] py-7 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-[rgba(162,155,254,0.3)] hover:bg-[rgba(255,255,255,0.03)] hover:shadow-[0_8px_24px_rgba(10,10,18,0.22)] md:px-7 md:odd:border-r md:first:pl-0"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.02)] px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-[var(--accent)]">
                  {note.category} · {note.readTime}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[var(--muted)] transition-all duration-200 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a29bfe]"
                />
              </div>
              <h3 className="mt-6 max-w-md text-xl leading-snug transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe]">
                {note.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-[var(--body)]">{note.description}</p>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default TechnicalNotes;
