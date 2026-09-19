import { Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../../data/profile";
import PageContainer from "./PageContainer";

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <PageContainer className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link to="/" className="font-heading text-lg font-semibold text-[var(--heading)]">
            Sarveshwar Singh
          </Link>
          <p className="mt-2 text-sm text-[var(--muted)]">Cloud & Integration Engineer</p>
          <p className="mt-5 font-mono text-xs text-[var(--muted)]">MuleSoft · Salesforce · Java · Spring Boot</p>
        </div>
        <div className="flex flex-col gap-5 md:items-end">
          <div className="flex items-center gap-4 text-[var(--muted)]">
            {profile.social.github && <a href={profile.social.github} aria-label="GitHub" className="text-xs">GitHub</a>}
            {profile.social.linkedin && <a href={profile.social.linkedin} aria-label="LinkedIn" className="text-xs">LinkedIn</a>}
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a>
          </div>
          <p className="text-xs text-[var(--muted)]">© 2026 Sarveshwar Singh</p>
        </div>
      </PageContainer>
    </footer>
  );
}

export default Footer;