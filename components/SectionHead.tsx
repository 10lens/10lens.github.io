type SectionHeadProps = {
  no: string;
  label: string;
  right?: string;
};

export default function SectionHead({ no, label, right }: SectionHeadProps) {
  return (
    <div className="section-head">
      <span className="section-head-no">{no}</span>
      <span className="section-head-label eyebrow">{label}</span>
      <span className="section-head-rule" aria-hidden="true" />
      {right ? <span className="section-head-label eyebrow">{right}</span> : null}
    </div>
  );
}
