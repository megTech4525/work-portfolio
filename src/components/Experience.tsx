import { profile } from "@/data/profile";
import { Section } from "./Section";

export function ExperienceSection() {
  return (
    <Section id="experience" index="02" title="Experience">
      <ol className="timeline">
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.role}`} className="job">
            <p className="job-period mono">{job.period}</p>
            <div>
              <h3 className="job-title">
                {job.role}{" "}
                <span className="job-at">
                  @{" "}
                  {job.url ? (
                    <a href={job.url} target="_blank" rel="noreferrer">{job.company} ↗</a>
                  ) : (
                    job.company
                  )}
                </span>
              </h3>
              <p className="job-summary">{job.summary}</p>
              <ul className="job-highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <ul className="tags" aria-label="Technologies">
                {job.stack.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
