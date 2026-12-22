// Short builders, so an episode reads like a script instead of a data file.
import type { StoryLine, StoryReply, StoryTurn } from './types';

export const line = (who: string, say: string, means: string): StoryLine => ({ who, say, means });

type ReplyExtras = Partial<Pick<StoryReply, 'also' | 'words' | 'slip' | 'to'>>;

export const reply = (
  cue: string,
  say: string,
  frame: string,
  extras: ReplyExtras,
  ...then: StoryLine[]
): StoryReply => ({ cue, say, frame, also: [], words: [], ...extras, then });

export const turn = (
  id: string,
  lines: StoryLine[],
  task: string,
  ...replies: StoryReply[]
): StoryTurn => ({ id, lines, task, replies });
