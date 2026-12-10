import { experience } from '../data/experience';
import type { CaseStudy } from '../types';
import { Chips } from './Chips';
import { Metrics } from './Metrics';
import { Section } from './Section';
import styles from './ExperienceSection.module.css';

function CaseStudyCard({ study, index }: { study: CaseStudy; index: number }) {
  const headingId = `case-${study.id}`;
  return (
    <article className={styles.card} aria-labelledby={headingId}>
      <div className={styles.cardHead}>
        <span className={styles.num} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h4 id={headingId} className={styles.cardTitle}>
          {study.title}
        </h4>
      </div>
      <Metrics metrics={study.metrics} size="medium" />
      <dl className={styles.story}>
        <div>
          <dt>Problem</dt>
          <dd>{study.problem}</dd>
        </div>
        <div>
          <dt>What I built</dt>
          <dd>{study.built}</dd>
        </div>
        <div>
          <dt>Result</dt>
          <dd>{study.result}</dd>
        </div>
      </dl>
      <Chips items={study.stack} label={`${study.title} stack`} />
    </article>
  );
}

export function ExperienceSection() {
  return (
    <Section id="experience" index="01 / Experience" title="Experience">
      {experience.map((job) => (
        <div key={`${job.company}-${job.role}`} className={styles.job}>
          <header className={styles.jobHead}>
            <div>
              <h3 className={styles.role}>
                {job.role} <span className={styles.at}>at</span> {job.company}
              </h3>
              <p className={styles.summary}>{job.summary}</p>
            </div>
            <p className={styles.meta}>
              {job.period}
              <span aria-hidden="true"> · </span>
              <span className="visually-hidden">, </span>
              {job.location}
            </p>
          </header>

          <div className={styles.grid}>
            {job.caseStudies.map((study, i) => (
              <CaseStudyCard key={study.id} study={study} index={i} />
            ))}
          </div>

          {job.also.length > 0 ? (
            <div className={styles.also}>
              <h4 className={styles.alsoTitle}>Also</h4>
              <ul>
                {job.also.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}
    </Section>
  );
}
