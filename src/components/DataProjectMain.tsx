import { ApplicationMain, AppMeType } from './ApplicationMain'
import styles from './DataProject.module.css'

const appsme: AppMeType[] = [
  {
    id: 1,
    title: 'Teste de Análise de Dados COVID-19 (Parceria Toti Diversidade & Hospital Albert Einstein) | IBGE',
    about: 'Parceria com Hospital Albert Einstein. Modelagem relacional em SQL com dados públicos do IBGE (3 meses da pandemia) e dashboards Power BI com conformidade LGPD.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/App10.png?raw=true',
      deploy: 'https://es.slideshare.net/slideshow/teste-analista-de-dados-nadiveth-dunopdf/252551151',
      github: 'https://github.com/nadiduno/DataBaseIBGE'
    },
    publishedAt: new Date('2022-06-06 20:00:00'),
    tags: ['SQL', 'Power BI', 'Python', 'LGPD', 'ETL'],
    isFeatured: true
  },
  {
    id: 2,
    title: 'Arquitetura de Data Warehouse para Hospital Filantrópico  | Trabalho colaborativo ',
    about: 'Arquitetura completa com 1.406 pacientes e 6.346 atendimentos. Modelagem dimensional (Star Schema) e pipeline ETL em Python.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/App11.png?raw=true',
      deploy: 'https://es.slideshare.net/slideshow/analisis-de-dados-caso-hospital-projeto-final-feito-em-power-bi/252152744',
      github: 'https://github.com/nadiduno/DataCientists'
    },
    publishedAt: new Date('2022-06-20 8:00:00'),
    tags: ['SQL', 'Python', 'Power BI', 'Star Schema', 'Scrum'],
    isFeatured: false
  },
  {
    id: 3,
    title: 'Desafio de Dados - Análise de Desigualdade de Gênero | Instituto Brasileiro de Pesquisa',
    about: 'Pipeline completo em Python e MySQL para análise exploratória de desigualdades de gênero e carga de trabalho. Visualizações no Power BI para tomada de decisão.',
    urlApp: {
      photo: 'https://github.com/nadiduno/portfolionadiduno/blob/main/src/assets/App12.png?raw=true',
      deploy: 'https://es.slideshare.net/slideshow/desafio-de-dados-analise-de-desigualdade-de-genero-speedhiring-2023/288347336',
      github: 'https://github.com/nadiduno/DataCientists/tree/main'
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