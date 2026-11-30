/**
 * Visible marker for content that is awaiting Suman's confirmation.
 * Deliberately obvious so nothing unconfirmed can ship unnoticed.
 */
export function Pending({ label, className = "" }: { label: string; className?: string }) {
  return (
    <span className={`pending ${className}`} title="Awaiting confirmation">
      <span aria-hidden="true">◌</span>
      {label}
    </span>
  );
}
