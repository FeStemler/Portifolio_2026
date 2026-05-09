import SectionHead from "./SectionHead.jsx";

export default function Work({ t }) {
  const lastWord = t.work.title.split(" ").pop();
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHead kicker={t.work.kicker} title={t.work.title} italicWord={lastWord} />
        <div className="jobs">
          {t.work.jobs.map((job, i) => (
            <article className="job reveal" key={i} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="job-period">
                <span className={"tag" + (i === 0 ? " now" : "")}>{job.tag}</span>
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <header className="job-headline">
                <h3 className="job-company">{job.company}</h3>
                <div className="job-role">{job.role}</div>
              </header>
              <div className="job-content">
                <p className="job-summary">{job.summary}</p>
                <ul className="job-bullets">
                  {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
                <div className="job-stack">
                  {job.stack.map((s, j) => <span className="chip" key={j}>{s}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
