import { CHAPTERS, TOTAL_CHAPTERS } from "../../lib/asset";

interface ProgressIndicatorProps {
  chapter: number;
  visible: boolean;
}

/**
 * Fixed top chrome: brand mark (left) + chapter progress (right).
 * Hidden while the entrance overlay is in front.
 */
export function ProgressIndicator({ chapter, visible }: ProgressIndicatorProps) {
  const active = CHAPTERS[Math.min(Math.max(chapter, 0), TOTAL_CHAPTERS - 1)];

  return (
    <>
      <a className="skip-link" href="#chapter-moments">
        Skip to the experience
      </a>
      <header className={`site-header ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
        <div className="brand" aria-label="A New Chapter, 2027">
          <span className="brand__dot" aria-hidden="true" />
          <span>A NEW CHAPTER.</span>
        </div>

        <div className="progress" aria-label={`Chapter ${active.no} of ${TOTAL_CHAPTERS - 1}`}>
          <div className="progress__count" aria-live="polite" aria-atomic="true">
            <span className="progress__current">{String(active.no).padStart(2, "0")}</span>
            <span className="progress__slash" aria-hidden="true">
              /
            </span>
            <span className="progress__total">{String(TOTAL_CHAPTERS).padStart(2, "0")}</span>
          </div>
          <div className="progress__label">{active.label}</div>
          <div className="progress__ticks" aria-hidden="true">
            {CHAPTERS.map((item) => (
              <span
                key={item.no}
                className={`progress__tick ${item.no === active.no ? "is-active" : ""} ${
                  item.no < active.no ? "is-passed" : ""
                }`}
              />
            ))}
          </div>
        </div>
      </header>
    </>
  );
}
