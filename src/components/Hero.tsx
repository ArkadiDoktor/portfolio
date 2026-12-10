import { profile } from '../data/profile';
import { ArrowIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <p className={styles.eyebrow}>{profile.title}</p>
      <h1 id="hero-title" className={styles.name}>
        {profile.name}
      </h1>
      <p className={styles.tagline}>{profile.tagline}</p>

      <div className={styles.actions}>
        <a href="#experience" className={styles.primary}>
          View work
        </a>
        <a href={profile.resumeHref} className={styles.secondary} download>
          <DownloadIcon />
          Download resume
        </a>
      </div>

      <ul className={styles.links} aria-label="Profiles and contact">
        <li>
          <a href={profile.github.href} rel="me noopener" target="_blank">
            <GitHubIcon />
            GitHub
            <ArrowIcon size={14} />
          </a>
        </li>
        <li>
          <a href={profile.linkedin.href} rel="me noopener" target="_blank">
            <LinkedInIcon />
            LinkedIn
            <ArrowIcon size={14} />
          </a>
        </li>
        <li>
          <a href={`mailto:${profile.email}`}>
            <MailIcon />
            {profile.email}
          </a>
        </li>
      </ul>
    </section>
  );
}
