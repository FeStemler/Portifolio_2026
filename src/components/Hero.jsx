import { Fragment } from "react";

const MARQUEE_ITEMS = [
  "React", "Angular", "TypeScript", "Next.js", "Flutter",
  "Node.js", "Tailwind", "SASS", "Azure DevOps", "CI/CD",
  "PHP", "Performance",
];

function MarqueeContent() {
  return (
    <span>
      {MARQUEE_ITEMS.map((it, i) => (
        <Fragment key={i}>
          {it}
          <span className="dot"></span>
        </Fragment>
      ))}
    </span>
  );
}

export default function Hero({ t, lang }) {
  const renderTagline = () => {
    const words = t.hero.tagline;
    return words.map((w, i) => {
      let cls = "w";
      if (lang === "en" && (w === "fast" || w === "fintech")) cls += " accent";
      if (lang === "pt" && (w === "rápidas" || w === "fintech")) cls += " accent";
      const isItalic = w === "interfaces";
      return (
        <Fragment key={i}>
          <span className={cls + (isItalic ? " italic" : "")}>{w}</span>
          {i < words.length - 1 && " "}
        </Fragment>
      );
    });
  };

  const [first, ...rest] = t.hero.name.split(" ");
  const last = rest.join(" ");

  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-eyebrow eyebrow reveal in">
          <span>{t.hero.eyebrow}</span>
        </div>

        <h1 className="hero-title">
          <span className="name-row reveal in" style={{ transitionDelay: "60ms" }}>{first}</span>
          <span className="name-row name-last reveal in" style={{ transitionDelay: "180ms" }}>{last}</span>
        </h1>

        <div className="hero-grid">
          <div>
            <p className="hero-tagline reveal in" style={{ transitionDelay: "260ms" }}>
              {renderTagline()}
            </p>
            <p className="hero-lead reveal in" style={{ transitionDelay: "360ms" }}>
              {t.hero.lead}
            </p>
            <div className="hero-ctas reveal in" style={{ transitionDelay: "420ms" }}>
              <a className="btn btn-primary" href="#contact">
                {t.hero.cta}
                <span className="arrow">→</span>
              </a>
              <a className="btn btn-ghost" href="#work">
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="hero-meta reveal in" style={{ transitionDelay: "500ms" }}>
            {t.hero.meta.map((m, i) => (
              <div className="hero-meta-cell" key={i}>
                <span className="k">{m.k}</span>
                <span className="v">{m.v}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-foot">
          <div className="hero-foot-left">
            <span className="scroll-indicator" aria-hidden="true"></span>
            <span>{t.ui.scroll}</span>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              <MarqueeContent />
              <MarqueeContent />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
