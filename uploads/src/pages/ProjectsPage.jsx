import projects from "../data/projects.json";
import "./ProjectsPage.css";

export function ProjectsPage() {
  return (
    <div className="projPage">
      <header className="pageHead">
        <h1>Projects</h1>
      </header>

      <div className="projList">
        {projects
          .filter((p) => !p.disabled)
          .map((p) => (
            <article key={p.id} className="proj card">
              <div className="proj__content">
                <h2>{p.title}</h2>
                <p className="proj__short muted">{p.short}</p>
                <p className="proj__desc">{p.description}</p>

                {p.keyFeatures?.length > 0 && (
                  <section className="proj__section">
                    <h3 className="proj__section-title">Key functionalities</h3>
                    <ul className="proj__features">
                      {p.keyFeatures.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </section>
                )}

                <section className="proj__section">
                  <h3 className="proj__section-title">Technologies</h3>
                  <ul className="proj__tech" aria-label="Technologies">
                    {p.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="proj__media">
                <div className="proj__shot proj__shot--main">
                  <span className="proj__badge">Project</span>
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
                </div>
                <div className="proj__outputs">
                  {p.outputImage && (
                    <div className="proj__shot proj__shot--out proj__shot--wide">
                      <span className="proj__badge proj__badge--sec">Output 1</span>
                      <img src={p.outputImage} alt={`${p.title} output 1`} loading="lazy" />
                    </div>
                  )}
                  {p.outputImage2 && (
                    <div className="proj__shot proj__shot--out proj__shot--wide">
                      <span className="proj__badge proj__badge--sec">Output 2</span>
                      <img src={p.outputImage2} alt={`${p.title} output 2`} loading="lazy" />
                    </div>
                  )}
                  {p.outputImage3 && (
                    <div className="proj__shot proj__shot--out proj__shot--full">
                      <span className="proj__badge proj__badge--sec">Output 3</span>
                      <img src={p.outputImage3} alt={`${p.title} output 3`} loading="lazy" />
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
      </div>
    </div>
  );
}
