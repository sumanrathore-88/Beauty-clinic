import Image from "next/image";
import Link from "next/link";

import styles from "./Logo.module.scss";

export default function Logo() {
  return (
    <Link href="/dashboard" className={styles.logo}>
      <Image
        src="/image/symbol.svg"
        alt="Byutie"
        width={42}
        height={42}
        priority
      />

      <span>byutie</span>
    </Link>
  );
}