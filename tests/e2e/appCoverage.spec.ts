import { test, expect, type Page } from '@playwright/test';

type Dir = 'zh2ja' | 'ja2zh' | 'en';

const PROMPTS: Record<Dir, RegExp> = {
  zh2ja: /Guess the JAPANESE meaning/i,
  ja2zh: /Guess the CHINESE meaning/i,
  // "I speak neither" plays each card as Chinese→Japanese or Japanese→Chinese.
  en: /Guess the (JAPANESE|CHINESE) meaning/i,
};

async function openGame(page: Page, opts: { pauseTimer?: boolean } = {}) {
  page.on('pageerror', (err) => {
    throw err;
  });
  const pauseTimer = opts.pauseTimer ?? true;
  await page.addInitScript((pause) => {
    const w = window as unknown as Record<string, unknown>;
    w.__DEVIT_WEB_CLIENT__ = {
      requestExpandedMode: () => {},
      navigateTo: () => {},
      showToast: () => {},
      showForm: () => {},
    };
    if (pause) w.__TEST_PAUSE_TIMER__ = true;
  }, pauseTimer);
  await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId('start-button')).toBeVisible({ timeout: 15000 });
}

async function startGame(page: Page, dir: Dir = 'zh2ja') {
  await page.getByTestId(`direction-${dir}`).click();
  await page.getByTestId('start-button').click();
  await expect(page.getByTestId('question-card')).toBeVisible({ timeout: 10000 });
}

async function expectAnswersInViewport(page: Page) {
  for (let i = 0; i < 4; i++) {
    const option = page.getByTestId(`answer-option-${i}`);
    await expect(option).toBeVisible();
    await expect(option).toBeInViewport();
  }
}

async function answerFirstEnabled(page: Page) {
  await page.locator('[data-testid^="answer-option-"]:not([disabled])').first().click();
  await expect(page.getByTestId('reveal-card')).toBeVisible({ timeout: 10000 });
}

/** Plays all 5 cards and returns the words shown on each reveal. */
async function playFullGame(page: Page): Promise<string[]> {
  const words: string[] = [];
  for (let card = 1; card <= 5; card++) {
    await expect(page.getByTestId('question-card')).toBeVisible({ timeout: 10000 });
    await answerFirstEnabled(page);
    words.push((await page.getByTestId('reveal-word').innerText()).trim());
    await page.getByTestId('next-card-button').click();
  }
  await expect(page.getByTestId('play-again-button')).toBeVisible({ timeout: 10000 });
  return words;
}

test.describe('Tandem Daily - full app coverage', () => {
  test('start screen shows three direction radios and the start button in view', async ({ page }) => {
    await openGame(page);
    for (const dir of ['zh2ja', 'ja2zh', 'en'] as const) {
      const chip = page.getByTestId(`direction-${dir}`);
      await expect(chip).toBeVisible();
      await expect(chip).toBeInViewport();
      await expect(chip.locator('input[type="radio"][name="direction"]')).toHaveCount(1);
    }
    await expect(page.getByRole('radio')).toHaveCount(3);
    await expect(page.getByTestId('start-button')).toBeInViewport();
    await page.getByTestId('direction-ja2zh').click();
    await expect(page.getByRole('radio', { name: /Japanese to Chinese/ })).toBeChecked();
  });

  for (const dir of ['zh2ja', 'ja2zh', 'en'] as const) {
    test(`${dir}: prompt, card, lifelines and all 4 answers fit the viewport`, async ({ page }) => {
      await openGame(page);
      await startGame(page, dir);
      await expect(page.getByText(PROMPTS[dir])).toBeVisible();
      await expect(page.getByTestId('question-card')).toBeInViewport();
      for (const id of ['lifeline-5050', 'lifeline-xray', 'lifeline-20q', 'lifeline-poll']) {
        await expect(page.getByTestId(id)).toBeInViewport();
      }
      await expectAnswersInViewport(page);
      const noOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
      expect(noOverflow).toBe(true);
      const cursor = await page.evaluate(() => getComputedStyle(document.body).cursor);
      expect(cursor).not.toBe('none');
    });
  }

  test('50/50 disables exactly two answers and is single-use', async ({ page }) => {
    await openGame(page);
    await startGame(page, 'ja2zh');
    const fifty = page.getByTestId('lifeline-5050');
    await fifty.click();
    await expect(page.locator('[data-testid^="answer-option-"][disabled]')).toHaveCount(2);
    await expect(fifty).toBeDisabled();
    await expectAnswersInViewport(page);
  });

  test('Poll adds % pills to the answers only after it is used', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    const options = page.locator('[data-testid^="answer-option-"]');
    await expect(options.filter({ hasText: /\d+%/ })).toHaveCount(0);
    await page.getByTestId('lifeline-poll').click();
    await expect(options.filter({ hasText: /\d+%/ })).toHaveCount(4);
    await expect(page.getByText('Community Picks')).toHaveCount(0);
    await expect(page.getByTestId('lifeline-poll')).toBeDisabled();
    await expectAnswersInViewport(page);
  });

  test('X-Ray shows radical pills and alternates multi-part highlights', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    const xray = page.getByTestId('lifeline-xray');
    test.skip(!(await xray.isEnabled()), 'first card has no radical');
    await xray.click();
    const hint = page.getByTestId('xray-radical-hint');
    await expect(hint).toBeVisible();
    const pills = hint.locator('> div');
    const count = await pills.count();
    expect(count).toBeGreaterThan(0);
    await expect(hint.locator('[data-active="true"]')).toHaveCount(1);
    if (count > 1) {
      await expect(pills.nth(0)).toHaveAttribute('data-active', 'true');
      await expect(pills.nth(1)).toHaveAttribute('data-active', 'true', { timeout: 3000 });
    }
    await expect(xray).toBeDisabled();
  });

  test('Hint reveals one sentence clue', async ({ page }) => {
    await openGame(page);
    await startGame(page, 'ja2zh');
    await page.getByTestId('lifeline-20q').click();
    await expect(page.locator('.clue-pill')).toHaveCount(1);
    await expect(page.locator('.clue-pill')).toContainText('_____');
  });

  test('reveal card shows the word once, both meanings, radicals, and no echoed pick', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    await answerFirstEnabled(page);
    const reveal = page.getByTestId('reveal-card');
    await expect(reveal.getByText(/^(Correct!|Wrong)$/)).toBeVisible();
    await expect(reveal.getByText(/^(True|False|Half) Friend$/)).toBeVisible();
    await expect(page.getByTestId('reveal-word')).toBeVisible();
    await expect(reveal.getByText('Japanese', { exact: true })).toBeVisible();
    await expect(reveal.getByText('Chinese', { exact: true })).toBeVisible();
    await expect(page.getByTestId('reveal-radicals')).toBeVisible();
    await expect(reveal.getByText(/Your (pick|answer)/)).toHaveCount(0);
    await expect(page.getByTestId('next-card-button')).toBeInViewport();
    await expect(page.getByTestId('next-card-button')).toHaveText(/Next Card/);
  });

  test('timer counts down and can be switched off', async ({ page }) => {
    await openGame(page, { pauseTimer: false });
    await startGame(page);
    await expect(page.getByText(/1[0-4]s$/)).toBeVisible({ timeout: 4000 });
    await page.getByRole('switch', { name: /Disable timer/i }).click();
    await expect(page.getByText(/OFF$/)).toBeVisible();
  });

  test('full game reaches the end screen and reports a share failure offline', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    await playFullGame(page);
    await expect(page.getByRole('heading', { name: /Perfect!|Good Job!|Keep Learning!/ })).toBeVisible();
    await expect(page.getByText(/^\d+\/500$/)).toBeVisible();
    await expect(page.getByTestId('play-again-button')).toBeInViewport();
    // The local dev server has no /api/share, so sharing must surface an error.
    await page.getByRole('button', { name: 'Share Score to Comments' }).click();
    await expect(page.getByText(/Failed — Tap to Retry/)).toBeVisible({ timeout: 10000 });
  });

  test('Play Again deals a fresh random hand', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    const first = await playFullGame(page);
    await page.getByTestId('play-again-button').click();
    const second = await playFullGame(page);
    expect(second).not.toEqual(first);
  });

  test('start screen has the new labels and no separate practice button', async ({ page }) => {
    await openGame(page);
    await expect(page.getByRole('radio', { name: 'Chinese to Japanese' })).toBeChecked();
    await expect(page.getByRole('radio', { name: 'Japanese to Chinese' })).toHaveCount(1);
    await expect(page.getByRole('radio', { name: 'I speak neither' })).toHaveCount(1);
    await expect(page.getByText(/Practice Mode/)).toHaveCount(0);
    // ☰ Menu, Start, and the live-room Create/Join pair; the inline How to Play box is gone.
    const buttons = await page.getByRole('button').evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')));
    expect(buttons).toEqual(['menu-button', 'start-button', 'create-room-button', 'join-room-button']);
    await expect(page.getByTestId('how-to-play')).toHaveCount(0);
    await startGame(page, 'en');
    await expect(page.getByText(PROMPTS.en)).toBeVisible();
  });

  test('switching direction between games deals a fresh hand', async ({ page }) => {
    await openGame(page);
    await startGame(page, 'zh2ja');
    const first = await playFullGame(page);
    await page.reload();
    await expect(page.getByTestId('start-button')).toBeVisible({ timeout: 15000 });
    await startGame(page, 'ja2zh');
    const second = await playFullGame(page);
    expect(second).not.toEqual(first);
  });

  test('☰ Menu opens the How to Play modal, which closes back to a usable start screen', async ({ page }) => {
    await openGame(page);
    const menu = page.getByTestId('menu-button');
    await expect(menu).toBeInViewport();
    await expect(page.getByTestId('start-button')).toBeInViewport();

    await menu.click();
    await expect(page.getByRole('menu')).toBeVisible();
    await page.getByTestId('menu-how-to-play').click();

    const guide = page.getByTestId('how-to-play');
    await expect(guide).toBeVisible();
    await expect(page.getByRole('dialog', { name: 'How to Play' })).toBeVisible();
    await expect(guide).toContainText('100 pts / card · 500 max');
    await expect(guide).toContainText('I Speak Neither Mode');
    await expect(page.getByRole('button', { name: 'Got it' })).toBeInViewport();
    await expect(page.getByRole('menu')).toHaveCount(0);

    await page.getByTestId('close-how-to-play').click();
    await expect(guide).toHaveCount(0);

    await menu.click();
    await page.getByTestId('menu-how-to-play').click();
    await page.getByRole('button', { name: 'Got it' }).click();
    await expect(guide).toHaveCount(0);

    // The start screen still works after the modal.
    await startGame(page, 'ja2zh');
    await expect(page.getByText(PROMPTS.ja2zh)).toBeVisible();
  });

  test('HUD shows card worth dropping with lifelines and the running score', async ({ page }) => {
    await openGame(page);
    await startGame(page);
    const worth = page.getByTestId('card-worth-pill');
    const total = page.getByTestId('cumulative-score-pill');
    await expect(worth).toHaveText('+100 pts');
    await expect(total).toHaveText('Score: 0/500');
    await expect(worth).toBeInViewport();
    await page.getByTestId('lifeline-5050').click();
    await expect(worth).toHaveText('+80 pts');
    await page.getByTestId('lifeline-20q').click();
    await expect(worth).toHaveText('+65 pts');
    await expectAnswersInViewport(page);
  });

  test('I speak neither: every card prompts in a real language and previews radicals for free', async ({ page }) => {
    await openGame(page);
    await startGame(page, 'en');
    const prompts = new Set<string>();
    for (let card = 1; card <= 5; card++) {
      const prompt = page.getByText(PROMPTS.en);
      await expect(prompt).toBeVisible();
      prompts.add((await prompt.innerText()).toUpperCase());
      await expect(page.getByText(/Guess the MEANING from form/i)).toHaveCount(0);

      const hint = page.getByTestId('xray-radical-hint');
      const xray = page.getByTestId('lifeline-xray');
      if (await xray.isEnabled()) {
        // Emoji pills are free; English meanings appear only after X-Ray.
        await expect(hint).toBeVisible();
        await expect(hint).not.toContainText('(');
        await xray.click();
        await expect(hint).toContainText('(');
      }
      await expectAnswersInViewport(page);
      await answerFirstEnabled(page);
      await page.getByTestId('next-card-button').click();
    }
    await expect(page.getByTestId('play-again-button')).toBeVisible();
    expect(prompts.size).toBeGreaterThan(0);
  });
});
