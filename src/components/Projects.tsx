import { projects } from '../data/projects';
import type { Project } from '../types';
import { Chips } from './Chips';
import { ArrowIcon } from './Icons';
import { Metrics } from './Metrics';
import { Section } from './Section';
import styles from './Projects.module.css';

function ProjectCard({ project }: { project: Project }) {
  const headingId = `project-${project.id}`;
  return (
    <article className={styles.card} aria-labelledby={headingId}>
      {project.image ? (
        <figure className={styles.figure}>
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading="lazy"
            decoding="async"
          />
        </figure>
      ) : null}
      <div className={styles.body}>
        <header>
          <h3 id={headingId} className={styles.title}>
            {project.title}
          </h3>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </header>

        <Metrics metrics={project.metrics} />

        <p className={styles.description}>{project.description}</p>
        <ul className={styles.highlights}>
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className={styles.footer}>
          <Chips items={project.stack} label={`${project.title} stack`} />
          <ul className={styles.links} aria-label={`${project.title} links`}>
            {project.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener">
                  {link.label}
                  <span className="visually-hidden">: {project.title} (opens in a new tab)</span>
                  <ArrowIcon size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="02 / Projects" title="Projects" intro="Personal and research projects.">
      <div className={styles.list}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
