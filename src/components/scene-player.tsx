import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Letterbox,
  PaperPage,
  paperText,
  PressableFace,
  RoundButton,
  Subtitle,
} from '@/components/film';
import { Icon } from '@/components/icon';
import { TextButton } from '@/components/lesson-ui';
import { Line } from '@/components/line';
import {
  FontSize,
  Grade,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Paper,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import type { Picture } from '@/features/art/pictures';
import type { LessonAudio } from '@/features/audio/use-lesson-audio';
import { written } from '@/features/japanese/text';
import type { LanguageTrack } from '@/features/language/config';

export type SceneLine = {
  speaker: string;
  text: string;
  meaning: string;
  /** Said differently in everyday speech, so the script underlines it. */
  changed?: boolean;
};

const SLOW = 0.6;

/** The subtitle of a line that is still to be heard: blocks as long as its words. */
const hidden = (text: string) =>
  text
    .split(/\s+/)
    .slice(0, 7)
    .map((word) => '▮'.repeat(Math.max(1, Math.min(5, Math.round(word.length / 2)))))
    .join(' ');

/**
 * A scene (S7), everywhere people speak: the frame with its subtitles, one play button, and the
 * script underneath. `listenFirst` keeps the words back until the learner asks for them.
 */
export function ScenePlayer({
  lines,
  speech,
  track,
  still,
  timecode,
  cover,
  title,
  rate = 0.8,
  autoPlay = false,
  listenFirst = false,
  onPlayed,
  children,
}: {
  lines: SceneLine[];
  speech: LessonAudio;
  track: LanguageTrack;
  still?: Picture;
  timecode: string;
  /** What the frame shows until the first line plays, such as a title. */
  cover?: ReactNode;
  /** The name of the scene, for a frame without a picture. */
  title?: string;
  rate?: number;
  autoPlay?: boolean;
  listenFirst?: boolean;
  /** The first play has started. */
  onPlayed?: () => void;
  /** Between the controls and the script. */
  children?: ReactNode;
}) {
  const [active, setActive] = useState(-1);
  const [slow, setSlow] = useState(false);
  const [english, setEnglish] = useState(false);
  const [words, setWords] = useState(!listenFirst);
  const { playSequence } = speech;
  const play = (from: { slow: boolean }) => {
    onPlayed?.();
    void playSequence(
      lines.map((line) => line.text),
      from.slow ? SLOW : rate,
      setActive,
      lines.map((line) => line.speaker),
    );
  };
  // Starts once, when the scene opens; replays are the learner's own.
  const start = useRef(play);
  useEffect(() => {
    if (autoPlay) start.current({ slow: false });
  }, [autoPlay]);
  const line = lines[active];
  const meaningLabel = track === 'EN' ? 'Show meaning' : 'Show English';
  return (
    <View style={styles.stack}>
      <View style={styles.wide}>
        <Letterbox
          alt={still?.alt}
          dim={Boolean(cover) && !line}
          push={speech.busy}
          source={still?.source}
          timecode={timecode}
          title={line || cover ? undefined : title}
        >
          {line ? (
            <Subtitle
              line={words ? line.text : hidden(line.text)}
              lineLabel={words ? undefined : 'Words hidden. Listen first'}
              meaning={english ? line.meaning : undefined}
              who={line.speaker}
            />
          ) : (
            cover
          )}
        </Letterbox>
      </View>
      <View style={styles.controls}>
        <Toggle
          label="Slow"
          onPress={() => {
            setSlow(!slow);
            if (speech.busy) play({ slow: !slow });
          }}
          value={slow}
        >
          0.75×
        </Toggle>
        <RoundButton
          fill
          icon={speech.busy ? 'stop' : 'play'}
          label={speech.busy ? 'Stop the scene' : 'Play the whole scene'}
          large
          onPress={() => (speech.busy ? speech.stop() : play({ slow }))}
          paper
        />
        <Toggle label={meaningLabel} onPress={() => setEnglish(!english)} value={english}>
          <Icon
            color={english ? Palette.black : OnStage.text}
            name="subtitles"
            size={IconSize.button}
          />
        </Toggle>
      </View>
      {children}
      {words ? (
        <PaperPage style={styles.script}>
          {lines.map((item, index) => {
            const now = speech.busy && active === index;
            return (
              <Pressable
                accessibilityHint="Plays this line"
                accessibilityLabel={`${item.speaker}: ${written(item.text)}`}
                accessibilityRole="button"
                key={`${item.speaker}-${index}`}
                onPress={() => {
                  onPlayed?.();
                  setActive(index);
                  void speech.play(item.text, slow ? SLOW : rate, item.speaker);
                }}
                style={({ pressed }) => [styles.line, pressed && styles.pressed]}
              >
                <Text style={[styles.name, now && { color: Grade[track].gradeDeep }]}>
                  {item.speaker}
                </Text>
                <Line
                  style={[now ? paperText.strong : paperText.body, item.changed && styles.changed]}
                >
                  {item.text}
                </Line>
                {english ? <Text style={styles.meaning}>{item.meaning}</Text> : null}
              </Pressable>
            );
          })}
        </PaperPage>
      ) : (
        <TextButton onPress={() => setWords(true)} title="Show the words" />
      )}
    </View>
  );
}

/** A round control that stays on or off: paper when on, so its state is not only a colour. */
export function Toggle({
  label,
  value,
  onPress,
  children,
}: {
  label: string;
  value: boolean;
  onPress: () => void;
  children: ReactNode;
}) {
  return (
    <PressableFace
      accessibilityLabel={label}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={onPress}
      radius={Radius.pill}
      style={[styles.toggle, value && styles.toggleOn]}
    >
      {typeof children === 'string' ? (
        <Text style={[styles.toggleText, value && styles.toggleTextOn]}>{children}</Text>
      ) : (
        children
      )}
    </PressableFace>
  );
}

const styles = StyleSheet.create({
  stack: { gap: space(3) },
  // The frame runs from edge to edge: it undoes the page's margin.
  wide: { marginHorizontal: -space(4) },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(4),
    justifyContent: 'center',
  },
  toggle: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: space(12),
    justifyContent: 'center',
    minWidth: space(12),
    paddingHorizontal: space(3),
  },
  toggleOn: { backgroundColor: Palette.paper },
  toggleText: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
  },
  toggleTextOn: { color: Palette.black },
  script: { gap: space(0.5), padding: space(2.5) },
  line: {
    borderRadius: Radius.xs,
    minHeight: space(12),
    paddingHorizontal: space(2),
    paddingVertical: space(1.5),
  },
  pressed: { backgroundColor: Paper.hairline },
  name: {
    color: Paper.textSecondary,
    fontFamily: VokaFonts.scriptBold,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.eyebrow,
    textTransform: 'uppercase',
  },
  changed: { textDecorationLine: 'underline' },
  meaning: { ...StyleSheet.flatten(paperText.meaning), fontSize: FontSize.label },
});
