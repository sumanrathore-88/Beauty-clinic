"use client";

import { useState } from "react";

import {
  FiChevronDown,
  FiChevronUp,
  FiCalendar,
  FiFolder,
  FiVideo,
} from "react-icons/fi";

import styles from "./IntegrationSection.module.scss";

const getIcon = (title) => {
  switch (title) {
    case "Google Calendar":
      return <FiCalendar />;

    case "Google Drive":
      return <FiFolder />;

    case "Zoom Meeting":
      return <FiVideo />;

    default:
      return <FiFolder />;
  }
};

export default function IntegrationSection({
  items,
}) {
  const [collapsed, setCollapsed] =
    useState(false);

  const [selected, setSelected] =
    useState("");

  const handleSelect = (title) => {
    setSelected(title);

    console.log(`${title} clicked`);
  };

  return (
    <section className={styles.card}>
      <button
        type="button"
        className={styles.heading}
        onClick={() =>
          setCollapsed(!collapsed)
        }
      >
        <span>Integration</span>

        {collapsed ? (
          <FiChevronDown />
        ) : (
          <FiChevronUp />
        )}
      </button>

      {!collapsed && (
        <div className={styles.list}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.item} ${
                selected === item.title
                  ? styles.active
                  : ""
              }`}
              onClick={() =>
                handleSelect(item.title)
              }
            >
              <div className={styles.left}>
                {getIcon(item.title)}

                <span>{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}