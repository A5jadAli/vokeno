import '@/global.css';

// Every colour in the app is defined in this file; a lint rule rejects colour literals anywhere
// else. Variants at an opacity come from withAlpha, so each keeps its one base colour.

export const Palette = {
  // Film (docs/design/foundation-2.0, §3). The app is always dark: stage behind every screen,
  // script paper for what you read and write, the language's grade for small marks.
  black: '#0B0A0A',
  stage: '#131211',
  surface: '#1E1D1B',
  raised: '#2A2826',
  /** Option borders (decorative) and the disabled button face. */
  edge: '#3A3733',
  /** Text on stage, and the primary button's face. */
  paper: '#FAF8F2',
  /** The primary button's face while pressed (§5). */
  paperPressed: '#E6E3DB',
  dim: '#B8B3AA',
  faint: '#9A958E',
  /** Input borders, empty radios, the switch-off ring. */
  field: '#86817B',
  script: '#F3EFE4',
  scriptInk: '#1C1A18',
  scriptGrey: '#5F5B58',
  /** Right answers, always with ✓. */
  right: '#6FCF8E',
  /** Wrong answers, always with ✗. */
  wrong: '#FF8A93',
  /** "Almost": the same grey as field, kept apart so one can change without the other. */
  near: '#86817B',
  /** The end-call button only. */
  end: '#B42335',
  /** You speaking only (§3): the record light, the live voice line and "and you" in the credits. */
  lime: '#D8FF4F',
  white: '#FFFFFF',
} as const;

/** A colour at an opacity. Only for this file: screens use the named roles below. */
function withAlpha(hex: string, alpha: number) {
  const value = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
}

/**
 * Each language is a grade, the colour of its light (§3): grade on dark, gradeDeep on paper, and
 * a 12% wash under a selected option. For small marks, selection and progress; never a button
 * face, never body text. Arabic's grade is ready for when the language comes.
 */
const grade = (light: string, deep: string) =>
  ({
    grade: light,
    gradeDeep: deep,
    wash: withAlpha(light, 0.12),
    /** The level pill's face (§5). */
    pill: withAlpha(light, 0.18),
  }) as const;

export const Grade = {
  ES: grade('#9C8CF5', '#5B45D6'),
  EN: grade('#F08A5D', '#B5471A'),
  DE: grade('#F2B705', '#8A6500'),
  JA: grade('#F391B4', '#A62F5C'),
  AR: grade('#4FC1CF', '#0C6F7E'),
} as const;

/** Colours on the stage, by role (§3). */
export const OnStage = {
  text: Palette.paper,
  textSecondary: Palette.dim,
  textFaint: Palette.faint,
  /** The logline over a frame's shade. */
  textOverFrame: withAlpha(Palette.paper, 0.86),
  hairline: withAlpha(Palette.paper, 0.08),
  /** Laid over a pressed part's face (§5 Pressed). The same value as hairline, a separate role. */
  pressed: withAlpha(Palette.paper, 0.08),
  /** The secondary button's inset border. */
  secondaryBorder: withAlpha(Palette.paper, 0.32),
  /** The scrubber's track. */
  track: withAlpha(Palette.paper, 0.16),
  /** Behind an open sheet: black 60% (§5 Sheet). */
  scrim: withAlpha(Palette.black, 0.6),
  rightWash: withAlpha(Palette.right, 0.12),
  wrongWash: withAlpha(Palette.wrong, 0.1),
  /** Paper at 8% over stage, given opaque by the spec. */
  nearWash: '#252423',
} as const;

/** Colours on script paper, by role (§3, §5 Field). On paper the grade is gradeDeep. */
export const Paper = {
  face: Palette.script,
  fieldFace: Palette.white,
  text: Palette.scriptInk,
  textSecondary: Palette.scriptGrey,
  /** Verdicts on paper, dark enough to read there (5.9 and 5.7 on script). */
  right: '#17683A',
  wrong: '#B42335',
  /** The dashed rule under the line to say. */
  rule: '#8A857E',
  hairline: withAlpha(Palette.scriptInk, 0.12),
} as const;

// Plus Jakarta Sans for everything; Bricolage Grotesque for the wordmark and screen titles.
// Film (§4) adds the condensed Bricolage for title cards, an italic for meanings, and Courier
// Prime for scripts.
export const VokaFonts = {
  displayExtraBold: 'BricolageGrotesque_800ExtraBold',
  /** Title cards: wdth 75, wght 800, opsz 44 (scripts/fonts/make-bricolage-condensed.sh). */
  displayCondensed: 'BricolageGrotesqueCondensed_800ExtraBold',
  body: 'PlusJakartaSans_400Regular',
  bodyMedium: 'PlusJakartaSans_500Medium',
  bodySemiBold: 'PlusJakartaSans_600SemiBold',
  bodyBold: 'PlusJakartaSans_700Bold',
  /** The English meaning under a line. */
  bodyItalic: 'PlusJakartaSans_400Regular_Italic',
  script: 'CourierPrime_400Regular',
  /** Sluglines on script pages. */
  scriptBold: 'CourierPrime_700Bold',
} as const;

/**
 * Text sizes, far enough apart to read as different. Text still scales with the phone's
 * font-size setting. Film roles (§4): caption, label and body as named; heading is the body
 * heading; title is the step heading and a new line; display is the screen title.
 */
export const FontSize = {
  caption: 12,
  label: 14,
  body: 16,
  heading: 18,
  title: 24,
  display: 32,
  /** Uppercase, condensed Bricolage: Today's scene title, Plus, welcome. */
  titleCard: 44,
  creditsTitle: 36,
  /** A line in the language shown as a subtitle. */
  subtitle: 18,
  /** The names in the credits. */
  castName: 22,
  /** Bold uppercase, tracked: scene number, step name, section labels. */
  eyebrow: 12,
  /** Timecodes and the speaker's name on a subtitle. */
  timecode: 11,
} as const;

/** One line height per text size, so text keeps the same rhythm everywhere. */
export const LineHeight = {
  caption: 18,
  label: 20,
  body: 24,
  heading: 24,
  title: 30,
  display: 38,
  /** Tighter than the size, so title cards pad their text with TitleCardInset (title-card.ts). */
  titleCard: 42,
  creditsTitle: 35,
  subtitle: 26,
  castName: 28,
  eyebrow: 16,
  /** A row's title, 16 / 22 (§5 Row). */
  rowTitle: 22,
} as const;

/** Letter spacing in dp, since React Native takes no em: the spec's em times the size (§4). */
export const Tracking = {
  /** +0.14em at 12. */
  eyebrow: 1.68,
  /** −0.01em at 44. */
  titleCard: -0.44,
  /** −0.01em at 36. */
  creditsTitle: -0.36,
  /** −0.02em at 32. */
  display: -0.64,
  /** −0.01em at 24. */
  title: -0.24,
} as const;

/**
 * Room for accents on title cards, in em. Their line heights sit below the font size, so on
 * Android an accented capital on the first line (Á, É, Ä) reaches about 0.052em above the text
 * view and is cut, and Q's tail reaches 0.005em below the last line. 0.07em above (3.08 dp at
 * 44) leaves about 0.8 dp over the acute accent, around two pixels (§4, spec 2.0.5). The padding is
 * room for that ink, not spacing; useTitleCardText in title-card.ts applies it.
 */
export const TitleCardInset = {
  top: 0.07,
  bottom: 0.01,
} as const;

/** Border widths (§5): hairlines between rows, control borders and rings, focus and radio rings. */
export const Stroke = {
  hairline: 1,
  control: 1.5,
  ring: 2,
  /** The selected radio: a 6 px grade ring around an 8 px centre (§3, §5). */
  radioSelected: 6,
} as const;

/**
 * Pressing a part (§5 Pressed): it scales to 0.98, in 80 ms and out 140 ms, under a paper 8%
 * overlay. With reduce motion, the overlay only.
 */
export const Press = {
  scale: 0.98,
  inMs: 80,
  outMs: 140,
} as const;

/** Shadows, as boxShadow strings. The sheet's (§5, mock .sheet): 0 −12 40 at black 50%. */
export const Shadow = {
  sheet: `0 -12px 40px ${withAlpha(Palette.black, 0.5)}`,
  /** Under a paper page: 0 10 30 at black 45%. */
  paper: `0 10px 30px ${withAlpha(Palette.black, 0.45)}`,
  /** The record light's glow: 18 at lime 55%. */
  record: `0 0 18px ${withAlpha(Palette.lime, 0.55)}`,
} as const;

/** Frames (§5): shades, sizes and the subtitle's looks. */
export const Frame = {
  /** Black 60% at the top, clear from 16% to 42%, 90% at 68%, solid at the foot. */
  heroShade: {
    colors: [
      withAlpha(Palette.black, 0.6),
      withAlpha(Palette.black, 0),
      withAlpha(Palette.black, 0),
      withAlpha(Palette.black, 0.9),
      Palette.black,
    ],
    stops: [0, 0.16, 0.42, 0.72, 1],
  },
  closeUpFade: {
    colors: [
      withAlpha(Palette.stage, 0.5),
      withAlpha(Palette.stage, 0),
      withAlpha(Palette.stage, 0),
      Palette.stage,
    ],
    stops: [0, 0.22, 0.7, 1],
  },
  /** Under the timecode and the title or subtitle of a letterbox. */
  letterboxShade: {
    colors: [
      withAlpha(Palette.black, 0.55),
      withAlpha(Palette.black, 0),
      withAlpha(Palette.black, 0),
      withAlpha(Palette.black, 0.75),
    ],
    stops: [0, 0.24, 0.45, 1],
  },
  /** The language and streak chips over a frame: black 55% with a paper 14% line. */
  chip: withAlpha(Palette.black, 0.55),
  chipLine: withAlpha(Palette.paper, 0.14),
  grain: 0.1,
  /** A scene further on in the list. */
  ahead: 0.6,
  /** The finished day's frame. */
  dimmed: 0.45,
  /** A frame behind something to do. */
  darkened: 0.5,
  /** 16:9 at 360 wide. */
  letterbox: 202,
  closeUp: 280,
  /** Beside a question or a script, so the answers stay in view. */
  closeUpSmall: 236,
  /** Where a portrait is cut, so eyes and mouth stay in the frame. */
  faceTop: '26%',
  subtitleBox: withAlpha(Palette.black, 0.72),
  subtitleQuiet: withAlpha(Palette.paper, 0.8),
  whoTracking: 1.54,
} as const;

/**
 * Motion (§8) in ms and dp. The result sheet rises from its own height plus 24 as it fades in,
 * 220 ms ease-out, and leaves the same way in 150 ms ease-in; never a spring. A wrong pick shakes
 * once: 6 out, 6 the other way, back, over 50, 100 and 50 ms. A draggable sheet opens on today's
 * spring, follows the finger (0.15 as far past the top), closes past 25% of its height or on a
 * flick, and otherwise springs back; a close with no flick takes 220 ms.
 */
export const Motion = {
  /** The hero's slow push: 18 s each way, up 8. */
  push: 18_000,
  pushRise: 8,
  /** Credits roll up once from 40 below. */
  credits: 1600,
  creditsRise: 40,
  resultIn: 220,
  resultOut: 150,
  resultRise: 24,
  shake: 6,
  shakeSteps: [50, 100, 50],
  sheetSpring: { damping: 26, stiffness: 260, mass: 0.9 },
  sheetClose: 220,
  sheetCloseShare: 0.25,
  sheetFlick: 900,
  sheetRubberBand: 0.15,
} as const;

/** Phosphor icon sizes (§5): 24 by default, 20 in buttons, 16 in chips. */
export const IconSize = {
  default: 24,
  button: 20,
  chip: 16,
} as const;

/**
 * Corner radii, the same in Film (§5): xs paper, status chip and level pill; sm chips and wide
 * thumbs; md options, fields and thumbs; lg rows and groups; xl sheets; pill buttons.
 */
export const Radius = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Spacing on a 4-point grid: space(4) is 16. Halves (space(0.5)) are for hairline gaps. */
export const space = (steps: number) => steps * 4;
