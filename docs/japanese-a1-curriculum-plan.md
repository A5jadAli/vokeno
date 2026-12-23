# Japanese A1: from nothing to a first real conversation

23 December 2026. The owner asked for a Japanese course for people who know no Japanese at all, taught in a fun way, up to a basic conversation with a native speaker. German A1 and Japanese A1 are the only two courses worked on until both really do that.

## What “A1” means here

- The benchmark is the Japan Foundation's: since December 2025 a JLPT N5 total of 80 points or more is reported as CEFR A1. N5 has no speaking part, so it is only half the goal.
- The other half is ours: a learner holds a five-minute conversation about themselves, their day, food, plans and the way to the station with someone who speaks slowly and is kind about it. The last unit is that conversation.
- The level label stays “starter” until every unit is built, and nothing claims the exam.

## How someone with no Japanese learns it here

1. **Speak first, in whole lines.** Lesson 1 ends with a real exchange at a front door. Grammar explains lines the learner already says; it never comes first.
2. **Romaji is a crutch that disappears.** Romaji stands under a word only while the learner has not been taught its characters. Each session teaches about two characters, from words already said aloud, so a little romaji goes away every day. No alphabet week, no wall of charts.
3. **Any keyboard works.** Answers are typed as they sound (“sumimasen”) and turn into kana on the screen. Kana and kanji keyboards work too. A long vowel typed short is accepted and shown.
4. **Polite first, casual by ear.** Learners speak です/ます, which is right with everybody. “As people say it” shows what friends and shop staff really say, because that is what comes back at them. Speaking casually comes in Unit 22.
5. **The questions that really come.** The convenience store's bag, heating and points questions, the ticket machine, “for here or to go”: learners practise what Japan actually asks beginners.
6. **A reason to come back.** One story runs through the course: a share house in Koenji, and Taisho, a ramen cook who throws orders back until they are said properly. Each unit opens the next episode.
7. **Little to read.** One idea per card, at most 50 words. English explanations quote Japanese in 「 」, which the app shows with the right reading help.

## The people

Sam (you, or someone like you), Haru (housemate, guitar, talks casually), Ken (housemate, works nights in a convenience store), Tanaka-san (landlady, polite), Mia (from Brazil, two years in Tokyo), Taisho (the cook), and Mochi, the cat.

## The path

24 units of four sessions, a checkpoint after units 5, 10, 15 and 20, and a practice test at the end.

| Unit | Where                   | What you can do                                           | New pattern                       | Reading                      |
| ---- | ----------------------- | --------------------------------------------------------- | --------------------------------- | ---------------------------- |
| 1    | The front door          | Greet, say your name, thank and apologise                 | X は Y です, か                   | はい えうすしわた            |
| 2    | The kitchen table       | Say where you are from and what you do, ask back          | の, も, から きました             | からにほんなまこれ           |
| 3    | Convenience store       | Ask for this and that, understand the price and the clerk | これ/それ/あれ, ください, numbers | くださそあふつひと           |
| 4    | Ramen counter           | Order food and drink, say how many                        | を おねがいします, counters       | みずおちゃのも               |
| 5    | Around the house        | Ask what things are and whose they are                    | この/その, じゃない です          | てきせけねめゆや             |
| 6    | Mornings and nights     | Tell the time, say when things open and close             | じ/はん, から/まで                | よるりろへぬむをっ           |
| 7    | An ordinary day         | Say what you do and don't do                              | ます/ません, を, に               | the voiced sounds, が to ぽ  |
| 8    | Lost in Koenji          | Ask where things are and follow the answer                | あります/います, に, place words  | the small ゃゅょ             |
| 9    | On the train            | Say where you are going, how, and with whom               | へ/に, で, と                     | スハタクシーコヒトイレ       |
| 10   | Monday morning          | Talk about yesterday and the weekend                      | ました/ませんでした               | ラメンサムアカフェルニュ     |
| 11   | Band night              | Say what you like and are good at                         | が すき, が じょうず              | キテロッノホリ               |
| 12   | How was it?             | Describe things and people                                | い and な adjectives, past        | ケマエオ                     |
| 13   | Shopping street         | Buy clothes: size, colour, price, too much                | もう すこし, comparisons          | シャツセネソ                 |
| 14   | Family photos           | Talk about family, age, number of people                  | ひとり/ふたり, います             | モチミナユ                   |
| 15   | Want to come?           | Invite, accept, say no kindly                             | ませんか, ましょう                | ワウヤヨヌヘ                 |
| 16   | A trip                  | Say what you want to do                                   | たい, が ほしい                   | 一 to 十, 百千円             |
| 17   | House chores            | Ask for help, give and follow instructions                | て ください                       | 日月火水木金土, 今時分       |
| 18   | On the phone            | Say what you are doing right now                          | て います                         | 人男女, 口出入, 電車駅, 行来 |
| 19   | House rules             | Ask for permission, understand “no”                       | ても いい, ては だめ              | 上下左右中外東西南北         |
| 20   | Under the weather       | Say what hurts, buy medicine                              | が いたい, ないで ください        | 目耳手, 大小高安, 休先生     |
| 21   | Can you?                | Say what you can and cannot do                            | できます, ことが できます         | 学校本語, 見聞読書話         |
| 22   | Just friends            | Follow and use casual Japanese                            | plain forms                       | 食飲店友, 何父母前後         |
| 23   | Change of plan          | Give reasons, move an appointment                         | から, けど, とき                  | 午半毎週帰新古               |
| 24   | One evening at Taisho's | Hold a five-minute conversation                           | everything                        | nothing new                  |

## The spoken story

“The Thursday pudding”, eight episodes (`src/features/story/japanese-a1.ts`), offered after Units 1, 4, 7, 10, 13, 17, 20 and 24. Every Thursday a pudding stands on Taisho's counter and nobody knows from whom. What the learner says decides how each episode ends.

## How answers are checked

Japanese word order is free before the verb and small words are often dropped, so an answer key cannot list every right answer. The checker knows the rules instead (`japaneseVariant` and `sameJapaneseWords` in `src/features/japanese/text.ts`). It accepts romaji, kana or kanji; the parts before the verb in any order; は, が or を left out; は for が or を; へ for に with a verb of going; an opening such as すみません; ね or よ at the end; です left out. A wrong particle, a wrong tense or a missing word is still wrong.

## How it was reviewed

The owner asked for this course to be written directly, not through the harness. Every unit still went through the gates by hand: the content standard, the course tests, and three rounds of review by three separate reviewers (native speaker, teacher, answer-key attack). **All three were OpenAI models**, because the Gemini key is not valid and the xAI account has no credit. The rule is three companies, so run `npm run content:panel` and `content:arbiter` on each unit once both work again.

Findings were judged one by one, and some were refused because they were wrong: 五 has four strokes and ヤ two. “It can be copied from the screen” is not true in the app, which shows the characters without their reading and takes Latin letters.

A fourth review the same day read every Japanese line of the course, the story and the calls for one question: would a native speaker say it like this? The reader was Claude, at the owner's request, not a person. About 45 places changed. One was a mistake (Sam said 来ました about a place he had gone to by mistake; it is 行きました). The rest were correct but not natural: 弾きました for an old habit (弾いていました), 小さい for a cramped kitchen (狭い), まで for a deadline (までに), を in a “not” sentence where people say は. Where the simple form must stay because the lesson teaches it, the scene now also has the line “as people say it”.

## What is not proven

**Voices:** all 2,081 lines were recorded on 23 December with OpenAI speech, and every clip was heard blind by two transcribers told to write hiragana only. A transcript in kanji hides a wrong reading (角 is 角 whether the voice said かど or かく), so the sounds were compared with the reading in the lesson. 142 clips were taken again, the misread ones from their kana. This checks the words, not the pitch accent or how natural they sound. The volume-matched copies are not made yet (an owner's step, `docs/content-pipeline.md`), so voices may differ a little in loudness.

No native speaker has read it yet (the native-level review above was done by Claude), and no learner has taken it. The same warning as for German: lessons alone are not enough hours for A1; the calls, the story and review have to be used too.
