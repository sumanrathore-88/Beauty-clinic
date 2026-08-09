"use client";

import GeneralSection from "../GeneralSection/GeneralSection";
import ChannelSection from "../ChannelSection/ChannelSection";
import LiveChatSection from "../LiveChatSection/LiveChatSection";
import IntegrationSection from "../IntegrationSection/IntegrationSection";

import styles from "./MessagesSidebar.module.scss";

export default function MessagesSidebar({
  general,
  channels,
  integrations,
}) {
  return (
    <aside className={styles.sidebar}>
      <GeneralSection items={general} />

      <ChannelSection items={channels} />

      <LiveChatSection />

      <IntegrationSection items={integrations} />
    </aside>
  );
}