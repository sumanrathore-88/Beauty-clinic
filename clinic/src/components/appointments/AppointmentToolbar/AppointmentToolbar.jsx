"use client";

import {
  FiSearch,
  FiPlus,
  FiDownload,
} from "react-icons/fi";

import styles from "./AppointmentToolbar.module.scss";

export default function AppointmentToolbar({
  search,
  setSearch,
  status,
  setStatus,
  onAdd,
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.left}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search patient, doctor or treatment..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="All">
            All Status
          </option>

          <option value="Scheduled">
            Scheduled
          </option>

          <option value="Completed">
            Completed
          </option>

          <option value="Cancelled">
            Cancelled
          </option>
        </select>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.export}
        >
          <FiDownload />

          Export
        </button>

        <button
          type="button"
          className={styles.add}
          onClick={onAdd}
        >
          <FiPlus />

          Add Appointment
        </button>
      </div>
    </div>
  );
}