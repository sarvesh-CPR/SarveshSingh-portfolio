import PageContainer from "../components/layout/PageContainer";
import SectionHeading from "../components/ui/SectionHeading";
import { blog } from "../data/blog";

function Blog() {
  return (
    <main className="pt-20">
      <section className="section-space">
        <PageContainer>
          <SectionHeading index="07" eyebrow="Blog" title="Notes from the integration layer." description="An editorial space for practical observations about APIs, systems, and the work around them." />
          {blog.length > 0 ? (
            <div className="grid gap-0 border-t border-[var(--border)]">{blog.map(article => <article key={article.title} className="border-b border-[var(--border)] py-8"><h2 className="text-2xl">{article.title}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--body)]">{article.description}</p></article>)}</div>
          ) : (
            <div className="border-y border-[var(--border)] py-20">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent)]">Editorial queue / empty</p>
              <h2 className="mt-5 max-w-xl text-3xl">The first article is still taking shape.</h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--body)]">Until then, the Knowledge page collects the technical topics and notes I am working through.</p>
            </div>
          )}
        </PageContainer>
      </section>
    </main>
  );
}

export default Blog;
