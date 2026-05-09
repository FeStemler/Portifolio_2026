import SectionHead from "./SectionHead.jsx";

export default function Skills({ t }) {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHead kicker={t.skills.kicker} title={t.skills.title} />
        <div className="skills-grid reveal">
          {t.skills.groups.map((g, i) => (
            <div className="skill-group" key={i}>
              <div className="skill-group-label">{g.label}</div>
              <div className="skill-items">
                {g.items.map((it, j) => (
                  <span className="skill-item" key={j}>{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
