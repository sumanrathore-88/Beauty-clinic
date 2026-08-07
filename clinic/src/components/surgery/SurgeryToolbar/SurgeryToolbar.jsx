"use client";

import { useState } from "react";

import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronDown,
} from "react-icons/fi";

import styles from "./SurgeryToolbar.module.scss";

export default function SurgeryToolbar() {
  const [room, setRoom] = useState("Rooms");
  const [doctor, setDoctor] = useState("Doctors");
  const [view, setView] = useState("Day");

  return (
    <div className={styles.toolbar}>
      {/* Left */}
      <div className={styles.left}>
        <button className={styles.today}>
          Today
        </button>

        <button className={styles.arrow}>
          <FiChevronLeft />
        </button>

        <button className={styles.arrow}>
          <FiChevronRight />
        </button>

        <button className={styles.month}>
          September 2028

          <FiChevronDown />
        </button>
      </div>

      {/* Right */}
      <div className={styles.right}>
        <div className={styles.select}>
          <select
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          >
            <option>Rooms</option>
            <option>OR 1</option>
            <option>OR 2</option>
            <option>OR 3</option>
          </select>

          <FiChevronDown />
        </div>

        <div className={styles.select}>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          >
            <option>Doctors</option>
            <option>Dr. Olivia Grant</option>
            <option>Dr. James Lawson</option>
            <option>Dr. Emily Ross</option>
            <option>Dr. Richard Allen</option>
          </select>

          <FiChevronDown />
        </div>

        <div className={styles.view}>
          {["Day", "Week", "Month"].map((item) => (
            <button
              key={item}
              onClick={() => setView(item)}
              className={
                view === item ? styles.active : ""
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}