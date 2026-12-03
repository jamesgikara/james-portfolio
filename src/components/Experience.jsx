import { EDUCATION, EXPERIENCE, HIGHLIGHTS } from "../data";

function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((it) => (
        <li key={it.title}>
          <p className="period">{it.period}</p>
          <h4>{it.title}</h4>
          <p className="org">{it.org}</p>
          <ul className="bullets">
            {it.points.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export default function Experience() {
  return (
    <section className="section alt" id="experience">
      <div className="container">
        <p className="eyebrow">Experience &amp; education</p>
        <h2>Where I've learned and worked</h2>

        <div className="twoCol">
          <div>
            <h3 className="colTitle">Experience</h3>
            <Timeline items={EXPERIENCE} />
            <h3 className="colTitle">Education</h3>
            <Timeline items={EDUCATION} />
          </div>

          <div>
            <h3 className="colTitle">Awards, leadership &amp; volunteering</h3>
            <ul className="highlights">
              {HIGHLIGHTS.map((h) => (
                <li key={h.title} className="card">
                  <h4>{h.title}</h4>
                  <p className="org">{h.meta}</p>
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
