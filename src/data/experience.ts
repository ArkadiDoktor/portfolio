import type { Experience } from '../types';

export const experience: Experience[] = [
  {
    role: 'Software Engineer, AI Systems',
    company: 'UltraSelf',
    period: 'Sep 2026 – Present',
    location: 'Remote',
    summary: 'AI conversational commerce platform for content creators.',
    caseStudies: [
      {
        id: 'llm-eval',
        title: 'LLM evaluation pipeline',
        problem:
          'Prompt and model changes can quietly break how AI personas behave, and manual testing does not scale.',
        built:
          'Nightly runs of AI personas through scripted scenarios on the real chat path. Failures open deduplicated Linear tickets. Hard daily and monthly spend caps.',
        result: 'A 25-case run takes about 3 minutes and costs about $0.15.',
        metrics: [
          { value: '42', label: 'scripted scenarios' },
          { value: '~3 min', label: 'per 25-case run' },
          { value: '~$0.15', label: 'per 25-case run' },
        ],
        stack: ['TypeScript', 'PostgreSQL job queue', 'Railway', 'Linear API'],
      },
      {
        id: 'pricing-engine',
        title: 'Pricing and negotiation engine',
        problem: 'Free-form LLM pricing in the agent’s turn loop was inconsistent.',
        built:
          'A deterministic, schema-validated, policy-driven engine: budget detection, step-down negotiation, platform clamps, never a higher offer after push-back. Admin simulator and Vitest suites.',
        result: 'Replaced free-form LLM pricing and passed the production acceptance gate.',
        metrics: [{ value: '7/7', label: 'production acceptance gate' }],
        stack: ['TypeScript', 'PostgreSQL', 'Vitest', 'React'],
      },
      {
        id: 'safety-classifier',
        title: 'Content-safety classifier on serverless GPUs',
        problem: 'Every media file needs a reliable rating before the AI agent may offer it.',
        built:
          'Two ONNX object detectors plus a vision-language model (Qwen2.5-VL via Ollama) give each file a rating and tags, with adaptive frame sampling and bounded model calls.',
        result: 'The rating gates every offer the AI agent can make.',
        metrics: [{ value: '8', label: 'rating levels' }],
        stack: ['Python', 'RunPod', 'ONNX Runtime', 'OpenCV', 'ffmpeg', 'Docker'],
      },
      {
        id: 'telegram-integration',
        title: 'Telegram integration for a partner platform',
        problem:
          'A partner’s multi-tenant creator-management platform needed Telegram, with many operators sharing one account safely.',
        built:
          'A new MTProto gateway microservice (Fastify, GramJS) with per-account concurrency limits, a FLOOD_WAIT circuit breaker, single-flight cached reads and AES-256-GCM session encryption, on Google Cloud Run with IAM service auth and Cloud SQL. NestJS API work with TypeORM migrations and idempotency keys. A Telegram workspace in the Electron desktop app.',
        result:
          'Delivered end to end across the gateway, the API and the desktop app; the desktop work shipped in 4 beta releases.',
        metrics: [
          { value: '3', label: 'parts, end to end: gateway, API, desktop app' },
          { value: '37', label: 'gateway tests' },
          { value: '4', label: 'desktop beta releases' },
        ],
        stack: ['TypeScript', 'Fastify', 'GramJS', 'NestJS', 'TypeORM', 'Electron', 'Cloud Run', 'Cloud SQL'],
      },
      {
        id: 'posting-bot',
        title: 'Autonomous LLM posting bot',
        problem: 'Creators’ channels need daily, on-brand posts without a person writing each one.',
        built:
          'A Python bot that plans, writes, quality-checks and publishes daily channel posts on each creator’s local clock, with fail-closed payment links, a kill switch, self-healing re-planning, alerting and CI.',
        result:
          'Daily posts on every channel, with a staff approval board; a post without a working payment link is never sent.',
        metrics: [],
        stack: ['Python', 'PostgreSQL', 'LLMs', 'GitHub Actions'],
      },
    ],
    also: [
      'A resumable media-transfer worker (Node.js streams, ffmpeg, DB ledger, heartbeat, stale-lock recovery).',
      'A video and photo redaction service (ONNX, MediaPipe, OpenCV, ffmpeg) that blurs sensitive regions and fails closed: 113 of 115 production previews for about $0.62.',
    ],
  },
];
