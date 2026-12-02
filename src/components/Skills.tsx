import { profile } from "@/data/profile";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <div className="skills">
        {profile.skills.map((g) => (
          <div key={g.group} className="card">
            <h3 className="card-title mono">{g.group}</h3>
            <ul className="skill-list">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
