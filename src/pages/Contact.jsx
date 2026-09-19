import { Mail, MapPin } from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { profile } from "../data/profile";

function Contact() {
  return (
    <main className="pt-20">
      <section className="section-space">
        <PageContainer>
          <SectionHeading index="09" eyebrow="Contact" title="Start with a clear problem." description="For conversations about integration engineering, APIs, or backend systems, email is the best way to reach me." />
          <div className="grid gap-12 border-t border-[var(--border)] pt-10 md:grid-cols-2">
            <div className="space-y-8">
              <a href={`mailto:${profile.email}`} className="group flex items-start gap-4">
                <Mail className="mt-1 text-[var(--accent)]" size={19} aria-hidden="true" />
                <span><span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Email</span><span className="mt-2 block text-lg text-[var(--heading)] group-hover:text-[var(--accent)]">{profile.email}</span></span>
              </a>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 text-[var(--accent)]" size={19} aria-hidden="true" />
                <span><span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Location</span><span className="mt-2 block text-lg text-[var(--heading)]">{profile.location}</span></span>
              </div>
            </div>
            <div className="border border-[var(--border)] bg-[var(--surface)] p-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--accent)]">A useful first message</p>
              <p className="mt-5 text-sm leading-7 text-[var(--body)]">Share the context, the systems involved, and what you are trying to make more reliable. I will reply by email.</p>
              <a href={`mailto:${profile.email}`} className="mt-7 inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white hover:bg-[#7d6df0]">Email Sarveshwar <Mail size={16} aria-hidden="true" /></a>
            </div>
          </div>
        </PageContainer>
      </section>
    </main>
  );
}

export default Contact;
