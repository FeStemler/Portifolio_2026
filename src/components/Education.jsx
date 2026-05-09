import SectionHead from "./SectionHead.jsx";

export default function Education({ t }) {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHead kicker={t.education.kicker} title={t.education.title} />
        <div className="edu-grid">
          {t.education.items.map((e, i) => (
            <article className="edu-card reveal" key={i} style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="eyebrow">{`/0${i + 1}`}</div>
              <h3 className="edu-degree">{e.degree}</h3>
              <div className="edu-school">{e.school}</div>
              <div className="edu-period">{e.period}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
