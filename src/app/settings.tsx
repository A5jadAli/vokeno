import * as Application from 'expo-application';
import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert } from 'react-native';

import { Group, GroupRow } from '@/components/film';
import { Page, PageSection } from '@/components/page';
import { RadioRow } from '@/components/radio-row';
import { ReminderPicker } from '@/components/reminder-picker';
import { SyncStatusNotice } from '@/components/sync-status';
import { deleteCurrentAccount } from '@/features/auth/account';
import { supabase } from '@/features/auth/supabase';
import { useAuthSession } from '@/features/auth/use-auth-session';
import { type CoachTone, useCoachingStore } from '@/features/coaching/store';
import { useSoundSettings } from '@/features/feedback/sounds';
import { remindersSupported } from '@/features/habits/reminder-scheduler';
import { downloadAvailableUpdate, restartWithDownloadedUpdate } from '@/features/updates/ota';
import { useReadingHelp } from '@/features/japanese/reader';
import type { ReadingHelp } from '@/features/japanese/text';
import { useSelectedLanguage } from '@/features/language/selection';
import appConfig from '../../app.json';

const toneOptions: { description: string; label: string; value: CoachTone }[] = [
  {
    description: 'Loud, sarcastic, out of patience. At your answers, never at you',
    label: 'Rude',
    value: 'tough',
  },
  { description: 'Patient and warm', label: 'Kind', value: 'supportive' },
  {
    description: 'Kind, until the same mistake keeps coming back',
    label: 'Mixed',
    value: 'adaptive',
  },
];

const readingOptions: { description: string; label: string; value: ReadingHelp }[] = [
  {
    description: 'Until you have learned a word’s characters. Recommended',
    label: 'Only when I need it',
    value: 'fade',
  },
  { description: 'Under every word', label: 'Always', value: 'always' },
  { description: 'Japanese characters only', label: 'Never', value: 'never' },
];

/** Settings (S38): the reminder, sounds, the coach's tone, the account and the app. */
export default function SettingsScreen() {
  const router = useRouter();
  const { session } = useAuthSession();
  const coachTone = useCoachingStore((state) => state.coachTone);
  const setCoachTone = useCoachingStore((state) => state.setCoachTone);
  const answerSounds = useSoundSettings((state) => state.answerSounds);
  const setAnswerSounds = useSoundSettings((state) => state.setAnswerSounds);
  const [track] = useSelectedLanguage();
  const readingHelp = useReadingHelp((state) => state.help);
  const setReadingHelp = useReadingHelp((state) => state.setHelp);
  const [checking, setChecking] = useState(false);
  const [accountPending, setAccountPending] = useState(false);
  const version = Application.nativeApplicationVersion ?? appConfig.expo.version;
  const build = Application.nativeBuildVersion;
  const signedIn = Boolean(session && !session.user.is_anonymous);

  const checkForUpdates = async () => {
    if (checking) return;
    setChecking(true);
    try {
      const result = await downloadAvailableUpdate();
      if (result.kind === 'ready') {
        Alert.alert('Update downloaded', 'Restart Vokeno now to use it?', [
          { text: 'Later', style: 'cancel' },
          { text: 'Restart', onPress: () => void restartWithDownloadedUpdate() },
        ]);
      } else if (result.kind === 'disabled') {
        Alert.alert('Updates are off in this build', 'Install a released version to get them.');
      } else {
        Alert.alert('Vokeno is up to date', `You have version ${version}.`);
      }
    } catch {
      Alert.alert('Could not check', 'Check your internet connection and try again.');
    } finally {
      setChecking(false);
    }
  };

  const signOut = () =>
    Alert.alert('Sign out of Vokeno?', 'You can sign in again at any time.', [
      { style: 'cancel', text: 'Cancel' },
      {
        style: 'destructive',
        text: 'Sign out',
        onPress: () => {
          void (async () => {
            setAccountPending(true);
            const { error } = (await supabase?.auth.signOut()) ?? {};
            setAccountPending(false);
            if (error) Alert.alert('Could not sign out', 'Check your connection and try again.');
          })();
        },
      },
    ]);

  const deleteAccount = () =>
    Alert.alert(
      'Permanently delete account?',
      'This permanently deletes your Vokeno account and synced learning data. Cancel any store subscription first: deleting your account does not stop billing, and its purchases cannot be restored to a new Vokeno account.',
      [
        { style: 'cancel', text: 'Cancel' },
        {
          style: 'destructive',
          text: 'Delete account',
          onPress: () => {
            void (async () => {
              setAccountPending(true);
              try {
                await deleteCurrentAccount();
                router.replace('/');
              } catch (reason) {
                Alert.alert(
                  'Could not delete account',
                  reason instanceof Error ? reason.message : 'Please try again.',
                );
              } finally {
                setAccountPending(false);
              }
            })();
          },
        },
      ],
    );

  return (
    <Page title="Settings">
      {remindersSupported ? (
        <PageSection title="Daily reminder">
          <ReminderPicker />
        </PageSection>
      ) : null}

      <PageSection title="Sounds">
        <Group>
          <GroupRow
            icon="speaker-high"
            meta="A short chime when an answer is right"
            onSwitch={setAnswerSounds}
            switchValue={answerSounds}
            title="Answer sounds"
          />
        </Group>
      </PageSection>

      <PageSection title="Your coach’s tone">
        {toneOptions.map((option) => (
          <RadioRow
            description={option.description}
            key={option.value}
            label={option.label}
            onPress={() => setCoachTone(option.value)}
            selected={coachTone === option.value}
          />
        ))}
      </PageSection>

      {track === 'JA' ? (
        <PageSection title="Japanese in our letters">
          {readingOptions.map((option) => (
            <RadioRow
              description={option.description}
              key={option.value}
              label={option.label}
              onPress={() => setReadingHelp(option.value)}
              selected={readingHelp === option.value}
            />
          ))}
        </PageSection>
      ) : null}

      <PageSection title="Account">
        <Group>
          {signedIn ? (
            <>
              <GroupRow
                icon="user-circle"
                meta={accountPending ? 'One moment…' : 'Tap to sign out'}
                onPress={signOut}
                title={session?.user.email ?? 'Signed in'}
              />
              <GroupRow
                icon="lock-key"
                onPress={() => router.push('/auth?mode=forgot')}
                title="Change or reset password"
              />
              <GroupRow icon="trash" onPress={deleteAccount} title="Delete account" />
            </>
          ) : (
            <GroupRow
              icon="user-plus"
              meta="Keep your progress on every phone"
              onPress={() => router.push('/auth')}
              title="Sign in or create an account"
            />
          )}
        </Group>
        <SyncStatusNotice />
      </PageSection>

      <PageSection title="App">
        <Group>
          <GroupRow
            icon="path"
            onPress={() => router.push('/onboarding?replay=1')}
            title="Replay the welcome"
          />
          <GroupRow
            icon="shield-check"
            meta="Live speech goes straight to OpenAI and stops when you leave"
            onPress={() => router.push('/legal/privacy' as Href)}
            title="Privacy policy"
          />
          <GroupRow
            icon="file-text"
            onPress={() => router.push('/legal/terms' as Href)}
            title="Terms of use"
          />
          <GroupRow
            icon="arrow-counter-clockwise"
            meta={`Version ${version}${build ? ` (${build})` : ''}`}
            onPress={() => void checkForUpdates()}
            title={checking ? 'Checking for updates…' : 'Check for updates'}
          />
        </Group>
      </PageSection>
    </Page>
  );
}
