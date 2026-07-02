import { useState, useEffect } from 'react'
import styles from './Presentation.module.css'

import logoMongoDB from '../assets/logoMongoDB.svg'
import logoPython from '../assets/logoPython.svg'
import logoSQL from '../assets/logoSQL.svg'
import logoGitBash from '../assets/logoGitBash.svg'
import logoGitHub from '../assets/logoGitHub.svg'
import logoJupyter from '../assets/logoJupyter.svg'
import logoPowerBI from '../assets/logoPowerBI.svg'

const logos: string[] = [
  `${logoPython}`, `${logoSQL}`, `${logoMongoDB}`,
  `${logoJupyter}`, `${logoPowerBI}`, `${logoGitBash}`, `${logoGitHub}`
]

export function Presentation () {
  // ===== TYPEWRITER EFFECT =====
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const texts = [
    'Coleta e limpeza de dados',
    'Análise exploratória de dados',
    'Modelagem dimensional (Star Schema)',
    'Pipelines ETL/ELT em Python',
    'Dashboards interativos em Power BI',
    'Transformo dados em decisões estratégicas'
  ]

  const typingSpeed = 80 // velocidade de digitação (ms)
  const deletingSpeed = 40 // velocidade de deletar (ms)
  const pauseTime = 2000 // pausa entre frases (ms)

  useEffect(() => {
    let timer: NodeJS.Timeout

    if (isPaused) {
      timer = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, pauseTime)
      return () => clearTimeout(timer)
    }

    const currentText = texts[textIndex]

    if (!isDeleting) {
      // DIGITANDO
      if (charIndex < currentText.length) {
        timer = setTimeout(() => {
          setDisplayText(prev => prev + currentText.charAt(charIndex))
          setCharIndex(prev => prev + 1)
        }, typingSpeed)
      } else {
        // TERMINOU DE DIGITAR - FAZ PAUSA
        setIsPaused(true)
      }
    } else {
      // DELETANDO
      if (charIndex > 0) {
        timer = setTimeout(() => {
          setDisplayText(prev => prev.slice(0, -1))
          setCharIndex(prev => prev - 1)
        }, deletingSpeed)
      } else {
        // TERMINOU DE DELETAR - PRÓXIMA FRASE
        setIsDeleting(false)
        setTextIndex(prev => (prev + 1) % texts.length)
      }
    }

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, isPaused, textIndex, texts])

  // ===== ANIMAÇÃO DE ENTRADA =====
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className={`${styles.layout} ${isVisible ? styles.fadeIn : ''}`}>
      <main className={styles.wrapper}>
        <div className={styles.boxmain}>
          <div className={`${styles.box1} ${isVisible ? styles.slideUp : ''}`}>
            <h2 className={styles.text1}>
              <span className={styles.titleHighlight}>Cientista de Dados</span>
            </h2>
            
            {/* TYPEWRITER */}
            <div className={styles.typewriterContainer}>
              <span className={styles.typewriterText}>{displayText}</span>
              <span className={styles.cursor}>|</span>
            </div>

            <p className={styles.description}>
              Matemática de formação com especialização em TI pela 
              Universidade Federal Experimental "Francisco de Miranda" na Venezuela. 
              Minha base matemática me permite compreender profundamente 
              os padrões nos dados.
            </p>
            
            <div className={styles.passionText}>
              <span>Apaixonada por </span>
              <span className={styles.text1}> conectar dados a decisões </span>
              <span>que geram impacto.</span>
            </div>

            <p className={styles.heartText}>
              Gosto <span>&lt;💜/&gt;</span> de criar soluções usáveis, acessíveis e escaláveis.
            </p>

            <p className={styles.text1}>Tech Stack</p>
            <div className={styles.wrap}>
              {logos.map((logo, index) => (
                <img
                  key={index}
                  src={logo}
                  alt={`Logo ${logo.replace(/^.*\/?logo/, '').split('.')[0]}`}
                  title={logo.replace(/^.*\/?logo/, '').split('.')[0]}
                  className={`${styles.logoteach} ${isVisible ? styles.logoFadeIn : ''}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}