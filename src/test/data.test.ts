import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { experience } from '../data/experience';
import { impact, profile } from '../data/profile';
import { projects } from '../data/projects';
import { background, skills } from '../data/skills';

/**
 * Confidentiality guard. The banned words (partner, vendor and persona names, explicit terms) are
 * stored only as truncated SHA-256 hashes, so this public repository never contains them in clear text.
 * To add a word: node -e "console.log(require('crypto').createHash('sha256').update('word').digest('hex').slice(0,16))"
 */
const BANNED_HASHES = new Set([
  '92e7fec83bbb8e60',
  '0054c5bc81c3a46f',
  '3d373af663e089fb',
  '94df56a6f7d776b4',
  'c1289bc145090ae8',
  'd516dbecbf6a8cb4',
  '82757179327438da',
  'cd879f74c6ffe6e4',
  '2c6ba8acdbe6752b',
  'd6e40d5ba68529f5',
  '486b7e6b4eb38717',
  '52e8e47b38e85458',
  '8a3425a8f0cf5517',
  '8ca54a93809366c6',
  'd92f4cf1e2d7e812',
  '6672b930d5d08ec0',
  'c6603565c5159fbe',
  '8c5c04391361cbf4',
  'd84f691fc4981d9d',
  '4ae1915834846378',
  'e683679358a5aea3',
  '9177bdd24099bfe4',
]);

const hash = (word: string) => createHash('sha256').update(word).digest('hex').slice(0, 16);

const bannedWordsIn = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((token) => token.length > 0 && BANNED_HASHES.has(hash(token)));

const root = resolve(__dirname, '..', '..');

const textFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return textFiles(path);
    return /\.(ts|tsx|css|html|md|json|toml|yml)$/.test(name) ? [path] : [];
  });

const allData = { profile, impact, experience, projects, skills, background };

describe('projects', () => {
  it('has at least one project', () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it.each(projects.map((p) => [p.title, p] as const))(
    '%s has a title, a stack, a metric and a link',
    (_, p) => {
      expect(p.title.trim()).not.toBe('');
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.metrics.length).toBeGreaterThan(0);
      expect(p.links.length).toBeGreaterThan(0);
    },
  );

  it('has unique ids', () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every image an alt text and a size', () => {
    for (const p of projects) {
      if (!p.image) continue;
      expect(p.image.alt.trim().length).toBeGreaterThan(10);
      expect(p.image.width).toBeGreaterThan(0);
      expect(p.image.height).toBeGreaterThan(0);
    }
  });
});

describe('experience', () => {
  it('gives every case study a problem, a result and a stack', () => {
    for (const job of experience) {
      for (const c of job.caseStudies) {
        expect(c.problem.trim()).not.toBe('');
        expect(c.result.trim()).not.toBe('');
        expect(c.stack.length).toBeGreaterThan(0);
      }
    }
  });
});

describe('impact strip', () => {
  it('shows exactly 4 numbers', () => {
    expect(impact).toHaveLength(4);
  });
});

describe('links', () => {
  it('uses https for every external link', () => {
    const hrefs = [
      profile.github.href,
      profile.linkedin.href,
      profile.sourceUrl,
      ...projects.flatMap((p) => p.links.map((l) => l.href)),
    ];
    for (const href of hrefs) expect(href).toMatch(/^https:\/\//);
  });
});

describe('confidentiality', () => {
  it('has no banned word in any data file', () => {
    expect(bannedWordsIn(JSON.stringify(allData))).toEqual([]);
  });

  it('has no banned word in any source, config or doc file', () => {
    const files = [...textFiles(join(root, 'src')), ...textFiles(join(root, '.github'))];
    for (const name of ['index.html', 'README.md', 'netlify.toml', 'package.json']) {
      try {
        statSync(join(root, name));
        files.push(join(root, name));
      } catch {
        // optional file
      }
    }
    for (const file of files) {
      expect({ file, words: bannedWordsIn(readFileSync(file, 'utf8')) }).toEqual({ file, words: [] });
    }
  });

  it('shows no phone number', () => {
    expect(JSON.stringify(allData)).not.toMatch(/\+\d{3}[-\s]?\d{2}[-\s]?\d{3}/);
  });
});
