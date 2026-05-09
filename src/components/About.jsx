import SectionHead from "./SectionHead.jsx";

export default function About({ t }) {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHead kicker={t.about.kicker} title={t.about.title} />
        <div className="about-body">
          <div className="about-paras">
            {t.about.body.map((p, i) => (
              <p key={i} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                {p}
              </p>
            ))}
          </div>
          <div className="highlights reveal">
            {t.about.highlights.map((h, i) => (
              <div className="highlight" key={i}>
                <div className="n">{h.n}</div>
                <div className="l">{h.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
