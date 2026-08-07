import Image from "next/image";
import { FiMoreVertical } from "react-icons/fi";

import treatmentsData from "./treatmentsData";

import styles from "./PopularTreatments.module.scss";

export default function PopularTreatments() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3>Popular Treatments</h3>
          <p>Top booked treatments this month</p>
        </div>

        <button className={styles.viewAll}>
          View All
        </button>
      </div>

      <div className={styles.list}>
        {treatmentsData.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div className={styles.left}>
              <div className={styles.image}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                />
              </div>

              <div className={styles.info}>
                <h4>{item.name}</h4>

                <p>{item.doctor}</p>

                <div className={styles.meta}>
                  <span>{item.price}</span>
                  <span>{item.duration}</span>
                </div>
              </div>
            </div>

            <div className={styles.right}>
              <span
                className={`${styles.status} ${
                  item.status === "Available"
                    ? styles.available
                    : styles.booked
                }`}
              >
                {item.status}
              </span>

              <button className={styles.menu}>
                <FiMoreVertical />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}