"use client";

import DoctorCard from "../DoctorCard/DoctorCard";

import styles from "./DoctorGrid.module.scss";

export default function DoctorGrid({
  doctors,
  onEdit,
  onDelete,
}) {
  if (doctors.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>No Doctors Found</h3>

        <p>
          Try changing the search or filters.
        </p>
      </div>
    );
  }

  return (
    <section className={styles.grid}>
      {doctors.map((doctor) => (
        <DoctorCard
          key={doctor.id}
          doctor={doctor}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}