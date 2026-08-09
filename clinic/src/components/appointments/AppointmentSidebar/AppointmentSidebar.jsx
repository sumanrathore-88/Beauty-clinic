"use client";

import {
  FiPhone,
  FiUser,
  FiFileText,
  FiPlusCircle,
} from "react-icons/fi";

import styles from "./AppointmentSidebar.module.scss";

export default function AppointmentSidebar() {
  return (
    <aside className={styles.sidebar}>
      {/* Doctor on Duty */}
      <section className={styles.card}>
        <h3>Doctor on Duty</h3>

        <div className={styles.doctor}>
          <img
            src="https://i.pravatar.cc/120?img=45"
            alt="Doctor"
          />

          <div>
            <h4>Dr. Emily Ross</h4>

            <p>Dermatologist</p>
          </div>
        </div>

        <button>
          <FiPhone />

          Contact Doctor
        </button>
      </section>

      {/* Statistics */}
      <section className={styles.card}>
        <h3>Today's Statistics</h3>

        <div className={styles.stat}>
          <span>Total Appointments</span>

          <strong>24</strong>
        </div>

        <div className={styles.stat}>
          <span>Completed</span>

          <strong>18</strong>
        </div>

        <div className={styles.stat}>
          <span>Pending</span>

          <strong>6</strong>
        </div>
      </section>

      {/* Notes */}
      <section className={styles.card}>
        <h3>Quick Notes</h3>

        <textarea
          rows="5"
          placeholder="Write notes..."
        />

        <button>
          <FiFileText />

          Save Note
        </button>
      </section>

      {/* Quick Actions */}
      <section className={styles.card}>
        <h3>Quick Actions</h3>

        <button>
          <FiPlusCircle />

          New Appointment
        </button>

        <button>
          <FiUser />

          Add Patient
        </button>
      </section>
    </aside>
  );
}