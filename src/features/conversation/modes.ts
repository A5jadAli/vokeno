import type { LanguageTrack } from '@/features/listening/scenarios';

export type ConversationModeId = 'interview' | 'real-life';

export type ConversationMode = {
  description: string;
  id: ConversationModeId;
  language: string;
  languageCode: 'de' | 'en' | 'es' | 'ja';
  level: string;
  starter: string;
  title: string;
  track: LanguageTrack;
};

export const conversationModes: ConversationMode[] = [
  {
    description:
      'A short English conversation using your chosen American or British model, with help matched to your level.',
    id: 'interview',
    language: 'English',
    languageCode: 'en',
    level: 'B1–C1',
    starter: 'Begin with a short, friendly question matched to the learner’s goal and level.',
    title: 'Everyday and professional English',
    track: 'EN',
  },
  {
    description:
      'Handle a realistic everyday situation at native speed, then get gentle help with the phrases that slowed you down.',
    id: 'real-life',
    language: 'German',
    languageCode: 'de',
    level: 'A2–B2',
    starter: 'Begin a friendly conversation as a local at a busy bakery in Berlin.',
    title: 'Everyday German',
    track: 'DE',
  },
  {
    description:
      'A friendly everyday exchange in Mexican Spanish. Start with a short question, then try your own answer.',
    id: 'real-life',
    language: 'Spanish',
    languageCode: 'es',
    level: 'A1',
    starter: 'Start a short first-meeting conversation in clear Mexican Spanish.',
    title: 'Everyday Spanish',
    track: 'ES',
  },
  {
    description:
      'A short everyday exchange in Japanese, in simple polite sentences. Your partner speaks first.',
    id: 'real-life',
    language: 'Japanese',
    languageCode: 'ja',
    level: 'A1',
    starter: 'Start a short first-meeting conversation in clear, simple, polite Japanese.',
    title: 'Everyday Japanese',
    track: 'JA',
  },
];

export function getConversationMode(track: LanguageTrack) {
  return conversationModes.find((mode) => mode.track === track) ?? conversationModes[0];
}
