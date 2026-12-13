export function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow?: string;
  title: string;
}) {
  return (
    <div>
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-3 max-w-3xl text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-[2.75rem]"
      >
        {title}
      </h2>
    </div>
  );
}
