"use client";

function buildWords(
  text: string,
  isVisible: boolean,
  baseDelay: number,
  delayStep: number
) {
  let charIdx = 0;
  const segments: React.ReactNode[] = [];
  let word: string[] = [];

  const flushWord = (key: string | number) => {
    if (!word.length) return;
    const letters = word.map((char, ci) => {
      const delay = baseDelay + charIdx * delayStep;
      charIdx++;
      const style = isVisible
        ? { transitionDelay: `${delay}ms` }
        : { transitionDelay: "0ms", transitionDuration: "0.15s" };
      return (
        <span key={ci} className="hero__letter" style={style} aria-hidden="true">
          {char}
        </span>
      );
    });
    segments.push(
      <span key={`w-${key}`} className="hero__word" aria-hidden="true">
        {letters}
      </span>
    );
    word = [];
  };

  [...text].forEach((char, i) => {
    if (char === "\n") {
      flushWord(i);
      segments.push(<br key={`br-${i}`} aria-hidden="true" />);
    } else if (char === " ") {
      flushWord(i);
      segments.push(
        <span key={`sp-${i}`} className="hero__word-sep" aria-hidden="true">
          &nbsp;
        </span>
      );
    } else {
      word.push(char);
    }
  });
  flushWord("last");
  return segments;
}

interface Props {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaText: string;
  onCtaClick: () => void;
  isVisible: boolean;
}

const DOT_CIRC = 2 * Math.PI * 19;

export default function HeroAnimated({
  eyebrow,
  title,
  subtitle,
  ctaText,
  onCtaClick,
  isVisible,
}: Props) {
  const eyebrowLen = [...eyebrow].filter((c) => c !== "\n" && c !== " ").length;
  const titleLen = [...title].filter((c) => c !== "\n" && c !== " ").length;

  const EYEBROW_STEP = 28;
  const TITLE_START = eyebrowLen * EYEBROW_STEP + 100;
  const TITLE_STEP = 36;
  const CTA_START = TITLE_START + titleLen * TITLE_STEP + 160;

  const ctaStyle = isVisible
    ? { transitionDelay: `${CTA_START}ms` }
    : { transitionDelay: "0ms", transitionDuration: "0.15s" };

  const subtitleStyle = isVisible
    ? { transitionDelay: `${TITLE_START + titleLen * TITLE_STEP + 80}ms` }
    : { transitionDelay: "0ms", transitionDuration: "0.15s" };

  return (
    <div className={`hero__animated${isVisible ? " is-animating" : ""}`}>
      <span className="hero__eyebrow">
        <span className="sr-only">{eyebrow}</span>
        <span aria-hidden="true">
          {buildWords(eyebrow, isVisible, 0, EYEBROW_STEP)}
        </span>
      </span>

      <h1 className="hero__title">
        <span className="sr-only">{title.replace(/\n/g, " ")}</span>
        <span aria-hidden="true">
          {buildWords(title, isVisible, TITLE_START, TITLE_STEP)}
        </span>
      </h1>

      <p className="hero__subtitle" style={subtitleStyle}>
        {subtitle}
      </p>

      <button className="hero__cta" onClick={onCtaClick} style={ctaStyle}>
        <span className="hero__cta-text">{ctaText}</span>
        <span className="hero__cta-circle" aria-hidden="true">
          <svg className="hero__cta-ring" width="40" height="40" viewBox="0 0 40 40">
            <circle
              cx="20" cy="20" r="19"
              fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"
            />
            <circle
              className="hero__cta-ring-fill"
              cx="20" cy="20" r="19"
              fill="none" strokeWidth="1.5" strokeLinecap="butt"
              strokeDasharray={DOT_CIRC}
              transform="rotate(-90 20 20)"
            />
          </svg>
          <svg
            className="hero__cta-arrow"
            style={{ position: "relative", zIndex: 1 }}
            width="8" height="14" viewBox="0 0 8 14" fill="none"
          >
            <path d="M1 1L7 7L1 13" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>
    </div>
  );
}
