import { Image, type ImageContentPosition, type ImageSource } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, type ReactNode } from 'react';
import { Image as TiledImage, StyleSheet, Text, View } from 'react-native';

import { Line } from '@/components/line';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import {
  FontSize,
  Frame,
  LineHeight,
  Motion,
  OnStage,
  Palette,
  Radius,
  space,
  VokaFonts,
} from '@/constants/theme';
import { useTitleCardText } from '@/constants/title-card';

// Frames carry scenes (§5): the hero on Today, the letterbox in a lesson, the close-up of a
// speaker. A unit without approved art shows a typographic title card where its still would be
// (CR-4), never a stand-in from another unit.

/** The static noise over a frame. Never over text blocks. */
export function Grain() {
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.grain]}>
      <TiledImage
        accessible={false}
        resizeMode="repeat"
        source={require('@/assets/art/grain.png')}
        style={styles.fill}
      />
    </View>
  );
}

/** A still that fills its frame, with the slow push (§8) when `push` is set. */
export function Still({
  source,
  alt,
  push = false,
  position = 'center',
}: {
  source: ImageSource | number;
  /** What the picture shows, for the screen reader; left out, the picture is decoration. */
  alt?: string;
  push?: boolean;
  position?: ImageContentPosition;
}) {
  const reduceMotion = useReducedMotion();
  const moving = push && !reduceMotion;
  const travel = useSharedValue(0);
  useEffect(() => {
    if (!moving) return;
    travel.set(
      withRepeat(
        withTiming(1, { duration: Motion.push, easing: Easing.inOut(Easing.ease) }),
        -1,
        true,
      ),
    );
  }, [moving, travel]);
  const style = useAnimatedStyle(() => ({
    transform: [
      { translateY: moving ? -travel.get() * Motion.pushRise : 0 },
      { scale: moving ? 1.02 + travel.get() * 0.08 : 1 },
    ],
  }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Image
        accessibilityLabel={alt}
        accessible={Boolean(alt)}
        contentFit="cover"
        contentPosition={position}
        source={source}
        style={styles.fill}
        transition={160}
      />
    </Animated.View>
  );
}

/** Title-card text: condensed capitals, six words at most. */
export function TitleCard({
  children,
  size = 'titleCard',
  center = false,
}: {
  children: string;
  size?: 'titleCard' | 'creditsTitle';
  center?: boolean;
}) {
  const text = useTitleCardText(size);
  return (
    <Text accessibilityRole="header" style={[text, styles.titleCard, center && styles.center]}>
      {children}
    </Text>
  );
}

/**
 * Today's frame: a 9:16 still from under the status bar, the shade, and the words at its foot.
 * `dim` is the closing frame of a finished day.
 */
export function HeroFrame({
  source,
  alt,
  height,
  dim = false,
  children,
}: {
  source?: ImageSource | number;
  alt?: string;
  height: number;
  dim?: boolean;
  children: ReactNode;
}) {
  return (
    <View style={[styles.hero, { minHeight: height }]}>
      <View style={[StyleSheet.absoluteFill, dim && styles.dimmed]}>
        {source ? <Still alt={alt} position="top" push={!dim} source={source} /> : null}
        {source ? <Grain /> : null}
      </View>
      <LinearGradient
        colors={Frame.heroShade.colors}
        locations={Frame.heroShade.stops}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.heroCopy}>{children}</View>
    </View>
  );
}

export type SubtitleLine = {
  who?: string;
  line: string;
  /** Read out in place of the line, when the line is only blocks. */
  lineLabel?: string;
  meaning?: string;
};

/** The subtitle on a frame: who speaks, the line on black, its meaning. */
export function Subtitle({ who, line, lineLabel, meaning }: SubtitleLine) {
  return (
    <View style={styles.subtitle}>
      {who ? <Text style={styles.who}>{who}</Text> : null}
      <View style={styles.lineBox}>
        <Line accessibilityLabel={lineLabel} style={styles.line}>
          {line}
        </Line>
      </View>
      {meaning ? <Text style={styles.meaning}>{meaning}</Text> : null}
    </View>
  );
}

/**
 * The 16:9 frame of a lesson, full width. It grows when a large text setting needs more room for
 * the subtitle. Without a still it is a black card with the scene's name.
 */
export function Letterbox({
  source,
  alt,
  timecode,
  title,
  dim = false,
  push = false,
  children,
}: {
  source?: ImageSource | number;
  alt?: string;
  timecode?: string;
  /** Shown as a title card when there is no still. */
  title?: string;
  dim?: boolean;
  push?: boolean;
  children?: ReactNode;
}) {
  return (
    <View style={styles.letterbox}>
      <View style={[StyleSheet.absoluteFill, dim && styles.darkened]}>
        {source ? <Still alt={alt} push={push} source={source} /> : null}
        {source ? <Grain /> : null}
      </View>
      {source && !dim ? (
        <LinearGradient
          colors={Frame.letterboxShade.colors}
          locations={Frame.letterboxShade.stops}
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      {!source && title ? (
        <View style={styles.cardOnly}>
          <TitleCard center size="creditsTitle">
            {title}
          </TitleCard>
        </View>
      ) : null}
      {timecode ? <Text style={styles.timecode}>{timecode}</Text> : null}
      <View style={styles.letterboxFoot}>{children}</View>
    </View>
  );
}

/** A speaker's face, fading into the stage. */
export function CloseUp({
  source,
  alt,
  height = Frame.closeUp,
}: {
  source: ImageSource | number;
  alt: string;
  height?: number;
}) {
  return (
    <View style={[styles.closeUp, { height }]}>
      <Still alt={alt} position={{ left: '50%', top: Frame.faceTop }} source={source} />
      <LinearGradient
        colors={Frame.closeUpFade.colors}
        locations={Frame.closeUpFade.stops}
        pointerEvents="none"
        style={StyleSheet.absoluteFill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { height: '100%', width: '100%' },
  grain: { opacity: Frame.grain },
  titleCard: { color: OnStage.text },
  center: { textAlign: 'center' },
  hero: { backgroundColor: Palette.black, justifyContent: 'flex-end', overflow: 'hidden' },
  dimmed: { opacity: Frame.dimmed },
  heroCopy: { gap: space(2), paddingBottom: space(5), paddingHorizontal: space(5) },
  letterbox: {
    backgroundColor: Palette.black,
    justifyContent: 'flex-end',
    // A minimum rather than a fixed 16:9, so large text can push the frame taller.
    minHeight: Frame.letterbox,
    overflow: 'hidden',
    width: '100%',
  },
  darkened: { opacity: Frame.darkened },
  cardOnly: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space(5),
  },
  letterboxFoot: { paddingBottom: space(2.5), paddingHorizontal: space(3.5), paddingTop: space(8) },
  timecode: {
    color: Frame.subtitleQuiet,
    fontFamily: VokaFonts.script,
    fontSize: FontSize.timecode,
    left: space(2.5),
    position: 'absolute',
    top: space(2),
  },
  subtitle: { alignItems: 'center', gap: space(0.5) },
  who: {
    color: Frame.subtitleQuiet,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.timecode,
    letterSpacing: Frame.whoTracking,
    textTransform: 'uppercase',
  },
  lineBox: {
    backgroundColor: Frame.subtitleBox,
    borderRadius: Radius.xs,
    paddingHorizontal: space(2),
    paddingVertical: space(0.25),
  },
  line: {
    color: OnStage.text,
    fontFamily: VokaFonts.bodyBold,
    fontSize: FontSize.subtitle,
    lineHeight: LineHeight.subtitle,
    textAlign: 'center',
  },
  meaning: {
    backgroundColor: Frame.subtitleBox,
    borderRadius: Radius.xs,
    color: OnStage.text,
    fontFamily: VokaFonts.bodyItalic,
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    paddingHorizontal: space(2),
    textAlign: 'center',
  },
  closeUp: { backgroundColor: Palette.stage, overflow: 'hidden', width: '100%' },
});
