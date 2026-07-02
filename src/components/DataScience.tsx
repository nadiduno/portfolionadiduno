import styles from './DataScience.module.css'
import { DataProject } from './DataProject'
import { DataProjectMain } from './DataProjectMain'

export function DataScience () {
  return (
    <div className={styles.layout}>
      <p className={styles.textmain}>Em dados</p>
      <p>
        Construo pipelines de dados, modelo arquiteturas em Data Warehouse e 
        crio dashboards interativos para transformar dados brutos em insights estratégicos.
      </p>
      <hr />
      <div className={styles.wrap}>
        <DataProjectMain />
        <DataProject />
      </div>
    </div>
  )
}