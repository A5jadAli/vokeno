# Handover

22 December 2026. For whoever continues Vokeno: the owner, or a coding model in Claude Code or Codex. Read `AGENTS.md` first; this file says where things stand and what comes next. Update it when you finish something that changes either.

## Where the courses stand

No level is claimed: every one is a starter set until it passes the gates in `docs/curriculum-standards-audit.md`.

| Course      | Built                                                                                                                                                                                                                                                      | Next                                                                                                                                                                                                                                                                                                                                                                      |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| German A1   | 27 units, 4 checkpoints, a practice exam in two papers and a 26-episode spoken story (`docs/german-a1-review.md`, 22 December); all units meet the content standard; older A2 and B1 short lessons                                                         | Panel or native review of Units 2–27 (written by hand); unit calls for Units 2–27                                                                                                                                                                                                                                                                                         |
| Japanese A1 | 24 units of four sessions, 4 checkpoints, a practice test in two sessions, an 8-episode spoken story and six unit calls (`docs/japanese-a1-curriculum-plan.md`). All voices recorded and checked by sound. On main since 23 December, not open to learners | The database change, `realtime-session` and `speech-check` went live on 23 December. Next: a test of the Japanese live coach, a native reader if possible (Claude reviewed every line at native level on 23 December; the lessons, sound, typing and story work in the app on a phone), reviews by Gemini and Grok once their keys work; then open it in `launch/open.ts` |
| Spanish A1  | Units 1–7 and Checkpoint 1; Units 6 and 7 meet the standard (Unit 7 written by the harness); older starter and A2 lessons                                                                                                                                  | Units 8–25 and Checkpoints 2–6, each with its unit call                                                                                                                                                                                                                                                                                                                   |
| English     | Starts at A2, for people who know basic English. Three A1 units as a warm-up; 20 older A2–B2 short lessons                                                                                                                                                 | A2 units (London setting, `docs/english-curriculum-plan.md`)                                                                                                                                                                                                                                                                                                              |

Unit calls (a three-minute call with the unit's character) exist for Spanish Units 1–6 and the English warm-up. A new call reaches learners only after the owner deploys `realtime-session`.

## Three streams of work

### 1. Lessons: the content harness

All new and repaired units come from one command, run in the main folder:

```sh
npm run content:auto            # works through the queue until it is empty or stopped
npm run content:auto -- --status
```

`docs/content-pipeline.md` is the runbook; `docs/content-backlog.md` is the queue. The harness gives an author model one small task per stage, checks every stage with commands, has three models from three other companies review the unit and vote on what is still wrong, transcribes every recorded clip blind, runs the full browser suite and merges into the local main branch. It learns from its own defects in `docs/content-lessons.md`. It never pushes, publishes or deploys.

Do not write or repair units by hand (Japanese A1 was the owner's one exception), and never weaken a gate to get one through. When a job is blocked, `--status` gives the reason. Fix the unit or the pipeline, then run `npm run content:auto -- --job <unit-id>`, which resumes where it stopped.

Two authors are proven: Claude Code (the default, on the owner's plan) and Codex (`CONTENT_AGENT=codex npm run content:auto`, paid per use). The gates, not the author, decide what reaches main, so either can run it. What has been proven, and what not, is in "Proof so far" at the end of this file.

### 2. Design: the Film redesign

The app is restyled to Design Foundation 2.0, "Film" (`docs/design-system.md`, and the frozen spec in `docs/design/foundation-2.0/`). On 22 December the owner asked for the whole of it at once, for German A1: `german-a1-speak` contains `design-film` up to M4 and then every remaining screen, with pictures. It replaces the module-by-module plan below, which is kept for its history. The owner has not approved the screens yet, and the five-learner test is still open.

**Only German A1 is open** (`src/features/launch/open.ts`). Spanish, English and German from A2 say "Coming soon". Their content and saved progress are untouched. The owner chose this on 22 December, knowing the app has no users yet.

- **Module worktrees removed (22 December):** the `../voka-design-film*` and `../voka-m4-*` folders are gone; `german-a1-speak` replaces that work. Their code is still on the `design-film*` branches, and their screenshots, handoffs and check tools are in `artifacts/redesign-archive.tgz` in the main folder (ignored by git).
- **Content the Film screens need:** Today (M7) and Story (M8) show a logline, a place and art for each unit. When those modules land, add the logline and place to the content standard and the author's guide, so the harness writes them for every unit. Art stays a person's check (spec §9); a unit without approved art shows its title card (change request CR-4).
- **The gate:** five learners use the test build after M18, before anything reaches the preview channel.

### 3. App work

In this order:

1. **After 1.12.0** (the Film design, the Expo patches and the clean audit are in it): `react-native-svg` (the voice line as one path), `expo-video`, the ringer check for the answer chime, and the black navigation bar. Each needs a new build.
2. **The Take** (`docs/the-take.md`), the proposed main selling point. Your recorded voice plays your part in the unit's scene, checked by what a listener understood, and your first take is kept beside your latest. The word matcher is built and tested (`src/features/take/heard.ts`). Part 1 (record and play, no server) comes next; part 2 needs a function deploy.
3. **Learning engine:**
   - a daily review that grows with what is due (German takes up to 20 cards; Spanish and English still 8);
   - grammar from rule steps in review;
   - digit answers that accept a unit word ("68 pesos");
   - spoken or model-marked answers for open orders.
4. **Mock exams:** decide how a full Goethe or DELE mock runs in the app, then queue the mocks.

## Waiting on the owner

- **Release and deploy:** publish the content to the preview channel (an OTA is a release), and deploy `realtime-session` for new unit calls.
- **Studyssey website:** its Vokeno section reads the latest GitHub release and switches to the dark app, 27 scenes and the real download size by itself once a release newer than 1.11.0 is out (`web/src/lib/vokeno-release.ts` there).
- **German A1 in Film:** on main since 22 December and in the 1.12.0 build. The simpler screens of 22 December are listed in `docs/design-system.md`. `speech-check` has been live since 22 December and is on in the owner's test app only; to let the app listen to learners in the story, set `EXPO_PUBLIC_VOKA_SPEECH_CHECK=1` for the build. `gpt-transcribe` cost $0.0045 a minute on 22 December, and the privacy policy must say that recordings are sent for transcription and not stored. Each line is at most 12 seconds; the limits are 30 lines a day for a guest and 100 for an account.
- **AI models, two dates:** OpenAI shuts down `gpt-4o-mini-tts` on **6 January 2027** and `gpt-4o-mini` on **14 January 2027** ([deprecations](https://developers.openai.com/api/docs/deprecations)).
  - `realtime-session` and `writing-feedback` were deployed on 22 December and checked from the owner's phone. They use `gpt-6-luna` first for writing feedback, level estimates and call reviews, and nothing live depends on `gpt-4o-mini` in them any more. No old model setting is stored on the server.
  - After 6 January `lesson-audio` cannot record new clips until it moves to another voice model. German A1 is fully recorded, so this stops only new or repaired units, including the content harness. The named replacement, `gpt-realtime-2.1-mini`, does not run on the speech endpoint, may not say a text word for word and has no `nova` or `onyx` (in Japanese: Yuki, the shop staff and Taisho; others in German and English). So corrections from a native reader of Japanese are best recorded before that date.
- **The German A1 Pass:** built and switched off (`docs/pass.md` has the steps, in order: store products, RevenueCat, secrets, deploy, database rows, then a build with the switch on). Nobody has bought anything yet, not even a test purchase.
- **The rude coach:** the default for German live calls since 22 December, at the owner's request (`supabase/functions/_shared/coach-tone.ts`, voice `sage`); learners can choose Kind on the call screen or in Settings. It has its own short instructions, because rude lines added to the polite ones came out as a polite machine being rude. It is live: `realtime-session` was deployed on 22 December and answered a call from the owner's phone. In 13 test calls with this version it corrected “Mir geht gut” or refused it as an answer every time; the polite mix let it pass in half. No real learner has met it yet.
- **Loudness copies:** from your own terminal in the main folder, run `npx tsx --tsconfig tsconfig.json scripts/normalize-lesson-audio.ts --redo 06bvi6b1gsax55 09pbjjy1gcjv48` and type `yes` when it asks. It replaces the copies of German Unit 1's two re-recorded clips ("Danke, gleichfalls!", "Auch gut. Ich muss los. Tschüss!") and makes copies for every new clip: about 3,600, German A1 and Japanese A1 (the run of 23 December had the older lesson list and covered 110 older clips). Run `git pull` first, because the list comes from the folder. After later units, run it again without `--redo`. Until then new clips play at their original level, and the two re-recorded ones still play the old take.
- **Unattended sign-in:** a normal Claude Code sign-in ends after some weeks. Run `claude setup-token`, sign in in the browser, paste the code it shows back into the terminal, and copy the token the terminal then prints (it starts with `sk-ant-oat01-`). Put that in `.claude/settings.local.json` as `CLAUDE_CODE_OAUTH_TOKEN`. The browser's code (with a `#` in it) is not the token: an invalid token overrides your working sign-in and stops the harness.
- **Fallback author:** set on 20 November: `CONTENT_AGENT_FALLBACK=codex` in `.claude/settings.local.json`, so Codex takes a stage when the Claude plan is over its limit. Codex is paid per use (a few dollars a unit); delete the line to stop it.
- **Native ear, optional:** units are no longer held for a native teacher; a native speaker reading one unit in five from `docs/content-review/` covers what the machines miss.
- **The redesign gate:** five learners for the redesign test build.

## Rules that have proved themselves

- **One job per worktree:** every job gets its own branch and worktree, with its own `node_modules` copied as hard links (`cp -al`), never a link to the main folder's. With a link, builds silently mixed another worktree's screens.
- **Shared main folder:** other sessions edit it at the same time. Stage only your own changes and check the commit on a clean checkout.
- **Port 4173:** the browser suite uses it. Wait for it, never stop another session's server.
- **Evidence before "done":** re-run the checks yourself; never trust a report, including a model's.
- **Validate:** `npm run validate` passes again since 1.12.0, and CI runs it with the browser tests and the audit.

## Proof so far

- **15 November, the old manual pipeline:** a headless Claude session repaired Spanish Unit 6 cold. Three review rounds found real answer-key defects; the unit passed every check and was merged.
- **20 November, a brand-new unit end to end:** `npm run content:auto` wrote Spanish Unit 7 (At the market) with Claude Opus as the author and merged it into main. No person touched it.
  - **Write:** the unit, its unit call, a new voice, the published ids and the Spanish tests, in 18 minutes; 92 voice clips recorded.
  - **Review:** three panel rounds (11, 9 and 8 blocker or major findings, including a wrong price sum in a prompt). The arbiter then upheld 2 of 8 findings (a teach entry bundling three items, a missing answer variant); the author fixed both and the second judgement upheld none.
  - **Voice check:** two clips that most listeners misheard ("por kilo" heard as "por ti, ¿no?") were recorded again automatically and then heard.
  - **Learning:** the lessons step added a general rule from the unit's real defects.
  - **Checks:** the browser suite passed (114 tests); main had moved during the run, so the harness merged it in and re-ran the checks before the merge.
  - **Time:** 114 minutes of work, spread over four days of interruptions (a usage limit, a session ending, a machine shutdown), each resumed where it stopped.
- **20 November, Codex as the author, on a repair:** the same command with `CONTENT_AGENT=codex` (GPT-6.1 Sol) repaired German Unit 1 and merged it.
  - **Review:** three panel rounds fell from 8 blocker or major findings to 1, and the arbiter upheld none. The panel found real errors in the live unit: Tschüss taught with a long ü, "Hallo, ich bin Maria" glossed as "Hi, Maria", the Goethe Sprechen Teil 1 format described wrongly.
  - **The new gate held:** Codex had changed `progress.ts` to carry learners' review cards between sessions. The gate refused it, and Codex undid it and kept every test.
  - **Browser fix:** a browser test still counted four sessions; Codex updated it.
  - **Result:** 601 unit tests and 114 browser tests pass on main, in 85 minutes of work.
- **Found and fixed by those runs:**
  - the voice check trusted one transcriber, which failed good clips and passed bad ones (now three, by majority, with automatic retakes);
  - the matcher read numbers only to 100 and wrote colloquial German as mistakes (now numbers to 999 999, currency signs, compound spellings, "kommste" and "heiß");
  - Codex's sandbox could not start the content scripts (they now start with `node --import tsx`);
  - an author could change app code unreviewed (now refused);
  - the lock could be fooled after a restart;
  - the production loudness upload needs a person.
- **Live clips at fault, found by the voice check:** German Unit 1's "Danke, gleichfalls!" (only "Danke" is heard) and "Auch gut" (heard as "Auf gut"). Re-recording a live clip also needs its loudness copy made again, so it is listed for the owner above.
- **Not yet proven end to end:** English A2, whose first job also creates the English units file.
