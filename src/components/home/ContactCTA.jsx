import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "../../data/profile";
import IntegrationNetwork from "../three/IntegrationNetwork";
import PageContainer from "../layout/PageContainer";

function ContactCTA() {
  return (
    <section className="overflow-hidden border-t border-[var(--border)] py-24 sm:py-32" id="contact">
      <PageContainer className="grid items-center gap-8 lg:grid-cols-[1fr_0.75fr]"><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--accent)]">08 / Contact</p><h2 className="mt-5 max-w-2xl text-5xl leading-[0.98] sm:text-7xl">Let's connect systems.</h2><p className="mt-7 max-w-lg text-base leading-8 text-[var(--body)]">Have an integration problem, a technical idea, or just want to talk engineering?</p><div className="mt-9 flex flex-wrap gap-3"><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-3 text-sm font-medium text-white hover:bg-[#7d6df0]">Get in touch <Mail size={16} /></a><a href={profile.social.linkedin || "#"} onClick={event => { if (!profile.social.linkedin) event.preventDefault(); }} className="inline-flex items-center gap-2 border border-[var(--border)] px-5 py-3 text-sm text-[var(--heading)] hover:border-[var(--accent)]">LinkedIn <ArrowUpRight size={16} /></a></div><div className="mt-12 flex flex-col gap-2 font-mono text-xs text-[var(--muted)] sm:flex-row sm:gap-8"><span>{profile.location}</span><span>{profile.email}</span></div></div><IntegrationNetwork calm /></PageContainer>
    </section>
  );
}

export default ContactCTA;
