import styles from './DataScience.module.css'
import { DataProject } from './DataProject'
import { DataProjectMain } from './DataProjectMain'

export function DataScience () {
  return (
    <div className={styles.layout}>
      <p className={styles.textmain}>Em dados</p>
      <p className={styles.text2}>
        Construo pipelines de dados, modelo arquiteturas em Data Warehouse e 
        crio dashboards interativos para transformar dados brutos em insights estratégicos.
      </p>
      <hr />
      <div className={styles.wrap}>
        <DataProjectMain />
      </div>
      <div className={styles.section}>
        <p className={styles.textmain}>Visualização - Dados que contam história</p>
        <p className={styles.text2}>
          Crio dashboards interativos que traduzem dados complexos em 
          narrativas visuais claras, facilitando a tomada de decisão 
          em diferentes áreas de negócio.
        </p>
        <hr />
        <div className={styles.wrap}>
          <DataProject />
        </div>
    </div>
    </div>
  )
}