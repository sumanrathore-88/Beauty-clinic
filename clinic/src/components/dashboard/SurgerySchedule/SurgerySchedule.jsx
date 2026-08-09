import {
  FiCheck,
  FiPlus,
} from "react-icons/fi";

import surgeryScheduleData from "./surgeryScheduleData";

import styles from "./SurgerySchedule.module.scss";

export default function SurgerySchedule() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3>Surgery Schedules</h3>
          <p>Tuesday, 5 Sep 2028</p>
        </div>

        <button className={styles.add}>
          <FiPlus />
        </button>
      </div>

      <div className={styles.list}>
        {surgeryScheduleData.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div className={styles.left}>
              <div
                className={`${styles.checkbox} ${
                  item.checked ? styles.checked : ""
                }`}
              >
                {item.checked && <FiCheck />}
              </div>

              <div className={styles.info}>
                <h4>{item.doctor}</h4>
                <span>{item.patient}</span>
              </div>
            </div>

            <div className={styles.right}>
              <div className={styles.room}>
                {item.room}
              </div>

              <small>{item.time}</small>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.viewButton}>
        View All Schedule
      </button>
    </section>
  );
}