import { type Href, Redirect, useLocalSearchParams } from 'expo-router';

import { ScreenTrack } from '@/components/accent-context';
import { StoryPlayer } from '@/components/story-player';
import { isLanguageOpen } from '@/features/launch/open';
import { isPassScene, usePassNeeded } from '@/features/pass/access';
import { storyById } from '@/features/story/catalog';

export default function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const story = storyById(id);
  const passNeeded = usePassNeeded();
  if (!story || !isLanguageOpen(story.track)) return <Redirect href="/practice" />;
  if (passNeeded && isPassScene(story.number)) return <Redirect href={'/pass' as Href} />;
  return (
    <ScreenTrack track={story.track}>
      <StoryPlayer key={story.id} story={story} />
    </ScreenTrack>
  );
}
