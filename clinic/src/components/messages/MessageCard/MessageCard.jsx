"use client";

import Image from "next/image";

import styles from "./MessageCard.module.scss";

export default function MessageCard({
  conversation,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      className={`${styles.card} ${
        active ? styles.active : ""
      }`}
      onClick={onClick}
    >
      <Image
        src={conversation.avatar}
        alt={conversation.name}
        width={54}
        height={54}
      />

      <div className={styles.content}>
        <div className={styles.top}>
          <div>
            <h4>{conversation.name}</h4>

            <span
              className={`${styles.status} ${
                styles[
                  conversation.status
                    .toLowerCase()
                    .replace(/\s+/g, "")
                ]
              }`}
            >
              {conversation.status}
            </span>
          </div>

          <small>{conversation.time}</small>
        </div>

        <p>{conversation.preview}</p>
      </div>

      {conversation.unread > 0 && (
        <div className={styles.badge}>
          {conversation.unread}
        </div>
      )}
    </button>
  );
}