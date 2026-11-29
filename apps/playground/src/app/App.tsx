import { useAppearance } from './useAppearance';
import { SourceLink, ThemeButton } from './SiteControls';
import { SiteFooter, PrivacyPage } from './SiteFooter';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ApplicationHeader, Catalog, OAuthVariants } from '../features/mission';
import { WorkspaceRoute } from './WorkspaceRoute';
import { NotFound } from './NotFound';
import { selectLanguage } from './i18n';
import { executionRuntime, publicOAuthRuntime } from './runtime';
import { AnalyticsFrame, AnalyticsPrompt, useAnalyticsSettings } from './DiscoveryAnalytics';

export function App() {
  const { t, i18n } = useTranslation('common');
  const location = useLocation();
  const appearance = useAppearance();
  const analytics = useAnalyticsSettings();
  const path = location.pathname.replace(/\/$/, '') || '/';
  const isOAuthCatalog = path === '/missions/oauth';
  const canonicalPath =
    path === '/' || path === '/missions' ? '/missions' : isOAuthCatalog ? path : null;
  const analyticsPath = path === '/' ? null : canonicalPath;

  useEffect(() => {
    document.getElementById('main-content')?.focus();
  }, [location.pathname]);

  useEffect(() => {
    document.querySelector('meta[name="description"]')?.setAttribute(
      'content',
      isOAuthCatalog
        ? t('seo.oauthDescription')
        : t('description', {
            context: publicOAuthRuntime && canonicalPath ? 'public' : undefined,
          }),
    );

    if (!publicOAuthRuntime) return;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    document
      .querySelector('meta[name="robots"]')
      ?.setAttribute(
        'content',
        canonicalPath ? 'index, follow, max-image-preview:large' : 'noindex, follow',
      );
    if (!canonicalPath) {
      canonical?.remove();
      return;
    }
    const link = canonical ?? document.createElement('link');
    link.rel = 'canonical';
    link.href = new URL(canonicalPath, window.location.origin).href;
    if (!canonical) document.head.append(link);
  }, [canonicalPath, isOAuthCatalog, t]);

  const languageControl = (
    <label className="language-control">
      <span>{t('language.label')}</span>
      <select value={i18n.language} onChange={(event) => void selectLanguage(event.target.value)}>
        <option value="de" lang="de">
          {t('language.de')}
        </option>
        <option value="en" lang="en">
          {t('language.en')}
        </option>
      </select>
    </label>
  );

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('common:skipLink')}
      </a>
      <ApplicationHeader
        languageControl={
          <>
            <SourceLink compact />
            <ThemeButton {...appearance} />
            {languageControl}
          </>
        }
      />
      {analyticsPath && analytics && analytics.choice === null && (
        <AnalyticsPrompt settings={analytics} />
      )}
      {analyticsPath && analytics?.choice === 'allowed' && (
        <AnalyticsFrame path={analyticsPath} search={location.search} />
      )}
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to={{ pathname: '/missions', search: location.search, hash: location.hash }}
              replace
            />
          }
        />
        <Route
          path="/missions"
          element={<Catalog runtimeEnabled={executionRuntime} publicRuntime={publicOAuthRuntime} />}
        />
        <Route path="/privacy" element={<PrivacyPage analyticsEnabled={Boolean(analytics)} />} />
        <Route
          path="/missions/oauth"
          element={<OAuthVariants runtimeEnabled={executionRuntime} />}
        />
        <Route path="/missions/:missionId/workspace" element={<WorkspaceRoute />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <SiteFooter analytics={analytics} />
    </>
  );
}
