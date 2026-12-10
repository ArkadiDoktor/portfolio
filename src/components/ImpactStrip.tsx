import { impact } from '../data/profile';
import styles from './ImpactStrip.module.css';

export function ImpactStrip() {
  return (
    <section aria-label="Impact in numbers" className={styles.wrap}>
      <dl className={styles.strip}>
        {impact.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <dt className={styles.label}>{stat.label}</dt>
            <dd className={styles.value}>{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
