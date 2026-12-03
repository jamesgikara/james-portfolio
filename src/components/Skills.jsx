import { SKILLS } from "../data";

export default function Skills() {
  return (
    <section className="section alt" id="skills">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <h2>What I work with</h2>

        <div className="skillsGrid">
          {SKILLS.map((s) => (
            <div key={s.group} className="card">
              <h3>{s.group}</h3>
              <ul className="chips">
                {s.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
