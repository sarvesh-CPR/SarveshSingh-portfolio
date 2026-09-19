import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AboutArchitecture from "../three/AboutArchitecture";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

const principles = [
  ["01", "Connect", "Systems that need to work together.", "I connect enterprise applications, APIs, cloud services, and external systems through reliable integration flows."],
  ["02", "Design", "APIs and integration flows around real business requirements.", "I focus on clear contracts, reusable interfaces, authentication, and maintainable integration patterns."],
  ["03", "Build", "Reliable solutions using modern enterprise technologies.", "I build backend and integration solutions with MuleSoft, Salesforce, Java, Spring Boot, and cloud platforms."],
];

function EngineeringFocus() {
  return (
    <section className="section-space" id="about">
      <PageContainer>
        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <SectionHeading
              index="01"
              eyebrow="About"
              title="I work at the intersection of applications, APIs, and enterprise systems."
              description="I’m a Cloud & Integration Engineer focused on enterprise integration, APIs, and backend systems. My engineering path has moved from frontend development to Java, cloud infrastructure, and MuleSoft-led integration."
            />
            <Link to="/about" className="inline-flex items-center gap-2 text-sm text-[var(--heading)] transition hover:text-[var(--accent)]">
              View full story <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <AboutArchitecture />
        </div>
        <div className="mt-12 grid border-t border-[var(--border)] md:grid-cols-3">
          {principles.map(([number, title, description, detail]) => (
            <div
              key={number}
              className="group border-b border-[var(--border)] py-7 transition-all duration-200 ease-in-out hover:bg-[rgba(255,255,255,0.03)] hover:shadow-[0_0_0_1px_rgba(162,155,254,0.3),0_0_22px_rgba(108,92,231,0.12)] md:border-b-0 md:border-r md:px-7 first:md:pl-0 last:md:border-r-0"
            >
              <span className="font-mono text-xs text-[var(--accent)] transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe]">{number}</span>
              <h3 className="mt-8 text-2xl uppercase">{title}</h3>
              <p className="mt-4 max-w-xs text-sm leading-7 text-[var(--body)]">{description}</p>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[var(--muted)]">{detail}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default EngineeringFocus;
