import type { Project } from '../types';

/**
 * Projects, in display order. To add a project, add one object to this array.
 * Every project needs a title, a stack and at least one metric (checked by src/test/data.test.ts).
 */
export const projects: Project[] = [
  {
    id: 'interviewmirror',
    title: 'InterviewMirror',
    subtitle: 'AI interview simulator',
    description:
      'A realistic job-interview simulator with a talking interviewer, live feedback and a final report. Runs entirely on free tiers.',
    highlights: [
      'A state machine owns the interview agenda and validates the LLM’s structured JSON decisions.',
      'Handles 16 answer types, including prompt injection.',
      'Multi-model fail-over with rate-limit back-off.',
      'Whisper speech-to-text with layered TTS fallbacks.',
      'A lip-synced talking avatar rendered in the browser from a 478-landmark face mesh (WebGL, Web Audio).',
      '29 pytest tests and GitHub Actions CI with Playwright.',
    ],
    metrics: [
      { value: '16', label: 'answer types handled' },
      { value: '478', label: 'face-mesh landmarks' },
      { value: '29', label: 'pytest tests' },
    ],
    stack: ['Python', 'Streamlit', 'LLMs', 'Whisper', 'WebGL'],
    links: [
      { label: 'Live app', href: 'https://interviewmirror.streamlit.app' },
      { label: 'Code', href: 'https://github.com/ArkadiDoktor/InterviewMirror' },
    ],
    image: {
      src: '/interviewmirror.webp',
      alt: 'InterviewMirror interview screen: the interviewer’s portrait on the left, the first question in Hebrew, an audio player and an answer box.',
      width: 1200,
      height: 482,
    },
  },
  {
    id: 'roomatch',
    title: 'RooMatch',
    subtitle: 'Room re-identification via image retrieval',
    description:
      'Finds the same room across different listing photos. Use case: real-estate listing fraud detection.',
    highlights: [
      'Generated 10,000 synthetic room variants from 1,000 real rooms with Stable Diffusion inpainting.',
      'Fine-tuned DINOv2 ViT-B/14 as the embedding model.',
      'Separability gap from 0.59 to 0.75.',
      'Evaluated on 11,000 rooms.',
    ],
    metrics: [
      { value: '89.1%', label: 'Recall@10', from: '37%' },
      { value: '0.75', label: 'separability gap', from: '0.59' },
      { value: '11,000', label: 'rooms evaluated' },
    ],
    stack: ['PyTorch', 'DINOv2', 'Stable Diffusion'],
    links: [{ label: 'Code', href: 'https://github.com/ArkadiDoktor/RooMatch' }],
  },
  {
    id: 'few-shot-video',
    title: 'Few-shot video action recognition',
    subtitle: 'Prototypical Networks on VideoMAE embeddings',
    description: 'Recognises actions from classes the model never saw, from only five examples each.',
    highlights: [
      'Embeddings from 168,913 Something-Something-V2 videos with a frozen VideoMAE backbone.',
      'Prototypical Network adapter with Triplet Loss pretraining.',
      '5-way 5-shot evaluation on 74 unseen classes.',
    ],
    metrics: [
      { value: '60.3%', label: '5-way 5-shot accuracy', from: '33.4%' },
      { value: '168,913', label: 'videos embedded' },
      { value: '74', label: 'unseen classes' },
    ],
    stack: ['PyTorch', 'VideoMAE'],
    links: [{ label: 'Code', href: 'https://github.com/ArkadiDoktor/Something-Something-Class-Learning' }],
  },
];
