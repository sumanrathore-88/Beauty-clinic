"use client";

import Image from "next/image";

import styles from "./ChatBubble.module.scss";

export default function ChatBubble({
  message,
}) {
  const isSender =
    message.type === "sent";

  return (
    <div
      className={`${styles.message} ${
        isSender
          ? styles.sent
          : styles.received
      }`}
    >
      {!isSender && (
        <Image
          src={`https://i.pravatar.cc/80?u=${message.sender}`}
          alt={message.sender}
          width={42}
          height={42}
          className={styles.avatar}
        />
      )}

      <div className={styles.content}>
        <div className={styles.bubble}>
          <p>{message.text}</p>
        </div>

        <span className={styles.time}>
          {message.time}
        </span>
      </div>

      {isSender && (
        <Image
          src="https://i.pravatar.cc/80?img=32"
          alt="You"
          width={42}
          height={42}
          className={styles.avatar}
        />
      )}
    </div>
  );
}