"use client";

import {
  FiCalendar,
  FiChevronDown,
  FiSearch,
  FiPlus,
} from "react-icons/fi";

import styles from "./PaymentsToolbar.module.scss";

export default function PaymentsToolbar({
  search,
  setSearch,
  customer,
  setCustomer,
  status,
  setStatus,
  customerOptions,
  statusOptions,
  onAdd,
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.filters}>
        {/* Date */}
        <button
          type="button"
          className={styles.filterButton}
        >
          <FiCalendar />

          <span>
            20 Sep - 8 Oct 2028
          </span>

          <FiChevronDown />
        </button>

        {/* Customer */}
        <div className={styles.select}>
          <select
            value={customer}
            onChange={(e) =>
              setCustomer(
                e.target.value
              )
            }
          >
            {customerOptions.map(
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

        {/* Status */}
        <div className={styles.select}>
          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
          >
            {statusOptions.map(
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
      </div>

      <div className={styles.right}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search invoice ID, patient, etc"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />
        </div>

        <button
          type="button"
          className={styles.addButton}
          onClick={onAdd}
        >
          <FiPlus />

          <span>Add Invoice</span>
        </button>
      </div>
    </div>
  );
}