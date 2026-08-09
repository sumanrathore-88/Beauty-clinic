"use client";

import {
  FiSearch,
  FiPlus,
  FiChevronDown,
} from "react-icons/fi";

import styles from "./DoctorToolbar.module.scss";

export default function DoctorToolbar({
  onAdd,
  search,
  setSearch,
  specialization,
  setSpecialization,
  status,
  setStatus,
}) {
  return (
    <div className={styles.toolbar}>
      {/* Left Side */}
      <div className={styles.left}>
        <div className={styles.filter}>
          <select
            value={specialization}
            onChange={(e) =>
              setSpecialization(e.target.value)
            }
          >
            <option value="All">
              All Specializations
            </option>

            <option value="Dermatology">
              Dermatology
            </option>

            <option value="Cosmetic Surgery">
              Cosmetic Surgery
            </option>

            <option value="Plastic Surgery">
              Plastic Surgery
            </option>

            <option value="Laser Treatments">
              Laser Treatments
            </option>

            <option value="Hair Restoration">
              Hair Restoration
            </option>
          </select>

          <FiChevronDown />
        </div>

        <div className={styles.filter}>
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Available">
              Available
            </option>

            <option value="Busy">
              Busy
            </option>

            <option value="Offline">
              Offline
            </option>
          </select>

          <FiChevronDown />
        </div>
      </div>

      {/* Right Side */}
      <div className={styles.right}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search doctor..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <button
          type="button"
          className={styles.addBtn}
          onClick={onAdd}
        >
          <FiPlus />

          <span>Add Doctors</span>
        </button>
      </div>
    </div>
  );
}