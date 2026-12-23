import { describe, expect, it } from '@jest/globals';

import { characters } from '@/features/audio/voices';
import { getTrackLessons } from '@/features/foundations/catalog';
import { freshFoundationEntry } from '@/features/foundations/progress';
import type { LanguageTrack } from '@/features/language/config';
import { learnerVoice, storiesFor } from '@/features/story/catalog';
import {
  endingKey,
  endingsFound,
  follow,
  judgeReply,
  readyStory,
  saidOptions,
} from '@/features/story/engine';
import type { StoryReply, StoryTurn } from '@/features/story/types';

const stories = storiesFor('DE');
const every = [...stories, ...storiesFor('JA')];
const turnOf = (number: number, id: string) =>
  stories[number - 1].turns.find((turn) => turn.id === id)!;
/** What a learner might really say: open patterns get a word of their own. */
const aloud = (line: string, track: LanguageTrack) =>
  line.replace(/\*/g, track === 'JA' ? 'ファティマ' : 'Banane');

describe('the spoken story', () => {
  it('has one episode for each German A1 unit, in course order', () => {
    expect(stories.map((story) => story.number)).toEqual(stories.map((_, index) => index + 1));
    const path = getTrackLessons('DE').filter((l) => l.format === 'steps' && !l.unit.checkpoint);
    const units = [...new Set(path.map((l) => (l.format === 'steps' ? l.unit.id : '')))];
    const after = stories.map((story) => {
      const lesson = path.find((item) => item.id === story.after);
      return lesson?.format === 'steps' ? lesson.unit.id : undefined;
    });
    // The word unit before the last one has none: the finale follows episode 25.
    expect(after).toEqual(units.filter((unit) => unit !== 'de-a1-u27'));
  });

  it('has eight Japanese episodes, each after a session of the course, in course order', () => {
    const path = getTrackLessons('JA').map((lesson) => lesson.id);
    const places = storiesFor('JA').map((story) => path.indexOf(story.after));
    expect(places).toHaveLength(8);
    expect(places).not.toContain(-1);
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  for (const story of every)
    it(`${story.id} can be played to every ending`, () => {
      const reached = new Set<string>();
      const seen = new Set<string>();
      const walk = (turn: StoryTurn) => {
        if (seen.has(turn.id)) return;
        seen.add(turn.id);
        for (const reply of turn.replies) {
          const next = follow(story, turn, reply);
          if ('turn' in next) walk(next.turn);
          else reached.add(next.ending.id);
          // A named place that does not exist would quietly fall through to the next turn.
          if (reply.to)
            expect([reply.to, 'turn' in next ? next.turn.id : next.ending.id]).toEqual([
              reply.to,
              reply.to,
            ]);
        }
      };
      walk(story.turns[0]);
      // Sharing an id would send a reply meant for the ending back into the turn.
      expect(story.endings.filter((ending) => seen.has(ending.id))).toEqual([]);
      expect([...seen].sort()).toEqual(story.turns.map((turn) => turn.id).sort());
      expect([...reached].sort()).toEqual(story.endings.map((ending) => ending.id).sort());
    });

  it('understands every accepted way of saying each reply', () => {
    const missed: string[] = [];
    for (const story of every)
      for (const turn of story.turns)
        for (const reply of turn.replies)
          for (const line of [reply.say, ...reply.also]) {
            const judged = judgeReply(turn, aloud(line, story.track), story.track);
            if (judged.kind !== 'clear' || judged.reply !== reply)
              missed.push(`${story.id} ${turn.id}: “${line}” was ${judged.kind}`);
          }
    expect(missed).toEqual([]);
  });

  it('catches each planned slip once, with its reason', () => {
    const missed: string[] = [];
    for (const story of every)
      for (const turn of story.turns)
        for (const reply of turn.replies) {
          if (!reply.slip) continue;
          const judged = judgeReply(turn, reply.slip.said, story.track);
          if (judged.kind !== 'fix' || judged.reply !== reply)
            missed.push(`${story.id} ${turn.id}: “${reply.slip.said}” was ${judged.kind}`);
        }
    expect(missed).toEqual([]);
  });

  it('gives every turn a real choice, a hint and lines a beginner can hold in the head', () => {
    for (const story of every)
      for (const turn of story.turns) {
        const where = `${story.id} ${turn.id}`;
        expect([where, turn.replies.length >= 1]).toEqual([where, true]);
        for (const reply of turn.replies) {
          expect([where, reply.frame.includes('___') || reply.frame.includes('…')]).toEqual([
            where,
            true,
          ]);
          expect([where, reply.words.length > 0, reply.then.length > 0]).toEqual([
            where,
            true,
            true,
          ]);
          for (const line of [...turn.lines, ...reply.then])
            expect([line.say, line.say.split(/\s+/).length <= 14]).toEqual([line.say, true]);
        }
      }
    // Real choices are the point: a story of single replies is a dialogue to read out.
    const turns = every.flatMap((story) => story.turns);
    expect(turns.filter((turn) => turn.replies.length > 1).length / turns.length).toBeGreaterThan(
      0.9,
    );
  });

  it('gives everyone who speaks a voice of their own', () => {
    for (const story of every) {
      const cast = [
        ...new Set(
          story.turns.flatMap((turn) =>
            [...turn.lines, ...turn.replies.flatMap((reply) => reply.then)].map((line) => line.who),
          ),
        ),
        learnerVoice,
      ];
      for (const who of cast) expect([who, who in characters[story.track]]).toEqual([who, true]);
      for (const turn of story.turns)
        for (const reply of turn.replies) {
          const together = [
            ...new Set([...turn.lines, ...reply.then].map((line) => line.who)),
            learnerVoice,
          ];
          const voices = together.map((who) => characters[story.track][who].voice);
          expect([story.id, turn.id, together, new Set(voices).size]).toEqual([
            story.id,
            turn.id,
            together,
            voices.length,
          ]);
        }
    }
  });
});

describe('listening to the learner', () => {
  it('lets them use their own name', () => {
    const turn = stories[0].turns.find((item) =>
      item.replies.some((reply) => reply.also.includes('Ich heiße *')),
    )!;
    expect(judgeReply(turn, 'Ich heiße Fatima', 'DE').kind).toBe('clear');
    // The name is missing, so they are not finished.
    expect(judgeReply(turn, 'Ich heiße', 'DE').kind).toBe('almost');
  });

  it('hears Japanese as it is transcribed: no spaces, and numbers as digits', () => {
    const [first, , third] = storiesFor('JA');
    expect(judgeReply(first.turns[0], 'はじめまして。ファティマです。', 'JA').kind).toBe('clear');
    expect(judgeReply(first.turns[0], 'です。', 'JA').kind).toBe('almost');
    expect(judgeReply(third.turns[0], '今何時ですか', 'JA').kind).toBe('clear');
    expect(judgeReply(storiesFor('JA')[6].turns[1], '1日3回飲んでください。', 'JA').kind).toBe(
      'clear',
    );
  });

  it('shows what was missing when most of it was there, and asks again when nothing fits', () => {
    const turn = turnOf(20, 'trip');
    const almost = judgeReply(turn, 'wir sind mit dem gekommen', 'DE');
    expect(almost.kind).toBe('almost');
    expect(judgeReply(turn, 'gute Nacht zusammen', 'DE').kind).toBe('lost');
    expect(judgeReply(turn, '', 'DE').kind).toBe('lost');
  });

  it('offers what they might have said, slips included, for practice without a microphone', () => {
    const story = stories[19];
    const turn = turnOf(20, 'trip');
    const texts = saidOptions(story, turn).map((option) => option.text);
    expect(texts).toHaveLength(3);
    expect(texts).toContain('Nein, wir haben mit dem Zug gekommen.');
    // Their own name is never put in their mouth.
    const named = saidOptions(
      stories[0],
      stories[0].turns.find((item) =>
        item.replies.some((reply: StoryReply) => reply.also.includes('Ich heiße *')),
      )!,
    );
    expect(named.some((option) => option.text.includes('…'))).toBe(true);
  });
});

describe('which episode comes next', () => {
  const done = () => ({
    ...freshFoundationEntry(),
    attempts: [{ at: '2026-12-01T10:00:00.000Z', correctFirstTry: 5, spoken: true }],
  });

  it('waits for its lesson, then moves on when it has been played', () => {
    expect(readyStory(stories, {}, [])).toBeUndefined();
    const progress = { [stories[0].after]: done(), [stories[1].after]: done() };
    expect(readyStory(stories, progress, [])?.number).toBe(1);
    expect(readyStory(stories, progress, [stories[0].id])?.number).toBe(2);
    expect(readyStory(stories, progress, [stories[0].id, stories[1].id])).toBeUndefined();
  });

  it('remembers endings, so there is a reason to play again', () => {
    const [first, second] = stories[0].endings;
    expect(endingsFound(stories[0], [endingKey(stories[0], first)])).toEqual([first]);
    expect(second).toBeDefined();
  });
});
