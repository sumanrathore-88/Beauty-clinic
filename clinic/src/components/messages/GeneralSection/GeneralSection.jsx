"use client";

import { useState } from "react";

import {
  FiChevronDown,
  FiChevronUp,
  FiInbox,
  FiFileText,
} from "react-icons/fi";

import styles from "./GeneralSection.module.scss";

export default function GeneralSection({
  items,
}) {
  const [collapsed, setCollapsed] =
    useState(false);

  const [active, setActive] =
    useState("Inbox");

  return (
    <section className={styles.card}>
      <button
        type="button"
        className={styles.heading}
        onClick={() =>
          setCollapsed(!collapsed)
        }
      >
        <span>General</span>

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
                active === item.title
                  ? styles.active
                  : ""
              }`}
              onClick={() =>
                setActive(item.title)
              }
            >
              <div className={styles.left}>
                {item.title === "Inbox" ? (
                  <FiInbox />
                ) : (
                  <FiFileText />
                )}

                <span>{item.title}</span>
              </div>

              {item.count > 0 && (
                <small>{item.count}</small>
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}