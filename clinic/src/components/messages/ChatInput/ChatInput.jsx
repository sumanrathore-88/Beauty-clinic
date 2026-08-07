"use client";

import { useState } from "react";

import {
  FiSmile,
  FiPaperclip,
  FiSend,
} from "react-icons/fi";

import styles from "./ChatInput.module.scss";

export default function ChatInput({
  onSend,
}) {
  const [message, setMessage] =
    useState("");

  const handleSend = () => {
    const text = message.trim();

    if (!text) return;

    onSend(text);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {
      e.preventDefault();

      handleSend();
    }
  };

  const handleEmoji = () => {
    // Replace with emoji picker later
    setMessage((prev) => prev + "😊");
  };

  const handleAttachment = () => {
    alert(
      "Attachment feature will be added later."
    );
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.icon}
        aria-label="Emoji"
        onClick={handleEmoji}
      >
        <FiSmile />
      </button>

      <button
        type="button"
        className={styles.icon}
        aria-label="Attachment"
        onClick={
          handleAttachment
        }
      >
        <FiPaperclip />
      </button>

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) =>
          setMessage(
            e.target.value
          )
        }
        onKeyDown={
          handleKeyDown
        }
      />

      <button
        type="button"
        className={styles.send}
        onClick={handleSend}
        disabled={!message.trim()}
      >
        <FiSend />

        <span>Send</span>
      </button>
    </div>
  );
}