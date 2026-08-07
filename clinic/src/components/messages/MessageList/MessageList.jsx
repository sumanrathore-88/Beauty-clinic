"use client";

import { FiSearch, FiPlus } from "react-icons/fi";

import MessageCard from "../MessageCard/MessageCard";

import styles from "./MessageList.module.scss";

export default function MessageList({
  search,
  setSearch,
  activeTab,
  setActiveTab,
  conversations,
  activeChat,
  setActiveChat,
}) {
  const tabs = [
    "All",
    "Personal",
    "Group",
  ];

  return (
    <section className={styles.wrapper}>
      <div className={styles.search}>
        <FiSearch />

        <input
          type="text"
          placeholder="Search name, chat, etc"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className={styles.tabs}>
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={
              activeTab === tab
                ? styles.active
                : ""
            }
            onClick={() =>
              setActiveTab(tab)
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {conversations.map(
          (conversation) => (
            <MessageCard
              key={conversation.id}
              conversation={
                conversation
              }
              active={
                activeChat?.id ===
                conversation.id
              }
              onClick={() =>
                setActiveChat(
                  conversation
                )
              }
            />
          )
        )}
      </div>

      <button
        type="button"
        className={styles.newMessage}
      >
        <FiPlus />

        New Message
      </button>
    </section>
  );
}