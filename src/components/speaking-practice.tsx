import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  CloseUp,
  Directions,
  PaperPage,
  RecordLabel,
  RecordLight,
  RoundButton,
  ScriptLine,
  ScriptName,
  Slug,
} from '@/components/film';
import { AudioIconButton } from '@/components/lesson-audio-button';
import {
  ActionBar,
  InfoCard,
  lessonText,
  PrimaryButton,
  StepName,
  TextButton,
} from '@/components/lesson-ui';
import { Frame, space } from '@/constants/theme';
import { germanScenes } from '@/features/art/german-a1';
import { faceFor } from '@/features/art/pictures';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { takesSupported, useTake } from '@/features/audio/use-take';
import type { LessonStep } from '@/features/foundations/types';
import type { LanguageTrack } from '@/features/language/config';

/**
 * Your line (S17): the scene partner, and a script page with the task. The lines stay hidden
 * until the learner has tried or asks, so what they say is their own.
 */
export function SpeakingPractice({
  step,
  speech,
  track,
  face,
  place,
}: {
  step: Extract<LessonStep, { kind: 'speak' }>;
  speech: LessonAudio;
  track: LanguageTrack;
  /** Who they are talking to. */
  face?: string;
  /** The scene this happens in, for the slugline. */
  place?: string;
}) {
  const [showModel, setShowModel] = useState(false);
  const [showTwist, setShowTwist] = useState(false);
  const picture = faceFor(track, face);
  const slug = place ? germanScenes[place]?.place : undefined;
  return (
    <View style={styles.stack}>
      {picture ? (
        <View style={styles.wide}>
          <CloseUp alt={picture.alt} height={Frame.closeUpSmall} source={picture.source} />
        </View>
      ) : null}
      <PaperPage style={picture ? styles.overlap : undefined}>
        {slug ? <Slug>{slug}</Slug> : null}
        <Text accessibilityRole="header" style={styles.hiddenHeading}>
          Your turn
        </Text>
        <Directions>{step.prompt}</Directions>
        <ScriptName>You</ScriptName>
        {showModel ? (
          step.lines.map((line, index) => (
            <View key={`${index}:${line}`} style={styles.line}>
              <View style={styles.grow}>
                <ScriptLine>{line}</ScriptLine>
              </View>
              <AudioIconButton label={`Hear: ${line}`} onPaper speech={speech} text={line} />
            </View>
          ))
        ) : (
          <ScriptLine now>…</ScriptLine>
        )}
      </PaperPage>
      <TextButton
        expanded={showModel}
        onPress={() => {
          speech.stop();
          setShowModel(!showModel);
        }}
        title={showModel ? 'Hide the lines' : 'Show possible lines'}
      />
      {step.tip ? (
        <InfoCard icon="waveform" title="How it sounds">
          {step.tip}
        </InfoCard>
      ) : null}
      {step.mission ? (
        <>
          <View style={styles.checks}>
            <StepName>Listen for</StepName>
            {step.mission.checks.map((check) => (
              <Text key={check} style={lessonText.lead}>
                • {check}
              </Text>
            ))}
          </View>
          {showTwist ? (
            <InfoCard icon="arrows-left-right" title="Now change it">
              {step.mission.twist}
            </InfoCard>
          ) : (
            <TextButton
              expanded={false}
              onPress={() => {
                speech.stop();
                setShowModel(false);
                setShowTwist(true);
              }}
              title="Change the situation"
            />
          )}
        </>
      ) : null}
    </View>
  );
}

/**
 * The foot of a speaking step: record yourself, hear it, go on. Recording is never needed, and
 * the take stays on the phone and is deleted with the step.
 */
export function TakeBar({
  onStart,
  onDone,
  onSkip,
}: {
  /** The model voice stops before the microphone opens. */
  onStart: () => void;
  onDone: () => void;
  onSkip?: () => void;
}) {
  if (!takesSupported)
    return (
      <ActionBar>
        <PrimaryButton onPress={onDone} title="I said it aloud" />
        {onSkip ? <TextButton onPress={onSkip} title="Skip speaking for now" /> : null}
      </ActionBar>
    );
  return <PhoneTakeBar onDone={onDone} onSkip={onSkip} onStart={onStart} />;
}

function PhoneTakeBar({
  onStart,
  onDone,
  onSkip,
}: {
  onStart: () => void;
  onDone: () => void;
  onSkip?: () => void;
}) {
  const take = useTake();
  const live = take.phase === 'recording';
  const recorded = take.phase === 'ready' || take.phase === 'playing';
  const time = `0:${String(take.seconds).padStart(2, '0')}`;
  return (
    <ActionBar>
      {take.error ? (
        <Text accessibilityRole="alert" style={[lessonText.small, styles.centered]}>
          {take.error}
        </Text>
      ) : null}
      <View style={styles.take}>
        <View style={styles.side}>
          {recorded ? (
            <RoundButton
              fill
              icon={take.phase === 'playing' ? 'stop' : 'play'}
              label={take.phase === 'playing' ? 'Stop your take' : 'Hear your take'}
              onPress={take.phase === 'playing' ? take.stopPlaying : take.play}
            />
          ) : null}
        </View>
        <RecordLight
          live={live}
          onPress={() => {
            if (live) return void take.finish();
            onStart();
            void take.start();
          }}
        />
        <View style={styles.side}>
          <RecordLabel>{live ? `Rec ${time}` : recorded ? 'Again?' : 'Your line'}</RecordLabel>
        </View>
      </View>
      {recorded ? (
        <PrimaryButton onPress={onDone} title="Continue" />
      ) : (
        // Hidden while recording, not removed: the light must stay under the finger that stops it.
        <View
          accessibilityElementsHidden={live}
          importantForAccessibility={live ? 'no-hide-descendants' : 'auto'}
          pointerEvents={live ? 'none' : 'auto'}
          style={[styles.pair, live && styles.hidden]}
        >
          <TextButton onPress={onDone} title="I said it aloud" />
          {onSkip ? <TextButton onPress={onSkip} title="Skip" /> : null}
        </View>
      )}
    </ActionBar>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space(3) },
  wide: { marginHorizontal: -space(4) },
  overlap: { marginTop: -space(9) },
  // The page reads as a script; the heading is there for screen readers to land on.
  hiddenHeading: { height: 1, opacity: 0, position: 'absolute' },
  line: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  grow: { flex: 1 },
  hidden: { opacity: 0 },
  checks: { gap: space(1) },
  take: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(3),
    justifyContent: 'center',
    paddingBottom: space(1),
  },
  // Equal sides keep the light in the middle whatever stands beside it.
  side: { alignItems: 'center', width: space(24) },
  pair: { flexDirection: 'row', justifyContent: 'center' },
  centered: { textAlign: 'center' },
});
