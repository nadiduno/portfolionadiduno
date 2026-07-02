import { ApplicationMain, AppMeType } from './ApplicationMain'
import styles from './DataProject.module.css'

const appsme: AppMeType[] = [
  {
    id: 1,
    title: 'Data Warehouse Hospital Filantrópico',
    about: 'Arquitetura completa com 1.406 pacientes e 6.346 atendimentos. Modelagem dimensional (Star Schema) e pipeline ETL em Python.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/python4.png?raw=true',
      deploy: 'https://es.slideshare.net/slideshow/analisis-de-dados-caso-hospital-projeto-final-feito-em-power-bi/252152744#34',
      github: 'https://github.com/nadiduno/DataCientists'
    },
    publishedAt: new Date('2022-06-20 8:00:00'),
    tags: ['SQL', 'Python', 'Power BI', 'Star Schema', 'Scrum'],
    isFeatured: false
  },
  {
    id: 2,
    title: 'Análise COVID-19 | IBGE',
    about: 'Parceria com Hospital Albert Einstein. Modelagem relacional em SQL com dados públicos do IBGE (3 meses da pandemia) e dashboards Power BI com conformidade LGPD.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/Sql1.png?raw=true',
      deploy: 'https://github.com/nadiduno/DataBaseIBGE',
      github: 'https://github.com/nadiduno/DataBaseIBGE'
    },
    publishedAt: new Date('2022-06-06 20:00:00'),
    tags: ['SQL', 'Power BI', 'Python', 'LGPD', 'ETL'],
    isFeatured: true
  },
  {
    id: 3,
    title: 'Análise de Desigualdade de Gênero',
    about: 'Pipeline completo em Python e MySQL para análise exploratória de desigualdades de gênero e carga de trabalho. Visualizações no Power BI para tomada de decisão.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/python2.png?raw=true',
      deploy: 'https://github.com/nadiduno/DataCientists/blob/main/bdanalytech.ipynb',
      github: 'https://github.com/nadiduno/DataCientists'
    },
    publishedAt: new Date('2023-04-20 23:30:00'),
    tags: ['Python', 'MySQL', 'Power BI', 'Estatística', 'Pandas'],
    isFeatured: false
  }
]

export function DataProjectMain () {
  return (
    <main className={styles.layoutMain}>
      {appsme.map((appme) => {
        return <ApplicationMain key={appme.id} appme={appme} />
      })}
    </main>
  )
}