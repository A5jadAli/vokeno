import { expect, test, type Page } from '@playwright/test';

import {
  foundationLessons,
  type LessonStep,
  type StepLesson,
} from '../src/features/foundations/catalog';
import { romaji, written } from '../src/features/japanese/text';

const sessions = foundationLessons.filter(
  (lesson): lesson is StepLesson => lesson.format === 'steps' && lesson.track === 'JA',
);
const units = [...new Set(sessions.map((lesson) => lesson.unit.id))];
const MARKED = ['choose', 'build', 'type', 'match', 'form'];

/** What a learner without a Japanese keyboard types: "konnichiha" spelled by its sounds. */
const LONG: Record<string, string> = { ā: 'aa', ī: 'ii', ū: 'uu', ē: 'ee', ō: 'ou' };
const typed = (answer: string) =>
  romaji(answer)
    .replace(/[.,?!~]/g, '')
    .replace(/[āīūēō]/g, (vowel) => LONG[vowel]);

/** Answers one step correctly, in English letters where it asks for writing, and moves on. */
async function playStep(page: Page, step: LessonStep) {
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  if (step.kind === 'speak') return button('I said it aloud').click();
  if (step.kind === 'rule')
    return page.getByRole('button', { name: /^(Got it|Start checkpoint)$/ }).click();
  if (step.kind === 'choose')
    await page
      .getByRole('radio', { name: written(step.options[step.answer]), exact: true })
      .click();
  if (step.kind === 'build')
    for (const word of step.answer)
      await button(`Add ${written(word)}`)
        .first()
        .click();
  if (step.kind === 'type')
    await page.getByRole('textbox', { name: 'Your Japanese answer' }).fill(typed(step.accepted[0]));
  if (step.kind === 'match')
    for (const [left, right] of step.pairs) {
      await button(written(left)).click();
      await button(written(right)).click();
    }
  else if (MARKED.includes(step.kind)) await button('Check').click();
  await button('Continue').click();
}

// The content is the same at every screen size, so one device runs the walkthrough. A unit's
// sessions do not depend on each other and are played side by side.
for (const unit of units)
  test(`every session of ${unit} can be finished with full marks, typing in English letters`, async ({
    browser,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'modern-android', 'Content check: one device is enough.');
    test.setTimeout(180_000);
    await Promise.all(
      sessions
        .filter((lesson) => lesson.unit.id === unit)
        .map(async (lesson) => {
          const page = await browser.newPage(testInfo.project.use);
          await page.route('**/*', (route) =>
            ['127.0.0.1', 'localhost'].includes(new URL(route.request().url()).hostname)
              ? route.continue()
              : route.abort(),
          );
          await page.goto(`/foundation/${lesson.id}`);
          await expect(page.getByRole('heading', { name: lesson.title })).toBeVisible();
          for (const [index, step] of lesson.steps.entries())
            await test.step(`${lesson.id} step ${index + 1}`, () => playStep(page, step));
          const marked = lesson.steps.filter((step) => MARKED.includes(step.kind)).length;
          await expect(page.getByText(`${marked} of ${marked} right first time`)).toBeVisible();
          await page.close();
        }),
    );
  });
