import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';
import { Section } from './Section';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Section id="contact" index="05 / Contact" title="Let’s talk">
      <div className={styles.box}>
        <p className={styles.line}>{profile.openTo}</p>
        <ul className={styles.links}>
          <li>
            <a href={`mailto:${profile.email}`} className={styles.primary}>
              <MailIcon />
              {profile.email}
            </a>
          </li>
          <li>
            <a href={profile.linkedin.href} target="_blank" rel="me noopener">
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.github.href} target="_blank" rel="me noopener">
              <GitHubIcon />
              GitHub
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
