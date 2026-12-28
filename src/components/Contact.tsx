import { contact } from '../data/content'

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
          <a className="button ghost" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="button ghost" href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        </p>
      </div>
    </footer>
  )
}
