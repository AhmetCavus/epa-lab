import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import de from '../src/locales/de/mission.json' with { type: 'json' };
import en from '../src/locales/en/mission.json' with { type: 'json' };
import { privateBaseUrl, runtimeFixture, workspacePath } from './oauth-runtime-fixture';

test.use({ baseURL: privateBaseUrl, trace: 'off' });

for (const locale of ['de', 'en'] as const) {
  for (const mission of ['oauth-oidc', 'epa-concept']) {
    test(`${locale} ${mission} Explore recaps progression without service calls`, async ({
      page,
    }) => {
      const copy = locale === 'de' ? de : en;
      const first =
        mission === 'oauth-oidc'
          ? copy.simulation.oauth.events.authorization
          : copy.simulation.epa.events.intent;
      const second =
        mission === 'oauth-oidc'
          ? copy.simulation.oauth.events.redirect
          : copy.simulation.epa.events['fdv-request'];
      const result =
        mission === 'oauth-oidc'
          ? copy.simulation.oauth.events['resource-allowed']
          : copy.simulation.epa.events['protected-boundary'];
      const rejected =
        mission === 'oauth-oidc'
          ? copy.simulation.oauth.events['pkce-rejected']
          : copy.simulation.epa.events['par-rejected'];
      const requests: string[] = [];
      page.on('request', (request) => {
        if (/^\/(api|realms|fhir)(\/|$)/.test(new URL(request.url()).pathname))
          requests.push(request.url());
      });
      for (const width of [1366, 390]) {
        await page.setViewportSize({ width, height: 941 });
        await page.goto(`/missions/${mission}/workspace?execution=simulation`);
        await page.getByRole('combobox', { name: /^(Sprache|Language)$/ }).selectOption(locale);
        const recap = page.locator('.mc-simulation-recap');
        await expect(recap).toContainText(copy.simulation.recap.empty);
        await expect(recap.getByRole('status')).toHaveAttribute('aria-live', 'polite');
        await expect(recap.getByRole('status')).toHaveAttribute('aria-atomic', 'true');
        await page.locator('[data-runtime-action="start"]').first().focus();
        await page.keyboard.press('Enter');
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(first.title);
        await expect(recap).toContainText(first.summary);
        await expect(recap.locator('.compact-flow')).toHaveAttribute('data-kind', 'local');
        await expect(recap.locator('.compact-flow-track')).toHaveCount(0);
        const advance = page.locator('[data-runtime-action="advance"]').first();
        await advance.focus();
        await page.keyboard.press('Enter');
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(second.title);
        await expect(recap).toContainText(second.summary);
        const exchange = recap.locator('.compact-flow');
        await expect(exchange).toHaveAttribute('data-kind', 'message');
        await expect(exchange.locator('[data-source]')).toHaveAttribute(
          'data-source',
          mission === 'oauth-oidc' ? 'bff' : 'fdv',
        );
        await expect(exchange.locator('[data-target]')).toHaveAttribute(
          'data-target',
          mission === 'oauth-oidc' ? 'browser' : 'epa-authorization',
        );
        const signal = exchange.locator('.compact-flow-signal');
        await expect(signal).toHaveCSS('animation-name', 'compact-signal');
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await expect(signal).toHaveCSS('animation-name', 'none');
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await expect(advance).toBeFocused();
        const overview = await page.locator('.mc-auth-hero').boundingBox();
        const feedback = await recap.boundingBox();
        const resource = await page.locator('.mc-secondary-panel').boundingBox();
        if (!overview || !feedback || !resource) throw new Error('Recap layout is missing');
        expect(feedback.y).toBeGreaterThanOrEqual(overview.y + overview.height);
        expect(resource.y).toBeGreaterThanOrEqual(feedback.y + feedback.height);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
        const scan = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(scan.violations).toEqual([]);
        await page.screenshot({
          path: test.info().outputPath(`recap-${locale}-${mission}-${width}.png`),
          fullPage: true,
        });
        await page
          .locator('.mc-header')
          .getByRole('link', { name: 'Inspect', exact: true })
          .click();
        await page.locator('.timeline button').first().click();
        await page
          .locator('.mc-header')
          .getByRole('link', { name: 'Explore', exact: true })
          .click();
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(second.title);
        await page
          .getByRole('combobox', { name: /^(Sprache|Language)$/ })
          .selectOption(locale === 'de' ? 'en' : 'de');
        const translated = locale === 'de' ? en : de;
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(
          mission === 'oauth-oidc'
            ? translated.simulation.oauth.events.redirect.title
            : translated.simulation.epa.events['fdv-request'].title,
        );
        await page.getByRole('combobox', { name: /^(Sprache|Language)$/ }).selectOption(locale);
        let steps = 0;
        while ((await advance.count()) > 0 && (await advance.isEnabled())) {
          await advance.click();
          expect(++steps).toBeLessThan(12);
        }
        await page.locator('[data-runtime-action="resource"]').click();
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(result.title);
        await page.locator('[data-runtime-action="reset"]').first().click();
        await expect(recap).toContainText(copy.simulation.recap.empty);
        await expect(recap.getByRole('heading', { level: 3 })).toHaveCount(0);
        await expect(recap.locator('.compact-flow')).toHaveCount(0);
        await page
          .getByRole('combobox', { name: copy.simulation.scenario })
          .selectOption(mission === 'oauth-oidc' ? 'pkce-rejected' : 'par-rejected');
        await page.locator('[data-runtime-action="start"]').first().click();
        steps = 0;
        while ((await advance.count()) > 0 && (await advance.isEnabled())) {
          await advance.click();
          expect(++steps).toBeLessThan(12);
        }
        await expect(recap.getByRole('heading', { level: 3 })).toHaveText(rejected.title);
        await expect(recap).toContainText(rejected.summary);
        await expect(recap.locator('.compact-flow')).toHaveAttribute('data-tone', 'negative');
      }
      expect(requests).toEqual([]);
    });
  }
}

test('live Explore does not display simulated recap content', async ({ page }) => {
  await runtimeFixture().install(page);
  await page.goto(`${workspacePath}?execution=live`);
  await expect(page.locator('[data-execution="live"]')).toBeVisible();
  await expect(page.locator('.mc-simulation-recap')).toHaveCount(0);
});
