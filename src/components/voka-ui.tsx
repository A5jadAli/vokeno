import { StatusBar } from 'expo-status-bar';
import type { Href } from 'expo-router';
import { useRouter } from 'expo-router';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type PropsWithChildren,
  type ReactNode,
} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icon';
import {
  FontSize,
  LineHeight,
  OnStage,
  Palette,
  space,
  Stroke,
  VokaFonts,
} from '@/constants/theme';
import { useLanguageSelection } from '@/features/language/selection';
import { BackButton } from './film';
import { focusedInputScrollOffset } from './keyboard-scroll';

export type NavKey = 'today' | 'story' | 'practice' | 'you';

/** Four tabs (§2), each answering one question: what now, where am I going, what can I practise, me. */
const navItems: { icon: IconName; label: string; key: NavKey; href: string }[] = [
  { key: 'today', icon: 'house', label: 'Today', href: '/' },
  { key: 'story', icon: 'film-strip', label: 'Story', href: '/sprint' },
  { key: 'practice', icon: 'target', label: 'Practice', href: '/practice' },
  { key: 'you', icon: 'user-circle', label: 'You', href: '/progress' },
];

/**
 * Scrolls something on the current screen into view: what a tap opens must appear where the
 * learner is looking. 'nearest' brings its bottom into view without pushing its top off;
 * 'top' lines its top up with the top of the screen.
 */
type Reveal = (node: View | null, align?: 'nearest' | 'top') => void;
const RevealContext = createContext<Reveal>(() => undefined);
export const useRevealInScroll = () => useContext(RevealContext);

/** How long an opening card's layout animation takes before it is measured. */
const REVEAL_AFTER_MS = 240;

type AppScreenProps = PropsWithChildren<{
  activeNav?: NavKey;
  /** The credits, a call and a finished day are black; every other screen is the stage. */
  backgroundColor?: string;
  /** Lets a frame run under the status bar; the screen keeps its own top inset. */
  bleed?: boolean;
  footer?: ReactNode;
  keyboardAware?: boolean;
  scroll?: boolean;
  /** When this changes (a new lesson step), the screen starts again at the top. */
  scrollKey?: string | number;
  showNav?: boolean;
}>;

export function AppScreen({
  activeNav,
  backgroundColor = Palette.stage,
  bleed = false,
  children,
  footer,
  keyboardAware = false,
  scroll = true,
  scrollKey,
  showNav = true,
}: AppScreenProps) {
  const scrollRef = useRef<ScrollView>(null);
  const scrollOffset = useRef(0);
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollKey]);
  const reveal = useCallback<Reveal>((node, align = 'nearest') => {
    setTimeout(() => {
      const scrollView = scrollRef.current?.getNativeScrollRef();
      if (!node || !scrollView) return;
      scrollView.measureInWindow((_x, top, _width, height) => {
        node.measureInWindow((_nodeX, nodeTop, _nodeWidth, nodeHeight) => {
          const fromTop = nodeTop - top - space(2);
          const below = nodeTop + nodeHeight - (top + height) + space(4);
          const by = align === 'top' ? fromTop : below > 0 ? Math.min(below, fromTop) : 0;
          if (by !== 0)
            scrollRef.current?.scrollTo({
              y: Math.max(0, scrollOffset.current + by),
              animated: true,
            });
        });
      });
    }, REVEAL_AFTER_MS);
  }, []);
  const revealInput = useCallback(() => {
    if (!keyboardAware || Platform.OS === 'web' || !Keyboard.isVisible()) return;
    const input = TextInput.State.currentlyFocusedInput();
    const scrollView = scrollRef.current;
    if (!input || !scrollView) return;
    // Measure the actual scroll viewport, which excludes the fixed action footer.
    // Android's resize mode alone does not scroll a multiline field into view.
    scrollView.getNativeScrollRef()?.measureInWindow((_x, top, _width, height) => {
      input.measureInWindow((_inputX, inputTop, _inputWidth, inputHeight) => {
        if (TextInput.State.currentlyFocusedInput() !== input || !Keyboard.isVisible()) return;
        const y = focusedInputScrollOffset({
          scrollOffset: scrollOffset.current,
          viewportTop: top,
          viewportHeight: height,
          keyboardTop: Keyboard.metrics()?.screenY ?? Infinity,
          inputTop,
          inputHeight,
        });
        if (y !== undefined) scrollView.scrollTo({ y, animated: true });
      });
    });
  }, [keyboardAware]);
  useEffect(() => {
    if (!keyboardAware) return;
    const subscription = Keyboard.addListener('keyboardDidShow', revealInput);
    return () => subscription.remove();
  }, [keyboardAware, revealInput]);
  const content = scroll ? (
    <ScrollView
      ref={scrollRef}
      automaticallyAdjustKeyboardInsets={!keyboardAware}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      onLayout={revealInput}
      onFocus={revealInput}
      onContentSizeChange={revealInput}
      onScroll={(event) => {
        scrollOffset.current = event.nativeEvent.contentOffset.y;
      }}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      style={styles.scroll}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={styles.fixedContent}>{children}</View>
  );

  const screen = (
    <SafeAreaView
      edges={[
        ...(bleed ? [] : (['top'] as const)),
        ...(showNav ? [] : (['bottom'] as const)),
        'left',
        'right',
      ]}
      style={[styles.screen, { backgroundColor }]}
    >
      <StatusBar style="light" />
      <RevealContext.Provider value={reveal}>{content}</RevealContext.Provider>
      {footer}
      {showNav ? <BottomNav active={activeNav} /> : null}
    </SafeAreaView>
  );
  return keyboardAware ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      enabled={Platform.OS !== 'web'}
    >
      {screen}
    </KeyboardAvoidingView>
  ) : (
    screen
  );
}

export function BottomNav({ active }: { active?: NavKey }) {
  const router = useRouter();
  const track = useLanguageSelection((state) => state.track);
  return (
    <SafeAreaView edges={['bottom']} style={styles.navSafeArea}>
      <View accessibilityRole="tablist" style={styles.navRow}>
        {navItems.map((item) => {
          const selected = item.key === active;
          const color = selected ? OnStage.text : OnStage.textFaint;
          return (
            <Pressable
              accessibilityLabel={item.label}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              aria-selected={selected}
              key={item.key}
              onPress={() => router.navigate(`${item.href}?track=${track}` as Href)}
              style={({ pressed }) => [styles.navButton, pressed && styles.navPressed]}
            >
              <Icon color={color} name={item.icon} weight={selected ? 'fill' : 'regular'} />
              <Text
                numberOfLines={1}
                style={[styles.navLabel, { color }, selected && styles.navLabelSelected]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

/** The bar of a page (back) or a flow (close). */
export function HeaderBack({ variant = 'back' }: { variant?: 'back' | 'close' }) {
  return (
    <View style={styles.backBar}>
      <BackButton variant={variant} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  fixedContent: { flex: 1 },
  navSafeArea: {
    backgroundColor: Palette.black,
    borderTopColor: OnStage.hairline,
    borderTopWidth: Stroke.hairline,
  },
  navRow: { alignItems: 'center', flexDirection: 'row', height: space(16) },
  // The whole cell is the touch target, the bar's full height.
  navButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    flex: 1,
    gap: space(0.5),
    justifyContent: 'center',
  },
  navPressed: { backgroundColor: OnStage.pressed },
  navLabel: {
    fontFamily: VokaFonts.bodySemiBold,
    fontSize: FontSize.caption,
    lineHeight: LineHeight.eyebrow,
  },
  navLabelSelected: { fontFamily: VokaFonts.bodyBold },
  // 4 from the screen edge: the bar undoes its page's own margin.
  backBar: { height: space(14), justifyContent: 'center', marginStart: -space(3) },
});
