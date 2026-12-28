import { education, roles, skills, socialImage, webProjects } from '../data/content'
import { Links } from './Links'

export function Career (): JSX.Element {
  return (
    <section className="band" id="trajetoria">
      <div className="wrap">
        <h2>Trajetória</h2>
        <ol className="roles">
          {roles.map(({ period, title, place, result }) => (
            <li key={period + place}>
              <span className="period">{period}</span>
              <div>
                <h3>{title}</h3>
                <p className="context">{place}</p>
                <p>{result}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="social">
          <img src={socialImage} alt="Página inicial da plataforma Toters do Bem, SOS Rio Grande do Sul" loading="lazy" />
          <div>
            <h3>Também construo para a web</h3>
            <p>A plataforma Toters do Bem conectou voluntários a pessoas afetadas pelas enchentes no Rio Grande do Sul, em 2024.</p>
            <Links links={[
              { label: 'Visitar a Toters do Bem', href: 'https://www.totersdobem.com.br/' },
              { label: 'Código', href: 'https://github.com/Dart1516/projeto-toti-2' }
            ]} />
            <p>Outros projetos web:</p>
            <Links links={webProjects} />
          </div>
        </div>
        <div className="columns">
          <div>
            <h3>Ferramentas</h3>
            <dl>
              {skills.map(({ area, items }) => (
                <div key={area}>
                  <dt>{area}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3>Formação</h3>
            <ul>{education.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
