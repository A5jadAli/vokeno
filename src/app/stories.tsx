import { type Href, Redirect, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Eyebrow, PressableFace } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText } from '@/components/lesson-ui';
import { Page } from '@/components/page';
import { SceneThumb } from '@/components/scene-thumb';
import { Grade, IconSize, Palette, Radius, space, Stroke } from '@/constants/theme';
import { useCoachingStore } from '@/features/coaching/store';
import { useSelectedLanguage } from '@/features/language/selection';
import { storiesFor } from '@/features/story/catalog';
import { endingsFound, readyStory } from '@/features/story/engine';

/** Every episode of the story. Any can be opened; the one that fits the course now is marked. */
export default function StoriesScreen() {
  const router = useRouter();
  const [track] = useSelectedLanguage();
  const progress = useCoachingStore((state) => state.foundations);
  const finished = useCoachingStore((state) => state.completedUnitIds);
  const stories = storiesFor(track);
  const ready = readyStory(stories, progress, finished);
  if (!stories.length) return <Redirect href="/practice" />;
  return (
    <Page
      lead="A letter, fifty years late. You find it, and what you say decides what happens."
      title="Der blaue Brief"
    >
      <View style={styles.list}>
        {stories.map((story) => {
          const played = finished.includes(story.id);
          const found = endingsFound(story, finished).length;
          const next = story === ready;
          const meta = played
            ? story.endings.length > 1
              ? `${found} of ${story.endings.length} endings found`
              : 'Played'
            : story.practises;
          return (
            <PressableFace
              accessibilityLabel={`Episode ${story.number}. ${story.title}. ${meta}${next ? '. Next for you' : ''}`}
              key={story.id}
              onPress={() => router.push(`/story/${story.id}` as Href)}
              radius={Radius.lg}
              style={[styles.row, next && { borderColor: Grade[track].grade }]}
            >
              <SceneThumb id={story.id} number={story.number} track={track} />
              <View style={styles.copy}>
                <Eyebrow>{next ? 'Next for you' : `Episode ${story.number}`}</Eyebrow>
                <Text style={styles.title}>{story.title}</Text>
                <Text style={lessonText.small}>{meta}</Text>
              </View>
              {played ? <Icon color={Palette.right} name="check" size={IconSize.button} /> : null}
            </PressableFace>
          );
        })}
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  list: { gap: space(2.5) },
  row: {
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderColor: 'transparent',
    borderRadius: Radius.lg,
    borderWidth: Stroke.ring,
    flexDirection: 'row',
    gap: space(3),
    padding: space(2),
    paddingEnd: space(3),
  },
  copy: { flex: 1 },
  title: { ...StyleSheet.flatten(lessonText.line), fontSize: lessonText.lead.fontSize },
});
