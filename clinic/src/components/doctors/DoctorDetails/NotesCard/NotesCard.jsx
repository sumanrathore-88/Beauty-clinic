"use client";

import { FiEdit3 } from "react-icons/fi";

import styles from "./NotesCard.module.scss";

export default function NotesCard() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Doctor Notes</h3>

        <button>
          <FiEdit3 />
        </button>
      </div>

      <div className={styles.content}>
        <p>
          • Focus on follow-up appointments for post-treatment
          patients.
        </p>

        <p>
          • Schedule advanced laser therapy sessions for next week.
        </p>

        <p>
          • Review patient feedback and treatment outcomes every
          Friday.
        </p>
      </div>
    </section>
  );
}