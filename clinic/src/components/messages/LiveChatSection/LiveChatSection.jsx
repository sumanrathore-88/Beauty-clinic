"use client";

import { FiPlusCircle } from "react-icons/fi";

import styles from "./LiveChatSection.module.scss";

export default function LiveChatSection() {
  const handleAddPlugin = () => {
    // Replace with modal later
    alert("Add Plugin clicked");
  };

  return (
    <section className={styles.card}>
      <h3 className={styles.title}>
        Live Chat
      </h3>

      <button
        type="button"
        className={styles.pluginButton}
        onClick={handleAddPlugin}
      >
        <FiPlusCircle />

        <span>Add Plugin</span>
      </button>
    </section>
  );
}