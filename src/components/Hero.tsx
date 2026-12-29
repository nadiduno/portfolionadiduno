import nadi from '../assets/site/nadi.webp'
import { contact, highlights, socials } from '../data/content'
import { Links } from './Links'

export function Hero (): JSX.Element {
  return (
    <header className="hero" id="inicio">
      <nav className="nav wrap" aria-label="Principal">
        <a className="brand" href="#inicio">Nadi Duno</a>
        <div className="nav-links">
          <a href="#projetos">Projetos</a>
          <a href="#paineis">Painéis</a>
          <a href="#trajetoria">Trajetória</a>
          <a href="#contato">Contato</a>
        </div>
      </nav>
      <div className="hero-body wrap">
        <div className="hero-text">
          <p className="role">Cientista de Dados</p>
          <h1>Transformo dados em decisões que uma pessoa consegue conferir.</h1>
          <p className="lead">
            Matemática de formação, trabalho com Python, SQL, painéis e agentes de IA.
            Falo espanhol e português, e leio inglês.
          </p>
          <p className="actions">
            <a className="button" href="#projetos">Ver resultados</a>
            <a className="button ghost" href={contact.whatsapp} target="_blank" rel="noreferrer">Conversar no WhatsApp</a>
          </p>
          <Links links={socials} />
        </div>
        <img
          className="portrait"
          src={nadi}
          width="700"
          height="1100"
          alt="Retrato de Nadi Duno, mulher parda de cabelo curto, sorrindo, com linhas de código verdes em volta"
        />
      </div>
      <ul className="highlights wrap">
        {highlights.map(({ value, label, source }) => (
          <li key={value}>
            <strong>{value}</strong>
            <span>{label}</span>
            <small>{source}</small>
          </li>
        ))}
      </ul>
    </header>
  )
}
