import {
  createAudioPlayer,
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  type AudioPlayer,
} from 'expo-audio';
import { File } from 'expo-file-system';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

/** Long enough for an A1 task said slowly; a forgotten microphone stops by itself. */
const MAX_MS = 60_000;

/** The web build has no file to play back, so learners there just say the line. */
export const takesSupported = Platform.OS !== 'web';

type Phase = 'idle' | 'recording' | 'ready' | 'playing';

/**
 * One take of the learner's own line, to hear next to the model. It stays on the phone and is
 * deleted when they leave the step or record again: nothing is sent, kept or scored.
 */
export function useTake() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const [phase, setPhase] = useState<Phase>('idle');
  const [seconds, setSeconds] = useState(0);
  const [error, setError] = useState('');
  const uri = useRef<string | null>(null);
  const player = useRef<AudioPlayer | null>(null);
  const timers = useRef<{
    tick?: ReturnType<typeof setInterval>;
    end?: ReturnType<typeof setTimeout>;
  }>({});
  const recording = useRef(false);
  const alive = useRef(true);

  const clearTimers = () => {
    clearInterval(timers.current.tick);
    clearTimeout(timers.current.end);
  };
  const release = useCallback(() => {
    player.current?.remove();
    player.current = null;
  }, []);
  const discard = useCallback(() => {
    release();
    if (uri.current) {
      const file = new File(uri.current);
      if (file.exists) file.delete();
      uri.current = null;
    }
  }, [release]);

  const finish = useCallback(async () => {
    if (!recording.current) return;
    recording.current = false;
    clearTimers();
    try {
      await recorder.stop();
      // iOS plays quietly through the earpiece while recording is allowed.
      if (Platform.OS === 'ios')
        await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      uri.current = recorder.uri;
      if (!alive.current) return discard();
      setPhase(recorder.uri ? 'ready' : 'idle');
    } catch {
      if (!alive.current) return;
      setPhase('idle');
      setError('That did not record. Try once more, or just say it aloud.');
    }
  }, [discard, recorder]);

  const start = useCallback(async () => {
    setError('');
    const permission = await requestRecordingPermissionsAsync();
    if (!alive.current) return;
    if (!permission.granted) {
      setError('Vokeno has no microphone access. Say it aloud instead, or allow it in settings.');
      return;
    }
    try {
      discard();
      // Never on Android: there this call also forces the loudspeaker (see feedback/sounds.ts).
      if (Platform.OS === 'ios')
        await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      if (!alive.current) return;
      recorder.record();
      recording.current = true;
      setSeconds(0);
      setPhase('recording');
      timers.current.tick = setInterval(() => setSeconds((value) => value + 1), 1000);
      timers.current.end = setTimeout(() => void finish(), MAX_MS);
    } catch {
      setError('The microphone did not start. Say it aloud instead.');
    }
  }, [discard, finish, recorder]);

  const play = useCallback(() => {
    if (!uri.current) return;
    release();
    const next = createAudioPlayer(uri.current);
    player.current = next;
    next.addListener('playbackStatusUpdate', (status) => {
      if (status.didJustFinish && alive.current && player.current === next) setPhase('ready');
    });
    next.play();
    setPhase('playing');
  }, [release]);
  const stopPlaying = useCallback(() => {
    release();
    setPhase('ready');
  }, [release]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      clearTimers();
      // The recorder hook releases the microphone itself when the screen goes.
      if (!recording.current) discard();
      recording.current = false;
    };
  }, [discard]);

  return { phase, seconds, error, start, finish, play, stopPlaying };
}
