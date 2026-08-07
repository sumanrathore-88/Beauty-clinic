"use client";

import ChatHeader from "../ChatHeader/ChatHeader";
import ChatBubble from "../ChatBubble/ChatBubble";
import ChatInput from "../ChatInput/ChatInput";

import styles from "./ChatRoom.module.scss";

export default function ChatRoom({
  chat,
  messages,
  onSend,
}) {
  if (!chat) {
    return (
      <div className={styles.empty}>
        <h3>Select a conversation</h3>
        <p>
          Choose a conversation from the
          message list.
        </p>
      </div>
    );
  }

  return (
    <section className={styles.chat}>
      <ChatHeader chat={chat} />

      <div className={styles.messages}>
        {messages.map((message) => (
          <ChatBubble
            key={message.id}
            message={message}
          />
        ))}
      </div>

      <ChatInput onSend={onSend} />
    </section>
  );
}