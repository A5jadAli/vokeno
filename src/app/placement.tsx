import { type Href, Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Eyebrow, Group, GroupRow, TitleCard } from '@/components/film';
import { Icon } from '@/components/icon';
import { AnswerChoice } from '@/components/answer-choice';
import { ListenControls } from '@/components/lesson-audio-button';
import { ScreenTrack } from '@/components/accent-context';
import {
  ActionBar,
  InfoCard,
  LessonTopBar,
  lessonText,
  PrimaryButton,
  StepName,
  TextButton,
} from '@/components/lesson-ui';
import { AppScreen } from '@/components/voka-ui';
import {
  FontSize,
  LineHeight,
  Palette,
  Radius,
  space,
  VokaFonts,
  IconSize,
} from '@/constants/theme';
import { optionOrder } from '@/features/foundations/catalog';
import { useSelectedLanguage } from '@/features/language/selection';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import {
  evaluatePlacement,
  hasPlacement,
  placementStages,
  stagePassed,
} from '@/features/placement/items';
import { LanguageSwitch } from '@/components/language-switch';
import { useCoachingStore } from '@/features/coaching/store';
import { lessonIdFromHref, levelNames } from '@/features/journey/course';
import { languageDetails, type LanguageTrack } from '@/features/language/config';

export default function PlacementScreen() {
  const [track, setTrack] = useSelectedLanguage();
  if (!hasPlacement(track)) return <Redirect href="/learning-plan" />;
  return (
    <ScreenTrack track={track}>
      <PlacementCheck key={track} track={track} onTrack={setTrack} />
    </ScreenTrack>
  );
}

function PlacementCheck({
  track,
  onTrack,
}: {
  track: LanguageTrack;
  onTrack: (track: LanguageTrack) => void;
}) {
  const router = useRouter();
  const speech = useLessonAudio(track);
  const stages = placementStages(track);
  const [started, setStarted] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const stage = stages[stageIndex];
  const item = stage[itemIndex];
  const language = languageDetails[track].name;
  const totalItems = stages.reduce((sum, value) => sum + value.length, 0);
  const answeredCount = Object.keys(answers).length;

  const next = () => {
    if (selected === null) return;
    speech.stop();
    const updated = { ...answers, [item.id]: selected };
    setAnswers(updated);
    setSelected(null);
    if (itemIndex < stage.length - 1) setItemIndex(itemIndex + 1);
    else if (stagePassed(stage, updated) && stageIndex < stages.length - 1) {
      setStageIndex(stageIndex + 1);
      setItemIndex(0);
    } else setFinished(true);
  };
  const restart = () => {
    speech.stop();
    setAnswers({});
    setStageIndex(0);
    setItemIndex(0);
    setSelected(null);
    setFinished(false);
  };

  if (!started)
    return (
      <AppScreen
        showNav={false}
        footer={
          <ActionBar>
            <PrimaryButton title="Start the check" onPress={() => setStarted(true)} />
          </ActionBar>
        }
      >
        <LessonTopBar />
        <View style={styles.body}>
          <Text accessibilityRole="header" style={lessonText.title}>
            Where should I start?
          </Text>
          <Text style={lessonText.lead}>
            {stages.length > 1
              ? `A short ${language} check. It gets harder as you go and stops at your level. About 5 minutes.`
              : `${totalItems} short ${language} questions. About 2 minutes.`}
          </Text>
          <LanguageSwitch offers={hasPlacement} onChange={onTrack} track={track} />
          <Group>
            {stages.map(([first]) => (
              <GroupRow key={first.level} title={`${first.level} · ${levelNames[first.level]}`} />
            ))}
          </Group>
          <Text style={lessonText.small}>Turn your sound on for the listening questions.</Text>
        </View>
      </AppScreen>
    );

  if (finished) {
    const result = evaluatePlacement(track, answers);
    const missed = stages
      .flat()
      .filter((entry) => answers[entry.id] !== undefined && answers[entry.id] !== entry.answer);
    return (
      <AppScreen
        showNav={false}
        footer={
          <ActionBar>
            <PrimaryButton
              title="Start practice"
              accessibilityLabel="Start recommended practice"
              onPress={() => {
                // Accepting the result is the learner's choice of where to start; keep it.
                const lessonId = lessonIdFromHref(result.recommendation.href);
                if (lessonId) useCoachingStore.getState().setStartAt(track, lessonId);
                router.replace(result.recommendation.href as Href);
              }}
            />
          </ActionBar>
        }
      >
        <LessonTopBar progress={1} />
        <View style={styles.body}>
          <View style={styles.center}>
            <Eyebrow>Your result</Eyebrow>
            <TitleCard center>{result.secure ?? 'Start'}</TitleCard>
            <Text accessibilityRole="header" style={[lessonText.prompt, styles.centered]}>
              {result.secure ? `Secure up to ${result.secure} tasks` : 'Start from the beginning'}
            </Text>
            <Text style={[lessonText.lead, styles.centered]}>
              {`${result.correct} of ${result.answered} right. This suggests where to start. It is not a certified level or an exam score.`}
            </Text>
          </View>
          <InfoCard icon="compass" title={result.recommendation.title}>
            {result.recommendation.why}
          </InfoCard>
          {missed.length ? (
            <>
              <Eyebrow>What you missed</Eyebrow>
              {missed.map((entry) => (
                <View key={entry.id} style={styles.missed}>
                  <Text style={lessonText.line}>{entry.prompt}</Text>
                  <View style={styles.missedAnswer}>
                    <Icon name="check-circle" size={IconSize.button} color={Palette.right} />
                    <Text style={styles.missedAnswerText}>{entry.options[entry.answer]}</Text>
                  </View>
                  <Text style={lessonText.small}>{entry.explanation}</Text>
                </View>
              ))}
            </>
          ) : null}
          <TextButton
            title="Try the spoken level check"
            onPress={() => router.push('/level-check')}
          />
          <TextButton title="Take the check again" onPress={restart} />
        </View>
      </AppScreen>
    );
  }

  return (
    <AppScreen
      showNav={false}
      scrollKey={`${stageIndex}-${itemIndex}`}
      footer={
        <ActionBar>
          <PrimaryButton title="Continue" disabled={selected === null} onPress={next} />
        </ActionBar>
      }
    >
      <LessonTopBar
        progress={answeredCount / totalItems}
        label={`${itemIndex + 1}/${stage.length}`}
      />
      <View style={styles.body}>
        <StepName>{item.audio ? 'Listen' : 'Your choice'}</StepName>
        <Text accessibilityRole="header" style={lessonText.prompt}>
          {item.prompt}
        </Text>
        {item.audio ? (
          <ListenControls label="Play the question audio" speech={speech} text={item.audio} />
        ) : null}
        <View style={styles.options}>
          {optionOrder(item.id, item.options.length).map((choice) => (
            <AnswerChoice
              key={item.options[choice]}
              label={item.options[choice]}
              selected={selected === choice}
              onPress={() => setSelected(choice)}
            />
          ))}
        </View>
        {speech.error ? (
          <Text accessibilityRole="alert" style={lessonText.small}>
            {speech.error}
          </Text>
        ) : null}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  center: { alignItems: 'center', gap: space(3), paddingTop: space(8) },
  centered: { textAlign: 'center' },
  options: { gap: space(3) },
  missed: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2),
    padding: space(4),
  },
  missedAnswer: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  missedAnswerText: {
    color: Palette.right,
    flex: 1,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
});
