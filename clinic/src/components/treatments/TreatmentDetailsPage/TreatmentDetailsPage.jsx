"use client";

import Image from "next/image";

import treatmentsData from "../treatmentsData";

import styles from "./TreatmentDetailsPage.module.scss";

export default function TreatmentDetailsPage({ id }) {
  const treatment = treatmentsData.find(
    (item) => item.id === Number(id)
  );

  if (!treatment) {
    return (
      <div className={styles.notFound}>
        Treatment not found.
      </div>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.image}>
        <Image
          src={treatment.image}
          alt={treatment.name}
          width={600}
          height={400}
        />
      </div>

      <div className={styles.content}>
        <span>{treatment.category}</span>

        <h1>{treatment.name}</h1>

        <p>{treatment.description}</p>

        <h3>Doctors</h3>

        <ul>
          {treatment.doctors.map((doctor) => (
            <li key={doctor}>{doctor}</li>
          ))}
        </ul>

        <p>
          <strong>Duration:</strong>{" "}
          {treatment.duration}
        </p>

        <p>
          <strong>Price:</strong> $
          {treatment.price}
        </p>

        <p>
          <strong>Rating:</strong>{" "}
          {treatment.rating}
        </p>
      </div>
    </section>
  );
}