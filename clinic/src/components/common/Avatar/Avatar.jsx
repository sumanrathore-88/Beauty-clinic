import Image from "next/image";

import styles from "./Avatar.module.scss";

export default function Avatar({
  src,
  alt,
  size = 42,
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={styles.avatar}
    />
  );
}