"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./Sidebar.module.scss";

export default function SidebarItem({ item }) {
  const pathname = usePathname();

  const active = pathname === item.href;

  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`${styles.menuItem} ${
        active ? styles.active : ""
      }`}
    >
      <Icon />

      <span>{item.title}</span>

      {item.badge && <small>{item.badge}</small>}
    </Link>
  );
}