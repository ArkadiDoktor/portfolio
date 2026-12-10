import { background } from '../data/skills';
import type { BackgroundItem } from '../types';
import { Section } from './Section';
import styles from './Background.module.css';

function Entry({ item }: { item: BackgroundItem }) {
  return (
    <li className={styles.entry}>
      <p className={styles.period}>{item.period}</p>
      <h4 className={styles.title}>{item.title}</h4>
      <p className={styles.org}>{item.org}</p>
      <p className={styles.detail}>{item.detail}</p>
    </li>
  );
}

export function Background() {
  return (
    <Section id="background" index="04 / Background" title="Background">
      <div className={styles.columns}>
        <div>
          <h3 className={styles.heading}>Education</h3>
          <ul className={styles.list}>
            {background.education.map((item) => (
              <Entry key={item.title} item={item} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.heading}>Military service</h3>
          <ul className={styles.list}>
            {background.service.map((item) => (
              <Entry key={item.title} item={item} />
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.heading}>Languages</h3>
          <ul className={styles.languages}>
            {background.languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
