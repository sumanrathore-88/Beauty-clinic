"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

import styles from "./DashboardLayout.module.scss";

export default function DashboardLayout({
  children,
}) {
  const router = useRouter();

  const [mounted, setMounted] = useState(false);

  const isAuthenticated = useSelector(
    (state) => state.auth.isAuthenticated
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.replace("/signin");
    }
  }, [mounted, isAuthenticated, router]);

  if (!mounted || !isAuthenticated) {
    return null;
  }

  return (
    <div className={styles.wrapper}>
      <Sidebar />

      <div className={styles.main}>
        <Header />

        <main className={styles.content}>
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}