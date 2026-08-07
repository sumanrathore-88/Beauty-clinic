"use client";

import {
  FiSearch,
  FiPlus,
} from "react-icons/fi";

import styles from "./PatientsToolbar.module.scss";

export default function PatientsToolbar({
  search,
  setSearch,
  doctor,
  setDoctor,
  status,
  setStatus,
  sort,
  setSort,
  onAdd,
}) {
  return (
    <section className={styles.toolbar}>
      <div className={styles.left}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search patient..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={doctor}
          onChange={(e) =>
            setDoctor(e.target.value)
          }
        >
          <option value="All">
            All Doctors
          </option>

          <option value="Dr. Olivia Grant">
            Dr. Olivia Grant
          </option>

          <option value="Dr. David Carter">
            Dr. David Carter
          </option>

          <option value="Dr. Emily Ross">
            Dr. Emily Ross
          </option>

          <option value="Dr. James Lawson">
            Dr. James Lawson
          </option>
        </select>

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

          <option value="In Progress">
            In Progress
          </option>
        </select>

        <select
          value={sort}
          onChange={(e) =>
            setSort(e.target.value)
          }
        >
          <option value="name">
            Name
          </option>

          <option value="newest">
            Newest
          </option>

          <option value="oldest">
            Oldest
          </option>
        </select>
      </div>

      <button
        className={styles.addButton}
        onClick={onAdd}
      >
        <FiPlus />

        <span>Add Patient</span>
      </button>
    </section>
  );
}