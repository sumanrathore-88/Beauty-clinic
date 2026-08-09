import StatCard from "./StatCard";
import statsData from "./statsData";

import styles from "./StatsSection.module.scss";

export default function StatsSection() {
  return (
    <section className={styles.statsGrid}>
      {statsData.map((item) => (
        <StatCard
          key={item.id}
          item={item}
        />
      ))}
    </section>
  );
}