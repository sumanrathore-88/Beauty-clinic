"use client";

import Image from "next/image";

import {
  FiPhone,
  FiVideo,
  FiMoreVertical,
} from "react-icons/fi";

import styles from "./ChatHeader.module.scss";

export default function ChatHeader({
  chat,
}) {
  const handleCall = () => {
    alert(`Calling ${chat.name}`);
  };

  const handleVideo = () => {
    alert(`Video calling ${chat.name}`);
  };

  const handleMore = () => {
    alert("More options");
  };

  return (
    <header className={styles.header}>
      <div className={styles.user}>
        <Image
          src={chat.avatar}
          alt={chat.name}
          width={58}
          height={58}
        />

        <div className={styles.info}>
          <h3>{chat.name}</h3>

          <span>
            <i />
            Online
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          aria-label="Phone Call"
          onClick={handleCall}
        >
          <FiPhone />
        </button>

        <button
          type="button"
          aria-label="Video Call"
          onClick={handleVideo}
        >
          <FiVideo />
        </button>

        <button
          type="button"
          aria-label="More Options"
          onClick={handleMore}
        >
          <FiMoreVertical />
        </button>
      </div>
    </header>
  );
}