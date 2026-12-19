type SectionHeadProps = {
  no: string;
  label: string;
  light?: boolean;
};

export default function SectionHead({ no, label, light = false }: SectionHeadProps) {
  return (
    <div className={`section-head${light ? " section-head--light" : ""}`}>
      <span className="section-head-no">{no}</span>
      <span className="section-head-label eyebrow">{label}</span>
      <span className="section-head-rule" aria-hidden="true" />
    </div>
  );
}
