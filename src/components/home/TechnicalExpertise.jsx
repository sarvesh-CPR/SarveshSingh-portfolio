import { expertise } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

function TechnicalExpertise() {
  return (
    <section className="section-space">
      <PageContainer>
        <SectionHeading index="05" eyebrow="Technology" title="Technical expertise." />
        <div className="grid border-t border-[var(--border)] md:grid-cols-2">{expertise.map((group, index) => <div key={group.title} className="border-b border-[var(--border)] py-8 md:px-8 md:odd:border-r first:md:pl-0"><div className="flex items-baseline justify-between gap-4"><h3 className="text-lg">{group.title}</h3><span className="font-mono text-[10px] text-[var(--accent)]">0{index + 1}</span></div><div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">{group.items.map(item => <span key={item} className="text-sm text-[var(--body)]">{item}</span>)}</div></div>)}</div>
      </PageContainer>
    </section>
  );
}

export default TechnicalExpertise;
