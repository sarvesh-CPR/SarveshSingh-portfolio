import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import AboutArchitecture from "../components/three/AboutArchitecture";
import PageContainer from "../components/layout/PageContainer";

const careerStages = [
  ["Frontend", "Interfaces and application foundations"],
  ["Backend", "Java services and APIs"],
  ["Cloud", "Infrastructure and operations"],
  ["Integration", "Enterprise systems working together"],
];

const recordMeta = {
  "Aisero Consulting LLP": "Enterprise Integration & APIs · MuleSoft · Salesforce · REST APIs · RAML · DataWeave",
  "AAM Infotech": "Java · Spring Boot · MySQL · REST APIs",
  Ducat: "React · Tailwind CSS",
  "RSB Systems": "Azure · Cloud & IT Systems",
};

const professionalRecord = [
  ["RSB Systems", "RSB Systems Pvt. Ltd.", "IT Intern — Cloud & IT Systems", "Jan 2024 – Jun 2024"],
  ["Ducat", "Ducat, Gurugram", "Frontend Developer Intern", "Jul 2024 – Dec 2024"],
  ["AAM Infotech", "AAM InfoTech Pvt. Ltd.", "Java Full Stack Intern", "Feb 2025 – Aug 2025"],
  ["Aisero Consulting LLP", "Aisero Consulting LLP", "Associate Software Engineer", "June 2026 – Present"],
];

const education = [
  {
    degree: "MCA",
    institution: "DPG Degree College, Gurugram",
    period: "2026 – 2028",
    status: "IN PROGRESS",
    current: true,
  },
  {
    degree: "BCA",
    institution: "DPG Institute of Technology & Management, Gurugram",
    period: "2023 – 2026",
    status: "COMPLETED",
  },
];

const certifications = [
  ["Java Full Stack Internship Certificate", "AAM InfoTech"],
  ["Frontend Development Internship Certificate", "Ducat"],
  ["Cloud Computing & IT System Administration Certificate", "RSB Systems"],
  ["Java Full Stack Development Program (Ongoing)", "Ducat"],
  ["Workshop on Cloud Computing using Microsoft Azure", "COGNIZANCE, IIT Roorkee"],
];

function About() {
  return (
    <main className="pt-20">
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden border-b border-[var(--border)]">
        <PageContainer className="relative z-10 grid w-full items-center gap-10 py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(420px,0.9fr)] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              01 / About
            </p>
            <h1 className="max-w-xl text-5xl leading-[0.98] sm:text-6xl lg:text-8xl">About Me</h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--body)] sm:text-xl">
              I work at the intersection of applications, APIs, and the systems
              that connect them.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <span>Cloud &amp; Integration Engineer</span>
              <span>Gurugram, India</span>
            </div>
          </div>
          <div className="relative min-w-0 lg:justify-self-end">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(108,92,231,0.08),transparent_62%)]" />
            <div className="relative opacity-75">
              <AboutArchitecture />
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-24 lg:py-28">
        <PageContainer>
          <div className="mx-auto max-w-[900px]">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                02 / My story
              </p>
              <div className="space-y-6 text-base leading-8 text-[var(--body)]">
                <p>
                  I became interested in integration because I liked understanding
                  what happens beyond a single application. While working with
                  frontend and backend development, I became more curious about how
                  different applications, APIs, databases, and platforms actually
                  communicate with each other — that curiosity is what naturally
                  pulled me toward cloud and enterprise integration.
                </p>
                <p>
                  I enjoy solving problems where multiple systems need to work
                  together reliably: designing APIs, transforming data, handling
                  authentication, and connecting platforms like Salesforce with
                  external systems. That&apos;s what eventually led me to MuleSoft
                  and enterprise integration — and it&apos;s still the part of the
                  job I find most interesting.
                </p>
              </div>
              <p className="mt-8 border-l-2 border-[var(--accent)] bg-[rgba(108,92,231,0.07)] px-5 py-4 text-sm leading-7 text-[var(--heading)]">
                I currently work as an Associate Software Engineer (ASE) at Aisero,
                where I build and maintain enterprise integration solutions using
                MuleSoft, Salesforce, and API-led connectivity.
              </p>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-20 lg:py-24">
        <PageContainer>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">03 / Career evolution</p>
              <h2 className="text-3xl sm:text-4xl">A direction shaped by systems.</h2>
            </div>
            <Link
              to="/experience"
              className="hidden items-center gap-2 text-sm text-[var(--heading)] transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-[#a29bfe] sm:inline-flex"
            >
              Full experience <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="relative mt-10 grid gap-3 border-y border-[var(--border)] py-4 sm:grid-cols-4 sm:gap-4">
            {careerStages.map(([stage, description], index) => (
              <div
                key={stage}
                className={`group relative rounded-xl border p-5 transition-all duration-200 ease-in-out hover:-translate-y-1 hover:border-[rgba(162,155,254,0.45)] hover:bg-[rgba(255,255,255,0.03)] hover:shadow-[0_10px_30px_rgba(10,10,18,0.24)] ${stage === "Integration" ? "border-[rgba(108,92,231,0.38)] bg-[rgba(108,92,231,0.06)]" : "border-[var(--border)] bg-[rgba(19,17,31,0.42)]"}`}
              >
                {index < careerStages.length - 1 && (
                  <span className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 items-center justify-center bg-[var(--background)] text-xs text-[var(--accent)] sm:flex" aria-hidden="true">→</span>
                )}
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">0{index + 1}</span>
                <h3 className={`mt-3 text-lg uppercase transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe] ${stage === "Integration" ? "text-[var(--heading)]" : ""}`}>{stage}</h3>
                <p className="mt-2 max-w-[14rem] text-xs leading-5 text-[var(--muted)]">{description}</p>
              </div>
            ))}
          </div>
          <Link
            to="/experience"
            className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--heading)] transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-[#a29bfe] sm:hidden"
          >
            Full experience <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-24 lg:py-28">
        <PageContainer>
          <div className="mb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">04 / Professional record</p>
            <h2 className="text-3xl sm:text-4xl">Where the work has taken shape.</h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[rgba(19,17,31,0.5)]">
            <div className="grid min-w-[900px] md:min-w-0 md:grid-cols-4">
            {professionalRecord.map(([key, company, role, period], index) => (
              <div
                key={key}
                className={`group relative min-h-[270px] border-b border-[var(--border)] p-6 transition-all duration-200 ease-in-out hover:z-10 hover:bg-[rgba(255,255,255,0.04)] hover:shadow-[inset_0_2px_0_rgba(162,155,254,0.7),inset_0_0_0_1px_rgba(162,155,254,0.3),0_14px_30px_rgba(10,10,18,0.22)] md:min-h-[280px] md:border-b-0 md:p-7 ${index > 0 ? "md:border-l" : ""} ${index === 3 ? "bg-[rgba(108,92,231,0.06)]" : ""}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--accent)]">0{index + 1}</span>
                  {index === 3 && <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent)]">Current</span>}
                </div>
                <span className="mt-8 block h-1 w-8 bg-[var(--accent)] opacity-60 transition-all duration-200 ease-in-out group-hover:w-12 group-hover:opacity-100" />
                <h3 className="mt-5 text-lg leading-snug text-[var(--heading)] transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe]">{company}</h3>
                <p className="mt-3 min-h-[48px] text-sm leading-6 text-[var(--body)]">{role}</p>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">{period}</p>
                <p className="mt-5 font-mono text-[9px] uppercase leading-5 tracking-[0.08em] text-[var(--muted)]">{recordMeta[key]}</p>
              </div>
            ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-24 lg:py-28">
        <PageContainer>
          <div className="mb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">05 / Education</p>
            <h2 className="text-3xl sm:text-4xl">Learning the foundations behind the systems.</h2>
          </div>
          <div className="grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[rgba(19,17,31,0.5)] md:grid-cols-2">
            {[education[1], education[0]].map((item, index) => (
              <div
                key={item.degree}
                className={`group p-7 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-[rgba(255,255,255,0.03)] hover:shadow-[inset_0_0_0_1px_rgba(162,155,254,0.3)] sm:p-9 ${index === 1 ? "border-t border-[var(--border)] bg-[rgba(108,92,231,0.045)] md:border-l md:border-t-0" : ""}`}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">0{index + 1}</span>
                <h3 className="mt-8 text-3xl text-[var(--heading)] transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe]">{item.degree}</h3>
                <p className="mt-4 max-w-sm text-base leading-7 text-[var(--body)]">{item.institution}</p>
                <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                  <span className="text-[var(--muted)]">{item.period}</span>
                  <span className="text-[var(--accent)]">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-24 lg:py-28">
        <PageContainer>
          <div className="mb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">06 / Certifications</p>
            <h2 className="text-3xl sm:text-4xl">Credentials that mark the path.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {certifications.map(([title, issuer]) => (
              <div
                key={title}
                className="rounded-xl border border-[var(--border)] bg-[rgba(19,17,31,0.5)] p-5 transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:border-[rgba(162,155,254,0.3)] hover:bg-[rgba(255,255,255,0.03)]"
              >
                <span className="mb-5 block h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <h3 className="text-sm leading-6 text-[var(--heading)]">{title}</h3>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]">{issuer}</p>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="border-b border-[var(--border)] py-24 lg:py-28">
        <PageContainer>
          <div className="mx-auto max-w-[900px] text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">07 / Beyond work</p>
            <p className="text-base leading-8 text-[var(--body)]">
              Outside of my day-to-day work, I like exploring how technologies fit together — from APIs and integration patterns to cloud infrastructure, backend systems, and emerging enterprise platforms. I&apos;m usually learning something new, experimenting with a project, or trying to understand how a system works under the hood.
              <br /><br />
              Beyond tech, I enjoy traveling and exploring new places, trying different foods, and cooking my favorite dishes. I value spending quality time with family and friends, and I make time to be around nature — a good way to step away from screens for a while.
            </p>
          </div>
        </PageContainer>
      </section>

      <section className="section-space">
        <PageContainer>
          <div className="flex flex-col justify-between gap-6 border-l-2 border-[var(--accent)] pl-6 sm:flex-row sm:items-end sm:gap-12">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">08 / Now</p>
              <h2 className="max-w-2xl text-3xl leading-tight sm:text-4xl">
                Currently deepening my knowledge of Salesforce Apex, Service Cloud,
                and enterprise integration patterns.
              </h2>
            </div>
            <Link
              to="/knowledge"
              className="inline-flex shrink-0 items-center gap-2 text-sm text-[var(--heading)] transition-all duration-200 ease-in-out hover:-translate-y-0.5 hover:text-[#a29bfe]"
            >
              See what I&apos;m learning <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default About;
