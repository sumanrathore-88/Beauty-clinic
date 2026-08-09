"use client";

import {
  FaGoogle,
  FaFacebookF,
} from "react-icons/fa";

import styles from "./SocialLogin.module.scss";

export default function SocialLogin() {
  return (
    <div className={styles.social}>
      <div className={styles.divider}>
        <span>or continue with</span>
      </div>

      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.google}
        >
          <FaGoogle />

          <span>Google</span>
        </button>

        <button
          type="button"
          className={styles.facebook}
        >
          <FaFacebookF />

          <span>Facebook</span>
        </button>
      </div>
    </div>
  );
}