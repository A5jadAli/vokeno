import type { LanguageTrack } from '@/features/language/config';

import { germanA1StoryPart1 } from './german-a1-part-1';
import { germanA1StoryPart2 } from './german-a1-part-2';
import { germanA1StoryPart3 } from './german-a1-part-3';
import { japaneseA1Stories } from './japanese-a1';
import type { Story } from './types';

/** “Der blaue Brief”: the spoken story that runs beside German A1. */
const germanStories = [...germanA1StoryPart1, ...germanA1StoryPart2, ...germanA1StoryPart3];

export const allStories: readonly Story[] = [...germanStories, ...japaneseA1Stories];

export const storiesFor = (track: LanguageTrack): readonly Story[] =>
  allStories.filter((story) => story.track === track);

export const storyById = (id: string) => allStories.find((story) => story.id === id);

/** The clear adult voice that speaks the learner’s model lines. */
export const learnerVoice = 'Du';
