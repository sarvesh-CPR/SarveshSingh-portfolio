import { ArrowDown } from "lucide-react";
import Button from "../ui/Button";
import IntegrationNetwork from "../three/IntegrationNetwork";
import PageContainer from "../layout/PageContainer";

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <PageContainer className="grid min-h-[calc(100vh-8rem)] items-center gap-10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="relative z-10">
          <p className="mb-7 text-sm font-medium uppercase tracking-[0.22em] text-[var(--accent)] sm:text-lg lg:text-[20px]">Cloud & Integration Engineer</p>
          <h1 className="max-w-3xl text-6xl leading-[0.92] sm:text-8xl lg:text-[6.2rem]">Sarveshwar<br /><span className="text-[var(--muted)]">Singh</span></h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--body)] sm:text-lg">
            I build the APIs, integrations, and backend systems that connect enterprise applications — using MuleSoft, Salesforce, Java, and Spring Boot.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#7d6df0]">Explore my work <ArrowDown size={16} aria-hidden="true" /></a>
            <Button variant="secondary" href="/resume.pdf" onClick={event => event.preventDefault()}>Download resume</Button>
          </div>
          <div className="mt-16 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]"><span className="h-px w-10 bg-[var(--accent)]" /> Systems / APIs / Cloud</div>
        </div>
        <div className="relative">
          <div className="absolute inset-10 bg-[rgba(108,92,231,0.08)] blur-3xl" />
          <IntegrationNetwork />
          <div className="pointer-events-none absolute right-4 top-8 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] sm:block">network_01</div>
        </div>
      </PageContainer>
    </section>
  );
}

export default Hero;
