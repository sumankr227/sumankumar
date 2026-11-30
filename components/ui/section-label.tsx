/** Mono section index, e.g. "(02) Selected work". Sits in the label column on desktop. */
export function SectionLabel({
  index,
  label,
  id,
}: {
  index: string;
  label: string;
  id?: string;
}) {
  return (
    <p id={id} className="text-micro text-graphite">
      <span className="text-ink">({index})</span>&nbsp;&nbsp;{label}
    </p>
  );
}
