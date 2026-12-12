export function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><span className="heading-rule"/><>{note && <p className="heading-note">{note}</p>}</></div>;
}
