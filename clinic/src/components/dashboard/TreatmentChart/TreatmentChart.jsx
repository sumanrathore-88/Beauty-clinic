import treatmentData from "./treatmentData";

import styles from "./TreatmentChart.module.scss";

export default function TreatmentChart() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Patients by Treatment</h3>
        <p>Most popular treatments this month</p>
      </div>

      <div className={styles.list}>
        {treatmentData.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div className={styles.top}>
              <h4>{item.name}</h4>

              <span>{item.patients} Patients</span>
            </div>

            <div className={styles.progress}>
              <div
                className={styles.fill}
                style={{
                  width: `${item.percentage}%`,
                  background: item.color,
                }}
              />
            </div>

            <div className={styles.bottom}>
              <strong>{item.percentage}%</strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}