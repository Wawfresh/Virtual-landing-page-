export const TELEGRAM_URL = 'https://t.me/mrstanleybestvirtualprediction';
export const CHANNEL_NAME = 'MR STANLEY V.P.F';

export const MEDIA_ASSETS = {
  hero_card: '/assets/aistudio/IMG-20261102-WA0079_39034f56.jpg',
  platform_analysis: '/assets/aistudio/IMG-20261127-WA0080_a8cea263.jpg',
  platform_winning: '/assets/aistudio/IMG_20261127_124421_782_1255645e.jpg',
  platform_history: '/assets/aistudio/IMG_20261127_124427_538_b71d0378.jpg',
  testimonial_1: '/assets/aistudio/IMG-20261102-WA0109_e65745a2.jpg',
  testimonial_2: '/assets/aistudio/IMG-20261102-WA0108_b15d9268.jpg',
  testimonial_3: '/assets/aistudio/IMG-20261102-WA0110_3145753f.jpg',
  video_1: '/assets/aistudio/VID_20261102_121101_758_a55789cf.mp4',
  video_2: '/assets/aistudio/VID_20261102_121112_348_1dc0785e.mp4',
  video_3: '/assets/aistudio/VID_20261102_121106_693_87194db0.mp4',
  video_poster_1: '/assets/extracted/video-1.png',
  video_poster_2: '/assets/extracted/video-2.png',
  video_poster_3: '/assets/extracted/video-3.png',
} as const;

export interface ScreenshotItem {
  key: string;
  src: string;
  alt: string;
  label: string;
}

export const PLATFORM_SCREENSHOTS: ScreenshotItem[] = [
  {
    key: 'platform_analysis',
    src: MEDIA_ASSETS.platform_analysis,
    alt: 'Instant Virtuals Platform Interface',
    label: 'Platform Interface',
  },
  {
    key: 'platform_winning',
    src: MEDIA_ASSETS.platform_winning,
    alt: 'Winning Confirmation Interface — You Won Trophy',
    label: 'Winning Proof',
  },
  {
    key: 'platform_history',
    src: MEDIA_ASSETS.platform_history,
    alt: 'Instant Virtuals Mobile Interface Screenshot',
    label: 'Platform Screenshot #3',
  },
];

export interface VideoTestimonialItem {
  key: string;
  video: string;
  poster: string;
}

export const VIDEO_TESTIMONIALS: VideoTestimonialItem[] = [
  {
    key: 'video_1',
    video: MEDIA_ASSETS.video_1,
    poster: MEDIA_ASSETS.video_poster_1,
  },
  {
    key: 'video_2',
    video: MEDIA_ASSETS.video_2,
    poster: MEDIA_ASSETS.video_poster_2,
  },
  {
    key: 'video_3',
    video: MEDIA_ASSETS.video_3,
    poster: MEDIA_ASSETS.video_poster_3,
  },
];

export const USER_TESTIMONIALS: ScreenshotItem[] = [
  {
    key: 'testimonial_1',
    src: MEDIA_ASSETS.testimonial_1,
    alt: 'Real User WhatsApp Testimonial 1 — Chiedozie Derrick',
    label: 'Testimonial #1',
  },
  {
    key: 'testimonial_2',
    src: MEDIA_ASSETS.testimonial_2,
    alt: 'Real User WhatsApp Testimonial 2 — Chinedu',
    label: 'Testimonial #2',
  },
  {
    key: 'testimonial_3',
    src: MEDIA_ASSETS.testimonial_3,
    alt: 'Real User WhatsApp Testimonial 3',
    label: 'Testimonial #3',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Instant Virtuals free to use?',
    answer:
      'You can get started on Instant Virtuals right away and join MR STANLEY V.P.F on Telegram for free daily tips, bonus analysis, and platform updates.',
  },
  {
    question: 'Can I get accurate predictions?',
    answer:
      'Our AI-assisted reading engine analyzes team form, match odds, and historical SportyBet Instant Football patterns in seconds to highlight high-probability markets.',
  },
  {
    question: 'Do I need to join Telegram?',
    answer:
      'Joining MR STANLEY V.P.F on Telegram is strongly recommended so you never miss live winning signals, platform guidance, and community updates.',
  },
  {
    question: 'What if I have issues?',
    answer:
      'Our support team is available directly through MR STANLEY V.P.F on Telegram to assist with screenshot uploads, diamond top-ups, or account questions.',
  },
];
