import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { StoryPlayer } from '@/components/story-player';
import { useCoachingStore } from '@/features/coaching/store';
import { storiesFor } from '@/features/story/catalog';
import { follow } from '@/features/story/engine';

const mockSpeech = {
  play: jest.fn(async () => undefined),
  playSequence: jest.fn(async () => undefined),
  prefetch: jest.fn(),
  stop: jest.fn(),
  activeText: '',
  activeRate: 0.9,
  busy: false,
  loading: false,
};
jest.mock('@/features/audio/use-lesson-audio', () => ({ useLessonAudio: () => mockSpeech }));
// The microphone: off as in the app today, or on with the words the server would send back.
const mockMic = { on: false, hear: (_heard: string) => {} };
jest.mock('@/features/story/hear-me', () => ({
  get hearMeOn() {
    return mockMic.on;
  },
  useHearMe: (_track: string, onHeard: (heard: string) => void) => {
    mockMic.hear = onHeard;
    return { phase: 'idle', error: '', start: jest.fn(), finish: jest.fn() };
  },
}));
jest.mock('@/features/audio/use-take', () => ({
  takesSupported: true,
  useTake: () => ({ phase: 'idle', seconds: 0, error: '' }),
}));
jest.mock('expo-router', () => ({
  useRouter: () => ({ canGoBack: () => false, replace: jest.fn(), push: jest.fn() }),
  useFocusEffect: () => undefined,
}));

const story = storiesFor('DE')[19];
const press = (name: string | RegExp) => fireEvent.press(screen.getByRole('button', { name }));

describe('playing an episode without the microphone', () => {
  beforeEach(() => useCoachingStore.getState().resetCoaching());

  it('hides the words, gives help in steps, fixes one slip and remembers the ending', async () => {
    await render(<StoryPlayer story={story} />);
    await press('Start');
    const [hotel, trip] = story.turns;
    expect(mockSpeech.playSequence).toHaveBeenLastCalledWith(
      hotel.lines.map((line) => line.say),
      0.9,
      expect.any(Function),
      hotel.lines.map((line) => line.who),
    );
    // The ear goes first, then the words, then the meaning.
    expect(screen.queryByText(hotel.lines[0].say)).toBeNull();
    await press('Show the words');
    expect(screen.getByText(hotel.lines[0].say)).toBeTruthy();
    expect(screen.queryByText(hotel.lines[0].means)).toBeNull();

    // The line itself comes last.
    const reply = hotel.replies[0];
    expect(screen.queryByText(reply.say)).toBeNull();
    await fireEvent.press(screen.getAllByRole('button', { name: 'Hint' })[0]);
    expect(screen.getByText(reply.frame)).toBeTruthy();
    expect(screen.queryByText(reply.say)).toBeNull();

    await press('I said it aloud');
    await press(reply.say);
    expect(screen.queryByText('One small fix')).toBeNull();
    await press('Continue');

    // A slip gets one fix, then the story goes on.
    await press('I said it aloud');
    await press(trip.replies[0].slip!.said);
    expect(screen.getByText('One small fix')).toBeTruthy();
    expect(screen.getByText(trip.replies[0].slip!.why)).toBeTruthy();
    await press('I said it again');
    await press('Continue');

    for (const turn of story.turns.slice(2)) {
      await press('I said it aloud');
      await press(turn.replies[0].say);
      await press('Continue');
    }
    const last = story.turns.at(-1)!;
    const end = follow(story, last, last.replies[0]);
    if (!('ending' in end)) throw new Error('The episode should be over.');
    expect(screen.getByText(end.ending.title)).toBeTruthy();
    expect(screen.getByText('You said 4 lines aloud')).toBeTruthy();

    const state = useCoachingStore.getState();
    expect(state.completedUnitIds).toEqual([story.id, `${story.id}-end-${end.ending.id}`]);
    expect(Object.values(state.activityLog).flat()).toEqual([`speaking:${story.id}`]);
    expect(state.coachMemory.DE?.mistakes).toMatchObject([
      { said: trip.replies[0].slip!.said, better: trip.replies[0].say },
    ]);
  });
});

describe('playing an episode with the microphone', () => {
  beforeEach(() => {
    useCoachingStore.getState().resetCoaching();
    mockMic.on = true;
  });
  afterEach(() => {
    mockMic.on = false;
  });

  it('never blocks: a miss shows the lines, a clear line moves the story on', async () => {
    await render(<StoryPlayer story={story} />);
    await press('Start');
    expect(screen.queryByRole('button', { name: 'I said it aloud' })).toBeNull();
    const reply = story.turns[0].replies[0];
    await act(async () => mockMic.hear('Guten Appetit'));
    expect(screen.getByText('I didn’t catch that')).toBeTruthy();
    expect(screen.getByText(reply.say)).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Continue without the microphone' })).toBeTruthy();
    await act(async () => mockMic.hear(reply.say));
    expect(screen.getByRole('button', { name: 'Continue' })).toBeTruthy();
  });

  it('shows the words they said, not the sample answer', async () => {
    const twenty = storiesFor('DE')[1];
    await render(<StoryPlayer story={twenty} />);
    await press('Start');
    await act(async () => mockMic.hear('Ich komme aus Pakistan.'));
    expect(screen.getByText('Ich komme aus Pakistan.')).toBeTruthy();
    expect(screen.queryByText('Ich komme aus Kanada.')).toBeNull();
  });
});
