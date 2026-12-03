import { useState } from "react";
import { PROFILE } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable: the email is still visible and clickable
    }
  }

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contactCard">
          <p className="eyebrow">Contact</p>
          <h2>Let's work together</h2>
          <p className="lead">
            I'm looking for an internship or entry-level role in software development,
            web or mobile development, database administration, systems analysis or IT support.
            If you think I could be a fit, I'd love to hear from you.
          </p>

          <p className="emailLine">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </p>

          <div className="heroActions">
            <a
  className="btn btn-primary"
  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
  target="_blank"
  rel="noopener noreferrer"
>
  Send an email
</a>
            <button type="button" className="btn btn-ghost" onClick={copyEmail}>
              <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
            </button>
            <a className="btn btn-ghost" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn btn-ghost" href={PROFILE.cv} download>Download CV</a>
          </div>
          <p className="muted small">Based in {PROFILE.location}</p>
        </div>
      </div>
    </section>
  );
}
