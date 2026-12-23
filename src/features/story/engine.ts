import { optionOrder } from '@/features/foundations/catalog';
import type { FoundationProgress } from '@/features/foundations/progress';
import type { LanguageTrack } from '@/features/language/config';
import { markHeard, type HeardWord } from '@/features/take/heard';

import { normaliseSpeech } from '../../../supabase/functions/_shared/unit-calls';

import type { Story, StoryEnding, StoryReply, StoryTurn } from './types';

export type Judgement =
  /** Said, in one of the accepted ways. */
  | { kind: 'clear'; reply: StoryReply }
  /** Understood, with one thing worth fixing before the story goes on. */
  | { kind: 'fix'; reply: StoryReply; said: string; why: string }
  /** Most of it was heard: the words that were not are marked. */
  | { kind: 'almost'; reply: StoryReply; words: HeardWord[] }
  | { kind: 'lost' };

const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;
const share = (words: HeardWord[]) =>
  words.length ? words.filter((word) => word.heard).length / words.length : 0;

/** One way of saying a reply, against what was heard. `*` needs at least one word of its own. */
function compare(line: string, heard: string, track: LanguageTrack) {
  const open = line.includes('*');
  const fixed = line.replace(/\*/g, ' ').replace(/\s+/g, ' ').trim();
  // Nothing but the learner's own words, such as a spelled name: anything said will do.
  if (!fixed) return { words: [], share: 0, whole: wordCount(heard) > 0 };
  const result = markHeard(fixed, heard, track);
  const whole = result.verdict === 'understood';
  // Japanese is heard without spaces, so there it is the characters that are counted.
  const size = (text: string) => wordCount(track === 'JA' ? normaliseSpeech(text) : text);
  if (open && whole && size(heard) <= size(fixed))
    return { words: result.words, share: 0.9, whole: false };
  return { words: result.words, share: share(result.words), whole };
}

/**
 * Which reply the learner said. The story only needs to understand them, as a patient local
 * would: a known slip is fixed once and briefly, and missing words are shown, never scored.
 */
export function judgeReply(turn: StoryTurn, heard: string, track: LanguageTrack): Judgement {
  const ways = turn.replies.flatMap((reply) =>
    [reply.say, ...reply.also].map((line) => ({ reply, line, ...compare(line, heard, track) })),
  );
  // Of several ways that fit, the longest is the one that was meant: "Ja" is in many sentences.
  // Their own words count for nothing there, so "Ich schlafe gern" beats "Ich * gern".
  const fixedWords = (line: string) => wordCount(line.replace(/\*/g, ' '));
  const longest = (a: { line: string }, b: { line: string }) =>
    fixedWords(b.line) - fixedWords(a.line);
  const clear = ways.filter((way) => way.whole).sort(longest)[0];
  const slip = turn.replies
    .flatMap((reply) => (reply.slip ? [{ reply, slip: reply.slip, line: reply.slip.said }] : []))
    .filter((item) => compare(item.line, heard, track).whole)
    .sort(longest)[0];
  if (slip && (!clear || fixedWords(slip.line) > fixedWords(clear.line)))
    return { kind: 'fix', reply: slip.reply, said: slip.slip.said, why: slip.slip.why };
  if (clear) return { kind: 'clear', reply: clear.reply };
  const best = ways.sort((a, b) => b.share - a.share)[0];
  return best && best.share >= 0.6
    ? { kind: 'almost', reply: best.reply, words: best.words }
    : { kind: 'lost' };
}

/** The first accepted pattern with room for the learner’s own words, as they would read it. */
function ownWords(reply: StoryReply) {
  const open = reply.also.find((line) => line.includes('*') && line.trim() !== '*');
  return open ? open.replace(/\*/g, '…').replace('….', '…') : reply.say;
}

export type SaidOption = { text: string; reply: StoryReply; slip?: { said: string; why: string } };

/**
 * Without a microphone the learner says a reply aloud first and then taps what they said. The
 * common slip is among the options, so noticing it is part of the practice.
 */
export function saidOptions(story: Story, turn: StoryTurn): SaidOption[] {
  const options = turn.replies.flatMap((reply): SaidOption[] => [
    // “Ich heiße Sam.” is not what they said: with a name of their own, show the pattern.
    { text: reply.also.some((line) => line.includes('*')) ? ownWords(reply) : reply.say, reply },
    ...(reply.slip ? [{ text: reply.slip.said, reply, slip: reply.slip }] : []),
  ]);
  return optionOrder(`${story.id}:${turn.id}`, options.length).map((index) => options[index]);
}

/** Where the story goes after a reply: another turn, or an ending. */
export function follow(
  story: Story,
  turn: StoryTurn,
  reply: StoryReply,
): { turn: StoryTurn } | { ending: StoryEnding } {
  const named = reply.to;
  const turnAt = named ? story.turns.find((item) => item.id === named) : undefined;
  if (turnAt) return { turn: turnAt };
  const ending = named ? story.endings.find((item) => item.id === named) : undefined;
  if (ending) return { ending };
  const next = story.turns[story.turns.indexOf(turn) + 1];
  return next ? { turn: next } : { ending: story.endings[0] };
}

/** How an ending is remembered among the finished activities, which already sync. */
export const endingKey = (story: Story, ending: StoryEnding) => `${story.id}-end-${ending.id}`;

export const endingsFound = (story: Story, finished: readonly string[]) =>
  story.endings.filter((ending) => finished.includes(endingKey(story, ending)));

/** Episodes not played yet whose lesson is finished, in order. */
export const readyStories = (
  stories: readonly Story[],
  progress: FoundationProgress,
  finished: readonly string[],
) =>
  stories.filter((story) => !finished.includes(story.id) && progress[story.after]?.attempts.length);

/** The episode to offer now. */
export const readyStory = (...from: Parameters<typeof readyStories>): Story | undefined =>
  readyStories(...from)[0];
