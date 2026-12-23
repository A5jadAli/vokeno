import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { Credits } from '@/components/credits';
import {
  Eyebrow,
  Letterbox,
  PaperPage,
  paperText,
  RecordLabel,
  RecordLight,
  ScriptLine,
  ScriptName,
  TitleCard,
} from '@/components/film';
import { AudioIconButton } from '@/components/lesson-audio-button';
import {
  ActionBar,
  ActionRow,
  FlowNotice,
  InfoCard,
  LessonTopBar,
  lessonText,
  PrimaryButton,
  StepName,
  TextButton,
} from '@/components/lesson-ui';
import { Line } from '@/components/line';
import { ScenePlayer } from '@/components/scene-player';
import { SessionFooter } from '@/components/session-footer';
import { TakeBar } from '@/components/speaking-practice';
import { StoryReplyCard } from '@/components/story-reply-card';
import { AppScreen } from '@/components/voka-ui';
import { Palette, Paper, space } from '@/constants/theme';
import { frameFor } from '@/features/art/pictures';
import { storyLines } from '@/features/audio/inventory';
import { useLessonAudio, type LessonAudio } from '@/features/audio/use-lesson-audio';
import { useCoachingStore } from '@/features/coaching/store';
import { haptic } from '@/features/feedback/haptics';
import { useReader } from '@/features/japanese/reader';
import { explainAll } from '@/features/japanese/text';
import type { LanguageTrack } from '@/features/language/config';
import { learnerVoice, storiesFor } from '@/features/story/catalog';
import {
  endingKey,
  endingsFound,
  follow,
  judgeReply,
  saidOptions,
  type Judgement,
} from '@/features/story/engine';
import { hearMeOn, useHearMe } from '@/features/story/hear-me';
import type { Story, StoryEnding, StoryLine, StoryReply, StoryTurn } from '@/features/story/types';

type Fix = { said: string; better: string; why: string };

type Moment =
  | { at: 'opening' }
  /** The learner's turn to say something. `missed` once a try was not understood. */
  | { at: 'turn'; turn: StoryTurn; missed?: Extract<Judgement, { kind: 'almost' | 'lost' }> }
  /** Without the microphone: which of these did you say? */
  | { at: 'pick'; turn: StoryTurn }
  | { at: 'fix'; turn: StoryTurn; reply: StoryReply; fix: Fix }
  /** `said`: their own words, such as their own country, when those are known. */
  | { at: 'reaction'; turn: StoryTurn; reply: StoryReply; said?: string }
  | { at: 'ending'; ending: StoryEnding };

/** Episodes before this one show what people say; from here on the ear goes first. */
const LISTEN_FIRST_FROM = 4;

/**
 * One episode, one exchange at a time: someone speaks, the learner answers aloud, and what they
 * say decides what happens. Never scored and never blocked: at most one small fix, then on.
 */
export function StoryPlayer({ story: source }: { story: Story }) {
  const reader = useReader();
  const story = useMemo(
    () => (source.track === 'JA' ? explainAll(source, reader) : source),
    [reader, source],
  );
  const speech = useLessonAudio(story.track);
  const { prefetch, stop } = speech;
  const [moment, setMoment] = useState<Moment>({ at: 'opening' });
  const [turnsDone, setTurnsDone] = useState(0);
  const [spoken, setSpoken] = useState(0);
  const [fixes, setFixes] = useState<Fix[]>([]);
  useEffect(() => prefetch(storyLines(story)), [prefetch, story]);

  const openTurn = (turn: StoryTurn) => setMoment({ at: 'turn', turn });
  const react = (turn: StoryTurn, reply: StoryReply, said?: string) => {
    setSpoken((count) => count + 1);
    setMoment({ at: 'reaction', turn, reply, said });
  };
  const fixOnce = (turn: StoryTurn, reply: StoryReply, slip: { said: string; why: string }) => {
    haptic.select();
    const fix = { said: slip.said, better: reply.say, why: slip.why };
    setFixes((all) => (all.some((item) => item.better === fix.better) ? all : [...all, fix]));
    setMoment({ at: 'fix', turn, reply, fix });
    void speech.play(reply.say, 0.9, learnerVoice);
  };
  const understood = (turn: StoryTurn, reply: StoryReply, said: string) => {
    haptic.correct();
    react(turn, reply, said);
  };
  const goOn = (turn: StoryTurn, reply: StoryReply) => {
    stop();
    setTurnsDone((count) => count + 1);
    const next = follow(story, turn, reply);
    if ('turn' in next) return openTurn(next.turn);
    haptic.complete();
    const coaching = useCoachingStore.getState();
    coaching.completeUnit(story.id);
    coaching.completeUnit(endingKey(story, next.ending));
    coaching.recordActivity(`speaking:${story.id}`, story.track);
    if (fixes.length)
      coaching.saveCallReview(story.track, {
        facts: [],
        corrections: fixes.map(({ said, better }) => ({ said, better })),
      });
    setMoment({ at: 'ending', ending: next.ending });
  };
  const again = () => {
    setTurnsDone(0);
    setSpoken(0);
    setFixes([]);
    openTurn(story.turns[0]);
  };

  const still = frameFor(story.id);
  // What people say plays by itself as the moment opens: the learner is in the room.
  const scene = (lines: StoryLine[]) => (
    <ScenePlayer
      autoPlay
      lines={lines.map((line) => ({ speaker: line.who, text: line.say, meaning: line.means }))}
      listenFirst={story.number >= LISTEN_FIRST_FROM}
      rate={0.9}
      speech={speech}
      still={still}
      timecode={`EP ${story.number} · ${story.title}`}
      title={story.title}
      track={story.track}
    />
  );
  const progress = moment.at === 'ending' ? 1 : turnsDone / story.turns.length;
  const key = `${moment.at}-${'turn' in moment ? moment.turn.id : ''}`;

  let body;
  let footer;
  if (moment.at === 'opening') {
    body = (
      <>
        <View style={styles.wide}>
          <Letterbox alt={still?.alt} push source={still?.source} timecode={`EP ${story.number}`}>
            <TitleCard center size="creditsTitle">
              {story.title}
            </TitleCard>
          </Letterbox>
        </View>
        <StepName>{`Episode ${story.number} · about 5 min`}</StepName>
        <Text style={styles.setting}>{story.setting}</Text>
        <Text style={lessonText.lead}>
          {story.number === 1
            ? 'Listen, then answer aloud. You decide what happens: there is no wrong choice.'
            : `You will: ${story.practises}`}
        </Text>
      </>
    );
    footer = (
      <ActionBar>
        <PrimaryButton onPress={() => openTurn(story.turns[0])} title="Start" />
      </ActionBar>
    );
  } else if (moment.at === 'turn') {
    const { turn, missed } = moment;
    body = (
      <>
        {scene(turn.lines)}
        <StepName>Your line</StepName>
        <Text accessibilityRole="header" style={lessonText.prompt}>
          {turn.task}
        </Text>
        {missed ? <Missed result={missed} /> : null}
        {turn.replies.map((reply) => (
          <StoryReplyCard
            key={reply.say}
            reply={reply}
            speech={speech}
            startOpen={
              missed?.kind === 'lost' || (missed?.kind === 'almost' && missed.reply === reply)
            }
          />
        ))}
      </>
    );
    const pick = () => {
      stop();
      setMoment({ at: 'pick', turn });
    };
    footer = hearMeOn ? (
      <HearMeBar
        onHeard={(heard) => {
          const result = judgeReply(turn, heard, story.track);
          if (result.kind === 'clear') understood(turn, result.reply, heard);
          else if (result.kind === 'fix') fixOnce(turn, result.reply, result);
          else setMoment({ at: 'turn', turn, missed: result });
        }}
        onPick={pick}
        onStart={stop}
        track={story.track}
      />
    ) : (
      <TakeBar key={turn.id} onDone={pick} onStart={stop} />
    );
  } else if (moment.at === 'pick') {
    const { turn } = moment;
    body = (
      <>
        <StepName>Your line</StepName>
        <Text accessibilityRole="header" style={lessonText.prompt}>
          What did you say?
        </Text>
        <Text style={lessonText.lead}>Pick the closest one.</Text>
        {saidOptions(story, turn).map((option) => (
          <ActionRow
            key={option.text}
            onPress={() =>
              option.slip
                ? fixOnce(turn, option.reply, option.slip)
                : understood(turn, option.reply, option.text)
            }
            title={option.text}
          />
        ))}
      </>
    );
    footer = (
      <ActionBar>
        <TextButton
          onPress={() => setMoment({ at: 'turn', turn })}
          title="I haven’t said anything yet"
        />
      </ActionBar>
    );
  } else if (moment.at === 'fix') {
    const { turn, reply, fix } = moment;
    body = (
      <PaperPage>
        <ScriptName>You said</ScriptName>
        <View style={styles.struck}>
          <ScriptLine>{fix.said}</ScriptLine>
        </View>
        <ScriptName>Try</ScriptName>
        <Model speech={speech} text={fix.better} />
      </PaperPage>
    );
    footer = (
      <ActionBar feedback={{ tone: 'close', title: 'One small fix', message: fix.why }}>
        <PrimaryButton onPress={() => react(turn, reply)} title="I said it again" />
      </ActionBar>
    );
  } else if (moment.at === 'reaction') {
    const { turn, reply, said } = moment;
    body = (
      <>
        {scene(reply.then)}
        <PaperPage>
          <ScriptName>You</ScriptName>
          <ScriptLine>{said ?? reply.say}</ScriptLine>
          <Text style={[paperText.small, styles.centered]}>{reply.cue}</Text>
        </PaperPage>
      </>
    );
    footer = (
      <ActionBar>
        <PrimaryButton onPress={() => goOn(turn, reply)} title="Continue" />
      </ActionBar>
    );
  } else {
    body = (
      <Ending ending={moment.ending} fixes={fixes} speech={speech} spoken={spoken} story={story} />
    );
    footer = (
      <SessionFooter
        secondary={{ title: 'Play again, choose differently', onPress: again }}
        track={story.track}
      />
    );
  }

  return (
    <AppScreen
      backgroundColor={moment.at === 'ending' ? Palette.black : undefined}
      footer={footer}
      scrollKey={key}
      showNav={false}
    >
      {moment.at === 'ending' ? null : <LessonTopBar progress={progress} />}
      <Animated.View entering={FadeIn.duration(180)} key={key} style={styles.body}>
        <FlowNotice>{speech.error}</FlowNotice>
        {body}
      </Animated.View>
    </AppScreen>
  );
}

/** What was heard and what was not, shown once and never as a score. */
function Missed({ result }: { result: Extract<Judgement, { kind: 'almost' | 'lost' }> }) {
  if (result.kind === 'lost')
    return (
      <InfoCard icon="ear" title="I didn’t catch that">
        Here are the lines. Listen, then say one of them.
      </InfoCard>
    );
  return (
    <InfoCard icon="ear" title="Almost. These words were missing">
      <Text
        accessibilityLabel={result.words.map((word) => word.text).join(' ')}
        style={styles.heard}
      >
        {result.words.map((word, index) => (
          <Text key={index} style={word.heard ? undefined : styles.missing}>
            {word.text}{' '}
          </Text>
        ))}
      </Text>
    </InfoCard>
  );
}

function Model({ text, speech }: { text: string; speech: LessonAudio }) {
  return (
    <View style={styles.model}>
      <View style={styles.grow}>
        <Line style={paperText.strong}>{text}</Line>
      </View>
      <AudioIconButton
        label={`Hear: ${text}`}
        onPaper
        speaker={learnerVoice}
        speech={speech}
        text={text}
      />
      <AudioIconButton
        label={`Hear slowly: ${text}`}
        onPaper
        rate={0.6}
        slow
        speaker={learnerVoice}
        speech={speech}
        text={text}
      />
    </View>
  );
}

function HearMeBar({
  track,
  onStart,
  onPick,
  onHeard,
}: {
  track: LanguageTrack;
  onStart: () => void;
  onPick: () => void;
  onHeard: (heard: string) => void;
}) {
  const latest = useRef(onHeard);
  useEffect(() => {
    latest.current = onHeard;
  });
  const { phase, error, start, finish } = useHearMe(
    track,
    useCallback((heard: string) => latest.current(heard), []),
  );
  const live = phase === 'recording';
  return (
    <ActionBar>
      {error ? (
        <Text accessibilityRole="alert" style={[lessonText.small, styles.centered]}>
          {error}
        </Text>
      ) : null}
      <View style={styles.light}>
        <RecordLight
          disabled={phase === 'checking'}
          live={live}
          onPress={() => {
            if (live) return void finish();
            onStart();
            void start();
          }}
        />
        <View style={styles.lightLabel}>
          <RecordLabel>
            {live ? 'Rec' : phase === 'checking' ? 'Listening…' : 'Your line'}
          </RecordLabel>
        </View>
      </View>
      {/* Hidden, not removed: the light must stay under the finger that stops it. */}
      <View
        accessibilityElementsHidden={phase !== 'idle'}
        importantForAccessibility={phase === 'idle' ? 'auto' : 'no-hide-descendants'}
        pointerEvents={phase === 'idle' ? 'auto' : 'none'}
        style={phase === 'idle' ? undefined : styles.hidden}
      >
        <TextButton onPress={onPick} title="Continue without the microphone" />
      </View>
    </ActionBar>
  );
}

function Ending({
  story,
  ending,
  spoken,
  fixes,
  speech,
}: {
  story: Story;
  ending: StoryEnding;
  spoken: number;
  fixes: Fix[];
  speech: LessonAudio;
}) {
  const finished = useCoachingStore((state) => state.completedUnitIds);
  const found = endingsFound(story, finished).length;
  const last = storiesFor(story.track).at(-1)?.id === story.id;
  const cast = [
    ...new Set(story.turns.flatMap((turn) => turn.lines.map((line) => line.who))),
  ].slice(0, 3);
  return (
    <>
      <Credits
        cast={cast}
        lines={[]}
        notes={[
          `You said ${spoken} lines aloud`,
          last ? 'The end' : `Ending ${found} of ${story.endings.length} found`,
        ]}
        spoken
        title={ending.title}
        track={story.track}
      >
        <Text style={[lessonText.lead, styles.centered]}>{ending.text}</Text>
      </Credits>
      {fixes.length ? (
        <View style={styles.fixes}>
          <Eyebrow>Worth keeping</Eyebrow>
          {fixes.map((fix) => (
            <PaperPage key={fix.better}>
              <Model speech={speech} text={fix.better} />
              <Text style={paperText.small}>{fix.why}</Text>
            </PaperPage>
          ))}
        </View>
      ) : null}
      {story.teaser ? <Text style={[lessonText.lead, styles.centered]}>{story.teaser}</Text> : null}
    </>
  );
}

const styles = StyleSheet.create({
  body: { gap: space(3), paddingBottom: space(6), paddingHorizontal: space(4) },
  wide: { marginHorizontal: -space(4) },
  setting: { ...StyleSheet.flatten(lessonText.prompt) },
  centered: { textAlign: 'center' },
  // Struck through on paper, as an editor would: the line above, the better one below.
  struck: {
    alignSelf: 'center',
    borderBottomColor: Paper.rule,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingBottom: space(1),
  },
  model: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  grow: { flex: 1 },
  light: { alignItems: 'center', flexDirection: 'row', gap: space(4), justifyContent: 'center' },
  lightLabel: { minWidth: space(26) },
  hidden: { opacity: 0 },
  fixes: { gap: space(2.5) },
  heard: { ...StyleSheet.flatten(lessonText.line) },
  missing: { color: Palette.wrong, textDecorationLine: 'underline' },
});
