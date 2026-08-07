"use client";

import {
  FiSearch,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./AppointmentHeader.module.scss";

const doctors = [
  "All Doctors",
  "Dr. Emily Ross",
  "Dr. David Carter",
  "Dr. Olivia Grant",
  "Dr. James Lawson",
  "Dr. Richard Allen",
];

export default function AppointmentHeader({
  search,
  setSearch,
  doctor,
  setDoctor,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.today}
        >
          Today
        </button>

        <button
          type="button"
          className={styles.month}
        >
          <span>September 2028</span>

          <FiChevronDown />
        </button>
      </div>

      <div className={styles.right}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search patient, treatment, etc"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </div>

        <div className={styles.select}>
          <select
            value={doctor}
            onChange={(e) =>
              setDoctor(
                e.target.value
              )
            }
          >
            {doctors.map(
              (item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              )
            )}
          </select>

          <FiChevronDown />
        </div>

        <div className={styles.navigation}>
          <button
            type="button"
            aria-label="Previous Week"
          >
            <FiChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Next Week"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>
    </header>
  );
}