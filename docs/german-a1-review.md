# German A1: review and rebuild

22 December 2026. The owner asked for one thing: a German A1 that really takes someone to A1, with speaking practice that stays interesting. This file says what was wrong, what was built, and what is still not proven.

## What was wrong

The German itself was good: current, natural, with careful and everyday versions, register notes and a steady cast in Leipzig. The course around it could not deliver A1.

| Finding                           | Measured                                                                                                                                                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Too little practice               | 81 sessions of 4 to 7 minutes, about 8.5 hours. The project's own blueprint says 80 to 150 hours for A1.                                                                                                              |
| Mostly recognising, not producing | 907 steps: 289 multiple choice, 71 matching; 75 built and 86 typed answers.                                                                                                                                           |
| Speaking was a button             | 81 "say it aloud" steps with nobody answering. Only Unit 1 has a unit call.                                                                                                                                           |
| Every unit had the same shape     | Words, Grammar, Real talk, Exam, twenty times.                                                                                                                                                                        |
| Review fell behind                | 8 cards a session, about 7 new cards a lesson.                                                                                                                                                                        |
| Words missing                     | 267 of 651 entries of the Goethe A1 list never appeared; 113 more appeared once or twice.                                                                                                                             |
| Grammar missing                   | wollen, sollen, dürfen, würde gern, the perfect with sein, commands to several people, mir/dir/ihm, mich/dich/ihn, unser/euer, dieser/welcher, place and direction (auf dem / auf den), comparison, denn, sich-verbs. |
| No way to know                    | No checkpoint and no practice exam.                                                                                                                                                                                   |

The review problem was simulated with 7 new cards a day and 87% recall:

| Session                                            | Waiting on day 30 | Waiting on day 105 | A card comes back  |
| -------------------------------------------------- | ----------------- | ------------------ | ------------------ |
| 8 cards (before)                                   | 166               | 674                | 27 days late       |
| 20 cards                                           | 72                | 498                | 11 to 13 days late |
| 20 cards, and no new lesson while many are waiting | 28 to 46          | 28 to 46           | about 2 days late  |

## What was built

**Course.** Seven new units (ids u21 to u27, shown as 20 to 26), 28 sessions. They teach all the grammar in the table above. "Alles zusammen" stays the last unit, now 27. There are 27 units, 131 unit sessions, 4 checkpoints (after Units 5, 10, 15 and 20) and a practice exam in two parts, each with a second paper.

**Units 2 to 20 rebuilt.** They now meet the same standard as the new ones, and a test holds them to it. No session teaches more than 8 new things (some taught 17), at least 40% of the marked steps in every unit are typed or built (it was 23 to 36%), and every session brings back earlier words. Nine sessions that taught too much at once were split in two, and eight short sessions teach everyday words that were only ever seen in texts (Stadt, Buch, warten, immer, warum). Across the course that is 479 typed, built or form answers and 330 multiple choice; before it was 161 and 289.

**Nobody loses progress.** When a phrase moves to a new lesson, its review card moves with it, and a new lesson made mostly of phrases the learner already did counts as done (`followMovedPhrases` in `progress.ts`). Nine small cards went for good, such as "Cool!", "Moin!" and "Hä?": the course only mentions them now. Until this change the first lesson also put nine phrases into review that it had not taught yet.

**Grammar comes back.** A German review now ends with up to three sentences to write or build again, from different lessons of earlier days. The ones that went wrong come first (`src/features/review/sentences.ts`).

**Less to read.** Unit 1 was the wordiest part of the course, where a beginner decides whether to stay: three of its lessons had 389 to 467 words around the exercises, and now have 285 to 334. No explanation card has more than 50 words (a test checks it; the longest had 86). Instructions for each kind of exercise show in the first three lessons only, and the end screen has one line instead of five boxes.

**Words.** 583 of 651 list entries now appear and 528 are taught. About ten of the other 68 are only spelt differently in the list (plural-only words such as Eltern and Möbel); some of the rest are dated (Fax, CD, Disco), others are still worth adding (Kleidung, fremd, bekannt, Reparatur). The count is automatic, so read it as plus or minus ten.

**Story.** "Der blaue Brief" (`src/features/story/`): 26 episodes, one after almost every unit, 120 exchanges, 51 endings. Someone speaks, the learner answers aloud, and what they say decides what happens.

- The text of what people say is hidden from episode 4, so the ear works first.
- Help comes in three steps: the pattern with a gap, the words, the whole line with audio.
- At most one small fix per line, then the story goes on. No score and no way to fail.
- Endings are collected, so an episode is worth playing twice. Fixes go to the coach's notes.

**Design.** Every screen follows Film (`docs/design-system.md`): a scene picture for each unit, faces for the people who speak, a still for each episode. Everything outside German A1 says "Coming soon".

**Voices checked.** All 1,524 new clips were written down by a transcriber that did not know the line, and by a second one when the first disagreed. 38 clips had a real slip, such as a swallowed last word or "Reis" that sounded like "raus", and were recorded again up to three times. What is still marked is numbers, addresses, names and near-homophones (scharf and Schaf). This catches wrong or missing words, not accent.

**Days that do not wear people out** (`daily-plan.ts`, `schedule.ts`):

- A new episode takes the lesson's place for that day while sessions are short; the lesson stays as the extra.
- German review takes up to 20 cards when they are due, about 6 minutes, and still 3 minutes when few are.
- With more than 60 cards waiting, the day has no new lesson. A goal date switches both rules off.

**Listening to the learner** (server live since 22 December 2026, switched off in the app). `supabase/functions/speech-check` turns one recording of up to 12 seconds into text. The recording is not stored, and the transcriber is not told the line. The app then says what was missing, or gives one fix. It needs `EXPO_PUBLIC_VOKA_SPEECH_CHECK=1` in the build. Without it, learners say the line and tap what they said.

## Is it A1 now?

Not by itself, and the app must not say so. Lessons are about 15 hours, review about 14, the story 2 to 4: roughly 32 to 37 hours with calls and listening. A beginner usually needs 80 to 150. What the course now does is teach the words and grammar the exam expects, make people speak every week, and show with a practice exam where they stand. Someone who follows it and also talks and listens outside the app has a fair chance. That is a judgement, not a measurement: no learner has taken it to the exam yet.

## Not proven

- No native teacher has read the new units, the story or the checkpoints. They were proofread twice by the model that wrote them, and the second reading still found a wrong answer key. The content harness's three-model panel has not reviewed them either.
- Units 2 to 20 were rebuilt by hand and proofread by the model that wrote them. Their unit calls are still to come.
- A vivo phone (Android 12) ran Lesson 1, one new lesson, the first episode, a form and the practice exam's first screens on 22 December: sound, typing and layout work. The microphone was not tried, because the listening check is off.
- A transcriber can quietly correct a learner's grammar, so "clear" can be too kind. Try it with real learners before praising accuracy.
- Saved progress for every lesson of all three languages now takes 245 of the 262 KB the database allows, in the worst case. About 15 more lessons fit; before that, store less per lesson or raise the limit with a migration.

## Rules set aside

The owner allowed it for this work. The units were written by hand instead of through the content harness. They pass the same automatic rules (`unitProblems`), but not the panel.
