import { profile } from "@/data/profile";

export function Hero() {
  const current = profile.experience[0];

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          {profile.available && (
            <p className="status">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
          )}
          <p className="hero-name mono">{profile.name}</p>
          <h1 className="hero-headline">{profile.headline}</h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View my work</a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">Get in touch</a>
          </div>
          <ul className="hero-socials">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="code-card" aria-hidden="true">
          <div className="code-bar">
            <span /><span /><span />
            <p className="mono">engineer.go</p>
          </div>
          <pre className="code mono">
<span className="k">package</span> main{"\n\n"}
<span className="k">type</span> <span className="t">Engineer</span> <span className="k">struct</span> {"{"}{"\n"}
{"  "}Name   <span className="t">string</span>{"\n"}
{"  "}Role   <span className="t">string</span>{"\n"}
{"  "}Stack  []<span className="t">string</span>{"\n"}
{"}"}{"\n\n"}
<span className="k">func</span> <span className="f">main</span>() {"{"}{"\n"}
{"  "}me := <span className="t">Engineer</span>{"{"}{"\n"}
{"    "}Name:  <span className="s">&quot;{profile.name}&quot;</span>,{"\n"}
{"    "}Role:  <span className="s">&quot;{current.role.split(" ")[0] === "Chief" ? "CTO" : current.role} @ {current.company}&quot;</span>,{"\n"}
{"    "}Stack: []<span className="t">string</span>{"{"}<span className="s">&quot;Go&quot;</span>, <span className="s">&quot;Next.js&quot;</span>, <span className="s">&quot;Postgres&quot;</span>{"}"},{"\n"}
{"  "}{"}"}{"\n"}
{"  "}me.<span className="f">Ship</span>() <span className="c">// every week</span>{"\n"}
{"}"}
          </pre>
        </div>
      </div>

      <div className="container">
        <dl className="stats">
          {profile.stats.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
