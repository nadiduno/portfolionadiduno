import { contact, socials } from '../data/content'

export function Contact (): JSX.Element {
  return (
    <footer className="band contact" id="contato">
      <div className="wrap">
        <h2>Vamos conversar</h2>
        <p className="lead">
          Busco vagas em ciência de dados, engenharia de dados, BI e IA generativa.
          Trabalho remoto ou híbrido, com início imediato.
        </p>
        <p className="actions">
          <a className="button" href={`mailto:${contact.email}`}>{contact.email}</a>
          <a className="button ghost" href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="button ghost" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
          {socials.map(({ label, href }) => (
            <a key={href} className="button ghost" href={href} target="_blank" rel="noreferrer">{label}</a>
          ))}
        </p>
      </div>
    </footer>
  )
}
