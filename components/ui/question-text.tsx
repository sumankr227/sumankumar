/**
 * Renders a question with its closing "?" in the accent colour —
 * the site's single signature use of the accent.
 */
export function QuestionText({ text }: { text: string }) {
  const trimmed = text.trimEnd();
  if (!trimmed.endsWith("?")) return <>{trimmed}</>;
  return (
    <>
      {trimmed.slice(0, -1)}
      <span className="text-accent">?</span>
    </>
  );
}
