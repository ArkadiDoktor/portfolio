# Portfolio: Arkadi Doktorovich

My personal site: <https://arkadidok.netlify.app>. One page with experience, projects, skills and a downloadable resume.

It is a static site. There is no server and no database. Netlify builds it from `main` and hosts it for free.

## Stack

- Vite + React 18 + TypeScript (strict mode)
- CSS Modules with CSS custom properties. Dark/light mode follows the system setting.
- Inter and JetBrains Mono, self-hosted with `@fontsource`
- Build-time pre-rendering (`react-dom/server`), so all text is in the HTML for search engines and AI crawlers.
- SEO tags, Open Graph tags and a JSON-LD `Person` schema, generated from `src/data/profile.ts` (`src/seo.ts`)
- ESLint (typescript-eslint strict, jsx-a11y, react-hooks) + Prettier
- Vitest: data checks (every project has a title, a stack, a metric and a link) and a confidentiality guard
- GitHub Actions CI: install, lint, format check, typecheck, test, build

## Run it

Needs Node 20 or later.

```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/ (pre-rendered)
npm run preview    # serve dist/ locally
```

Checks (CI runs all of them):

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

## Project layout

```
src/
  data/          all content, typed (profile, experience, projects, skills)
  types.ts       the interfaces for the data
  components/    components that only render data
  seo.ts         <head> tags and JSON-LD, built from the profile data
  test/          Vitest tests
public/          resume PDF, images, favicon, Open Graph image
scripts/         prerender.mjs (runs after the build)
```

## Add a project

1. Open `src/data/projects.ts`.
2. Add one object to the `projects` array. Give it a title, a stack, at least one metric and at least one link.
3. Optional image: put a WebP file in `public/`. Add `image: { src, alt, width, height }`.
4. Run `npm test` and `npm run build`.

You do not need to change any JSX. To add a job or a case study, edit `src/data/experience.ts` the same way.

## Confidentiality guard

`src/test/data.test.ts` fails the build if a banned word appears in the data, source, config or docs. Banned words are partner, vendor and persona names, and explicit terms. The test keeps only truncated SHA-256 hashes of the words, so the words never appear in this public repo. The test file has a one-line command to hash a new word.

## Deploy

`netlify.toml` sets the build command (`npm run build`), the publish directory (`dist`) and Node 20. Every push to `main` deploys.
