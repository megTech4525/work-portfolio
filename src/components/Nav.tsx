import { profile } from "@/data/profile";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="MegTech, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="" width={84} height={40} className="brand-mark" />
          <span className="brand-name">Meg<span>Tech</span></span>
        </a>
        <nav aria-label="Primary">
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} className="btn btn-ghost btn-sm" target="_blank" rel="noreferrer">
              Résumé
            </a>
          ) : (
            <a href="#contact" className="btn btn-ghost btn-sm">
              Hire me
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
