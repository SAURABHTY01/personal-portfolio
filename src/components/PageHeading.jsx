export default function PageHeading({ eyebrow, firstLine, secondLine }) {
  return (
    <header className="page-heading">
      <span className="section-label">{eyebrow}</span>
      <h1>
        {firstLine}
        <br />
        <span>{secondLine}</span>
      </h1>
    </header>
  );
}
