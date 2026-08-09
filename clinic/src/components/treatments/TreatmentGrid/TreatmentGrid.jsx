"use client";

import TreatmentCard from "../TreatmentCard/TreatmentCard";

import styles from "./TreatmentGrid.module.scss";

export default function TreatmentGrid({
  treatments,
  onEdit,
  onDelete,
}) {
  if (!treatments.length) {
    return (
      <div className={styles.empty}>
        <h3>No Treatments Found</h3>

        <p>
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <section className={styles.grid}>
      {treatments.map((treatment) => (
        <TreatmentCard
          key={treatment.id}
          treatment={treatment}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}