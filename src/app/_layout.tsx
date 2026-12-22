import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
// Courier Prime by weight: the package index would also bundle its two unused italics.
import { CourierPrime_400Regular } from '@expo-google-fonts/courier-prime/400Regular';
import { CourierPrime_700Bold } from '@expo-google-fonts/courier-prime/700Bold';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_400Regular_Italic,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { iconFonts } from '@/components/icon';
import { OptionalUpdateBanner } from '@/components/optional-update-banner';
import {
  CloudSyncProvider,
  LearningScopeScreen,
  useLearningScopeReady,
} from '@/components/cloud-sync-provider';
import { Palette, VokaFonts } from '@/constants/theme';
import { useLanguageSelection } from '@/features/language/selection';
import { useReminderSync } from '@/features/habits/use-reminder-sync';
import { usePassSync } from '@/features/pass/use-pass-sync';
import { startUsageTracking } from '@/features/usage/usage';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useReminderSync();
  usePassSync();
  useEffect(startUsageTracking, []);
  const [fontsLoaded, fontError] = useFonts({
    BricolageGrotesque_800ExtraBold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_400Regular_Italic,
    [VokaFonts.displayCondensed]: require('@/assets/fonts/bricolage-condensed/BricolageGrotesqueCondensed-ExtraBold.ttf'),
    CourierPrime_400Regular,
    CourierPrime_700Bold,
    ...iconFonts,
  });

  // The native splash stays up until fonts, saved progress and language are ready (see
  // SplashGate), so launch goes straight from splash to a finished screen with no blank flash.
  useEffect(() => {
    const fallback = setTimeout(() => void SplashScreen.hideAsync(), 6000);
    return () => clearTimeout(fallback);
  }, []);

  if (!fontsLoaded && !fontError) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <CloudSyncProvider>
          <StatusBar style="light" />
          <SplashGate />
          <Stack
            screenOptions={{
              animation: 'ios_from_right',
              contentStyle: { backgroundColor: Palette.stage },
              headerShown: false,
            }}
            screenLayout={({ children, route }) =>
              // Auth must finish sign-in/recovery across session changes. Learning screens reset.
              route.name === 'auth' ? (
                <>{children}</>
              ) : (
                <LearningScopeScreen>{children}</LearningScopeScreen>
              )
            }
          >
            {tabRoutes.map((name) => (
              <Stack.Screen key={name} name={name} options={{ animation: 'fade' }} />
            ))}
            {flowRoutes.map((name) => (
              <Stack.Screen
                key={name}
                name={name}
                options={{ animation: 'slide_from_bottom', gestureDirection: 'vertical' }}
              />
            ))}
            {/* Development only: a production build sends this route to Today. */}
            <Stack.Protected guard={__DEV__}>
              <Stack.Screen name="design-gallery" />
            </Stack.Protected>
          </Stack>
          <OptionalUpdateBanner />
        </CloudSyncProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

// Primary destinations switch with a quick cross-fade; focused flows rise like a sheet.
// One motion per kind of screen. The four tabs fade into each other, like a tab bar. Learning
// activities open from below as a focused screen with a close button. Every other page slides
// in from the right with a back button.
const tabRoutes = ['index', 'sprint', 'practice', 'progress'];
const flowRoutes = [
  'foundation/[id]',
  'review',
  'placement',
  'speaking-mock',
  'activity/[kind]',
  'lesson/[id]',
  'level-check',
  'reading',
  'vocabulary',
  'exam-practice',
];

function SplashGate() {
  const ready = useLearningScopeReady();
  const languageReady = useLanguageSelection((state) => state.hydrated);
  useEffect(() => {
    if (ready && languageReady) void SplashScreen.hideAsync();
  }, [languageReady, ready]);
  return null;
}
