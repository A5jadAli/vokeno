# Design system

Vokeno follows **Design Foundation 2.0 · Film**: [`docs/design/foundation-2.0/index.html`](design/foundation-2.0/index.html), a frozen copy of the [live spec](https://claude.ai/artifact/J5v9n6FvqcM5cqFJo2rYFw). The spec holds every screen (S1–S44), token, size and timing; this file holds the rules in short, the behaviour the spec does not describe, and the build status. Section numbers (§) are the spec's. Where this file and the spec disagree, the spec wins and the owner is told.

**All code follows Film.** The 1.1 tokens (`Palette.cream`, `ink`, `trackColors`, `OnDark`, `Feedback` and the rest) are gone from `src/constants/theme.ts`.

## Rules

- **Tokens only** (§13). Every value is a token in `src/constants/theme.ts`; a lint rule rejects colour literals, and literal font sizes, line heights, corner radii and spacing, anywhere else in `src/`. A token that is not in the spec does not exist.
- **Always dark** (§3, §11). The stage is every screen's background; script paper carries what you read, write or hold; frames carry scenes. The app ignores the phone's light setting: light status bar everywhere.
- **One main action** (§1, §5). One paper button per screen, full width at the bottom. Everything else is a row, a text button or one tap away.
- **The language is the grade** (§3). Its colour marks eyebrows, selection, progress, the language dot, level pills and the credits' quote marks; on paper, gradeDeep. Never a button face, never body text.
- **Lime is you speaking** (§3): the record light, the live voice line and "and you" in the credits. Nothing else.
- **Never colour alone** (§3, §11). Right carries ✓ and wrong carries ✗, each in its own colour; a selected option also gets a filled radio.
- **Speaking is the voice mark** (kept from 1.1; S2, S5, S28). Wherever an icon means talking, it is the still voice mark (`SpeakGlyph`), never a generic microphone or an "AI" sparkle.
- **Type** (§4): three faces, each with one job. Sentence case except title cards and eyebrows. Text scales with the phone's setting and never shrinks to fit (no `adjustsFontSizeToFit`); buttons and title cards wrap.
- **Parts** (§5): one part per job, with the sizes given there. Spacing is `space(n)` = n × 4; side margin 16.
- **Say less** (§10). Word budgets: lesson step, result and credits 15; Today above the fold 30; tab screens 40. Small print goes behind ⓘ or "More". Film words only where they are plain.
- **Motion** (§8). Reanimated only, never React Native's `Animated`. Keep Reanimated's `ReduceMotion.System` default. The one exception is a reduce-motion form chosen with `useReducedMotion()` (a fade or a plain move that replaces the motion), which passes `ReduceMotion.Never` so it plays. No decorative motion, no pretend signals: the call header names the call ("Call with Ana"), never claims to be live.
- **Access** (§11): WCAG AA, labels on every frame and control, text to 200%, right-to-left rules.
- **Art** (§9): cut paper under stage light; a person checks every picture before use.
- **No statement cards** (kept from 1.1). Every row on a screen does something; promises live in the privacy policy.

## Checking a screen against its mock (§13)

- `npm run qa:web:serve` serves the production web export on port 4173; `npm run qa:web:serve:dev` serves a development export on port 4174.
- `node scripts/design-compare.mjs S1 "/?track=ES" --out artifacts/redesign/m7` saves `mock-S1.png`, `app-S1.png`, `side-S1.png` and `overlay-S1.png` (the app at 50% over the mock). Both shots are 360 × 732 dp at 2x, the mock without its 28 dp status bar. Add `--base http://127.0.0.1:4174` for development-only routes.
- `/design-gallery` shows every token, and every part from M3. It runs in development only; the production export sends it to Today.

## Simpler than the spec (owner, 22 December 2026)

One picture, one sentence and one main button per screen; everything else is behind a tap. Where the spec's mocks show more, this list wins.

- **Practice (S5):** three wide pictures, Talk, Review and Story. Every other tool sits behind "More practice".
- **Live call:** the coach's face fills the top half. The rude coach has two pictures, waiting and shouting, and the second shows only while the coach is really speaking (`coach-face.tsx`, `moodsFor` in `pictures.ts`). The kind coach is Frau Schulz.
- **Lesson opening (S7):** the title on the frame is the only heading: no timecode, no step name, no second title.
- **Writing (S25):** corrections first, then the next step. The ratings are behind a tap. The fixed "Quick checks" show only when AI feedback cannot be reached.
- **Story:** a complete level has no note under its bar. Levels to come share one "Coming soon" line.
- **You:** each weekday has one letter, under its circle, and the language is named only in its picker.

## Behaviour that stays

- **The voice line** (`components/voice-line.tsx`). Its height is only ever a real level: the microphone's `media-source` level or the coach's `inbound-rtp` level from the call's own WebRTC stats, polled ten times a second and smoothed on the UI thread. Never a made-up waveform. It is flat in silence (room hiss below half the speech threshold stays flat), lime from the coach's first word to the end of the call, and the still mark in `Dark.lineRest` before and after. The status text ("Your turn…", "Coach is speaking…") stays under it, because one line cannot say whose voice it is. Updates under a 0.03 change are skipped, so silence costs no frames. With reduce motion it stands still: raised while someone speaks (held through 0.6 s pauses), flat otherwise.
  - **Silent microphone.** If an open microphone has picked up nothing at all in a call and reports exact silence for 8 seconds, the call says "We can't hear your microphone" with what to check. Once it has heard anything, silence is a quiet room: some phones' noise suppression reports exact zero then (vivo V2061). A phone that reports no level never sees the warning.
  - **Drawing.** About 60 round-ended pieces of the app icon's curve, placed only with transforms, because 1.11.0 has no SVG renderer. The 1.12.0 store build redraws it as one path with `react-native-svg` (§12, phase 4).
- **The answer chime** (`features/feedback/sounds.ts`). 180 ms, loaded before the first answer and played with the haptic through `answeredRight()`, at media volume like the lesson audio. Silent while a lesson voice plays and when Settings → Answer sounds is off; it plays once (it pauses before rewinding; a loop shipped and was fixed on 24 October 2026). It does not call `setAudioModeAsync` to follow silent or vibrate: on Android that also forces the speakerphone, which would move later calls to the loudspeaker, and it delayed the chime. Following the ringer needs a native check in the 1.12.0 build. Matching pairs, sign-in and self-graded review keep the haptic only.
- **Course levels and checkpoints** (`journey/course.ts`, `journey/checkpoints.ts`).
  - Levels are sections in each language's own range (`levelRange`: German and Spanish A1 to B2; English A1 to C1 from the 27 October beginner pilot), built by `courseLevels` and used by both Course and Progress, so they always agree. Each has its name (A1 Everyday basics, A2 Getting by, B1 Independent, B2 Confident, C1 Advanced) and one count from `levelProgress`: units when the level has units, lessons otherwise. Done includes covered, covered is said, and the bar counts the same thing.
  - The level you are in opens around "you are here" (one group before, two after, plus the next checkpoint) with "Show all"; others stay closed. Progress says "Working towards A1" until a level is reached. Each open level carries its honest note; unfinished levels are starter sets; a level with nothing built says "Coming later" and claims no starter set. A level is "reached" only by the rule in the Spanish A1 plan's "Checkpoint pass mark".
  - Checkpoints are milestones, never padlocks: passed shows the date and score ("Passed 24 Oct · 10 of 11 right first time"), otherwise "Not passed yet" with the score. Opening a unit past one not yet taken (and not before the learner's own start point) shows one sheet, once per checkpoint, with two equal buttons ("Take Checkpoint 1", "Start anyway"). A passed checkpoint covers the lessons before it ("Covered").
  - English shows A1 and A2 honestly: the three-unit A1 pilot is an A1 starter and the older lessons keep their level. A beginner who finishes the pilot gets review and completed-unit calls, not an automatic jump to A2. Practice prefers the current level and never fills an empty beginner pool with harder material (`journey/practice.ts`).
- **Answers and the result sheet.** A right pick gains its ✓ with the chime and haptic. A wrong pick shakes once (6 px, 200 ms), stays marked ✗ and closed, and the other options stay open, so trying again is one tap with no "Try again". A wrong pick that is a taught phrase says what it means (`wrongChoiceMessage`). The result sheet is fixed to the bottom over the action, rises from just below its spot in 220 ms ease-out and leaves in 150 ms, never a spring (a spring from the bottom overshot to mid-screen). Badge, verdict and reason arrive with it. Right-answer titles vary without "!" (`praise`: Right, Nice, That's it, Exactly, Spot on); wrong ones stay neutral. What a right answer reveals ("You heard …") goes in the sheet so the screen stays still. The keyboard is always closed under the sheet: typing again clears the last verdict, a form check closes the keyboard, and "Show one possible answer" is a note under the field, not a sheet.
- **Where things appear.** Every new lesson step starts at the top (`AppScreen scrollKey`); a card or level that opens scrolls into view (`useRevealInScroll`); the streak chip lands on Progress's streak. A list that grows (all conversations) is a "See all" row with a right chevron that opens its own screen; a down chevron only ever opens in place.
- **Touch targets** are at least 48 × 48 dp, and the whole tab cell is the target (`alignSelf: 'stretch'`), not just its pill.

## Replaced by Film

These 1.1 rules still describe parts of today's code. Do not follow them in new code.

- **Cream screens; cream on dark screens** → the dark stage, with script paper for reading (§3).
- **Ink acts: ink buttons with cream text** → paper buttons with black text (§5, Primary button).
- **Selection is ink** → the grade border, a 12% grade wash and a filled radio (§3, Selection; §5, Option).
- **Lime only on ink, for voice** → lime is you speaking (§3).
- **Language colours: three shades of one hue** (`tint`, `accent`, `deep` in `trackColors`) → grade on dark and gradeDeep on paper (§3).
- **Right, wrong, nearly right** (`Feedback`) → right, wrong and near, the neutral "Almost" (§3).
- **Opacity named by role** (`Palette.line`, `OnDark.*`) → the Film roles `OnStage` and `Paper`, and `Grade` per language (§3).
- **Type sizes, and Bricolage for screen titles only** → the type table (§4).
- **Radii** stay: sm 8, md 12, lg 16, xl 24 and pill are Film's (§5), plus xs 6 for paper.
- **One control per job** (`Segmented`, `LanguageSwitch` chips, the header's picker, radio cards) → the parts of §5 and the language sheet (S42).
- **Icon tiles in the language tint or grey** → row thumbs: a still, a face or an icon tile (§5, Row).
- **MaterialCommunityIcons and Ionicons; the radio mark on cream** → Phosphor (§5, Icons) and the option radio (§5, Option).
- **Progress bars with a round cap** → the scrubber (§5).
- **The streak in ink with an Ionicons flame** → the streak chip and the week strip (§5).
- **Switches show their state in the knob (cream on, grey off)** → the Film switch, still shown by the knob (§5, Switch).
- **Dark mode as a later step** → dark is the only mode (§11, §14).

## Status

M4 to M31 were built together on 22 December 2026 on branch `german-a1-speak`, for the German A1 release. "Built" means it passes the unit and browser tests and was compared with its mock by the session that built it. The owner has not approved it yet.

| Module | What                                                                                                                       | Status         |
| ------ | -------------------------------------------------------------------------------------------------------------------------- | -------------- |
| M0     | Set-up: compare script, gallery, this file, AGENTS.md                                                                      | Approved 6 Nov |
| M1     | Tokens (§3)                                                                                                                | Approved 7 Nov |
| M2     | Fonts and icons (§4, §5)                                                                                                   | Approved 7 Nov |
| M3     | Basic parts (§5)                                                                                                           | Approved 8 Nov |
| M4     | Sheets, result sheet, wrong-answer shake (§5, §8)                                                                          | Built 22 Dec   |
| M5     | Film parts (§5)                                                                                                            | Built 22 Dec   |
| M6     | Navigation: tab bar, Story, You, top bar (§2); back and close replaces `HeaderBack` (40 × 40) with the 48 × 48 target (§5) | Built 22 Dec   |
| M7     | Today S1–S3                                                                                                                | Built 22 Dec   |
| M8     | Story S4                                                                                                                   | Built 22 Dec   |
| M9     | Practice S5                                                                                                                | Built 22 Dec   |
| M10    | You S6                                                                                                                     | Built 22 Dec   |
| M11    | Scene and New lines S7–S8                                                                                                  | Built 22 Dec   |
| M12    | How it works S9                                                                                                            | Built 22 Dec   |
| M13    | Choose and results S10–S12                                                                                                 | Built 22 Dec   |
| M14    | Build S13                                                                                                                  | Built 22 Dec   |
| M15    | Type and form S14–S15                                                                                                      | Built 22 Dec   |
| M16    | Match S16                                                                                                                  | Built 22 Dec   |
| M17    | Your line S17                                                                                                              | Built 22 Dec   |
| M18    | Credits S18, plus classic lessons                                                                                          | Built 22 Dec   |
| Gate   | Five learners use the test build (owner)                                                                                   |                |
| M19    | Call S19–S20                                                                                                               | Built 22 Dec   |
| M20    | Lists S21                                                                                                                  | Built 22 Dec   |
| M21    | Review S22                                                                                                                 | Built 22 Dec   |
| M22    | Listening S23                                                                                                              | Built 22 Dec   |
| M23    | Reading S24 (English, not open yet: tokens only, layout still 1.1)                                                         | Built 22 Dec   |
| M24    | Writing S25                                                                                                                | Built 22 Dec   |
| M25    | Vocabulary S26                                                                                                             | Built 22 Dec   |
| M26    | Speaking mock, level check, result and placement S27–S30                                                                   | Built 22 Dec   |
| M27    | First run S31–S33                                                                                                          | Built 22 Dec   |
| M28    | Goal date and sign-in S34–S36                                                                                              | Built 22 Dec   |
| M29    | The Pass, Settings, legal and coach memory S37–S40                                                                         | Built 22 Dec   |
| M30    | States and sheets S41–S44                                                                                                  | Built 22 Dec   |
| M31    | Remove old tokens and styles left unused                                                                                   | Built 22 Dec   |

Before Film (23–24 October 2026): tokens and the lint rule, colour roles and type, the live voice line and answer chime, and course levels. "One face" (one Spanish character in calls, judged on day-7 retention) stays on the roadmap.

## Pictures

`src/features/art/pictures.ts` lists every picture with its alt text; `src/features/art/german-a1.ts` holds each scene's place and logline. German A1 has a poster and a still for each of its 27 scenes, one poster for the checkpoints, a still for each of the 26 story episodes and ten faces, as WebP in `assets/art/de/`. They were generated on 22 December 2026 (xAI `grok-imagine-image-2.0`; eleven story stills with OpenAI `gpt-image-2.6-flare`), each checked by eye for faces, hands and stray text.

- The learner is never in a story still: it is seen through their eyes.
- A question shows a face only when it names that person (`castIn`).
- A scene without a checked picture shows its title card, never another scene's picture.

## What is open

`src/features/launch/open.ts` decides what learners can start. Today that is German A1 and Japanese A1; everything else says "Coming soon". `EXPO_PUBLIC_VOKA_ALL_COURSES=1` opens everything for tests. Metro caches that value, so the browser suite builds with its own cache folder; never set it in a shell you publish from.
