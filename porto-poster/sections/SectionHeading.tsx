export default function SectionHeading({
  tag,
  title,
}: {
  tag: string;
  title: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-paper pb-3">
      <span className="font-body text-sm text-coral">{tag}</span>
      <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
    </div>
  );
}