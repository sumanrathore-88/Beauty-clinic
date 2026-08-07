"use client";

import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiGlobe,
  FiClock,
} from "react-icons/fi";

import styles from "./ContactCard.module.scss";

export default function ContactCard() {
  const contact = {
    phone: "+1 (234) 567-890",
    email: "olivia.grant@byutie.com",
    address:
      "221B Baker Street, New York, NY 10001",
    languages: "English, Spanish",
    hours: "Mon - Fri | 09:00 AM - 06:00 PM",
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Contact Information</h3>
      </div>

      <div className={styles.list}>
        <div className={styles.item}>
          <div className={styles.icon}>
            <FiPhone />
          </div>

          <div>
            <label>Phone</label>
            <span>{contact.phone}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiMail />
          </div>

          <div>
            <label>Email</label>
            <span>{contact.email}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiMapPin />
          </div>

          <div>
            <label>Address</label>
            <span>{contact.address}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiGlobe />
          </div>

          <div>
            <label>Languages</label>
            <span>{contact.languages}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiClock />
          </div>

          <div>
            <label>Working Hours</label>
            <span>{contact.hours}</span>
          </div>
        </div>
      </div>
    </section>
  );
}