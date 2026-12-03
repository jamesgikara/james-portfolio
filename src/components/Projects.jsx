import { PROFILE, PROJECTS, EARLIER_WORK } from "../data";

const ICONS = {
  book: <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4zm0 13a3 3 0 0 1 3-3h11" />,
  chat: <path d="M4 5h16v11h-9l-5 4v-4H4V5zm4 4h8m-8 3h5" />,
  calendar: <path d="M4 6h16v14H4V6zm0 4h16M8 3v5m8-5v5m-8 9 2 2 4-4" />
};

function Thumb({ project }) {
  if (project.image) {
    return <img className="thumb" src={project.image} alt={`${project.title} screenshot`} loading="lazy" />;
  }
  return (
    <div className="thumb thumbArt" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor"
        strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[project.icon]}
      </svg>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="eyebrow">Projects</p>
        <h2>Things I've built</h2>

        <div className="projectGrid">
          {PROJECTS.map((p) => (
            <article key={p.title} className="card project">
              <Thumb project={p} />
              <div className="projectBody">
                <p className="projectKind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="bullets">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <ul className="chips">
                  {p.stack.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {p.links.length > 0 && (
                  <div className="projectLinks">
                    {p.links.map((l) => (
                      <a key={l.href} className="btn btn-ghost btn-sm" href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <h3 className="earlierTitle">Earlier coursework</h3>
        <ul className="earlier">
          {EARLIER_WORK.map((w) => (
            <li key={w.title} className="card">
              <strong>{w.title}</strong>
              <span>{w.note}</span>
              <em>{w.stack}</em>
            </li>
          ))}
        </ul>

        <p className="moreLink">
          More code on{" "}
          <a href={PROFILE.github} target="_blank" rel="noreferrer">github.com/{PROFILE.githubHandle}</a>
        </p>
      </div>
    </section>
  );
}
