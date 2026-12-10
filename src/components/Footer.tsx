import { profile } from '../data/profile';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          Built with React + TypeScript.{' '}
          <a href={profile.sourceUrl} target="_blank" rel="noopener">
            Source on GitHub
          </a>
        </p>
        <p>© {profile.name}</p>
      </div>
    </footer>
  );
}
