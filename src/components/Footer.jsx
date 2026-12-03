import { NAV, PROFILE } from "../data";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footerInner">
        <p>&copy; {year} {PROFILE.name}</p>
        <nav aria-label="Footer">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
