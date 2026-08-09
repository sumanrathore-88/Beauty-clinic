"use client";

import { useMemo, useState } from "react";

import MessagesSidebar from "../MessagesSidebar/MessagesSidebar";
import MessageList from "../MessageList/MessageList";
import ChatRoom from "../ChatRoom/ChatRoom";

import {
  generalItems,
  channelItems,
  integrationItems,
  conversationList,
  initialChatMessages,
} from "../messagesData";

import styles from "./MessagesPage.module.scss";

export default function MessagesPage() {
  const [general] = useState(generalItems);
  const [channels] = useState(channelItems);
  const [integrations] = useState(integrationItems);

  const [conversations, setConversations] =
    useState(conversationList);

  const [messages, setMessages] = useState(
    initialChatMessages
  );

  const [activeChat, setActiveChat] =
    useState(conversationList[2]);

  const [search, setSearch] = useState("");

  const [activeTab, setActiveTab] =
    useState("All");

  const filteredChats = useMemo(() => {
    let list = [...conversations];

    if (activeTab !== "All") {
      list = list.filter(
        (item) => item.type === activeTab
      );
    }

    if (search.trim()) {
      const keyword =
        search.toLowerCase();

      list = list.filter(
        (item) =>
          item.name
            .toLowerCase()
            .includes(keyword) ||
          item.preview
            .toLowerCase()
            .includes(keyword)
      );
    }

    return list;
  }, [
    conversations,
    search,
    activeTab,
  ]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const newMessage = {
      id: crypto.randomUUID(),
      sender: "Customer Service",
      role: "support",
      type: "sent",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      text,
    };

    setMessages((prev) => [
      ...prev,
      newMessage,
    ]);
  };

  return (
    <section className={styles.page}>
      <MessagesSidebar
        general={general}
        channels={channels}
        integrations={integrations}
      />

      <MessageList
        search={search}
        setSearch={setSearch}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        conversations={filteredChats}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
      />

      <ChatRoom
        chat={activeChat}
        messages={messages}
        onSend={sendMessage}
      />
    </section>
  );
}