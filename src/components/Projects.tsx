import { projects } from '../data/content'
import { Links } from './Links'

export function Projects (): JSX.Element {
  return (
    <section className="band" id="projetos">
      <div className="wrap">
        <h2>Projetos de dados e IA</h2>
        {projects.map((project) => (
          <article className="project" key={project.name}>
            <p className="metric">
              <strong>{project.metric}</strong>
              <span>{project.metricLabel}</span>
            </p>
            <div className="project-text">
              <h3>{project.name}</h3>
              <p className="context">{project.context}</p>
              <p>{project.summary}</p>
              {project.results.length > 0 && (
                <ul>
                  {project.results.map((result) => <li key={result}>{result}</li>)}
                </ul>
              )}
              {project.note !== undefined && <p className="note">{project.note}</p>}
              {project.image !== undefined && (
                <img src={project.image.src} alt={project.image.alt} loading="lazy" />
              )}
              <p className="tags">{project.tags.join(' · ')}</p>
              <Links links={project.links} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
