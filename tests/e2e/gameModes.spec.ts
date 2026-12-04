import { test, expect, type Page } from '@playwright/test';

type Dir = 'zh2ja' | 'ja2zh' | 'en';

const MODES: { dir: Dir; label: string; prompt: RegExp }[] = [
  { dir: 'zh2ja', label: 'Chinese to Japanese', prompt: /^Guess the JAPANESE meaning$/i },
  { dir: 'ja2zh', label: 'Japanese to Chinese', prompt: /^Guess the CHINESE meaning$/i },
  // "I speak neither" resolves every card to one of the two real languages.
  { dir: 'en', label: 'I speak neither', prompt: /^Guess the (JAPANESE|CHINESE) meaning$/i },
];

async function openGame(page: Page) {
  page.on('pageerror', (err) => {
    throw err;
  });
  await page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    w.__DEVIT_WEB_CLIENT__ = {
      requestExpandedMode: () => {},
      navigateTo: () => {},
      showToast: () => {},
      showForm: () => {},
    };
    w.__TEST_PAUSE_TIMER__ = true;
  });
  await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId('start-button')).toBeVisible({ timeout: 15000 });
}

async function expectAnswersInViewport(page: Page) {
  for (let i = 0; i < 4; i++) {
    await expect(page.getByTestId(`answer-option-${i}`)).toBeInViewport();
  }
}

for (const mode of MODES) {
  test.describe(`${mode.label} mode`, () => {
    test('plays all 5 cards with radicals on every card and reaches the end screen', async ({ page }) => {
      await openGame(page);
      await page.getByTestId(`direction-${mode.dir}`).click();
      await expect(page.getByRole('radio', { name: mode.label })).toBeChecked();
      await page.getByTestId('start-button').click();

      const words: string[] = [];
      for (let card = 1; card <= 5; card++) {
        await expect(page.getByTestId('question-card')).toBeVisible({ timeout: 10000 });
        await expect(page.getByText(mode.prompt)).toBeVisible();
        await expect(page.getByTestId('cumulative-score-pill')).toHaveText(/^Score: \d+\/500$/);
        await expectAnswersInViewport(page);

        // Radicals: free preview in en mode, X-Ray unlocks meanings in every mode.
        const hint = page.getByTestId('xray-radical-hint');
        if (mode.dir === 'en') await expect(hint).toBeVisible();
        else await expect(hint).toHaveCount(0);
        await page.getByTestId('lifeline-xray').click();
        await expect(hint).toBeVisible();
        await expect(hint.locator('> div').first()).toBeVisible();
        await expect(hint).toContainText('(');
        await expect(hint).not.toContainText('Root Form');
        await expect(page.getByTestId('card-worth-pill')).toHaveText('+80 pts');

        await page.locator('[data-testid^="answer-option-"]:not([disabled])').first().click();
        await expect(page.getByTestId('reveal-card')).toBeVisible({ timeout: 10000 });
        await expect(page.getByTestId('reveal-radicals')).toContainText('Radicals in');
        await expect(page.getByTestId('next-card-button')).toBeInViewport();
        words.push((await page.getByTestId('reveal-word').innerText()).trim());
        await page.getByTestId('next-card-button').click();
      }

      expect(new Set(words).size).toBe(5);
      await expect(page.getByRole('heading', { name: /Perfect!|Good Job!|Keep Learning!/ })).toBeVisible();
      await expect(page.getByText(/^\d True · \d Half · \d False Friends$/)).toBeVisible();
      await expect(page.getByTestId('play-again-button')).toBeInViewport();
    });
  });
}

test('Play Again in I speak neither mode deals new words and keeps real-language prompts', async ({ page }) => {
  await openGame(page);
  await page.getByTestId('direction-en').click();
  await page.getByTestId('start-button').click();

  const playRound = async () => {
    const words: string[] = [];
    for (let card = 1; card <= 5; card++) {
      await expect(page.getByText(/^Guess the (JAPANESE|CHINESE) meaning$/i)).toBeVisible({ timeout: 10000 });
      await page.locator('[data-testid^="answer-option-"]:not([disabled])').first().click();
      await expect(page.getByTestId('reveal-card')).toBeVisible();
      words.push((await page.getByTestId('reveal-word').innerText()).trim());
      await page.getByTestId('next-card-button').click();
    }
    await expect(page.getByTestId('play-again-button')).toBeVisible();
    return words;
  };

  const first = await playRound();
  await page.getByTestId('play-again-button').click();
  const second = await playRound();
  expect(second).not.toEqual(first);
});

test('end screen Similarity tooltip opens on hover (desktop) or tap (mobile)', async ({ page }, testInfo) => {
  await openGame(page);
  await page.getByTestId('start-button').click();
  for (let card = 1; card <= 5; card++) {
    await page.locator('[data-testid^="answer-option-"]:not([disabled])').first().click();
    await page.getByTestId('next-card-button').click();
  }
  const help = page.getByRole('button', { name: 'What is Similarity?' });
  await expect(help).toBeVisible();
  const tip = page.getByRole('tooltip').filter({ hasText: 'True Friends' });
  await expect(tip).toHaveCSS('opacity', '0');
  // Touch devices have no hover; tapping focuses the button and opens it via focus-within.
  if (testInfo.project.name === 'mobile') await help.tap();
  else await help.hover();
  await expect(tip).toHaveCSS('opacity', '1');
});
