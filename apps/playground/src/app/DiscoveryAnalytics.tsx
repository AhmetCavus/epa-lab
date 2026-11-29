import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { publicOAuthRuntime } from './runtime';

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

export function AnalyticsFrame({
  path,
  search,
}: {
  path: '/missions' | '/missions/oauth';
  search: string;
}) {
  const { t } = useTranslation('common');
  const pageLocation = new URL(path, window.location.origin);
  const parameters = new URLSearchParams(search);
  const campaign = Object.entries(launchCampaign);
  if (campaign.every(([key, expected]) => parameters.get(key) === expected)) {
    for (const [key, value] of campaign) pageLocation.searchParams.set(key, value);
  }
  const page = JSON.stringify({
    page_location: pageLocation.href,
    page_referrer: '',
    page_title: path === '/missions' ? 'Auth Protocol Playground' : 'OAuth 2.0 / OpenID Connect',
  });
  const id = JSON.stringify(measurementId);

  // The GA script runs in an opaque-origin child document. It receives approved page
  // context and has no access to parent state, storage or the live OAuth workspace.
  const source = `<!doctype html>
<meta charset="utf-8">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' https://www.googletagmanager.com; connect-src https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com; img-src https://www.googletagmanager.com https://*.google-analytics.com; base-uri ${pageLocation.origin}">
<base href="${pageLocation.origin}${path}">
<script>
  window.dataLayer = [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', ${id}, {
    ...${page}, client_id: crypto.getRandomValues(new Uint32Array(2)).join('.'), send_page_view: false,
    allow_google_signals: false, allow_ad_personalization_signals: false
  });
  gtag('event', 'page_view', { ...${page}, send_to: ${id} });
</script>
<script async referrerpolicy="no-referrer" src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script>`;

  return (
    <iframe
      hidden
      sandbox="allow-scripts"
      referrerPolicy="no-referrer"
      title={t('analytics.frame')}
      srcDoc={source}
    />
  );
}
