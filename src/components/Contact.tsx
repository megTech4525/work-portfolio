import { profile } from "@/data/profile";
import { Section } from "./Section";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <>
      <Section id="contact" index="05" title="Contact">
        <div className="contact-grid">
          <div className="contact">
            <p className="contact-heading">Let&apos;s build something great.</p>
            <p className="contact-lead">
              Building something ambitious and need someone who can own the backend, the frontend and
              the team? Send me a message and it lands straight in my inbox.
            </p>
            <div className="contact-alt">
              <span className="mono">Or email me directly</span>
              <a href={`mailto:${profile.email}`} className="contact-email">
                {profile.email}
              </a>
            </div>
            <ul className="hero-socials">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
      <footer className="footer">
        <div className="container footer-inner mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </>
  );
}
