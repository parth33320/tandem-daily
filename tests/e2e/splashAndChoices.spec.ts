import { test, expect } from '@playwright/test';

test.describe('Tandem Daily - Splash & Choice Layout', () => {
  test('splash fits inside the inline feed card without clipping', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
    });

    await page.goto('/splash.html', { waitUntil: 'domcontentloaded' });

    const play = page.getByRole('button', { name: /Play Today's 5 Cards/i });
    await expect(play).toBeVisible({ timeout: 15000 });

    // No horizontal overflow inside the feed card.
    const noHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(noHorizontalOverflow).toBe(true);

    // The CTA sits fully within the viewport (h-full layout, not clipped).
    const box = await play.boundingBox();
    expect(box).not.toBeNull();
    const viewportHeight = page.viewportSize()?.height ?? 0;
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewportHeight + 1);

    expect(errors).toEqual([]);
  });

  test('answer option labels wrap without horizontal overflow', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
      (window as unknown as Record<string, unknown>).__TEST_PAUSE_TIMER__ = true;
    });

    await page.goto('/game.html', { waitUntil: 'domcontentloaded' });

    await page.locator('[data-testid="start-button"]').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('[data-testid="start-button"]').click();

    await expect(page.locator('[data-testid="question-card"]')).toBeVisible({ timeout: 10000 });

    for (let i = 0; i < 4; i++) {
      const option = page.locator(`[data-testid="answer-option-${i}"]`);
      await expect(option).toBeVisible({ timeout: 10000 });

      // The label span must wrap inside the button rather than overflow
      // horizontally (the button box itself carries decorative overflow).
      const overflow = await option.evaluate((el) => {
        const textSpan = el.querySelectorAll('span')[1] as HTMLElement | undefined;
        if (!textSpan) return 0;
        return textSpan.scrollWidth - textSpan.clientWidth;
      });
      expect(overflow).toBeLessThanOrEqual(1);
    }

    const noHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    );
    expect(noHorizontalOverflow).toBe(true);

    expect(errors).toEqual([]);
  });

  test('20-Q reveals a single sentence hint and disables the lifeline', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
      (window as unknown as Record<string, unknown>).__TEST_PAUSE_TIMER__ = true;
    });

    await page.goto('/game.html', { waitUntil: 'domcontentloaded' });

    await page.locator('[data-testid="start-button"]').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('[data-testid="start-button"]').click();
    await expect(page.locator('[data-testid="question-card"]')).toBeVisible({ timeout: 10000 });

    const tq = page.locator('[data-testid="lifeline-20q"]');
    await expect(tq).toBeEnabled();
    await tq.click();

    // Exactly one sentence hint with a blank is revealed.
    const hint = page.locator('.clue-pill').filter({ hasText: '_____' });
    await expect(hint).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.clue-pill')).toHaveCount(1);

    // Single-use: the lifeline is now disabled.
    await expect(tq).toBeDisabled();

    expect(errors).toEqual([]);
  });

  test('X-Ray shows an in-flow radical hint badge', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
      (window as unknown as Record<string, unknown>).__TEST_PAUSE_TIMER__ = true;
    });

    await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="start-button"]').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('[data-testid="start-button"]').click();
    await expect(page.locator('[data-testid="question-card"]')).toBeVisible({ timeout: 10000 });

    const xray = page.locator('[data-testid="lifeline-xray"]');
    if (await xray.isEnabled()) {
      await xray.click();
      const hint = page.locator('[data-testid="xray-radical-hint"]');
      await expect(hint).toBeVisible({ timeout: 10000 });

      // The badge is in-flow below the card top, not absolutely overlapping it.
      const hintBox = await hint.boundingBox();
      const cardBox = await page.locator('[data-testid="question-card"]').boundingBox();
      expect(hintBox!.y).toBeGreaterThanOrEqual(cardBox!.y);
    }

    expect(errors).toEqual([]);
  });

  test('timer switch toggles the countdown off', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
      (window as unknown as Record<string, unknown>).__TEST_PAUSE_TIMER__ = true;
    });

    await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="start-button"]').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('[data-testid="start-button"]').click();
    await expect(page.locator('[data-testid="question-card"]')).toBeVisible({ timeout: 10000 });

    const timerSwitch = page.getByRole('switch', { name: /Disable timer/i });
    await expect(timerSwitch).toBeVisible();
    await timerSwitch.click();

    await expect(page.getByText(/OFF/)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('switch', { name: /Enable timer/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Poll lifeline shows % pills on the answer buttons with a fallback distribution', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__DEVIT_WEB_CLIENT__ = {
        requestExpandedMode: () => {},
        navigateTo: () => {},
        showToast: () => {},
        showForm: () => {},
      };
      (window as unknown as Record<string, unknown>).__TEST_PAUSE_TIMER__ = true;
    });

    await page.goto('/game.html', { waitUntil: 'domcontentloaded' });
    await page.locator('[data-testid="start-button"]').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('[data-testid="start-button"]').click();
    await expect(page.locator('[data-testid="question-card"]')).toBeVisible({ timeout: 10000 });

    const poll = page.locator('[data-testid="lifeline-poll"]');
    if (await poll.isEnabled()) {
      const options = page.locator('[data-testid^="answer-option-"]');
      await expect(options.filter({ hasText: /\d+%/ })).toHaveCount(0);
      await poll.click();
      // With no votes yet the fallback is 54/26/12/8, one pill per option.
      await expect(options.filter({ hasText: /\d+%/ })).toHaveCount(4, { timeout: 10000 });
      await expect(options.filter({ hasText: '54%' })).toHaveCount(1);
      await expect(page.getByText('Community Picks')).toHaveCount(0);
    }

    expect(errors).toEqual([]);
  });
});