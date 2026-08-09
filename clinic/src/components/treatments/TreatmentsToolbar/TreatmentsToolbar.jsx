"use client";

import {
  FiSearch,
  FiFilter,
  FiPlus,
  FiChevronDown,
} from "react-icons/fi";

import styles from "./TreatmentsToolbar.module.scss";

export default function TreatmentsToolbar({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  onAdd,
}) {
  return (
    <div className={styles.toolbar}>
      {/* Top */}
      <div className={styles.top}>
        <div className={styles.tabs}>
          {[
            "All Treatments",
            "Non-Surgical",
            "Surgical",
          ].map((item) => (
            <button
              key={item}
              className={
                category === item
                  ? styles.active
                  : ""
              }
              onClick={() =>
                setCategory(item)
              }
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className={styles.addBtn}
          onClick={onAdd}
        >
          <FiPlus />

          <span>Add Treatment</span>
        </button>
      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search treatment..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className={styles.select}>
          <select>
            <option>
              All Doctors
            </option>

            <option>
              Dr. Emily Ross
            </option>

            <option>
              Dr. David Carter
            </option>

            <option>
              Dr. Olivia Grant
            </option>
          </select>

          <FiChevronDown />
        </div>

        <div className={styles.select}>
          <select
            value={sort}
            onChange={(e) =>
              setSort(e.target.value)
            }
          >
            <option>
              Treatment
            </option>

            <option>
              Price
            </option>

            <option>
              Rating
            </option>
          </select>

          <FiChevronDown />
        </div>

        <button className={styles.filter}>
          <FiFilter />

          <span>Filter</span>
        </button>
      </div>
    </div>
  );
}