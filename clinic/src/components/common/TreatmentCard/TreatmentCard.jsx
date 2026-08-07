import styles from "./TreatmentCard.module.scss";

export default function TreatmentCard({ treatment }) {
  return (
    <article className={styles.card}>
      <div className={`${styles.icon} ${styles[treatment.color]}`} />

      <div className={styles.content}>
        <h4>{treatment.title}</h4>

        <p>{treatment.patients} Patients</p>
      </div>

      <span>{treatment.duration}</span>
    </article>
  );
}