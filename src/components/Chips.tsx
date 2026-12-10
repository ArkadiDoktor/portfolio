import styles from './Chips.module.css';

interface ChipsProps {
  items: string[];
  label: string;
  variant?: 'plain' | 'soft';
}

export function Chips({ items, label, variant = 'plain' }: ChipsProps) {
  return (
    <ul className={`${styles.chips} ${variant === 'soft' ? styles.soft : ''}`} aria-label={label}>
      {items.map((item) => (
        <li key={item} className={styles.chip}>
          {item}
        </li>
      ))}
    </ul>
  );
}
