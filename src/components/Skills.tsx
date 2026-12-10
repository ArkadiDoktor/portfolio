import { skills } from '../data/skills';
import { Chips } from './Chips';
import { Section } from './Section';
import styles from './Skills.module.css';

export function Skills() {
  return (
    <Section id="skills" index="03 / Skills" title="Skills">
      <div className={styles.groups}>
        {skills.map((group) => (
          <div key={group.name} className={styles.group}>
            <h3 className={styles.name}>{group.name}</h3>
            <Chips items={group.items} label={group.name} variant="soft" />
          </div>
        ))}
      </div>
    </Section>
  );
}
