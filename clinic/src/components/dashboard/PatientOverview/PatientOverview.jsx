import PatientOverviewChart from "./PatientOverviewChart";
import patientOverviewData from "./patientOverviewData";

import styles from "./PatientOverview.module.scss";

export default function PatientOverview() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Patient Overview</h3>

        <select>
          <option>Monthly</option>
        </select>
      </div>

      <PatientOverviewChart />

      <div className={styles.total}>
        <span>Total Patient</span>

        <h2>3,245</h2>
      </div>

      <div className={styles.list}>
        {patientOverviewData.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div className={styles.left}>
              <span
                className={styles.color}
                style={{
                  background: item.color,
                }}
              />

              <p>{item.percent}%</p>

              <strong>{item.label}</strong>
            </div>

            <span>{item.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}