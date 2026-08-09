"use client";

import Image from "next/image";
import Link from "next/link";

import {
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import styles from "./PatientsTable.module.scss";

export default function PatientsTable({
  patients,
  onEdit,
  onDelete,
}) {
  if (!patients.length) {
    return (
      <div className={styles.empty}>
        No patients found.
      </div>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Treatment</th>
            <th>Appointment</th>
            <th>Status</th>
            <th className={styles.actionsHead}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>
                <div className={styles.patient}>
                  <Image
                    src={patient.image}
                    alt={patient.name}
                    width={52}
                    height={52}
                  />

                  <div>
                    <h4>{patient.name}</h4>

                    <span>{patient.email}</span>
                  </div>
                </div>
              </td>

              <td>{patient.doctor}</td>

              <td>{patient.treatment}</td>

              <td>
                <div className={styles.date}>
                  <strong>{patient.date}</strong>

                  <small>{patient.time}</small>
                </div>
              </td>

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[
                      patient.status
                        .toLowerCase()
                        .replace(/\s/g, "")
                    ]
                  }`}
                >
                  {patient.status}
                </span>
              </td>

              <td>
                <div className={styles.actions}>
                  <Link
                    href={`/patients/${patient.id}`}
                    className={styles.view}
                  >
                    <FiEye />
                  </Link>

                  <button
                    className={styles.edit}
                    onClick={() =>
                      onEdit(patient)
                    }
                  >
                    <FiEdit2 />
                  </button>

                  <button
                    className={styles.delete}
                    onClick={() =>
                      onDelete(patient)
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}