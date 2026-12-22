import * as Linking from 'expo-linking';
import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { type ReactNode, useEffect, useState } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

import { Field, PressableFace } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { Page } from '@/components/page';
import {
  FontSize,
  IconSize,
  LineHeight,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import {
  isGoogleSignInEnabled,
  isOAuthRedirectHandled,
  startGoogleSignIn,
} from '@/features/auth/google';
import {
  getPasswordChecks,
  isStrongPassword,
  PASSWORD_REQUIREMENTS,
} from '@/features/auth/password';
import { isSupabaseConfigured, supabase } from '@/features/auth/supabase';

type AuthMode = 'forgot' | 'reset' | 'sign-in' | 'sign-up';
type MessageTone = 'error' | 'success';

export default function AuthScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<AuthMode>(
    params.mode === 'forgot' || params.mode === 'sign-up' ? params.mode : 'sign-in',
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [messageTone, setMessageTone] = useState<MessageTone>('error');
  const [loading, setLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    void isGoogleSignInEnabled().then((enabled) => {
      if (mounted) setGoogleEnabled(enabled);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const continueWithGoogle = async () => {
    setMessage('');
    setGoogleLoading(true);
    try {
      const started = await startGoogleSignIn();
      if (started.type === 'returned') {
        // The callback screen normally opens from the redirect link. If it has not picked
        // this redirect up, open it ourselves so sign-in always finishes.
        const redirectUrl = started.url;
        setTimeout(() => {
          if (!isOAuthRedirectHandled(redirectUrl)) {
            router.push(`/oauth-callback?u=${encodeURIComponent(redirectUrl)}` as Href);
          }
        }, 1200);
      }
    } catch (error) {
      setMessageTone('error');
      setMessage(error instanceof Error ? error.message : 'Google sign-in could not start.');
    } finally {
      setGoogleLoading(false);
    }
  };

  useEffect(() => {
    if (!supabase) return;
    const authClient = supabase;

    const handleRecoveryUrl = async (url: string | null) => {
      if (!url) return;
      const parsed = new URL(url);
      const hash = new URLSearchParams(parsed.hash.replace(/^#/, ''));
      const accessToken = hash.get('access_token');
      const refreshToken = hash.get('refresh_token');
      const code = parsed.searchParams.get('code');
      const recovery =
        hash.get('type') === 'recovery' ||
        parsed.searchParams.get('type') === 'recovery' ||
        parsed.searchParams.get('mode') === 'reset';
      const confirmation = parsed.searchParams.get('mode') === 'confirmed';

      if (accessToken && refreshToken) {
        const result = await authClient.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });
        if (result.error) {
          setMessageTone('error');
          setMessage('That reset link is invalid or expired. Request a new one.');
          return;
        }
      } else if (code) {
        const result = await authClient.auth.exchangeCodeForSession(code);
        if (result.error) {
          setMessageTone('error');
          setMessage('That reset link is invalid or expired. Request a new one.');
          return;
        }
      }
      if (recovery) {
        setMode('reset');
      } else if (confirmation) {
        setMessageTone('success');
        setMessage('Email confirmed. Your account is ready.');
        router.replace('/profile');
      }
    };

    void Linking.getInitialURL().then(handleRecoveryUrl);
    const subscription = Linking.addEventListener('url', ({ url }) => void handleRecoveryUrl(url));
    return () => subscription.remove();
  }, [router]);

  const submit = async () => {
    if (!supabase) {
      setMessageTone('error');
      setMessage('Authentication will activate when the secure Supabase project is connected.');
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim().replace(/\s+/g, ' ');
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    if (mode === 'forgot') {
      if (!validEmail) {
        setMessageTone('error');
        setMessage('Enter a valid email address used for your Vokeno account.');
        return;
      }
      setLoading(true);
      setMessage('');
      const result = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: 'voka://auth?mode=reset',
      });
      setLoading(false);
      setMessageTone(result.error ? 'error' : 'success');
      setMessage(
        result.error
          ? result.error.message
          : 'Check your email. Open the reset link on this phone to choose a new password.',
      );
      return;
    }

    if (mode === 'reset') {
      if (!isStrongPassword(password)) {
        setMessageTone('error');
        setMessage(
          'Your new password needs at least 8 characters with upper- and lowercase letters, a number and a symbol.',
        );
        return;
      }
      setLoading(true);
      setMessage('');
      const result = await supabase.auth.updateUser({ password });
      setLoading(false);
      if (result.error) {
        setMessageTone('error');
        setMessage(result.error.message);
        return;
      }
      setMode('sign-in');
      setPassword('');
      setPasswordVisible(false);
      setMessageTone('success');
      setMessage('Password updated. You can now sign in.');
      return;
    }

    const hasFullName = cleanName.split(' ').filter(Boolean).length >= 2;
    const invalidSignUp = mode === 'sign-up' && (!hasFullName || !isStrongPassword(password));
    const invalidSignIn = mode === 'sign-in' && !password;
    if (!validEmail || invalidSignUp || invalidSignIn) {
      setMessageTone('error');
      setMessage(
        mode === 'sign-up'
          ? 'Enter your first and last name, a valid email, and a password that meets all four requirements.'
          : 'Enter a valid email address and your password.',
      );
      return;
    }

    setLoading(true);
    setMessage('');
    const current = await supabase.auth.getSession();
    let result;

    if (mode === 'sign-in') {
      result = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
    } else if (current.data.session?.user.is_anonymous) {
      result = await supabase.auth.updateUser(
        {
          email: cleanEmail,
          password,
          data: { display_name: cleanName },
        },
        { emailRedirectTo: 'voka://auth?mode=confirmed' },
      );
    } else {
      result = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { display_name: cleanName },
          emailRedirectTo: 'voka://auth?mode=confirmed',
        },
      });
    }
    setLoading(false);

    if (result.error) {
      setMessageTone('error');
      setMessage(result.error.message);
      return;
    }

    if (mode === 'sign-up') {
      const nextSession = await supabase.auth.getSession();
      const user = nextSession.data.session?.user;
      const address = encodeURIComponent(cleanEmail);
      // New accounts have no session until confirmed; upgraded guests keep one while the
      // new address is pending. Both need a clear "check your email" step.
      if (!nextSession.data.session) {
        router.replace(`/verify-email?email=${address}&kind=signup` as Href);
        return;
      }
      if (user && (user.new_email || !user.email_confirmed_at)) {
        router.replace(`/verify-email?email=${address}&kind=email_change` as Href);
        return;
      }
    }
    router.replace('/profile');
  };

  const passwordChecks = getPasswordChecks(password);
  const choosingPassword = mode === 'sign-up' || mode === 'reset';

  const legal = (
    <Text style={[lessonText.small, styles.centered]}>
      By continuing, you agree to the{' '}
      <Text
        accessibilityRole="link"
        onPress={() => router.push('/legal/terms' as Href)}
        style={styles.link}
      >
        Terms
      </Text>{' '}
      and{' '}
      <Text
        accessibilityRole="link"
        onPress={() => router.push('/legal/privacy' as Href)}
        style={styles.link}
      >
        Privacy policy
      </Text>
      .
    </Text>
  );

  return (
    <Page
      keyboardAware
      lead={
        mode === 'forgot'
          ? 'We will email you a secure link that opens back in Vokeno.'
          : mode === 'reset'
            ? 'Your previous password will stop working.'
            : 'Keep your progress on every phone you use.'
      }
      title={
        mode === 'sign-in'
          ? 'Sign in'
          : mode === 'sign-up'
            ? 'Create an account'
            : mode === 'forgot'
              ? 'Reset your password'
              : 'Choose a new password'
      }
    >
      {googleEnabled && (mode === 'sign-in' || mode === 'sign-up') ? (
        <View style={styles.form}>
          <PressableFace
            accessibilityLabel="Continue with Google"
            accessibilityState={{ busy: googleLoading }}
            disabled={googleLoading || loading}
            onPress={() => void continueWithGoogle()}
            pressedFace={Palette.paperPressed}
            radius={Radius.pill}
            style={styles.google}
          >
            {googleLoading ? (
              <ActivityIndicator color={Palette.black} />
            ) : (
              <Image
                accessibilityIgnoresInvertColors
                source={require('@/assets/images/google-g.png')}
                style={styles.googleLogo}
              />
            )}
            <Text style={styles.googleText}>Continue with Google</Text>
          </PressableFace>
          <Text style={[lessonText.small, styles.centered]}>or use email</Text>
        </View>
      ) : null}
      <View style={styles.form}>
        {mode === 'sign-up' ? (
          <Labelled label="Full name">
            <Field
              autoCapitalize="words"
              autoComplete="name"
              label="Full name"
              onChangeText={setName}
              placeholder="First and last name"
              returnKeyType="next"
              value={name}
            />
          </Labelled>
        ) : null}
        {mode !== 'reset' ? (
          <Labelled label="Email">
            <Field
              autoCapitalize="none"
              autoComplete="email"
              autoCorrect={false}
              keyboardType="email-address"
              label="Email"
              onChangeText={setEmail}
              onSubmitEditing={mode === 'forgot' ? () => void submit() : undefined}
              placeholder="you@example.com"
              returnKeyType={mode === 'forgot' ? 'send' : 'next'}
              value={email}
            />
          </Labelled>
        ) : null}
        {mode !== 'forgot' ? (
          <Labelled label={mode === 'reset' ? 'New password' : 'Password'}>
            <View>
              <Field
                autoCapitalize="none"
                autoComplete={mode === 'sign-in' ? 'current-password' : 'new-password'}
                autoCorrect={false}
                label={mode === 'reset' ? 'New password' : 'Password'}
                onChangeText={setPassword}
                onSubmitEditing={() => void submit()}
                placeholder={choosingPassword ? 'Create a strong password' : 'Your password'}
                returnKeyType="done"
                secureTextEntry={!passwordVisible}
                value={password}
              />
              <View style={styles.reveal}>
                <PressableFace
                  accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                  onPress={() => setPasswordVisible((visible) => !visible)}
                  radius={Radius.pill}
                  style={styles.revealButton}
                >
                  <Icon
                    color={OnStage.textSecondary}
                    name={passwordVisible ? 'eye-slash' : 'eye'}
                    size={IconSize.button}
                  />
                </PressableFace>
              </View>
            </View>
            {choosingPassword ? (
              <View accessibilityLabel="Password requirements" style={styles.requirements}>
                {PASSWORD_REQUIREMENTS.map((requirement) => {
                  const met = passwordChecks[requirement.key];
                  return (
                    <View
                      accessibilityLabel={`${requirement.label}: ${met ? 'met' : 'not met'}`}
                      accessible
                      key={requirement.key}
                      style={styles.requirement}
                    >
                      <Icon
                        color={met ? Palette.right : OnStage.textSecondary}
                        name={met ? 'check-circle' : 'circle'}
                        size={IconSize.chip}
                      />
                      <Text style={lessonText.small}>{requirement.label}</Text>
                    </View>
                  );
                })}
              </View>
            ) : null}
          </Labelled>
        ) : null}
        {message ? (
          <Text
            accessibilityLiveRegion="polite"
            style={[
              lessonText.lead,
              { color: messageTone === 'success' ? Palette.right : Palette.wrong },
            ]}
          >
            {message}
          </Text>
        ) : null}
        <PrimaryButton
          busy={loading}
          disabled={loading || !isSupabaseConfigured}
          onPress={() => void submit()}
          title={
            mode === 'sign-in'
              ? 'Sign in'
              : mode === 'sign-up'
                ? 'Create account'
                : mode === 'forgot'
                  ? 'Send reset link'
                  : 'Save new password'
          }
        />
        {mode === 'sign-in' ? (
          <TextButton onPress={() => setMode('forgot')} title="Forgot password?" />
        ) : null}
        {mode !== 'reset' ? (
          <TextButton
            onPress={() => {
              setMessage('');
              setPassword('');
              setPasswordVisible(false);
              setMode((value) => (value === 'sign-in' ? 'sign-up' : 'sign-in'));
            }}
            title={
              mode === 'sign-in'
                ? 'Create an account'
                : mode === 'sign-up'
                  ? 'I already have an account'
                  : 'Back to sign in'
            }
          />
        ) : null}
        {mode === 'sign-up' || (googleEnabled && mode === 'sign-in') ? legal : null}
        {!isSupabaseConfigured ? (
          <Text style={[lessonText.small, styles.centered]}>
            Sign-in is temporarily unavailable. You can continue without an account.
          </Text>
        ) : null}
      </View>
    </Page>
  );
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.labelled}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: space(3) },
  labelled: { gap: space(2) },
  label: { ...StyleSheet.flatten(lessonText.small), color: OnStage.text },
  google: {
    alignItems: 'center',
    backgroundColor: Palette.paper,
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: space(3),
    justifyContent: 'center',
    minHeight: space(14),
  },
  googleLogo: { height: IconSize.button, width: IconSize.button },
  googleText: {
    color: Palette.black,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
  },
  reveal: { bottom: 0, end: space(1), justifyContent: 'center', position: 'absolute', top: 0 },
  revealButton: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: space(12),
    justifyContent: 'center',
    width: space(12),
  },
  requirements: { gap: space(1) },
  requirement: { alignItems: 'center', flexDirection: 'row', gap: space(2) },
  link: { color: OnStage.text, textDecorationLine: 'underline' },
  centered: { textAlign: 'center' },
});
