import styles from './Footer.module.css'

export function Footer () {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* COLUNA 1: SOBRE */}
        <div className={styles.column}>
          <h3 className={styles.logo}>Nadi Duno</h3>
          <p className={styles.description}>
            Cientista de Dados | Engenheira de Dados em formação
          </p>
          <p className={styles.description}>
            Transformo dados em decisões estratégicas através de 
            pipelines ETL, modelagem dimensional e dashboards interativos.
          </p>
          <div className={styles.socialLinks}>
            <a 
              href="https://linkedin.com/in/nadiveth-duno-7a7633274" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/nadiduno" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.399 3-.399 1.02 0 2.04.132 3 .399 2.292-1.552 3.3-1.23 3.3-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.694.825.577C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
            <a 
              href="mailto:nadiduno@gmail.com" 
              className={styles.socialLink}
              aria-label="Email"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z"/>
                <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z"/>
              </svg>
            </a>
            <a 
              href="https://portfolionadiduno.vercel.app/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="Portfólio"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* COLUNA 2: CONTATO */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Contato</h4>
          <ul className={styles.contactList}>
            <li>
              <span className={styles.contactIcon}>📧</span>
              <a href="mailto:nadiduno@gmail.com" target="_blank">nadiduno@gmail.com</a>
            </li>
            <li>
              <span className={styles.contactIcon}>📱</span>
              <a href="https://wa.me/584122904297?text=Olá%20Nadi!%20Vi%20seu%20portfólio%20e%20gostaria%20de%20conversar" target="_blank">+58 412 290 4297</a>
            </li>
            <li>
              <span className={styles.contactIcon}>📍</span>
              <span>Coro, Venezuela</span>
            </li>
            <li>
              <span className={styles.contactIcon}>🌐</span>
              <span>Disponível para oportunidades remotas</span>
            </li>
          </ul>
        </div>

        {/* COLUNA 3: TECH STACK */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Tech Stack</h4>
          <div className={styles.techTags}>
            <span className={styles.techTag}>Python</span>
            <span className={styles.techTag}>Pandas</span>
            <span className={styles.techTag}>NumPy</span>
            <span className={styles.techTag}>Scrapy</span>
            <span className={styles.techTag}>BeautifulSoup</span>
            <span className={styles.techTag}>Matplotlib</span>

            <span className={styles.techTag}>SQL</span>
            <span className={styles.techTag}>Power BI</span>
            <span className={styles.techTag}>Git</span>
            <span className={styles.techTag}>ETL</span>
            <span className={styles.techTag}>Data Warehouse</span>
            <span className={styles.techTag}>LGPD</span>
            <span className={styles.techTag}>Scrum</span>
            <span className={styles.techTag}>Estatística</span>
          </div>
        </div>
      </div>

      {/* RODAPÉ INFERIOR - COPYRIGHT */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomContainer}>
          <p className={styles.copyright}>
            © {currentYear} Nadi Duno. Todos os direitos reservados.
          </p>
          <p className={styles.credits}>
            Feito com <span className={styles.heart}>💜</span> e dados
          </p>
        </div>
      </div>
    </footer>
  )
}