import patientStatusData from "./patientStatusData";

import styles from "./PatientStatus.module.scss";

export default function PatientStatus() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Patient Status</h3>

        <button>View All</button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Treatment</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {patientStatusData.map((item) => (
            <tr key={item.id}>
              <td>
                <div className={styles.patient}>
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <span>{item.name}</span>
                </div>
              </td>

              <td>{item.treatment}</td>

              <td>{item.doctor}</td>

              <td>{item.date}</td>

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[
                      item.status
                        .toLowerCase()
                        .replace(" ", "")
                    ]
                  }`}
                >
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}