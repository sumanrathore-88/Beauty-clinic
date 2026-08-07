"use client";

import { useState } from "react";

import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./SurgeryHeader.module.scss";

const viewOptions = [
  "Day",
  "Week",
  "Month",
];

export default function SurgeryHeader({
  room,
  setRoom,
  doctor,
  setDoctor,
}) {
  const [view, setView] =
    useState("Day");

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
          className={styles.nav}
          aria-label="Previous"
        >
          <FiChevronLeft />
        </button>

        <button
          type="button"
          className={styles.nav}
          aria-label="Next"
        >
          <FiChevronRight />
        </button>

        <button
          type="button"
          className={styles.month}
        >
          September 2026

          <FiChevronDown />
        </button>
      </div>

      <div className={styles.right}>
        <div className={styles.select}>
          <select
            value={room}
            onChange={(e) =>
              setRoom(
                e.target.value
              )
            }
          >
            <option>
              Rooms
            </option>
            <option>
              OR 1
            </option>
            <option>
              OR 2
            </option>
            <option>
              OR 3
            </option>
          </select>

          <FiChevronDown />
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
            <option>
              Doctors
            </option>

            <option>
              Dr. Olivia Grant
            </option>

            <option>
              Dr. Emily Ross
            </option>

            <option>
              Dr. Richard Allen
            </option>

            <option>
              Dr. James Lawson
            </option>

            <option>
              Dr. Clara Lee
            </option>
          </select>

          <FiChevronDown />
        </div>

        <div
          className={styles.viewSwitcher}
        >
          {viewOptions.map(
            (item) => (
              <button
                key={item}
                type="button"
                onClick={() =>
                  setView(item)
                }
                className={
                  view === item
                    ? styles.active
                    : ""
                }
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>
    </header>
  );
}