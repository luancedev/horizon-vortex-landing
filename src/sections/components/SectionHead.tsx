export function SectionHead({
  k,
  title,
  sub,
}: {
  k: string;
  title: string;
  sub: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {k}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg text-muted-foreground">{sub}</p>
    </div>
  );
}
