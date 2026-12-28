import { Career } from './components/Career'
import { Contact } from './components/Contact'
import { Dashboards } from './components/Dashboards'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

import './global.css'

export function App (): JSX.Element {
  return (
    <>
      <a className="skip" href="#projetos">Ir para os projetos</a>
      <Hero />
      <main>
        <Projects />
        <Dashboards />
        <Career />
      </main>
      <Contact />
    </>
  )
}
