"use client";

import { useState } from "react";

import {
  FiChevronDown,
  FiChevronUp,
  FiHash,
  FiPlus,
} from "react-icons/fi";

import styles from "./ChannelSection.module.scss";

export default function ChannelSection({
  items,
}) {
  const [collapsed, setCollapsed] =
    useState(false);

  const [activeChannel, setActiveChannel] =
    useState("Customer Support");

  const handleCreateChannel = () => {
    alert(
      "Create New Channel clicked"
    );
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
        <span>Channel</span>

        {collapsed ? (
          <FiChevronDown />
        ) : (
          <FiChevronUp />
        )}
      </button>

      {!collapsed && (
        <>
          <div className={styles.list}>
            {items.map((channel) => (
              <button
                key={channel.id}
                type="button"
                className={`${styles.item} ${
                  activeChannel ===
                  channel.title
                    ? styles.active
                    : ""
                }`}
                onClick={() =>
                  setActiveChannel(
                    channel.title
                  )
                }
              >
                <div className={styles.left}>
                  <FiHash />

                  <span>
                    {channel.title}
                  </span>
                </div>

                {channel.count > 0 && (
                  <small>
                    {channel.count}
                  </small>
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={
              styles.createButton
            }
            onClick={
              handleCreateChannel
            }
          >
            <FiPlus />

            <span>
              Create New Channel
            </span>
          </button>
        </>
      )}
    </section>
  );
}