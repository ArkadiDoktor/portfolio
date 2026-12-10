import type { Background, SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C++', 'C', 'C#'] },
  {
    name: 'AI / ML',
    items: [
      'LLM agents',
      'LLM evaluation',
      'Prompt engineering',
      'PyTorch',
      'Hugging Face Transformers',
      'Vision-language models',
      'ONNX Runtime',
      'OpenCV',
      'MediaPipe',
      'Whisper',
    ],
  },
  {
    name: 'Backend',
    items: [
      'Node.js',
      'Fastify',
      'NestJS',
      'Next.js',
      'REST APIs',
      'Webhooks',
      'PostgreSQL',
      'Redis',
      'BullMQ',
      'Zod',
    ],
  },
  { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Electron'] },
  {
    name: 'Cloud / DevOps',
    items: ['Docker', 'GitHub Actions', 'Google Cloud Run', 'Cloud SQL', 'Railway', 'RunPod serverless GPU'],
  },
  { name: 'Testing', items: ['Vitest', 'Jest', 'pytest', 'Playwright'] },
];

export const background: Background = {
  education: [
    {
      title: 'B.Sc. Computer Science',
      org: 'Holon Institute of Technology',
      period: 'Jul 2023 – Aug 2026',
      detail: 'Average 86.36.',
    },
  ],
  service: [
    {
      title: 'Personnel Planning NCO',
      org: 'Israel Defense Forces',
      period: 'Oct 2020 – Jun 2023',
      detail: 'Workforce-planning models and automated data reports for unit leadership.',
    },
  ],
  languages: ['Hebrew (native)', 'Russian (native)', 'English (professional)'],
};
