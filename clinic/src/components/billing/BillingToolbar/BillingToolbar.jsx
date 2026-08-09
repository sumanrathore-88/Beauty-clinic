"use client";

import {
  FiSearch,
  FiPlus,
  FiFilter,
  FiCalendar,
  FiChevronDown,
} from "react-icons/fi";

import styles from "./BillingToolbar.module.scss";

export default function BillingToolbar({
  search,
  setSearch,
  status,
  setStatus,
  sort,
  setSort,
  onAdd,
}) {
  return (
    <section className={styles.toolbar}>
      {/* Left Side */}
      <div className={styles.left}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search invoice, patient..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <div className={styles.select}>
          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
          >
            <option value="All">
              All Status
            </option>

            <option value="Paid">
              Paid
            </option>

            <option value="Pending">
              Pending
            </option>

            <option value="Cancelled">
              Cancelled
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
            <option value="Newest">
              Newest
            </option>

            <option value="Oldest">
              Oldest
            </option>

            <option value="Amount">
              Amount
            </option>
          </select>

          <FiChevronDown />
        </div>
      </div>

      {/* Right Side */}
      <div className={styles.right}>
        <button className={styles.dateBtn}>
          <FiCalendar />

          <span>This Month</span>
        </button>

        <button className={styles.filterBtn}>
          <FiFilter />

          <span>Filter</span>
        </button>

        <button
          className={styles.addBtn}
          onClick={onAdd}
        >
          <FiPlus />

          <span>Add Payment</span>
        </button>
      </div>
    </section>
  );
}