import { type Href, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  Linking,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenTrack } from '@/components/accent-context';
import { CoachFace } from '@/components/coach-face';
import { BottomSheet } from '@/components/bottom-sheet';
import {
  Eyebrow,
  PaperPage,
  paperText,
  PressableFace,
  ScriptLine,
  ScriptName,
  SecondaryButton,
  Slug,
  Subtitle,
  TitleCard,
} from '@/components/film';
import { Icon } from '@/components/icon';
import { ActionBar, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { ReportContent } from '@/components/report-content';
import { VoiceLine } from '@/components/voice-line';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import {
  FontSize,
  Frame,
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
import { coachFace, faceFor, moodsFor } from '@/features/art/pictures';
import { haptic } from '@/features/feedback/haptics';
import { useAssessmentStore } from '@/features/assessment/store';
import { useCoachingStore } from '@/features/coaching/store';
import { useReader } from '@/features/japanese/reader';
import { inline } from '@/features/japanese/text';
import {
  type CallReview,
  createAssessmentRequest,
  createCallReview,
  NoCallsLeftError,
  isConversationBackendConfigured,
} from '@/features/conversation/backend';
import { CallReviewCard } from '@/components/call-review-card';
import { passOn, usePassStore } from '@/features/pass/access';
import { useLessonAudio } from '@/features/audio/use-lesson-audio';
import { bringBackSooner, cardsForPhrases } from '@/features/coaching/unit-call-review';
import {
  getUnitCall,
  learnerWords,
  normaliseSpeech,
  phrasesUsed,
  REVIEW_MIN_WORDS,
  UNIT_CALL_SECONDS,
  unitCallOpening,
  type UnitCallPhrase,
} from '../../supabase/functions/_shared/unit-calls';
import {
  detectStruggleSignals,
  parseRealtimeEvent,
  type RealtimeEvent,
  type StruggleSignal,
  type TranscriptTurn,
  upsertTranscriptTurn,
  UNCLEAR_CAPTION,
} from '@/features/conversation/events';
import {
  createDeadMicrophoneCheck,
  createSpeechGate,
  lineLevel,
} from '@/features/conversation/audio-levels';
import { getConversationMode } from '@/features/conversation/modes';
import { startRealtimeSession } from '@/features/conversation/realtime-session';
import { prepareMicrophoneAccess } from '@/features/conversation/microphone-access';
import type {
  RealtimeSessionHandle,
  RealtimeSessionStatus,
} from '@/features/conversation/realtime-types';
import { useSelectedLanguage } from '@/features/language/selection';
import { recordUsage } from '@/features/usage/usage';
import { getCurriculumUnit } from '@/features/curriculum/catalog';
import { formatClock, useMockNotes } from '@/features/speaking-mock/store';
import {
  getSpeakingCard,
  type SpeakingCard,
} from '../../supabase/functions/_shared/speaking-cards';
import { rudeOpening } from '../../supabase/functions/_shared/coach-tone';
import { LanguageSwitch } from '@/components/language-switch';

const BRIEF_OPENING =
  'Keep this opening very short: one brief greeting and one simple question, under eight seconds of speech. Then stop and wait for the learner.';
const JOINING_SILENT_MS = 8000;
const JOINING_MAX_MS = 25000;

const statusCopy: Record<RealtimeSessionStatus | 'idle', string> = {
  connecting: 'Connecting to your coach…',
  ended: 'Conversation ended',
  error: 'Connection needs attention',
  idle: 'Ready when you are',
  joining: 'Your coach is saying hello…',
  listening: 'Your turn. Speak anytime',
  speaking: 'Coach is speaking. You can interrupt',
  thinking: 'Thinking…',
};

const statusHint: Partial<Record<RealtimeSessionStatus | 'idle', string>> = {
  idle: 'Your AI coach speaks first.',
  connecting: 'This takes a few seconds. Your coach will speak first.',
  joining: 'Listen first. Your microphone opens when your coach finishes.',
};

export default function ConversationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const params = useLocalSearchParams<{
    diagnostic?: string;
    practice?: string;
    track?: string;
    unit?: string;
    card?: string;
    call?: string;
  }>();
  const diagnostic = params.practice === 'diagnostic' || params.diagnostic === '1';
  const [track, setTrack] = useSelectedLanguage();
  const [status, setStatus] = useState<RealtimeSessionStatus | 'idle'>('idle');
  // The voice line's height: the real level of whoever is speaking, smoothed on the UI thread.
  const voiceLevel = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  // An open microphone reporting exact silence for 5 seconds is blocked or dead, not a quiet room.
  const [microphoneDead, setMicrophoneDead] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [turns, setTurns] = useState<TranscriptTurn[]>([]);
  const [signals, setSignals] = useState<StruggleSignal[]>([]);
  const [error, setError] = useState('');
  const [microphoneHint, setMicrophoneHint] = useState('');
  const [permissionPending, setPermissionPending] = useState(false);
  const [permissionBlocked, setPermissionBlocked] = useState(false);
  const permissionPendingRef = useRef(false);
  const focusedRef = useRef(false);
  const [assessmentPending, setAssessmentPending] = useState(false);
  const sessionRef = useRef<RealtimeSessionHandle | undefined>(undefined);
  const startAbortRef = useRef<AbortController | undefined>(undefined);
  const userTurnIdsRef = useRef(new Set<string>());
  // The coach opens every call. The microphone stays closed until that greeting ends, so room
  // noise cannot cut it off and "your turn" is only shown when it is true.
  const greetingDoneRef = useRef(false);
  const coachAudioRef = useRef(false);
  const mutedRef = useRef(false);
  const finishGreeting = useCallback(() => {
    if (greetingDoneRef.current) return;
    greetingDoneRef.current = true;
    sessionRef.current?.setMuted(mutedRef.current);
    haptic.select();
  }, []);
  // If the greeting never plays (dropped response, muted output) or never reports its end,
  // don't leave the learner waiting on "saying hello": hand the turn over.
  useEffect(() => {
    if (status !== 'joining') return;
    const handOver = () => {
      finishGreeting();
      setStatus((current) => (current === 'joining' ? 'listening' : current));
    };
    const silent = setTimeout(() => {
      if (!coachAudioRef.current) handOver();
    }, JOINING_SILENT_MS);
    const cap = setTimeout(handOver, JOINING_MAX_MS);
    return () => {
      clearTimeout(silent);
      clearTimeout(cap);
    };
  }, [finishGreeting, status]);
  const generationRef = useRef(0);
  const assessmentAbortRef = useRef<AbortController | undefined>(undefined);
  const completeUnit = useCoachingStore((state) => state.completeUnit);
  const coachTonePreference = useCoachingStore((state) => state.coachTone);
  const goal = useCoachingStore((state) => state.preferences[track].goal);
  const englishReference = useCoachingStore((state) => state.preferences.EN.reference);
  const englishGoal = useCoachingStore((state) => state.preferences.EN.studyGoal);
  const practiceDates = useCoachingStore((state) => state.speakingPracticeDates);
  const recordSpeakingPractice = useCoachingStore((state) => state.recordSpeakingPractice);
  const recordActivity = useCoachingStore((state) => state.recordActivity);
  const recordSignal = useCoachingStore((state) => state.recordSignal);
  const mergeAssessment = useAssessmentStore((state) => state.mergeAssessment);
  const storedSignals = useCoachingStore((state) => state.signals);
  const useAdaptiveToughCoach =
    coachTonePreference === 'adaptive' &&
    practiceDates.length >= 3 &&
    storedSignals.some((signal) => signal.track === track && signal.count >= 3);
  const setCoachTone = useCoachingStore((state) => state.setCoachTone);
  const activeCoachTone =
    coachTonePreference === 'tough' || useAdaptiveToughCoach ? 'tough' : 'supportive';
  const requestedUnit = getCurriculumUnit(params.unit);
  const unit = requestedUnit?.track === track ? requestedUnit : undefined;
  const requestedCall = getUnitCall(params.call);
  const unitCall = requestedCall?.track === track ? requestedCall : undefined;
  const coachMemory = useCoachingStore((state) => state.coachMemory[track]);
  const speech = useLessonAudio(track);
  const [callReview, setCallReview] = useState<CallReview | null>(null);
  const [callReviewPending, setCallReviewPending] = useState(false);
  const [callReviewError, setCallReviewError] = useState('');
  const [callPhrases, setCallPhrases] = useState<(UnitCallPhrase & { used: boolean })[]>([]);
  const [callTooShort, setCallTooShort] = useState(false);
  const [noCallsLeft, setNoCallsLeft] = useState(false);
  const owned = usePassStore((state) => state.owned);
  const [callStartedAt, setCallStartedAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(UNIT_CALL_SECONDS);
  const callReviewedRef = useRef(false);
  const requestedCard = getSpeakingCard(params.card);
  const examCard = requestedCard?.track === track ? requestedCard : undefined;
  // The exam partner and the level check stay neutral, on the server too.
  const rudeTrack = track === 'DE' || track === 'JA' ? track : undefined;
  const canBeRude = rudeTrack && !examCard && !diagnostic;
  const rude = canBeRude && activeCoachTone === 'tough';
  const baseMode = getConversationMode(track);
  const mode = unitCall
    ? {
        ...baseMode,
        description: unitCall.learnerGoal,
        level: unitCall.level,
        title: unitCall.title,
      }
    : unit
      ? {
          ...baseMode,
          description: unit.outcome,
          level: unit.level,
          starter: unit.coachBrief,
          title: unit.title,
        }
      : diagnostic
        ? {
            ...baseMode,
            description: 'Read the sentence, then answer a few short questions.',
            level: 'Adaptive',
            starter:
              track === 'EN'
                ? 'Run a brief spoken English check. First ask the learner to read: “The bus to the city leaves every twenty minutes.” Then ask two progressively harder everyday questions. Give a broad CEFR range only when there is enough evidence, and explain that it is an estimate rather than a certified result.'
                : track === 'DE'
                  ? 'Run a brief spoken German check. First ask the learner to read: “Der Bus in die Stadt fährt alle zwanzig Minuten.” Then ask two progressively harder everyday questions. Give a broad CEFR range only when there is enough evidence, and explain that it is an estimate rather than a certified result.'
                  : track === 'JA'
                    ? 'Run a brief spoken Japanese check in polite, slow Japanese. First ask the learner to say: “すみません、駅はどこですか。” Then ask two short everyday questions. Explain that the result is only a broad, non-certified estimate.'
                    : 'Run a brief spoken Spanish check in everyday Mexican Spanish. First ask the learner to read: “El autobús al centro sale a las nueve.” Then ask two short practical questions. Explain that the result is only a broad, non-certified estimate.',
            title: 'Spoken level check',
          }
        : canBeRude
          ? {
              ...baseMode,
              description: rude
                ? 'Your AI coach speaks first. Don’t expect manners.'
                : 'Your AI coach speaks first. Take your time.',
            }
          : baseMode;
  const active = !['ended', 'error', 'idle'].includes(status);

  const releaseSession = useCallback(() => {
    generationRef.current += 1;
    const starting = startAbortRef.current;
    const session = sessionRef.current;
    startAbortRef.current = undefined;
    sessionRef.current = undefined;
    starting?.abort();
    session?.stop();
    mutedRef.current = false;
    setMuted(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      focusedRef.current = true;
      setPermissionPending(permissionPendingRef.current);
      const leave = () => {
        releaseSession();
        assessmentAbortRef.current?.abort();
        assessmentAbortRef.current = undefined;
        setAssessmentPending(false);
        setStatus((current) => (current === 'idle' ? current : 'ended'));
      };
      const subscription = AppState.addEventListener('change', (next) => {
        if (next !== 'active') leave();
      });
      return () => {
        focusedRef.current = false;
        subscription.remove();
        leave();
      };
    }, [releaseSession]),
  );

  const turnsRef = useRef<TranscriptTurn[]>([]);
  useEffect(() => {
    turnsRef.current = turns;
  }, [turns]);

  // After a unit call: mark which of the unit's phrases came up, bring the others back in
  // tomorrow's review, then fetch corrections, a tip and things worth remembering.
  const reviewUnitCall = useCallback(async () => {
    if (!unitCall || callReviewedRef.current) return;
    callReviewedRef.current = true;
    setCallStartedAt(null);
    const learner = turnsRef.current
      .filter((turn) => turn.role === 'user' && turn.text.trim() && turn.text !== UNCLEAR_CAPTION)
      .map((turn) => turn.text);
    const used = phrasesUsed(unitCall, learner);
    setCallPhrases(used);
    const bringBack = (phrases: UnitCallPhrase[]) => {
      const state = useCoachingStore.getState();
      const updated = bringBackSooner(state.foundations, cardsForPhrases(track, unitCall, phrases));
      for (const [id, entry] of Object.entries(updated))
        if (entry && entry !== state.foundations[id]) state.saveFoundation(id, entry);
    };
    // A call with almost nothing from the learner (or only background noise) proves nothing.
    const tooShort = learnerWords(learner) < REVIEW_MIN_WORDS;
    setCallTooShort(tooShort);
    if (tooShort) {
      setCallReviewError('Say a little more next time so there is something to review.');
      return;
    }
    bringBack(used.filter((item) => !item.used));
    setCallReviewPending(true);
    setCallReviewError('');
    try {
      const review = await createCallReview(track, unitCall.id, turnsRef.current);
      setCallReview(review);
      useCoachingStore.getState().saveCallReview(track, review);
      // A unit phrase the coach had to correct comes back sooner as well.
      bringBack(
        unitCall.phrases.filter((item) =>
          review.corrections.some((correction) =>
            item.match.some((fragment) =>
              normaliseSpeech(correction.better).includes(normaliseSpeech(fragment).trimEnd()),
            ),
          ),
        ),
      );
    } catch (reason) {
      setCallReviewError(
        reason instanceof Error ? reason.message : 'The call review is not available right now.',
      );
    } finally {
      setCallReviewPending(false);
    }
  }, [track, unitCall]);

  const handleEvent = useCallback(
    (event: RealtimeEvent) => {
      const parsed = parseRealtimeEvent(event);
      if (!parsed) return;

      if (parsed.kind === 'error') {
        releaseSession();
        setError(parsed.message);
        setStatus('error');
        return;
      }
      if (parsed.kind === 'coach-audio-start' || parsed.kind === 'speaking') {
        coachAudioRef.current = true;
        // The greeting keeps its own "saying hello" state; later replies can be interrupted.
        if (greetingDoneRef.current) setStatus('speaking');
      }
      if (parsed.kind === 'coach-audio-stop') {
        coachAudioRef.current = false;
        finishGreeting();
        setStatus('listening');
      }
      // Replies without audio (including a greeting that produced none) still hand the turn
      // back once generation finishes.
      if (parsed.kind === 'response-done' && !coachAudioRef.current) {
        finishGreeting();
        setStatus('listening');
      }
      if (parsed.kind === 'listening' && greetingDoneRef.current) setStatus('listening');
      if (parsed.kind === 'waiting' && greetingDoneRef.current) setStatus('thinking');
      if (parsed.kind === 'assistant-delta' || parsed.kind === 'assistant-final') {
        setTurns((current) =>
          upsertTranscriptTurn(current, {
            final: parsed.kind === 'assistant-final',
            id: parsed.id,
            role: 'assistant',
            text: parsed.text,
          }),
        );
      }
      if (parsed.kind === 'user-delta' || parsed.kind === 'user-final') {
        setTurns((current) =>
          upsertTranscriptTurn(current, {
            final: parsed.kind === 'user-final',
            id: parsed.id,
            role: 'user',
            text: parsed.text,
          }),
        );
        if (parsed.kind === 'user-final') {
          if (
            userTurnIdsRef.current.has(parsed.id) ||
            !parsed.text.trim() ||
            parsed.text === UNCLEAR_CAPTION
          )
            return;
          userTurnIdsRef.current.add(parsed.id);
          const detected = detectStruggleSignals(parsed.text);
          if (detected.length) {
            setSignals((current) => [...detected, ...current].slice(0, 3));
            detected.forEach((signal) =>
              recordSignal({
                ...signal,
                focus: unit?.pronunciationFocus ?? 'Spontaneous speech',
                track,
              }),
            );
          }
        }
      }
    },
    [finishGreeting, recordSignal, releaseSession, track, unit?.pronunciationFocus],
  );

  const start = async () => {
    if (startAbortRef.current || sessionRef.current || permissionPendingRef.current) return;
    if (!isConversationBackendConfigured) {
      setError(
        'Live voice is temporarily unavailable because the secure voice service is not connected.',
      );
      setStatus('error');
      return;
    }

    const permissionGeneration = generationRef.current;
    permissionPendingRef.current = true;
    setPermissionPending(true);
    setPermissionBlocked(false);
    setMicrophoneHint('');
    setError('');
    try {
      const access = await prepareMicrophoneAccess();
      if (!focusedRef.current) return;
      if (access !== 'ready') {
        // Never open a microphone as a delayed side effect of dismissing the
        // Android permission dialog or returning from another application.
        setStatus(access === 'enabled' ? 'idle' : 'error');
        if (access === 'enabled') {
          setMicrophoneHint('Microphone enabled. Tap Start talking when you are ready.');
        } else {
          setPermissionBlocked(access === 'blocked');
          setError(
            access === 'blocked'
              ? 'Microphone is off. Turn it on in your phone settings to talk live.'
              : 'Microphone access was not allowed. Tap Try again to allow it, or continue with text lessons.',
          );
        }
        return;
      }
    } catch {
      if (focusedRef.current) {
        setError('Could not check microphone access. Please try again.');
        setStatus('error');
      }
      return;
    } finally {
      permissionPendingRef.current = false;
      if (focusedRef.current) setPermissionPending(false);
    }
    if (
      !focusedRef.current ||
      AppState.currentState !== 'active' ||
      permissionGeneration !== generationRef.current
    )
      return;

    setError('');
    setMicrophoneDead(false);
    setSignals([]);
    setTurns([]);
    setCallReview(null);
    setCallReviewError('');
    setCallPhrases([]);
    setCallTooShort(false);
    setNoCallsLeft(false);
    callReviewedRef.current = false;
    userTurnIdsRef.current.clear();
    const generation = ++generationRef.current;
    const speaking = createSpeechGate();
    // The level last sent to the line; a change smaller than this is not worth a frame.
    let shownLevel = -1;
    const deadMicrophone = createDeadMicrophoneCheck();
    const startAbort = new AbortController();
    startAbortRef.current = startAbort;
    greetingDoneRef.current = false;
    coachAudioRef.current = false;
    try {
      const session = await startRealtimeSession({
        coachTone: activeCoachTone,
        goal,
        englishReference: track === 'EN' ? englishReference : undefined,
        englishGoal: track === 'EN' ? englishGoal : undefined,
        onEvent: (event) => {
          if (generationRef.current === generation) handleEvent(event);
        },
        onLevels: (levels) => {
          if (generationRef.current !== generation) return;
          const level = lineLevel(levels);
          setMicrophoneDead(deadMicrophone(levels, Date.now()));
          // Reduce motion: the line stands still, raised while someone speaks and flat otherwise.
          const target = reduceMotion ? (speaking(level, Date.now()) ? 0.6 : 0) : level;
          // Silence and steady speech send nothing, so the UI thread rests.
          if (Math.abs(target - shownLevel) < 0.03) return;
          shownLevel = target;
          voiceLevel.set(reduceMotion ? target : withTiming(target, { duration: 120 }));
        },
        onStatus: (next) => {
          if (generationRef.current !== generation) return;
          if (next === 'error') {
            releaseSession();
            setError('The voice connection was interrupted. Please try again.');
          }
          if (next === 'ended' && sessionRef.current) {
            releaseSession();
            void reviewUnitCall();
            if (userTurnIdsRef.current.size >= 2) {
              recordUsage('call_completed', track);
              recordSpeakingPractice(track);
              recordActivity(`speaking:${unitCall?.id ?? unit?.id ?? track}`, track);
              if (unit) completeUnit(unit.id);
            }
          }
          // Connected is not the learner's turn yet: the coach is about to greet them.
          setStatus(next === 'listening' && !greetingDoneRef.current ? 'joining' : next);
        },
        practice: diagnostic ? 'diagnostic' : 'conversation',
        signal: startAbort.signal,
        // The learner waits with a closed microphone during the greeting, so keep it short.
        starter: rude
          ? rudeOpening({ track: rudeTrack, call: unitCall, about: unit?.outcome })
          : unitCall
            ? unitCallOpening(unitCall, englishReference) +
              (track === 'EN' ? '' : ` ${BRIEF_OPENING}`)
            : examCard
              ? mode.starter
              : `${mode.starter} ${BRIEF_OPENING}`,
        startMuted: true,
        track,
        unitId: unitCall ? undefined : unit?.id,
        cardId: examCard?.id,
        callId: unitCall?.id,
        memory:
          unitCall && coachMemory
            ? {
                facts: coachMemory.facts,
                mistakes: coachMemory.mistakes.slice(0, 3).map((item) => item.better),
              }
            : undefined,
      });
      if (startAbort.signal.aborted || generationRef.current !== generation) {
        session.stop();
        return;
      }
      sessionRef.current = session;
      recordUsage('call_started', track);
      session.setMuted(!greetingDoneRef.current || mutedRef.current);
      if (unitCall) {
        useCoachingStore.getState().markUnitCall(unitCall.id);
        setSecondsLeft(UNIT_CALL_SECONDS);
        setCallStartedAt(Date.now());
      }
    } catch (reason) {
      if (startAbort.signal.aborted || generationRef.current !== generation) return;
      releaseSession();
      if (reason instanceof NoCallsLeftError) setNoCallsLeft(true);
      setError(reason instanceof Error ? reason.message : 'The live coach could not connect.');
      setStatus('error');
    } finally {
      if (startAbortRef.current === startAbort) startAbortRef.current = undefined;
    }
  };

  const calculateAssessment = async () => {
    if (assessmentAbortRef.current) return;
    const controller = new AbortController();
    assessmentAbortRef.current = controller;
    setAssessmentPending(true);
    setError('');
    try {
      const assessment = await createAssessmentRequest(
        track,
        turns,
        activeCoachTone,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      mergeAssessment(assessment);
      router.replace(`/assessment-result?track=${track}` as Href);
    } catch (reason) {
      if (controller.signal.aborted) return;
      setError(
        reason instanceof Error ? reason.message : 'The assessment could not be calculated.',
      );
    } finally {
      if (assessmentAbortRef.current === controller) {
        assessmentAbortRef.current = undefined;
        setAssessmentPending(false);
      }
    }
  };

  const stop = async () => {
    releaseSession();
    setStatus('ended');
    void reviewUnitCall();
    if (unit && userTurnIdsRef.current.size >= 2) completeUnit(unit.id);
    if (userTurnIdsRef.current.size >= 2) {
      recordUsage('call_completed', track);
      recordSpeakingPractice(track);
      recordActivity(`speaking:${unitCall?.id ?? unit?.id ?? track}`, track);
    }
    if (diagnostic) await calculateAssessment();
  };

  const stopRef = useRef(stop);
  useEffect(() => {
    stopRef.current = stop;
  });
  useEffect(() => {
    if (!unitCall || callStartedAt === null) return;
    const tick = setInterval(() => {
      const left = Math.max(0, UNIT_CALL_SECONDS - Math.round((Date.now() - callStartedAt) / 1000));
      setSecondsLeft(left);
      if (left === 0) {
        clearInterval(tick);
        void stopRef.current();
      }
    }, 1000);
    return () => clearInterval(tick);
  }, [callStartedAt, unitCall]);

  const toggleMute = () => {
    const next = !muted;
    mutedRef.current = next;
    sessionRef.current?.setMuted(next || !greetingDoneRef.current);
    setMuted(next);
  };

  // Lime for the whole call, from the greeting's first word, so it never flickers between turns.
  const lineLive = active && status !== 'connecting';
  useEffect(() => {
    if (!lineLive) voiceLevel.set(0);
  }, [lineLive, voiceLevel]);
  const coachName = unitCall ? (unitCall.addressedAs ?? unitCall.character) : undefined;
  // The rude coach has a face for waiting and one for shouting; the kind one has the track's own.
  const moods = rude ? moodsFor(track, unitCall?.character) : undefined;
  const face =
    moods?.waiting ??
    (unitCall
      ? faceFor(track, unitCall.character)
      : examCard || diagnostic
        ? undefined
        : coachFace(track));
  const speaking =
    status === 'speaking' ||
    (status === 'joining' && turns.some((turn) => turn.role === 'assistant'));
  // A general German call already says who speaks first.
  const general = canBeRude && !unitCall && !unit;
  const hint = microphoneHint || (general && status === 'idle' ? '' : statusHint[status]);
  const userTurns = turns.filter((turn) => turn.role === 'user').length;
  const heading = coachName
    ? `Call with ${coachName}`
    : examCard
      ? 'Speaking exam'
      : diagnostic
        ? 'Level check'
        : 'Live practice';
  const openMicrophoneSettings = () =>
    void Linking.openSettings().catch(() =>
      setError('Open your phone settings, then Vokeno, Permissions and Microphone.'),
    );
  const reader = useReader();
  const phrases = unitCall
    ? callPhrases.length
      ? []
      : unitCall.phrases.map((item) => item.say)
    : unit && !examCard
      ? unit.phrases.map((item) => item.phrase)
      : [];

  // What stays in reach during the call: hang up and mute, or the button that starts one.
  const footer = active ? (
    <View style={styles.controls}>
      <PressableFace
        accessibilityLabel={muted ? 'Unmute microphone' : 'Mute microphone'}
        accessibilityState={{ selected: muted }}
        onPress={toggleMute}
        radius={Radius.pill}
        style={[styles.control, muted && styles.controlOn]}
      >
        <Icon
          color={muted ? Palette.black : OnStage.text}
          name={muted ? 'microphone-slash' : 'microphone'}
        />
      </PressableFace>
      <PressableFace
        accessibilityLabel="End conversation"
        disabled={assessmentPending}
        onPress={() => void stop()}
        radius={Radius.pill}
        style={[styles.control, styles.end]}
      >
        <Icon color={OnStage.text} name="phone-disconnect" />
      </PressableFace>
    </View>
  ) : (
    <ActionBar>
      <PrimaryButton
        accessibilityLabel="Start live conversation"
        busy={permissionPending || assessmentPending}
        disabled={assessmentPending || permissionPending}
        onPress={start}
        title={
          permissionPending
            ? 'Checking microphone…'
            : assessmentPending
              ? 'Calculating result…'
              : status === 'error'
                ? 'Try again'
                : status === 'ended'
                  ? 'Start a new conversation'
                  : unitCall
                    ? 'Start the call'
                    : 'Start talking'
        }
      />
      {status === 'ended' && userTurns >= 2 ? (
        <TextButton onPress={() => router.replace(`/?track=${track}` as Href)} title="Done" />
      ) : null}
    </ActionBar>
  );

  return (
    <ScreenTrack track={track}>
      <AppScreen backgroundColor={Palette.black} bleed footer={footer} showNav={false}>
        <View>
          {face ? (
            <CoachFace
              height={windowHeight * (active ? 0.44 : status === 'idle' ? 0.5 : 0.3)}
              shouting={moods?.shouting}
              speaking={speaking}
              waiting={face}
            />
          ) : (
            <View style={{ height: insets.top + space(16) }} />
          )}
          <View style={[styles.top, { top: insets.top + space(1) }]}>
            <HeaderBack />
            <View style={styles.heading}>
              <Text numberOfLines={1} style={styles.headingText}>
                {unitCall && active && callStartedAt !== null
                  ? `${heading} · ${formatClock(secondsLeft * 1000)}`
                  : heading}
              </Text>
            </View>
            <PressableFace
              accessibilityLabel="Show live captions"
              accessibilityRole="switch"
              accessibilityState={{ checked: captions }}
              onPress={() => setCaptions(!captions)}
              radius={Radius.pill}
              style={[styles.small, captions && styles.controlOn]}
            >
              <Icon
                color={captions ? Palette.black : OnStage.text}
                name="subtitles"
                size={IconSize.button}
              />
            </PressableFace>
            <PressableFace
              accessibilityLabel="About this call"
              onPress={() => setAboutOpen(true)}
              radius={Radius.pill}
              style={styles.small}
            >
              <Icon color={OnStage.text} name="info" size={IconSize.button} />
            </PressableFace>
          </View>
        </View>

        {/* The small print lives here, so the person and Start are most of what the screen shows. */}
        <BottomSheet
          closeLabel="Close about this call"
          onClose={() => setAboutOpen(false)}
          visible={aboutOpen}
        >
          <View style={styles.about}>
            <Text accessibilityRole="header" style={lessonText.prompt}>
              About this call
            </Text>
            {[
              unitCall
                ? `Three minutes with ${coachName}. Corrections are on.`
                : 'Up to five minutes.',
              'Stop any time; the microphone stops when you leave.',
              'Pauses and requests for help become gentle tips. No made-up scores.',
              'Microphone audio is processed only for this live session. Captions are generated live and may contain mistakes.',
              'Replies are generated by AI and can be wrong.',
            ].map((line) => (
              <Text key={line} style={lessonText.lead}>
                {line}
              </Text>
            ))}
          </View>
        </BottomSheet>

        <View style={styles.body}>
          {active ? null : (
            <>
              <TitleCard center size="creditsTitle">
                {mode.title}
              </TitleCard>
              {status === 'idle' ? (
                <Text style={[lessonText.lead, styles.centered]}>{mode.description}</Text>
              ) : null}
            </>
          )}

          {active && captions ? <Captions coach={coachName ?? 'Coach'} turns={turns} /> : null}

          {/* The voice line: lime while the call is live, moving only with a real voice. */}
          <View style={status === 'idle' && !permissionPending ? undefined : styles.line}>
            {status === 'connecting' || permissionPending ? (
              <ActivityIndicator color={Palette.paper} size="large" />
            ) : lineLive ? (
              <VoiceLine color={Palette.lime} level={voiceLevel} />
            ) : null}
          </View>
          {status === 'idle' && !permissionPending ? null : (
            <Text accessibilityLiveRegion="polite" style={[lessonText.lead, styles.centered]}>
              {permissionPending ? 'Getting your microphone ready…' : statusCopy[status]}
            </Text>
          )}
          {hint ? <Text style={[lessonText.small, styles.centered]}>{hint}</Text> : null}
          {status === 'idle' && !permissionPending && canBeRude ? (
            <TextButton
              onPress={() => setCoachTone(rude ? 'supportive' : 'tough')}
              title={rude ? 'Rude coach. Make it kind' : 'Kind coach. Make it rude'}
            />
          ) : null}
          {error ? (
            <Text accessibilityRole="alert" style={[lessonText.lead, styles.error]}>
              {error}
            </Text>
          ) : null}

          {lineLive && microphoneDead ? (
            <View accessibilityLiveRegion="assertive" accessibilityRole="alert" style={styles.card}>
              <Text style={lessonText.line}>We can’t hear your microphone</Text>
              <Text style={lessonText.lead}>
                Another app or a Bluetooth headset may be using it. Close other apps that record,
                then end this call and start a new one.
              </Text>
              <SecondaryButton onPress={() => void stop()} title="End call" />
              <TextButton onPress={openMicrophoneSettings} title="Microphone settings" />
            </View>
          ) : null}
          {permissionBlocked ? (
            <SecondaryButton onPress={openMicrophoneSettings} title="Open microphone settings" />
          ) : null}
          {noCallsLeft && passOn ? (
            <SecondaryButton
              onPress={() => router.push('/pass' as Href)}
              title={owned ? 'Add call minutes' : 'See the German A1 Pass'}
            />
          ) : null}
          {diagnostic && status === 'ended' && turns.length > 0 ? (
            <SecondaryButton
              disabled={assessmentPending}
              onPress={() => void calculateAssessment()}
              title={error ? 'Try the result again' : 'Show my result'}
            />
          ) : null}

          {phrases.length ? (
            <View style={styles.phrases}>
              <Eyebrow>{unitCall ? 'Try to use these' : 'Useful lines'}</Eyebrow>
              <View style={styles.chips}>
                {phrases.map((phrase) => (
                  <Text key={phrase} style={styles.chip}>
                    {inline(phrase, reader)}
                  </Text>
                ))}
              </View>
            </View>
          ) : null}
          {examCard ? <ExamCardPanel active={active} card={examCard} /> : null}
          {!diagnostic && !unit && !unitCall && !active && !permissionPending ? (
            <LanguageSwitch
              onChange={(item) => {
                setTrack(item);
                setError('');
                setStatus('idle');
              }}
              track={track}
            />
          ) : null}

          {unitCall && callPhrases.length ? (
            <CallReviewCard
              accent={Grade[track].grade}
              error={callReviewError}
              pending={callReviewPending}
              phrases={callPhrases}
              review={callReview}
              scheduled={!callTooShort}
              speech={speech}
            />
          ) : null}
          {/* Tips only when the coach has noticed something. */}
          {signals.length && !active ? (
            <View style={styles.card}>
              <Text style={lessonText.line}>What the coach noticed</Text>
              {signals.map((signal, index) => (
                <View key={`${signal.label}-${index}`}>
                  <Text style={[lessonText.lead, { color: Grade[track].grade }]}>
                    {signal.label}
                  </Text>
                  <Text style={lessonText.lead}>{signal.reason}</Text>
                </View>
              ))}
            </View>
          ) : null}
          {!active && turns.length ? (
            <PaperPage>
              <Slug>What was said</Slug>
              {turns.map((turn) => (
                <View key={`${turn.role}-${turn.id}`}>
                  <ScriptName>{turn.role === 'user' ? 'You' : (coachName ?? 'Coach')}</ScriptName>
                  <ScriptLine>{turn.text}</ScriptLine>
                </View>
              ))}
            </PaperPage>
          ) : null}
          {turns.some((turn) => turn.role === 'assistant') ? (
            <ReportContent
              excerpt={turns
                .filter((turn) => turn.role === 'assistant')
                .slice(-2)
                .map((turn) => turn.text)
                .join('\n')}
              surface="conversation"
              track={track}
            />
          ) : null}
        </View>
      </AppScreen>
    </ScreenTrack>
  );
}

/** The last thing each side said, as subtitles. The whole talk is on paper afterwards. */
function Captions({ turns, coach }: { turns: TranscriptTurn[]; coach: string }) {
  const last = turns.at(-1);
  if (!last) return null;
  return <Subtitle line={last.text} who={last.role === 'user' ? 'You' : coach} />;
}

/** The task card stays in view during an exam talk, with the clock and the learner's notes. */
function ExamCardPanel({ card, active }: { card: SpeakingCard; active: boolean }) {
  const notes = useMockNotes((state) => state.notes[card.id] ?? '');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      setStartedAt((value) => value ?? Date.now());
      setNow(Date.now());
    }, 500);
    return () => clearInterval(timer);
  }, [active]);
  const elapsed = startedAt ? now - startedAt : 0;
  const limit = card.speakSeconds * 1000;
  return (
    <PaperPage>
      <Text
        accessibilityLabel={`Speaking time ${formatClock(elapsed)} of ${formatClock(limit)}`}
        style={[styles.examClock, elapsed >= limit && { color: Paper.wrong }]}
      >
        {formatClock(elapsed)} / {formatClock(limit)}
      </Text>
      <Text style={paperText.strong}>{card.title}</Text>
      {card.bullets.map((bullet) => (
        <Text key={bullet} style={paperText.body}>
          · {bullet}
        </Text>
      ))}
      {notes ? <Text style={paperText.meaning}>Your notes: {notes}</Text> : null}
    </PaperPage>
  );
}

const styles = StyleSheet.create({
  top: {
    alignItems: 'center',
    end: space(3),
    flexDirection: 'row',
    gap: space(2),
    position: 'absolute',
    start: space(1),
  },
  heading: { flex: 1 },
  headingText: {
    alignSelf: 'flex-start',
    backgroundColor: Frame.chip,
    borderRadius: Radius.md,
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    overflow: 'hidden',
    paddingHorizontal: space(3),
    paddingVertical: space(2),
  },
  small: {
    alignItems: 'center',
    backgroundColor: Frame.chip,
    borderRadius: Radius.pill,
    height: space(12),
    justifyContent: 'center',
    width: space(12),
  },
  about: { gap: space(3) },
  body: { gap: space(4), paddingBottom: space(8), paddingHorizontal: space(4) },
  centered: { textAlign: 'center' },
  line: { alignItems: 'center', justifyContent: 'center', minHeight: space(12) },
  error: { color: Palette.wrong, textAlign: 'center' },
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    gap: space(3),
    padding: space(4),
  },
  phrases: { alignItems: 'center', gap: space(2) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(2), justifyContent: 'center' },
  chip: {
    backgroundColor: Palette.raised,
    borderRadius: Radius.md,
    color: OnStage.text,
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    overflow: 'hidden',
    paddingHorizontal: space(3),
    paddingVertical: space(2),
  },
  controls: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: space(6),
    justifyContent: 'center',
    padding: space(4),
  },
  control: {
    alignItems: 'center',
    backgroundColor: Palette.raised,
    borderRadius: Radius.pill,
    height: space(16),
    justifyContent: 'center',
    width: space(16),
  },
  controlOn: { backgroundColor: Palette.paper },
  end: { backgroundColor: Paper.wrong },
  examClock: { ...StyleSheet.flatten(paperText.small), textAlign: 'right' },
});
