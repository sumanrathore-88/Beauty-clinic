import Link from "next/link";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copyright}>
        Copyright © 2026 Indixpert
      </span>

      <nav className={styles.links}>
        <Link href="/privacy-policy">
          Privacy Policy
        </Link>

        <Link href="/terms-and-conditions">
          Terms and Conditions
        </Link>

        <Link href="/contact">
          Contact
        </Link>
      </nav>

      <div className={styles.social}>
        <a
          href="#"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>

        <a
          href="#"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        <a
          href="#"
          aria-label="YouTube"
        >
          <FaYoutube />
        </a>

        <a
          href="#"
          aria-label="LinkedIn"
        >
          <FaLinkedinIn />
        </a>
      </div>
    </footer>
  );
}