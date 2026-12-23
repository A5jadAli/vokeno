import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, GroupRow } from '@/components/film';
import { ChoiceTile } from '@/components/choice-tile';
import { TextButton } from '@/components/lesson-ui';
import { TabHeader } from '@/components/tab-header';
import { AppScreen } from '@/components/voka-ui';
import { space } from '@/constants/theme';
import { coachFace, frameFor, moodsFor, posterFor } from '@/features/art/pictures';
import { testDateFor, useCoachingStore } from '@/features/coaching/store';
import { examMockUnitIds, getCurriculumUnits } from '@/features/curriculum/catalog';
import { getTrackLessons } from '@/features/foundations/catalog';
import { courseLevelOf, levelRange } from '@/features/foundations/level-status';
import { dayNumberOf, localDay } from '@/features/habits/practice-log';
import { coursePosition } from '@/features/journey/course';
import { suggestedConversation } from '@/features/journey/practice';
import { languageDetails } from '@/features/language/config';
import { useSelectedLanguage } from '@/features/language/selection';
import { isLevelOpen, showsUnfinished } from '@/features/launch/open';
import { formatTestDate } from '@/features/profile/test-date';
import { reviewSize, reviewSummary } from '@/features/review/schedule';
import { storiesFor } from '@/features/story/catalog';
import { readyStory } from '@/features/story/engine';

/** Practice (S5): three things to do, and every other tool behind More. */
export default function PracticeScreen() {
  const router = useRouter();
  const [track, setTrack] = useSelectedLanguage();
  const progress = useCoachingStore((state) => state.foundations);
  const startAt = useCoachingStore((state) => state.preferences[track].startAt);
  const practisedUnits = useCoachingStore((state) => state.completedUnitIds);
  const testDate = useCoachingStore((state) => testDateFor(state, track));
  const language = languageDetails[track].name;
  const [day] = useState(() => dayNumberOf(localDay(Date.now())));
  const position = coursePosition(progress, track, startAt);
  // The course level, so a warm-up lesson does not make A1 and A2 content count as "your level".
  const level = courseLevelOf(
    track,
    position.next?.lesson.level ?? getTrackLessons(track).at(-1)?.level ?? levelRange[track][0],
  );
  const review = reviewSummary(progress, track, day);
  const conversation = suggestedConversation(track, level, practisedUnits, day);
  const conversations = getCurriculumUnits(track).filter(
    (unit) => !examMockUnitIds.includes(unit.id) && isLevelOpen(track, unit.level),
  );
  // The spoken story: the episode that fits the course now, or the next one not played yet.
  const stories = storiesFor(track);
  const story =
    readyStory(stories, progress, practisedUnits) ??
    stories.find((item) => !practisedUnits.includes(item.id));
  const rude = useCoachingStore((state) => state.coachTone === 'tough');
  const coach =
    (track === 'DE' || track === 'JA') && rude ? moodsFor(track)?.waiting : coachFace(track);
  const [more, setMore] = useState(false);
  // A checkpoint has only a poster, and a finished course keeps its last picture.
  const scene = position.next?.lesson ?? getTrackLessons(track).at(-1);
  const sceneId = scene && 'unit' in scene ? scene.unit?.id : undefined;
  const go = (href: string) => router.push(href as Href);
  return (
    <AppScreen activeNav="practice">
      <TabHeader onTrack={setTrack} title="Practice" track={track} />
      <View style={styles.page}>
        <ChoiceTile
          meta={conversation ? conversation.title : `A short ${language} conversation`}
          onPress={() =>
            go(
              conversation
                ? `/conversation?track=${track}&unit=${conversation.id}`
                : `/conversation?track=${track}`,
            )
          }
          picture={coach}
          portrait
          title="Talk"
        />
        <ChoiceTile
          meta={
            review.due
              ? `${reviewSize(track, review.due)} phrases ready`
              : review.learning
                ? review.nextInDays === 1
                  ? 'All caught up. Next one tomorrow'
                  : `All caught up. Next one in ${review.nextInDays} days`
                : 'Words from your scenes land here'
          }
          onPress={() => go(`/review?track=${track}`)}
          picture={frameFor(sceneId) ?? posterFor(sceneId)}
          portrait={!frameFor(sceneId)}
          title="Review"
        />
        {stories.length ? (
          <ChoiceTile
            meta={
              story ? `Episode ${story.number} · ${story.title}` : 'Choose differently this time'
            }
            onPress={() => go(story ? `/story/${story.id}` : '/stories')}
            picture={frameFor(story?.id ?? stories[0]?.id)}
            title="Story"
          />
        ) : null}

        <TextButton
          expanded={more}
          onPress={() => setMore(!more)}
          title={more ? 'Less' : 'More practice'}
        />
        {more ? (
          <Group>
            {stories.length ? (
              <GroupRow
                icon="film-strip"
                onPress={() => go('/stories')}
                title="All story episodes"
              />
            ) : null}
            {track === 'JA' ? null : (
              <GroupRow
                icon="headphones"
                onPress={() => go(`/listening?track=${track}`)}
                title="Listening"
              />
            )}
            {conversations.length ? (
              <GroupRow
                icon="chat-circle"
                onPress={() => go(`/conversations?track=${track}`)}
                title="Conversations"
              />
            ) : null}
            {track === 'EN' ? (
              <GroupRow icon="book-open" onPress={() => go('/reading')} title="Reading" />
            ) : null}
            {track === 'JA' ? null : (
              <GroupRow
                icon="pencil-simple"
                onPress={() => go(`/activity/write?track=${track}`)}
                title="Writing"
              />
            )}
            {track === 'DE' ? (
              <GroupRow
                icon="cards"
                onPress={() => go('/vocabulary')}
                title="Nouns with der, die, das"
              />
            ) : null}
            {track === 'DE' ? (
              <GroupRow
                icon="identification-card"
                meta="Introduce yourself, ask, and make requests"
                onPress={() => go(`/speaking-mock?track=${track}&level=A1`)}
                title="Goethe A1 speaking"
              />
            ) : null}
            {showsUnfinished && (track === 'EN' || track === 'DE') ? (
              <GroupRow
                icon="identification-card"
                onPress={() => go(`/speaking-mock?track=${track}`)}
                title={track === 'EN' ? 'IELTS speaking mock' : 'Goethe B1 speaking mock'}
              />
            ) : null}
            {showsUnfinished && track === 'ES' ? (
              <GroupRow
                icon="gauge"
                onPress={() => go('/level-check')}
                title="Spoken level check"
              />
            ) : null}
            {track === 'EN' ? (
              <GroupRow
                icon="graduation-cap"
                onPress={() => go('/exam-practice')}
                title="IELTS guide"
              />
            ) : null}
            {track === 'JA' ? null : (
              <GroupRow
                icon="compass"
                meta="About 5 minutes"
                onPress={() => go(`/placement?track=${track}`)}
                title="Where should I start?"
              />
            )}
            <GroupRow
              icon="calendar-blank"
              meta={testDate ? formatTestDate(testDate) : 'For an exam, a visa or a move'}
              onPress={() => go('/test-date')}
              title="Goal date"
            />
          </Group>
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  page: {
    gap: space(3),
    paddingBottom: space(6),
    paddingHorizontal: space(4),
    paddingTop: space(3),
  },
});
