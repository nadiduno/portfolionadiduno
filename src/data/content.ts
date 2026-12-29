import bebidas from '../assets/site/bebidas.webp'
import flyflix from '../assets/site/flyflix.webp'
import hospital from '../assets/site/hospital.webp'
import migrantes from '../assets/site/migrantes.webp'
import pesquisa from '../assets/site/pesquisa.webp'
import satisfacao from '../assets/site/satisfacao.webp'
import toters from '../assets/site/toters.webp'
import vendasCategoria from '../assets/site/vendas-categoria.webp'
import vilaMoveis from '../assets/site/vila-moveis.webp'

export interface Link {
  label: string
  href: string
}

export interface Project {
  name: string
  context: string
  metric: string
  metricLabel: string
  summary: string
  results: string[]
  note?: string
  tags: string[]
  links: Link[]
  image?: { src: string, alt: string }
}

export interface Dashboard {
  name: string
  about: string
  image: string
  links: Link[]
}

export interface Role {
  period: string
  title: string
  place: string
  result: string
}

// Cole aqui o link de compartilhamento do painel publicado no Looker Studio.
// Enquanto estiver vazio, o botão não aparece no site.
const lookerStudioUrl: string = ''

const powerBi = (id: string): string => `https://app.powerbi.com/view?r=${id}`

export const contact = {
  email: 'nadiduno@gmail.com',
  whatsapp: 'https://wa.me/5511917592161?text=Ol%C3%A1%20Nadi!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar',
  github: 'https://github.com/nadiduno'
}

// Aparecem na abertura e no contato, nesta ordem.
export const socials: Link[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nadiduno' },
  { label: 'Instagram', href: 'https://www.instagram.com/nadiduno.dev' },
  { label: 'Blog', href: 'https://devrelnadiduno.blogspot.com' }
]

export const highlights = [
  { value: '83%', label: 'dos casos rotulados encontrados revisando só 10% das transações', source: 'Agente Financeiro, dados sintéticos' },
  { value: '30%', label: 'menos tempo de resposta às dúvidas, com pipelines em Python e SQL', source: 'Toti Diversidade, trabalho voluntário' },
  { value: '4 → 8', label: 'em 10 respostas de IA aprovadas em revisão humana', source: 'LinguaBit, MVP em testes' },
  { value: '1.200+', label: 'idosos em alfabetização digital, com uma equipe de 14 pessoas', source: 'Câmara Municipal de Chacao' }
]

export const projects: Project[] = [
  {
    name: 'Agente Financeiro',
    context: 'Bootcamp DIO, 2026. Dados sintéticos.',
    metric: '0,775',
    metricLabel: 'de PR-AUC, contra 0,357 da regra simples',
    summary: 'Prioriza transações suspeitas para uma pessoa revisar e explica cada caso com IA generativa.',
    results: [
      'Rejeitou os 10 tipos de texto inválido da avaliação de alucinação.',
      'Reduziu de 17,8 mil para cerca de 4 mil caracteres o contexto enviado ao modelo.',
      '175 testes, 91% de cobertura, API em FastAPI e deploy só depois do CI.'
    ],
    tags: ['Python', 'Scikit-learn', 'CrewAI', 'MCP', 'FastAPI', 'Docker'],
    links: [{ label: 'Código do Agente Financeiro', href: 'https://github.com/nadiduno/AgenteFinanceiroBradesco' }]
  },
  {
    name: 'FlyFlix',
    context: 'TCC em grupo de 5 pessoas, Fly Educação, 2026.',
    metric: '17 de 17',
    metricLabel: 'evasões identificadas em um teste com 42 alunas',
    summary: 'Modelo de evasão com uma fila de acolhimento: quem decide e conversa é sempre uma pessoa.',
    results: [
      'Harmonizou 163 colunas em 15 conceitos, em uma base de 2.380 inscrições.',
      'Para chegar às 17, a equipe conversaria com 31 alunas.',
      'Criou um painel acessível que nunca mostra o risco individual.'
    ],
    note: 'A base é pequena: na validação cruzada, a precisão média foi 0,52 contra 0,40 do piso (p = 0,33). O sinal ainda não supera o acaso com segurança.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'React', 'LGPD'],
    links: [{ label: 'Código do FlyFlix', href: 'https://github.com/nadiduno/TCCFlyGrupo4' }],
    image: { src: flyflix, alt: 'Painel do FlyFlix com a fila de acolhimento, em dados de exemplo' }
  },
  {
    name: 'LinguaBit',
    context: 'Projeto próprio, 2026. MVP em testes.',
    metric: '6 agentes',
    metricLabel: 'de IA coordenados por um roteador em código',
    summary: 'Assistente no Telegram que ensina português e inglês para TI a migrantes, refugiados e comunidades tradicionais.',
    results: [
      'Dobrou as respostas aprovadas em revisão humana, de 4 para 8 em 10.',
      'Mascara dados pessoais antes de enviar o texto ao modelo.',
      'Transforma cada falha em teste de regressão.'
    ],
    tags: ['Python', 'Gemini', 'Claude', 'Ollama', 'FastAPI', 'Telegram'],
    links: [{ label: 'Código do LinguaBit', href: 'https://github.com/nadiduno/LinguaBit' }]
  },
  {
    name: 'DiversiVaga',
    context: 'Projeto próprio, 2026. Em construção.',
    metric: '207 testes',
    metricLabel: 'automatizados, mais 11 de ponta a ponta',
    summary: 'Agentes de IA que ajudam pessoas de comunidades vulneráveis a adaptar o currículo a cada vaga, sem inventar experiências.',
    results: [
      'Um validador em código confere cada afirmação escrita pela IA.',
      'Processamento local, criptografia e revisão humana antes de qualquer envio.'
    ],
    tags: ['CrewAI', 'MCP', 'Ollama', 'FastAPI', 'React'],
    links: []
  },
  {
    name: 'BioDados',
    context: 'Em colaboração com Beatriz Fonseca, na ideia do negócio, nas regras e no planejamento, 2026.',
    metric: '5 agentes',
    metricLabel: 'transformam a foto de um inseto em diário narrado',
    summary: 'Visão computacional para educação acessível, pensada para crianças e pessoas com baixa visão.',
    results: [
      'Confere o nome da espécie na base científica GBIF.',
      'Interface com leitura em voz alta e alto contraste (WCAG 2.2).'
    ],
    tags: ['Python', 'Gemini', 'U²-Net', 'PostgreSQL', 'Next.js'],
    links: []
  },
  {
    name: 'Pipeline com PySpark',
    context: 'Dados públicos, 2026.',
    metric: '5 milhões+',
    metricLabel: 'de registros governamentais processados',
    summary: 'Pipeline ETL distribuído que grava em Apache Parquet e evita falhas por falta de memória.',
    results: [],
    tags: ['PySpark', 'Apache Parquet', 'Google Colab'],
    links: [{ label: 'Descrição do pipeline', href: 'https://github.com/nadiduno/PipelineAn-liseGovernamental-' }]
  }
]

export const dashboards: Dashboard[] = [
  {
    name: 'Projetos de pesquisa no Brasil',
    about: 'Projetos, custos e equipe de um instituto fictício, por região e área. Em grupo, no desafio Toti 2023.',
    image: pesquisa,
    links: [
      ...(lookerStudioUrl !== '' ? [{ label: 'Abrir no Looker Studio', href: lookerStudioUrl }] : []),
      { label: 'Abrir no Power BI', href: powerBi('eyJrIjoiMWYxMTVkZjUtMTI2OS00NzBmLWI1MGMtOWQ0Nzc2YzMzNzVkIiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') },
      { label: 'Dados e SQL', href: 'https://github.com/nadiduno/DataCientists' }
    ]
  },
  {
    name: 'Hospital filantrópico',
    about: '1.406 pacientes e 6.346 atendimentos em um modelo dimensional (Star Schema), com ETL em Python. Em grupo, 2022.',
    image: hospital,
    links: [{ label: 'Ver apresentação', href: 'https://es.slideshare.net/slideshow/analisis-de-dados-caso-hospital-projeto-final-feito-em-power-bi/252152744' }]
  },
  {
    name: 'Satisfação de clientes',
    about: 'NPS de um banco digital por período, região e gerente.',
    image: satisfacao,
    links: [{ label: 'Abrir no Power BI', href: powerBi('eyJrIjoiNTcyMTFmYzItMTExNS00MDMxLThkNDctOGE5N2JjNTQ4OGM0IiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') }]
  },
  {
    name: 'Empregabilidade de migrantes',
    about: 'Trabalho, país de origem e idiomas de migrantes na Bahia.',
    image: migrantes,
    links: [{ label: 'Abrir no Power BI', href: powerBi('eyJrIjoiOGVmMjlhZjctNGJjYi00Mjk0LWI4ZDItMzI1MDllOGQ4MGY5IiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') }]
  },
  {
    name: 'Vendas de bebidas',
    about: 'Receita e lucro por trimestre, produto e equipe de vendas.',
    image: bebidas,
    links: [{ label: 'Abrir no Power BI', href: powerBi('eyJrIjoiMDEwZjJkYzQtYTBmMC00ZWE3LWI5MjktZDJhZTUzODI2NjVhIiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') }]
  },
  {
    name: 'Vendas por categoria',
    about: 'Custo, faturamento e lucro de uma loja virtual, com filtros por produto e loja.',
    image: vendasCategoria,
    links: [{ label: 'Abrir no Power BI', href: powerBi('eyJrIjoiOWViNzY0NTctNzhkMC00MzRlLWE1ZjEtMmNjN2IyZWY4ZWNhIiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') }]
  },
  {
    name: 'Vila Móveis',
    about: 'Relatório de vendas do primeiro trimestre, por produto e região.',
    image: vilaMoveis,
    links: [
      { label: 'Abrir no Power BI', href: powerBi('eyJrIjoiODE4YTEyOTAtZjY1YS00Njc0LWEyM2YtNzBhZTQxZjcxMDNkIiwidCI6IjE0YmU1ZTFkLTM2MGYtNDg0Ni1iNGIwLTJlNTkzNzc1NmQwZCJ9') },
      { label: 'Ver apresentação', href: 'https://pt.slideshare.net/nadi192002/projeto-power-bi-nadiveth-dunopdf' }
    ]
  }
]

export const sqlProject = {
  name: 'PNAD COVID-19, do IBGE',
  about: '6 arquivos de microdados públicos integrados em um modelo relacional normalizado, com ETL, CTEs e painéis em Power BI. Desafio da Toti Diversidade com o Hospital Albert Einstein, 2022.',
  links: [
    { label: 'Código SQL', href: 'https://github.com/nadiduno/DataBaseIBGE' },
    { label: 'Ver apresentação', href: 'https://es.slideshare.net/slideshow/teste-analista-de-dados-nadiveth-dunopdf/252551151' }
  ]
}

export const socialImage = toters

export const webProjects: Link[] = [
  { label: 'Fly Recursos', href: 'https://flyrecursos.vercel.app/' },
  { label: 'Toti Lunch, cardápio digital', href: 'https://toti-lunch.vercel.app/' },
  { label: 'Timer Pomodoro', href: 'https://timerpomodoro-ten.vercel.app/' },
  { label: 'DevPost', href: 'https://post-nadiduno.vercel.app/' },
  { label: 'Galeria com API do Unsplash', href: 'https://gallery-unsplash-nadiduno.vercel.app/' },
  { label: 'E-commerce de canecas e camisetas', href: 'https://ecommercemarmitech.vercel.app/' },
  { label: 'Finanças pessoais', href: 'https://financeperson.vercel.app/' }
]

export const roles: Role[] = [
  { period: '2026 até hoje', title: 'Dados e Conteúdo Pedagógico', place: 'diversiData, Lab Digital da Amazônia, voluntária', result: 'Contribui com os roteiros de Python e Git/GitHub de uma formação para comunidades da Amazônia.' },
  { period: '2025 até hoje', title: 'Líder de Estratégia e Modelagem de Dados', place: 'Fly Educação, voluntária', result: 'Lidera as regras de negócio e a modelagem de dados de uma plataforma da ONG, que apoia cerca de 8.300 alunas, mulheres em situação de risco no Brasil.' },
  { period: '2024', title: 'Líder de Estratégia e Modelagem de Dados', place: 'Toters do Bem, SOS Rio Grande do Sul, voluntária', result: 'Com uma equipe de 21 pessoas, viabilizou o atendimento de 28 migrantes por 8 psicólogos voluntários.' },
  { period: '2023 a 2024', title: 'Analista de Dados', place: 'Toti Diversidade, voluntária', result: 'Reduziu em 30% o tempo de resposta às dúvidas e automatizou painéis de desempenho dos estudantes.' },
  { period: '2007 a 2012', title: 'Coordenadora de Ciência e Tecnologia', place: 'Câmara Municipal de Chacao, Venezuela', result: 'Liderou 14 pessoas e levou alfabetização digital a mais de 1.200 idosos, com aprendizado mais de 60% maior.' },
  { period: '2005 a 2006', title: 'Professora de Matemática e Informática', place: 'Colégio CEDAIN, Venezuela', result: 'Ensinou álgebra, trigonometria, estatística básica e informática.' }
]

export const skills = [
  { area: 'Dados e BI', items: 'SQL, Python, Pandas, Power BI, Excel avançado, ETL, modelagem relacional e dimensional' },
  { area: 'Engenharia', items: 'PySpark, Apache Parquet, FastAPI, Docker, Git, CI/CD' },
  { area: 'Machine learning', items: 'Scikit-learn, classificação, detecção de anomalias, validação cruzada' },
  { area: 'IA generativa', items: 'RAG, GraphRAG, CrewAI, MCP, Ollama, guardrails' }
]

export const education = [
  'Licenciatura em Educação em Matemática, Universidade Francisco de Miranda (UNEFM), Venezuela, 1999 a 2004',
  'Ciência de Dados e Inteligência Artificial, 80h, Fly Educação e Alura, 2026',
  'Análise de Dados, 168h, Toti Diversidade e Hospital Albert Einstein, 2022',
  'Python for Data Science, AI & Development, 24h, IBM e Coursera, 2026',
  'Python e Django, 130h, WoMakersCode, 2024',
  'Hackathon de IA Generativa, Avanade e FIAP, 2026'
]
