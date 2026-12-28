import { dashboards, sqlProject } from '../data/content'
import { Links } from './Links'

export function Dashboards (): JSX.Element {
  return (
    <section className="band light" id="paineis">
      <div className="wrap">
        <h2>Painéis e modelagem</h2>
        <ul className="dashboards">
          {dashboards.map(({ name, about, image, links }) => (
            <li key={name}>
              <img src={image} alt={`Tela do painel ${name}`} loading="lazy" />
              <h3>{name}</h3>
              <p>{about}</p>
              <Links links={links} />
            </li>
          ))}
          <li className="sql">
            <h3>{sqlProject.name}</h3>
            <p>{sqlProject.about}</p>
            <Links links={sqlProject.links} />
          </li>
        </ul>
      </div>
    </section>
  )
}
