import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { AppState, StyleSheet, Text, View } from 'react-native';

import { Group, GroupRow } from '@/components/film';
import { ActionBar, lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { Page } from '@/components/page';
import { OnStage, Palette, VokaFonts } from '@/constants/theme';
import { emailProviderName, openEmailInbox } from '@/features/auth/email-app';
import { supabase } from '@/features/auth/supabase';
import { haptic } from '@/features/feedback/haptics';

const RESEND_SECONDS = 60;

export default function VerifyEmailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string; kind?: string }>();
  const email = (params.email ?? '').trim().toLowerCase();
  // An upgraded guest keeps a session while the new address awaits confirmation.
  const kind = params.kind === 'email_change' ? 'email_change' : 'signup';
  const provider = emailProviderName(email);
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const [notice, setNotice] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const checkConfirmed = useCallback(async () => {
    if (!supabase || kind !== 'email_change') return;
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (user?.email?.toLowerCase() === email && user.email_confirmed_at && !user.new_email) {
      setConfirmed(true);
      haptic.correct();
    }
  }, [email, kind]);

  // Coming back from the email app is the moment the link was most likely tapped.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void checkConfirmed();
    });
    return () => subscription.remove();
  }, [checkConfirmed]);

  const resend = async () => {
    if (!supabase || cooldown > 0 || sending) return;
    setSending(true);
    setNotice(null);
    const { error } =
      kind === 'signup'
        ? await supabase.auth.resend({
            type: 'signup',
            email,
            options: { emailRedirectTo: 'voka://auth?mode=confirmed' },
          })
        : await supabase.auth.resend({ type: 'email_change', email });
    setSending(false);
    if (error) {
      setNotice({ tone: 'error', text: error.message });
      return;
    }
    setCooldown(RESEND_SECONDS);
    setNotice({ tone: 'ok', text: `A new link is on its way to ${email}.` });
  };

  if (confirmed)
    return (
      <Page
        close
        footer={
          <ActionBar>
            <PrimaryButton onPress={() => router.replace('/profile' as Href)} title="Continue" />
          </ActionBar>
        }
        lead="Your account is ready and your progress is saved to it."
        title="Email confirmed"
      >
        {null}
      </Page>
    );

  const steps = [
    'Open the email',
    'Tap the link',
    kind === 'email_change' ? 'Come back here' : 'Vokeno opens and signs you in',
  ];
  return (
    <Page
      footer={
        <ActionBar>
          <PrimaryButton
            onPress={() => void openEmailInbox(email).catch(() => undefined)}
            title={provider ? `Open ${provider}` : 'Open email app'}
          />
          {kind === 'signup' ? (
            <TextButton
              onPress={() => router.replace('/auth?mode=sign-in' as Href)}
              title="I’ve confirmed. Sign in"
            />
          ) : (
            <TextButton onPress={() => void checkConfirmed()} title="I’ve confirmed it" />
          )}
        </ActionBar>
      }
      title="Check your email"
    >
      <Text style={lessonText.lead}>
        We sent a verification link to{' '}
        <Text selectable style={styles.email}>
          {email || 'your email address'}
        </Text>
      </Text>
      <Group>
        {steps.map((step, index) => (
          <GroupRow key={step} title={`${index + 1}. ${step}`} />
        ))}
      </Group>
      {notice ? (
        <Text
          accessibilityLiveRegion="polite"
          style={[
            lessonText.lead,
            { color: notice.tone === 'error' ? Palette.wrong : Palette.right },
          ]}
        >
          {notice.text}
        </Text>
      ) : null}
      <Text style={lessonText.small}>
        Can’t find it? Look in Spam or Promotions. The link works for 1 hour.
      </Text>
      <View>
        <TextButton
          disabled={sending || cooldown > 0}
          onPress={() => void resend()}
          title={
            sending
              ? 'Sending…'
              : cooldown > 0
                ? `Resend email in 0:${String(cooldown).padStart(2, '0')}`
                : 'Resend email'
          }
        />
        <TextButton
          onPress={() => router.replace('/auth?mode=sign-up' as Href)}
          title="Use a different email"
        />
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  email: { color: OnStage.text, fontFamily: VokaFonts.bodyBold },
});
