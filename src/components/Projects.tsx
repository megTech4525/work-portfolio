import { profile } from "@/data/profile";
import { projectImages, imageSrc } from "@/data/projectImages";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" index="04" title="Selected work">
      <div className="projects">
        {profile.projects.map((p, i) => {
          const img = projectImages[p.name];
          return (
            <article key={`${p.name}-${i}`} className="card project">
              {img && (
                <figure className="project-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageSrc(img.id)}
                    srcSet={`${imageSrc(img.id, 480)} 480w, ${imageSrc(img.id, 800)} 800w`}
                    sizes="(max-width: 720px) 100vw, (max-width: 960px) 50vw, 360px"
                    alt={img.alt}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              )}
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.description}</p>
              <ul className="tags" aria-label="Technologies">
                {p.stack.map((t) => (
                  <li key={t} className="tag">{t}</li>
                ))}
              </ul>
              <div className="project-links">
                {"url" in p && p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer">Live ↗</a>
                )}
                {"repo" in p && p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer">Source ↗</a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
