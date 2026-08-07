import {
  FiChevronUp,
  FiChevronDown,
} from "react-icons/fi";

import calendarData from "./calendarData";

import styles from "./CalendarWidget.module.scss";

export default function CalendarWidget() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>
          {calendarData.month} {calendarData.year}
        </h3>

        <div className={styles.actions}>
          <button>
            <FiChevronUp />
          </button>

          <button>
            <FiChevronDown />
          </button>
        </div>
      </div>

      <div className={styles.weekdays}>
        {calendarData.weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className={styles.grid}>
        {calendarData.dates.map((date, index) => (
          <div
            key={index}
            className={`${styles.day}
              ${calendarData.active === date ? styles.active : ""}
              ${
                calendarData.events.includes(date)
                  ? styles.event
                  : ""
              }`}
          >
            {date}
          </div>
        ))}
      </div>
    </section>
  );
}