/** Minimal scroll cue used at the end of the opening chapters. */
export function ScrollCue({ label = "Scroll" }: { label?: string }) {
  return (
    <div className="scroll-cue" aria-hidden="true">
      <span className="scroll-cue__label">{label}</span>
      <span className="scroll-cue__track" />
    </div>
  );
}
