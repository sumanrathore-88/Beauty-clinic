"use client";

import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

import { FiLogOut } from "react-icons/fi";

import { toast } from "react-toastify";

import { logout } from "@/store/slices/authSlice";

import Logo from "../Logo/Logo";
import SidebarItem from "./SidebarItem";

import sidebarMenu from "@/constants/sidebarMenu";

import styles from "./Sidebar.module.scss";

export default function Sidebar() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());

    // Optional safety cleanup
    localStorage.removeItem("user");

    toast.success("Logged out successfully");

    router.replace("/signin");
    router.refresh();
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logoWrapper}>
        <Logo />
      </div>

      {/* Navigation */}
      <nav className={styles.menu}>
        {sidebarMenu.map((item) => (
          <SidebarItem
            key={item.id}
            item={item}
          />
        ))}
      </nav>

      {/* Bottom Section */}
      <div className={styles.bottom}>
        <div className={styles.updateCard}>
          <div className={styles.cardShapeOne}></div>
          <div className={styles.cardShapeTwo}></div>

          <div className={styles.cardContent}>
            <Logo className={styles.cardLogo} />

            <p>
              Enjoy improved
              <br />
              performance, new features,
              <br />
              and a smoother interface.
            </p>

            <button
              type="button"
              className={styles.updateButton}
            >
              Explore the Updates!
            </button>
          </div>
        </div>

        <button
          type="button"
          className={styles.logout}
          onClick={handleLogout}
        >
          <FiLogOut />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}