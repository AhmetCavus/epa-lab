import AxeBuilder from '@axe-core/playwright';
import { chromium, expect, test, type Page } from '@playwright/test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { privateBaseUrl } from './oauth-runtime-fixture';

test.use({ baseURL: privateBaseUrl, trace: 'off' });
const surfaces = [
  '/missions',
  '/missions/oauth',
  '/privacy',
  '/missions/oauth-device/workspace?execution=simulation',
  '/missions/oauth-device/workspace?execution=simulation&mode=inspect',
  '/missions/oauth-device/workspace?execution=simulation&panel=flow',
  '/missions/epa-concept/workspace?execution=simulation&panel=flow',
  '/missions/oauth-oidc/workspace?execution=simulation',
];
async function prepare(page: Page, path: string, locale: string) {
  await page.goto(privateBaseUrl + path);
  await page.getByRole('combobox', { name: /^(Sprache|Language)$/ }).selectOption(locale);
  if (path.includes('workspace')) {
    await page.locator('[data-runtime-action="start"]').first().click();
    await page.locator('[data-runtime-action="advance"]').first().click();
    if (path.includes('oauth-oidc')) {
      const advance = page.locator('[data-runtime-action="advance"]').first();
      let count = 0;
      while (await advance.count()) {
        await advance.click();
        expect(++count).toBeLessThan(16);
      }
      await page.locator('[data-runtime-action="resource"]').click();
    }
  }
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
}
async function accessible(page: Page) {
  const scan = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(scan.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) }))).toEqual(
    [],
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
}
for (const locale of ['de', 'en']) {
  test(`${locale} light catalog, footer, Explore, Inspect and Flow remain accessible`, async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.addInitScript(() => localStorage.setItem('auth-protocol-playground.theme', 'light'));
    for (const width of [1366, 390]) {
      await page.setViewportSize({ width, height: 941 });
      for (const [index, path] of surfaces.entries()) {
        await prepare(page, path, locale);
        await expect(page.locator('.shell-footer')).toHaveCount(1);
        await accessible(page);
        await page.screenshot({
          path: test.info().outputPath(`${locale}-light-${width}-${index}.png`),
          fullPage: true,
        });
      }
    }
  });
  test(`${locale} new shell and simulations preserve actual native zoom in both themes`, async () => {
    test.setTimeout(180000);
    const executablePath = process.env.PLAYGROUND_NATIVE_CHROMIUM;
    test.skip(!executablePath, 'Full Chromium is required for actual native zoom acceptance.');
    const profile = await mkdtemp(join(tmpdir(), 'epa-variants-native-'));
    const context = await chromium.launchPersistentContext(profile, {
      executablePath,
      headless: true,
      viewport: null,
      args: ['--window-size=1366,900'],
    });
    const records: object[] = [];
    try {
      const settings = await context.newPage();
      await settings.goto('chrome://settings');
      for (const factor of [1, 2]) {
        const actual = await settings.evaluate((factor) => {
          const browser = window as typeof window & {
            chrome: {
              settingsPrivate: {
                setDefaultZoom: (n: number, callback: () => void) => void;
                getDefaultZoom: (callback: (n: number) => void) => void;
              };
            };
          };
          return new Promise<number>((resolve) =>
            browser.chrome.settingsPrivate.setDefaultZoom(factor, () =>
              browser.chrome.settingsPrivate.getDefaultZoom(resolve),
            ),
          );
        }, factor);
        expect(actual).toBe(factor);
        const page = await context.newPage();
        for (const theme of ['dark', 'light']) {
          await page.goto(privateBaseUrl + '/missions');
          if ((await page.locator('html').getAttribute('data-theme')) !== theme)
            await page
              .getByRole('button', {
                name: /^(Enable (light|dark) mode|Hellen Modus aktivieren|Dunklen Modus aktivieren)$/,
              })
              .click();
          for (const [index, path] of surfaces.slice(0, 6).entries()) {
            await prepare(page, path, locale);
            await accessible(page);
            const metric = await page.evaluate(() => ({
              dpr: devicePixelRatio,
              cssZoom: document.documentElement.style.zoom,
              scale: visualViewport?.scale,
              width: innerWidth,
              documentWidth: document.documentElement.scrollWidth,
            }));
            expect(metric.dpr).toBe(factor);
            expect(metric.cssZoom).toBe('');
            expect(metric.scale).toBe(1);
            records.push({ locale, theme, factor, actual, path, ...metric });
            // At native page zoom, Playwright CSS clipping can halve physical captures.
            const session = await context.newCDPSession(page);
            try {
              const { data } = await session.send('Page.captureScreenshot', {
                format: 'png',
                fromSurface: true,
                captureBeyondViewport: false,
              });
              const png = Buffer.from(data, 'base64');
              expect(png.readUInt32BE(16)).toBe(await page.evaluate(() => outerWidth));
              await writeFile(
                test.info().outputPath(`${locale}-${theme}-${factor}-${index}.png`),
                png,
              );
            } finally {
              await session.detach();
            }
          }
        }
        await page.close();
      }
      await writeFile(test.info().outputPath('native-zoom.json'), JSON.stringify(records, null, 2));
    } finally {
      await context.close();
      await rm(profile, { recursive: true, force: true });
    }
  });
}
