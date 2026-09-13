export default function SectionHeading({
  number,
  command,
  title,
}: {
  number: string;
  command: string;
  title: string;
}) {
  return (
    <header className="section-heading">
      <div className="command-label">
        <span className="accent">~ $</span> {command}
      </div>
      <div className="section-title-row">
        <h2>{title}</h2>
        <span className="section-number">/{number}</span>
      </div>
    </header>
  );
}
