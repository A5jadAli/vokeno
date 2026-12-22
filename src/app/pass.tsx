import { type Href, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { HeroFrame, SecondaryButton, StatusChip, TitleCard } from '@/components/film';
import { Icon } from '@/components/icon';
import { lessonText, PrimaryButton, TextButton } from '@/components/lesson-ui';
import { AppScreen, HeaderBack } from '@/components/voka-ui';
import { IconSize, OnStage, Palette, space } from '@/constants/theme';
import { languageStills } from '@/features/art/pictures';
import { useAuthSession } from '@/features/auth/use-auth-session';
import { callMinutes } from '@/features/pass/access';
import { canSell, fetchPassAccess, loadPass, purchase, restorePass } from '@/features/pass/billing';
import type { PassState, ProductKind, PurchaseOutcome } from '@/features/pass/types';

const included = (minutes?: number) => [
  'All 27 scenes, start to finish',
  'Every checkpoint and the practice exam',
  'Every story episode and writing feedback',
  minutes ? `${minutes} minutes of live calls with your coach` : 'Live calls with your coach',
];

export default function PassScreen() {
  const { session } = useAuthSession();
  return <PassContent key={session?.user.id ?? 'signed-out'} />;
}

function PassContent() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const hero = languageStills.DE;
  const { loading: authLoading, session } = useAuthSession();
  const userId = session && !session.user.is_anonymous ? session.user.id : undefined;
  const [state, setState] = useState<PassState>();
  const [pending, setPending] = useState<'load' | 'buy' | 'restore' | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  // Set while the store has the purchase and the server does not: what it was, and the seconds
  // the learner had before it.
  const [waiting, setWaiting] = useState<{ kind: ProductKind; seconds: number }>();
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const run = useCallback(
    async (action: 'load' | 'restore' | ProductKind, force = false) => {
      if (!userId || busy.current) return;
      busy.current = true;
      setPending(action === 'load' || action === 'restore' ? action : 'buy');
      setError('');
      try {
        let outcome: PurchaseOutcome | undefined;
        if (action === 'restore') outcome = await restorePass(userId);
        else if (action !== 'load') outcome = await purchase(userId, action);
        else if (force) await fetchPassAccess(userId, true);
        const next = await loadPass(userId);
        if (!mounted.current) return;
        if (outcome) {
          const messages: Record<PurchaseOutcome, string> = {
            active:
              action === 'minutes'
                ? 'Your call minutes are ready.'
                : 'The German A1 Pass is yours. Every scene is open.',
            cancelled: 'Purchase cancelled. You were not charged.',
            pending:
              'Your store is waiting for the payment. It opens by itself when the payment arrives. Do not buy it again.',
            confirming:
              'Your purchase is being confirmed. You do not need to pay again. We check automatically.',
            'not-found': 'No Pass was found. Use the Vokeno and store accounts you bought it with.',
          };
          setNotice(messages[outcome]);
          if (outcome === 'pending' || outcome === 'confirming')
            setWaiting({
              kind: action === 'minutes' ? 'minutes' : 'pass',
              seconds: next.secondsLeft,
            });
          else setWaiting(undefined);
        } else {
          setWaiting((was) => {
            const kind = was?.kind ?? (next.storeOwned && !next.owned ? 'pass' : undefined);
            if (!kind) return undefined;
            const arrived = kind === 'pass' ? next.owned : next.secondsLeft > (was?.seconds ?? 0);
            if (arrived) setNotice('Your purchase has arrived.');
            return arrived ? undefined : (was ?? { kind, seconds: next.secondsLeft });
          });
        }
        setState(next);
      } catch (reason) {
        if (mounted.current)
          setError(reason instanceof Error ? reason.message : 'Please try again.');
      } finally {
        busy.current = false;
        if (mounted.current) setPending(null);
      }
    },
    [userId],
  );

  useFocusEffect(
    useCallback(() => {
      void run('load');
    }, [run]),
  );
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (value) => {
      if (value === 'active') void run('load');
    });
    return () => subscription.remove();
  }, [run]);
  useEffect(() => {
    if (!waiting) return;
    let attempts = 0;
    const timer = setInterval(() => {
      if (++attempts > 6) {
        clearInterval(timer);
        return;
      }
      if (AppState.currentState === 'active') void run('load', true);
    }, 12_000);
    return () => clearInterval(timer);
  }, [waiting, run]);

  const offer = state?.offers.pass;
  const more = state?.offers.minutes;
  const onSale = canSell && state?.config.enabled && state.config.salesEnabled;
  const minutes = callMinutes(state?.secondsLeft ?? 0);
  const store = Platform.OS === 'ios' ? 'App Store' : 'Google Play';

  return (
    <AppScreen backgroundColor={Palette.black} bleed showNav={false}>
      <HeroFrame alt={hero.alt} height={space(80)} source={hero.source}>
        <TitleCard>German A1 Pass</TitleCard>
        <Text accessibilityRole="header" style={lessonText.prompt}>
          {state?.owned ? 'The whole film is yours.' : 'See how the story ends.'}
        </Text>
        {state && !state.owned && canSell && !onSale ? (
          <View style={styles.chipRow}>
            <StatusChip label="Coming soon" />
          </View>
        ) : null}
      </HeroFrame>
      <View style={[styles.close, { top: insets.top + space(1) }]}>
        <HeaderBack variant="close" />
      </View>
      <View style={styles.body}>
        <Text style={lessonText.lead}>
          {state?.owned
            ? `${minutes} call ${minutes === 1 ? 'minute' : 'minutes'} left. Everything else is open.`
            : 'Part 1 is free. The Pass opens the rest of German A1. You pay once, and it stays yours.'}
        </Text>
        {state?.config.environment === 'SANDBOX' ? (
          <Text style={styles.notice}>Test purchases only. This is not a live offer.</Text>
        ) : null}
        {notice || waiting ? (
          <Text accessibilityLiveRegion="polite" style={styles.notice}>
            {notice || 'Your store reports a purchase. We are confirming it. Do not buy it again.'}
          </Text>
        ) : null}
        {error || state?.storeError ? (
          <Text accessibilityLiveRegion="polite" style={[styles.notice, styles.error]}>
            {error || state?.storeError}
          </Text>
        ) : null}
        {state?.owned ? null : (
          <View style={styles.benefits}>
            {included(offer?.callMinutes).map((item) => (
              <View key={item} style={styles.benefit}>
                <Icon color={Palette.right} name="check" size={IconSize.button} />
                <Text style={[lessonText.lead, styles.benefitText]}>{item}</Text>
              </View>
            ))}
          </View>
        )}

        {authLoading || (pending === 'load' && !state) ? (
          <ActivityIndicator color={Palette.paper} />
        ) : !canSell && !state?.owned ? (
          <Text style={styles.notice}>
            This version of Vokeno cannot sell the Pass. Get Vokeno from {store}, and sign in with
            the same account to keep your progress.
          </Text>
        ) : !userId ? (
          <>
            <PrimaryButton
              onPress={() => router.push('/auth?mode=sign-up' as Href)}
              title="Create an account"
            />
            <Text style={lessonText.small}>
              Your Pass belongs to your account, so it is there on your next phone. You see the
              price before you pay.
            </Text>
          </>
        ) : state?.owned ? (
          <>
            <PrimaryButton onPress={() => router.replace('/sprint' as Href)} title="Go on" />
            {more ? (
              <SecondaryButton
                disabled={Boolean(pending) || Boolean(waiting)}
                onPress={() => void run('minutes')}
                title={
                  pending === 'buy'
                    ? 'Opening checkout…'
                    : `Add ${more.callMinutes} call minutes · ${more.price}`
                }
              />
            ) : null}
          </>
        ) : (
          <>
            <PrimaryButton
              busy={pending === 'buy'}
              disabled={!offer || Boolean(pending) || Boolean(waiting)}
              onPress={() => void run('pass')}
              title={
                pending === 'buy'
                  ? 'Opening checkout…'
                  : offer
                    ? `Get the Pass · ${offer.price}`
                    : 'Not available yet'
              }
            />
            {offer ? (
              <Text style={lessonText.small}>
                One payment through {store}. No subscription, nothing to cancel.
              </Text>
            ) : null}
          </>
        )}
        {userId ? (
          <View>
            {state?.canRestore ? (
              <TextButton
                disabled={Boolean(pending)}
                onPress={() => void run('restore')}
                title={pending === 'restore' ? 'Restoring…' : 'Restore purchase'}
              />
            ) : null}
            {waiting || error || state?.storeError ? (
              <TextButton
                disabled={Boolean(pending)}
                onPress={() => void run('load', Boolean(state?.config.enabled))}
                title="Check again"
              />
            ) : null}
          </View>
        ) : null}
        <View style={styles.legal}>
          <TextButton onPress={() => router.push('/legal/terms' as Href)} title="Terms" />
          <TextButton onPress={() => router.push('/legal/privacy' as Href)} title="Privacy" />
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  chipRow: { flexDirection: 'row' },
  close: { position: 'absolute', start: space(1) },
  body: {
    gap: space(4),
    paddingBottom: space(8),
    paddingHorizontal: space(4),
    paddingTop: space(3),
  },
  notice: { ...StyleSheet.flatten(lessonText.lead), color: OnStage.text },
  error: { color: Palette.wrong },
  benefits: { gap: space(2) },
  benefit: { flexDirection: 'row', gap: space(3) },
  benefitText: { color: OnStage.text, flex: 1 },
  legal: { flexDirection: 'row', justifyContent: 'center' },
});
