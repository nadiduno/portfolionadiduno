import { useState, useEffect } from 'react'
import styles from './Presentation.module.css'
import logoMongoDB from '../assets/logoMongoDB.svg'
import logoPython from '../assets/logoPython.svg'
import logoSQL from '../assets/logoSQL.svg'
import logoGitBash from '../assets/logoGitBash.svg'
import logoGitHub from '../assets/logoGitHub.svg'
import logoJupyter from '../assets/logoJupyter.svg'
import logoPowerBI from '../assets/logoPowerBI.svg'

const logos: string[] = [`${logoPython}`, `${logoSQL}`, `${logoMongoDB}`,`${logoJupyter}`, `${logoPowerBI}`,`${logoGitBash}`, `${logoGitHub}`]

export function Presentation () {
  const [textIndex, setTextIndex] = useState(0)
  // ALTERADO: Foco em Engenharia de Dados
  const texts = [
    'Sou Cientista de Dados', 
    'Sou Engenheira de Dados em formação', 
    'Transformo dados em decisões estratégicas'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prevIndex) => (prevIndex + 1) % texts.length)
    }, 5000)
    return () => { clearInterval(interval) }
  }, [])

  return (
    <div className={styles.layout}>
      <main className={styles.wrapper}>
        <div className={styles.boxmain}>
          <div className={styles.box1}>
            <h1 className={styles.textdynamic}>{texts[textIndex]}</h1>
            <p>
              Matemática de formação com especialização em TI pela 
              Universidade Federal "Francisco de Miranda" na Venezuela. 
              Minha base matemática me permite compreender profundamente 
              os padrões nos dados.
            </p>
            <span>Apaixonada por </span>
            <span className={styles.text1}> conectar dados a decisões </span>
            <span>que geram impacto, especialmente na área da saúde.</span>
            <br />
            <br />
            <p>Gosto {'<💜/>'} de criar soluções usáveis, acessíveis e escaláveis.</p>
            <p className={styles.text1}>Tech Stack</p>
            <div className={styles.wrap}>
              {logos.map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Logo ${logo.replace(/^.*\/?logo/, '').split('.')[0]}`}
                  title={logo.replace(/^.*\/?logo/, '').split('.')[0]}
                  className={styles.logoteach}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}