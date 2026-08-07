"use client";

import {
  FiCalendar,
  FiUserPlus,
  FiRefreshCw,
} from "react-icons/fi";

import styles from "./SummaryCards.module.scss";

const iconMap = {
  calendar: FiCalendar,
  "user-plus": FiUserPlus,
  refresh: FiRefreshCw,
};

export default function SummaryCards({
  cards,
}) {
  return (
    <section className={styles.cards}>
      {cards.map((card) => {
        const Icon =
          iconMap[card.icon];

        return (
          <article
            key={card.id}
            className={`${styles.card} ${
              styles[card.color]
            }`}
          >
            <div className={styles.icon}>
              <Icon />
            </div>

            <div
              className={styles.content}
            >
              <h2>{card.value}</h2>

              <p>{card.title}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}