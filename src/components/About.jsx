import { ABOUT } from "../data";

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <p className="eyebrow">About me</p>
        <h2>Building useful software, one project at a time</h2>

        <div className="aboutGrid">
          <div className="prose">
            {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="facts">
            {ABOUT.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="strengths">
          {ABOUT.strengths.map((s) => (
            <li key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
