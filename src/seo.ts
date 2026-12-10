import { profile } from './data/profile';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const pageTitle = `${profile.name} · ${profile.title}`;

export const pageDescription = `${profile.name}, ${profile.title}. ${profile.tagline}`;

/** JSON-LD Person schema, built from the profile data. */
export function personSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: profile.tagline,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    worksFor: { '@type': 'Organization', name: profile.employer },
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.alumniOf },
    sameAs: [profile.linkedin.href, profile.github.href],
  };
}

/** The <head> tags for title, description, canonical, Open Graph, Twitter card and JSON-LD. */
export function seoHead(): string {
  const image = `${profile.siteUrl}/og.png`;
  const json = JSON.stringify(personSchema()).replace(/</g, '\\u003c');
  return [
    `<title>${escape(pageTitle)}</title>`,
    `<meta name="description" content="${escape(pageDescription)}" />`,
    `<meta name="author" content="${escape(profile.name)}" />`,
    `<link rel="canonical" href="${profile.siteUrl}/" />`,
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${escape(profile.name)}" />`,
    `<meta property="og:title" content="${escape(pageTitle)}" />`,
    `<meta property="og:description" content="${escape(profile.tagline)}" />`,
    `<meta property="og:url" content="${profile.siteUrl}/" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(pageTitle)}" />`,
    `<meta property="profile:first_name" content="Arkadi" />`,
    `<meta property="profile:last_name" content="Doktorovich" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escape(pageTitle)}" />`,
    `<meta name="twitter:description" content="${escape(profile.tagline)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join('\n    ');
}
