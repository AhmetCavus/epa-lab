import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { findMission, resolveMissionExecution } from '../features/mission';
import { executionRuntime, publicOAuthRuntime } from './runtime';

declare const __PLAYGROUND_GA_MEASUREMENT_ID__: string;

const measurementId = publicOAuthRuntime ? __PLAYGROUND_GA_MEASUREMENT_ID__ : '';
const preferenceKey = 'auth-protocol-playground.analytics-consent';

type AnalyticsChoice = 'allowed' | 'essential';
export type AnalyticsSettings = {
  choice: AnalyticsChoice | null;
  choose: (value: AnalyticsChoice) => void;
};

function readChoice(): AnalyticsChoice | null {
  try {
    const stored = localStorage.getItem(preferenceKey);
    return stored === 'allowed' || stored === 'essential' ? stored : null;
  } catch {
    return null;
  }
}

export function useAnalyticsSettings(): AnalyticsSettings | null {
  const [choice, setChoice] = useState(() => (measurementId ? readChoice() : null));
  if (!measurementId) return null;

  return {
    choice,
    choose(value) {
      setChoice(value);
      try {
        localStorage.setItem(preferenceKey, value);
      } catch {
        // The current page still honors the choice if storage is blocked.
      }
    },
  };
}

export function AnalyticsChoiceButtons({ settings }: { settings: AnalyticsSettings }) {
  const { t } = useTranslation('common');
  return (
    <div className="shell-analytics-actions">
      <button
        type="button"
        className="mc-button"
        aria-pressed={settings.choice === 'essential'}
        onClick={() => settings.choose('essential')}
      >
        {t('analytics.essential')}
      </button>
      <button
        type="button"
        className="mc-button"
        aria-pressed={settings.choice === 'allowed'}
        onClick={() => settings.choose('allowed')}
      >
        {t('analytics.accept')}
      </button>
    </div>
  );
}

export function AnalyticsPrompt({ settings }: { settings: AnalyticsSettings }) {
  const { t } = useTranslation('common');
  return (
    <section className="shell-analytics" aria-labelledby="launch-analytics-title">
      <div>
        <h2 id="launch-analytics-title">{t('analytics.title')}</h2>
        <p>
          {t('analytics.intro')} <Link to="/privacy">{t('site.privacy')}</Link>
        </p>
      </div>
      <AnalyticsChoiceButtons
        settings={{
          choice: settings.choice,
          choose(value) {
            settings.choose(value);
            document.getElementById('main-content')?.focus();
          },
        }}
      />
    </section>
  );
}

const launchCampaign = {
  utm_source: 'linkedin',
  utm_medium: 'social',
  utm_campaign: 'auth_playground_launch',
};

export type AnalyticsPage = {
  /** Allowlisted path and normalized query; never raw route parameters. */
  location: string;
  title: string;
  /** Discovery pages may ask for consent; workspaces only measure prior consent. */
  prompt: boolean;
};

const discoveryPages: Record<string, string> = {
  '/missions': 'Auth Protocol Playground',
  '/missions/oauth': 'OAuth 2.0 / OpenID Connect',
  '/privacy': 'Privacy',
};
const workspacePattern = /^\/missions\/([^/]+)\/workspace$/;

export function analyticsPage(path: string, search: string): AnalyticsPage | null {
  const discoveryTitle = discoveryPages[path];
  if (discoveryTitle) return { location: path, title: discoveryTitle, prompt: true };

  const mission = findMission(workspacePattern.exec(path)?.[1]);
  if (!mission) return null;
  const parameters = new URLSearchParams(search);
  const fixture = parameters.getAll('view').includes('fixture');
  const execution = resolveMissionExecution(
    mission,
    executionRuntime,
    parameters.getAll('execution'),
    fixture,
  );
  if (execution === 'unavailable') return null;
  const mode = fixture ? 'preview' : execution;
  const query = fixture ? 'view=fixture' : `execution=${execution}`;
  return {
    location: `/missions/${mission.id}/workspace?${query}`,
    title: `Workspace: ${mission.id} (${mode})`,
    prompt: false,
  };
}

type Gtag = (...args: unknown[]) => void;
const analyticsWindow = window as unknown as Window &
  Record<string, unknown> & { dataLayer?: unknown[]; gtag?: Gtag };

function gtag(...args: unknown[]) {
  analyticsWindow.gtag?.(...args);
}

/** Loads gtag.js once; its config call sends the first page view. */
function loadTag(page: Record<string, string | undefined>) {
  analyticsWindow.dataLayer = [];
  analyticsWindow.gtag = function () {
    // gtag.js expects the original arguments object.
    // eslint-disable-next-line prefer-rest-params
    analyticsWindow.dataLayer!.push(arguments);
  };
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  // Sanitized page context comes first, so no hit carries the raw browser URL.
  gtag('set', page);
  gtag('js', new Date());
  gtag('config', measurementId, {
    ...page,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

/** Link target without query or fragment; external links keep only their host. */
function clickTarget(element: Element) {
  const href = element.getAttribute('href');
  if (!href) return undefined;
  const url = new URL(href, window.location.origin);
  return url.origin === window.location.origin ? url.pathname : url.hostname;
}

/**
 * After consent, loads the standard GA4 tag and sends allowlisted page views plus
 * button/link clicks. Every hit uses the sanitized page location, never the raw URL.
 */
export function useAnalyticsTracking(page: AnalyticsPage | null, search: string, allowed: boolean) {
  const location = page && new URL(page.location, window.location.origin);
  if (location) {
    const parameters = new URLSearchParams(search);
    const campaign = Object.entries(launchCampaign);
    if (campaign.every(([key, expected]) => parameters.get(key) === expected)) {
      for (const [key, value] of campaign) location.searchParams.set(key, value);
    }
  }
  const pageLocation = location?.href;
  const pageTitle = page?.title;

  useEffect(() => {
    analyticsWindow[`ga-disable-${measurementId}`] = !allowed;
    if (!allowed && analyticsWindow.gtag) {
      // Withdrawal removes the GA cookies this page set.
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0]?.trim() ?? '';
        if (name.startsWith('_ga')) {
          const domain = window.location.hostname;
          document.cookie = `${name}=; Max-Age=0; path=/`;
          document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
        }
      }
    }
    if (!allowed || !pageLocation) return;
    const context = { page_location: pageLocation, page_title: pageTitle, page_referrer: '' };
    if (analyticsWindow.gtag) {
      gtag('set', context);
      gtag('event', 'page_view', context);
    } else {
      loadTag(context);
    }

    const onClick = (event: MouseEvent) => {
      const element = (event.target as Element | null)?.closest('button, a');
      if (!element) return;
      gtag('event', 'ui_click', {
        element: element.tagName.toLowerCase(),
        label: (element.getAttribute('aria-label') ?? element.textContent ?? '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 80),
        target: clickTarget(element),
      });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, [allowed, pageLocation, pageTitle]);
}
