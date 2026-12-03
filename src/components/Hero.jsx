import { PROFILE } from "../data";
import photo from "../assets/profile.png";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container heroGrid">
        <div>
          <p className="badge">
            <span className="dot" aria-hidden="true" />
            {PROFILE.status}
          </p>
          <h1>{PROFILE.name}</h1>
          <p className="heroRole">{PROFILE.role}</p>
          <p className="heroTagline">{PROFILE.tagline}</p>
          <div className="heroActions">
            <a href="#projects" className="btn btn-primary">View my projects</a>
            <a href={PROFILE.cv} className="btn btn-ghost" download>Download CV</a>
            <a href="#contact" className="btn btn-link">Get in touch</a>
          </div>
        </div>

        <div className="heroCard" aria-hidden="true">
          <img className="avatar avatarPhoto" src={photo} alt="" width="96" height="96" />
          <p className="heroCardLine">{PROFILE.location}</p>
          <p className="heroCardMuted">USIU-Africa · Class of 2027</p>
        </div>
      </div>
    </section>
  );
}
