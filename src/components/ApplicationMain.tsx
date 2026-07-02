import styles from './ApplicationMain.module.css'

export interface AppMeType {
  id: number
  title: string
  about: string
  urlApp: {
    photo: string
    deploy: string
    github: string
  }
  publishedAt: Date
  tags?: string[]
  isFeatured?: boolean
}

interface Props {
  appme: AppMeType
}

export function ApplicationMain ({ appme }: Props) {
  const { title, about, urlApp, tags, isFeatured } = appme

  // Formata a data para exibição
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className={`${styles.applicationCard} ${isFeatured ? styles.featured : ''}`}>
      {isFeatured && (
        <div className={styles.badge}>Parceria Einstein</div>
      )}
      <div className={styles.cardImage}>
        <img src={urlApp.photo} alt={title} />
      </div>
      <div className={styles.cardContent}>
        <h3>{title}</h3>
        <p className={styles.description}>{about}</p>
        
        {tags && (
          <div className={styles.tags}>
            {tags.map((tag, index) => (
              <span key={index} className={styles.tag}>{tag}</span>
            ))}
          </div>
        )}
        
        <div className={styles.cardFooter}>
          <div className={styles.links}>
            <a href={urlApp.deploy} target="_blank" rel="noopener noreferrer" className={styles.linkDeploy}>
              🔗 Ver Projeto
            </a>
            <a href={urlApp.github} target="_blank" rel="noopener noreferrer" className={styles.linkCode}>
              💻 Ver Código
            </a>
          </div>
          <span className={styles.date}>{formatDate(appme.publishedAt)}</span>
        </div>
      </div>
    </div>
  )
}