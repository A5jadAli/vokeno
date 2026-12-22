import {
  RecordingPresets,
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
} from 'expo-audio';
import { File } from 'expo-file-system';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import {
  getOrCreateSession,
  getSupabaseAnonKey,
  getSupabaseFunctionUrl,
} from '@/features/auth/supabase';
import type { LanguageTrack } from '@/features/language/config';

/**
 * Whether the app listens to the learner in a story. Off until the speech-check function and its
 * budget are deployed: then learners say a line and tap what they said.
 */
export const hearMeOn = Platform.OS !== 'web' && process.env.EXPO_PUBLIC_VOKA_SPEECH_CHECK === '1';

/** Long enough for any A1 line said slowly; a forgotten microphone stops by itself. */
const MAX_MS = 12_000;

type Phase = 'idle' | 'recording' | 'checking';

async function transcribe(uri: string, track: LanguageTrack) {
  const url = getSupabaseFunctionUrl('speech-check');
  if (!url) throw new Error('Listening is not available right now.');
  const session = await getOrCreateSession();
  const apikey = getSupabaseAnonKey();
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(apikey ? { apikey } : {}),
      ...(session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {}),
    },
    body: JSON.stringify({ track, audio: await new File(uri).base64() }),
  });
  const body = (await response.json().catch(() => ({}))) as { heard?: unknown; error?: unknown };
  if (!response.ok || typeof body.heard !== 'string')
    throw new Error(
      typeof body.error === 'string' ? body.error : 'Vokeno could not hear that. Try once more.',
    );
  return body.heard;
}

/** Records one short line and returns the words that were heard. Nothing is kept afterwards. */
export function useHearMe(track: LanguageTrack, onHeard: (heard: string) => void) {
  const recorder = useAudioRecorder(RecordingPresets.LOW_QUALITY);
  const [phase, setPhase] = useState<Phase>('idle');
  const [error, setError] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const alive = useRef(true);
  const recording = useRef(false);

  const finish = useCallback(async () => {
    if (!recording.current) return;
    recording.current = false;
    clearTimeout(timer.current);
    setPhase('checking');
    let file: File | undefined;
    try {
      await recorder.stop();
      // iOS plays quietly through the earpiece while recording is allowed.
      if (Platform.OS === 'ios')
        await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
      if (!recorder.uri) throw new Error('Nothing was recorded. Try once more.');
      file = new File(recorder.uri);
      const heard = await transcribe(recorder.uri, track);
      if (alive.current) onHeard(heard);
    } catch (problem) {
      if (alive.current)
        setError(problem instanceof Error ? problem.message : 'That did not work. Try once more.');
    } finally {
      if (file?.exists) file.delete();
      if (alive.current) setPhase('idle');
    }
  }, [onHeard, recorder, track]);

  const start = useCallback(async () => {
    setError('');
    const permission = await requestRecordingPermissionsAsync();
    if (!permission.granted) {
      setError('Vokeno needs the microphone to hear you. You can still tap what you said.');
      return;
    }
    try {
      // Never on Android: there this call also forces the loudspeaker (see feedback/sounds.ts).
      if (Platform.OS === 'ios')
        await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      if (!alive.current) return;
      recorder.record();
      recording.current = true;
      setPhase('recording');
      timer.current = setTimeout(() => void finish(), MAX_MS);
    } catch {
      setError('The microphone did not start. Try once more.');
    }
  }, [finish, recorder]);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      recording.current = false;
      clearTimeout(timer.current);
    };
  }, []);

  return { phase, error, start, finish };
}
