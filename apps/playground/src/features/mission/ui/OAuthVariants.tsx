import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { oauthVariants, workspacePaths } from '../application/mission-catalog';

export function OAuthVariants({ runtimeEnabled }: { runtimeEnabled: boolean }) {
  const { t } = useTranslation('mission');
  useEffect(() => {
    document.title = `${t('simulation.lessons.groupTitle')} · Auth Protocol Playground`;
  }, [t]);
  return (
    <main id="main-content" className="catalog variant-catalog" tabIndex={-1}>
      <Link to="/missions">{t('common:actions.backArrow')}</Link>
      <h1>{t('simulation.lessons.groupTitle')}</h1>
      <p className="intro-copy">{t('simulation.lessons.groupIntro')}</p>
      <div className="variant-grid">
        {oauthVariants.map((mission) => {
          const paths = workspacePaths(mission, runtimeEnabled);
          const code = mission.execution === 'oauth-standard';
          return (
            <article className="mc-panel variant-card" key={mission.id}>
              <span className="badge">
                {t(paths.live ? 'catalog.availableLive' : 'catalog.availableSimulation')}
              </span>
              <h2>{t(code ? 'simulation.lessons.code' : mission.titleKey)}</h2>
              <p>{t(code ? 'simulation.lessons.codeDescription' : mission.outcomeKey)}</p>
              <Link
                className="button primary"
                to={code ? (paths.preview.split('?')[0] ?? paths.simulation) : paths.simulation}
              >
                {t(code ? 'simulation.lessons.code' : 'catalog.simulationAction')}{' '}
                <span aria-hidden="true">↗</span>
              </Link>
              {code && (
                <Link className="variant-text-link" to={paths.simulation}>
                  {t('catalog.simulationAction')}
                </Link>
              )}
              {code && paths.live && (
                <Link className="variant-text-link" to={paths.live}>
                  {t('catalog.liveAction')}
                </Link>
              )}
              {code && !paths.live && (
                <div>
                  <button className="button secondary" disabled>
                    {t('catalog.liveAction')}
                  </button>
                  <p>{t('catalog.liveUnavailable')}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}
