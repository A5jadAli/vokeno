import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AudioIconButton } from '@/components/lesson-audio-button';
import { lessonText, TextButton } from '@/components/lesson-ui';
import { Line } from '@/components/line';
import { OnStage, Palette, Radius, space, VokaFonts } from '@/constants/theme';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { useReader } from '@/features/japanese/reader';
import { inline } from '@/features/japanese/text';
import { learnerVoice } from '@/features/story/catalog';
import type { StoryReply } from '@/features/story/types';

const help = ['Hint', 'Useful words', 'Show the line'] as const;

/**
 * One thing the learner could say, as an idea in English. Help comes in three steps, so they
 * always get as far as they can alone: the pattern with a gap, the words, then the whole line.
 */
export function StoryReplyCard({
  reply,
  speech,
  startOpen = false,
}: {
  reply: StoryReply;
  speech: LessonAudio;
  /** After a miss the line is shown, so nobody is stuck. */
  startOpen?: boolean;
}) {
  const [opened, setOpened] = useState(0);
  const step = startOpen ? help.length : opened;
  const reader = useReader();
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={[styles.cue, styles.grow]}>{reply.cue}</Text>
        {step < help.length ? (
          <TextButton onPress={() => setOpened(step + 1)} title={help[step]} />
        ) : null}
      </View>
      {step === 1 || step === 2 ? <Line style={lessonText.line}>{reply.frame}</Line> : null}
      {step === 2
        ? reply.words.map(([target, meaning]) => (
            <Text key={target} style={lessonText.lead}>
              <Text style={styles.word}>{inline(target, reader)}</Text> {meaning}
            </Text>
          ))
        : null}
      {step >= 3 ? (
        <View style={styles.top}>
          <View style={styles.grow}>
            <Line style={lessonText.line}>{reply.say}</Line>
          </View>
          <AudioIconButton
            label={`Hear: ${reply.say}`}
            speaker={learnerVoice}
            speech={speech}
            text={reply.say}
          />
          <AudioIconButton
            label={`Hear slowly: ${reply.say}`}
            rate={0.6}
            slow
            speaker={learnerVoice}
            speech={speech}
            text={reply.say}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(2),
    paddingEnd: space(2),
    paddingStart: space(4),
    paddingVertical: space(2),
  },
  top: { alignItems: 'center', flexDirection: 'row', gap: space(2), minHeight: space(12) },
  grow: { flex: 1 },
  cue: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.text },
  word: { color: OnStage.text, fontFamily: VokaFonts.bodyBold },
});
