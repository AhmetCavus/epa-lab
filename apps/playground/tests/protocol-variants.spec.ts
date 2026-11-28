import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import {
  protocolWalkthroughs,
  presentWalkthrough,
} from '../src/features/mission/data/protocol-walkthroughs';
import {
  initialWalkthrough,
  reduceWalkthrough,
  walkthroughSteps,
} from '../src/features/mission/domain/protocol-walkthrough';
import { privateBaseUrl, runtimeFixture, workspacePath } from './oauth-runtime-fixture';

test.use({ baseURL: privateBaseUrl, trace: 'off' });
for (const definition of protocolWalkthroughs) {
  test(`${definition.id} has bounded deterministic success and rejection`, () => {
    for (const scenario of ['success', 'rejected'] as const) {
      let state = reduceWalkthrough(initialWalkthrough, { type: 'scenario', scenario }, definition);
      state = reduceWalkthrough(state, { type: 'start' }, definition);
      const count = walkthroughSteps(definition, state).length;
      for (let i = 1; i < count; i++)
        state = reduceWalkthrough(state, { type: 'advance', attempt: state.attempt }, definition);
      expect(state.revealed).toBe(count);
      expect(state.phase).toBe(scenario === 'success' ? 'complete' : 'failed');
      const events = presentWalkthrough(definition, state);
      expect(events).toHaveLength(count);
      expect(events.every((event) => event.visibility === 'simulated')).toBe(true);
      expect(new Set(events.map((event) => event.id)).size).toBe(count);
      expect(
        reduceWalkthrough(state, { type: 'advance', attempt: state.attempt }, definition),
      ).toEqual(state);
      const reset = reduceWalkthrough(state, { type: 'reset' }, definition);
      expect(presentWalkthrough(definition, reset)).toEqual([]);
      expect(
        reduceWalkthrough(reset, { type: 'advance', attempt: state.attempt }, definition),
      ).toEqual(reset);
    }
  });
}
for (const locale of ['de', 'en']) {
  test(`${locale} all local variants work in both themes and narrow layouts`, async ({ page }) => {
    test.setTimeout(120000);
    const calls: string[] = [];
    page.on('request', (request) => {
      if (/^\/(api|realms|fhir)(\/|$)/.test(new URL(request.url()).pathname))
        calls.push(request.url());
    });
    for (const theme of ['dark', 'light']) {
      for (const definition of protocolWalkthroughs) {
        await page.setViewportSize({ width: theme === 'dark' ? 1366 : 390, height: 941 });
        await page.goto(`/missions/${definition.missionId}/workspace?execution=simulation`);
        await page.getByRole('combobox', { name: /^(Sprache|Language)$/ }).selectOption(locale);
        if ((await page.locator('html').getAttribute('data-theme')) !== theme)
          await page
            .getByRole('button', {
              name: /^(Enable (light|dark) mode|Hellen Modus aktivieren|Dunklen Modus aktivieren)$/,
            })
            .click();
        await expect(page.locator('[data-execution="simulation"]')).toBeVisible();
        await expect(
          page.getByRole('link', { name: 'Resource Explorer', exact: true }),
        ).toHaveCount(0);
        await page.locator('[data-runtime-action="start"]').first().click();
        const recap = page.locator('.mc-simulation-recap');
        await expect(recap.locator('h3')).toHaveCount(1);
        const first = await recap.locator('h3').innerText();
        await page.locator('[data-runtime-action="advance"]').first().click();
        await expect(recap.locator('h3')).not.toHaveText(first);
        const unchangedTitle = await recap.locator('h3').innerText();
        await page
          .getByRole('button', {
            name: /^(Enable (light|dark) mode|Hellen Modus aktivieren|Dunklen Modus aktivieren)$/,
          })
          .click();
        await expect(recap.locator('h3')).toHaveText(unchangedTitle);
        await page
          .getByRole('button', {
            name: /^(Enable (light|dark) mode|Hellen Modus aktivieren|Dunklen Modus aktivieren)$/,
          })
          .click();
        const scan = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(
          scan.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
        ).toEqual([]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
        await page.screenshot({
          path: test.info().outputPath(`${locale}-${theme}-${definition.id}.png`),
          fullPage: true,
        });
        let count = 0;
        const advance = page.locator('[data-runtime-action="advance"]').first();
        while (await advance.count()) {
          await advance.click();
          expect(++count).toBeLessThan(16);
        }
        await page
          .locator('.mc-header')
          .getByRole('link', { name: 'Inspect', exact: true })
          .click();
        await expect(page.locator('.timeline button')).toHaveCount(definition.steps.length);
        await expect(page.locator('.mc-resource-form')).toHaveCount(0);
        await page.locator('[data-runtime-action="reset"]').first().click();
        await expect(page.locator('.timeline button')).toHaveCount(0);
        await page
          .locator('.mc-header')
          .getByRole('link', { name: 'Explore', exact: true })
          .click();
        await page
          .getByRole('combobox', {
            name: locale === 'de' ? 'Simulationsbeispiel' : 'Simulation example',
          })
          .selectOption('rejected');
        await page.locator('[data-runtime-action="start"]').first().click();
        count = 0;
        while (await advance.count()) {
          await advance.click();
          expect(++count).toBeLessThan(16);
        }
        await expect(page.locator('.runtime-status')).toContainText(
          locale === 'de' ? 'abgelehnt' : 'rejected',
        );
        await page
          .locator('.mc-panel-tabs')
          .getByRole('link', {
            name: locale === 'de' ? 'Ablauf & Details' : 'Flow & details',
            exact: true,
          })
          .click();
        await expect(page.locator('.flow-overview button')).toHaveCount(
          definition.rejectionAfter + 1,
        );
        expect(
          (
            await new AxeBuilder({ page })
              .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
              .analyze()
          ).violations,
        ).toEqual([]);
      }
    }
    expect(calls).toEqual([]);
  });
}
test('family selection, existing Code entry and footer preferences remain usable', async ({
  page,
}) => {
  await runtimeFixture().install(page);
  await page.goto('/missions');
  await expect(page.locator('.mission-card')).toHaveCount(3);
  await page.locator('.mission-card').first().getByRole('link').click();
  await expect(page).toHaveURL(/\/missions\/oauth$/);
  await expect(page.locator('.variant-card')).toHaveCount(5);
  const code = page.locator('.variant-featured');
  await expect(code.getByRole('link')).toHaveCount(2);
  await expect(code.getByRole('link', { name: 'Live-Demo starten' })).toHaveAttribute(
    'href',
    '/missions/oauth-oidc/workspace?execution=live',
  );
  await code.getByRole('link', { name: 'Simulation starten' }).click();
  await expect(page).toHaveURL(/\/missions\/oauth-oidc\/workspace\?execution=simulation$/);
  const storage = page.locator('.shell-footer > nav > button');
  await storage.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(storage).toBeFocused();
  await page.getByRole('button', { name: 'Hellen Modus aktivieren' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(
    page.locator('.mc-header a[href="https://github.com/AhmetCavus/epa-lab"]'),
  ).toHaveCount(1);
});
test('new variants reject crafted live execution and existing Code remains live', async ({
  page,
}) => {
  const fixture = runtimeFixture();
  await fixture.install(page);
  for (const definition of protocolWalkthroughs) {
    await page.goto(`/missions/${definition.missionId}/workspace?execution=live`);
    await expect(page.locator('[data-execution="live"]')).toHaveCount(0);
    await expect(page.locator('[data-runtime-action="start"]')).toHaveCount(0);
  }
  expect(fixture.calls).toEqual([]);
  await page.goto(`${workspacePath}?execution=live`);
  await expect(page.locator('[data-execution="live"]')).toBeVisible();
});

test('blocked browser storage does not prevent theme changes or simulation progress', async ({
  page,
}) => {
  await page.addInitScript(() => {
    for (const method of ['getItem', 'setItem']) {
      Object.defineProperty(Storage.prototype, method, {
        value() {
          throw new DOMException('Storage unavailable', 'SecurityError');
        },
      });
    }
  });
  await page.goto('/missions/oauth-device/workspace?execution=simulation');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('[data-runtime-action="start"]').first().click();
  const recap = await page.locator('.mc-simulation-recap h3').innerText();
  await page.getByRole('button', { name: 'Hellen Modus aktivieren' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('.mc-simulation-recap h3')).toHaveText(recap);
  await page.locator('[data-runtime-action="advance"]').first().click();
  await expect(page.locator('.mc-simulation-recap h3')).not.toHaveText(recap);
});
