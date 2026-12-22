import type { LanguageTrack } from '@/features/language/config';

/** One line someone says to the learner. */
export type StoryLine = { who: string; say: string; means: string };

/**
 * One thing the learner can say at a turn. The story goes on differently for each, so a reply is
 * a choice, not an answer to be marked.
 */
export type StoryReply = {
  /** What to get across, in English. Never the German: finding the words is the practice. */
  cue: string;
  /** One natural way to say it, recorded as the model. */
  say: string;
  /** Other ways that work just as well. `*` stands for the learner's own words. */
  also: string[];
  /** The line with a gap: the first hint. */
  frame: string;
  /** Words that may be new or forgotten: the second hint. */
  words: [target: string, meaning: string][];
  /** The slip learners make most here, with a short reason. The one small fix. */
  slip?: { said: string; why: string };
  /** What happens because of it. */
  then: StoryLine[];
  /** The turn or ending that follows; the next turn in order when left out. */
  to?: string;
};

export type StoryTurn = { id: string; lines: StoryLine[]; task: string; replies: StoryReply[] };

export type StoryEnding = { id: string; title: string; text: string };

/** One episode of a spoken story: about five minutes in which the learner's lines steer it. */
export type Story = {
  id: string;
  track: LanguageTrack;
  level: 'A1';
  number: number;
  title: string;
  /** Where we are and what is going on, in one or two short sentences. */
  setting: string;
  /** What the learner practises, for Today and the list. */
  practises: string;
  icon: string;
  /** The episode is offered once this lesson is finished. It can be opened at any time. */
  after: string;
  turns: StoryTurn[];
  /** The first one is where the story goes when nothing else is named. */
  endings: StoryEnding[];
  /** What the next episode opens with, so there is a reason to come back. */
  teaser?: string;
};
