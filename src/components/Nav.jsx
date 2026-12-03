import { useState } from "react";
import { NAV, PROFILE } from "../data";
import useActiveSection from "../hooks/useActiveSection";

const SECTION_IDS = NAV.map((n) => n.id);

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className="nav">
      <div className="container navInner">
        <a href="#top" className="navBrand" aria-label="Back to top">
          <span className="monogram" aria-hidden="true">{PROFILE.initials}</span>
          <span className="navName">{PROFILE.name}</span>
        </a>

        <button
          type="button"
          className="navToggle"
          aria-expanded={open}
          aria-controls="navMenu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav aria-label="Main" id="navMenu" className={`navMenu${open ? " open" : ""}`}>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? "active" : undefined}
                  aria-current={active === n.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
