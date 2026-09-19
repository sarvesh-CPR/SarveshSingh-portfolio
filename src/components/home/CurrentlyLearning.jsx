import { ArrowUpRight } from "lucide-react";
import { learningTopics } from "../../data/profile";
import SectionHeading from "../ui/SectionHeading";
import PageContainer from "../layout/PageContainer";

function CurrentlyLearning() {
  return (
    <section className="section-space border-t border-[var(--border)]">
      <PageContainer className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <SectionHeading index="02" eyebrow="Currently learning" title="Staying curious about the systems behind the systems." />
        <div className="border-t border-[var(--border)]">
          {learningTopics.map((topic, index) => (
            <div
              key={topic.title}
              className="group grid gap-4 border-b border-[var(--border)] py-6 transition-all duration-200 ease-in-out hover:bg-[rgba(255,255,255,0.03)] sm:grid-cols-[48px_1fr_24px] sm:items-start"
            >
              <span className="font-mono text-xs text-[var(--accent)]">0{index + 1}</span>
              <div>
                <h3 className="text-lg text-[var(--heading)] transition-colors duration-200 ease-in-out group-hover:text-[#a29bfe]">
                  {topic.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--body)]">{topic.description}</p>
              </div>
              <ArrowUpRight
                size={16}
                className="text-[var(--muted)] transition-all duration-200 ease-in-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a29bfe]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default CurrentlyLearning;
