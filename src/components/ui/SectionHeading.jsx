function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
        {index} / {eyebrow}
      </p>
      <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--body)]">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;