import type { Metric } from '../types';
import styles from './Metrics.module.css';

interface MetricsProps {
  metrics: Metric[];
  size?: 'large' | 'medium';
}

export function Metrics({ metrics, size = 'large' }: MetricsProps) {
  if (metrics.length === 0) return null;
  return (
    <dl className={`${styles.metrics} ${size === 'medium' ? styles.medium : ''}`}>
      {metrics.map((m) => (
        <div key={`${m.value}-${m.label}`} className={styles.metric}>
          <dt className={styles.label}>{m.label}</dt>
          <dd className={styles.value}>
            {m.from ? (
              <>
                <span className={styles.from}>{m.from}</span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
                <span className="visually-hidden"> to </span>
              </>
            ) : null}
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
