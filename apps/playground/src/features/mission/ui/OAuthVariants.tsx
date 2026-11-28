import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { oauthVariants, workspacePaths } from '../application/mission-catalog';
import { WorkspaceIcon } from './workspace/WorkspaceIcon';

export function OAuthVariants({ runtimeEnabled }: { runtimeEnabled: boolean }) {
  const { t } = useTranslation('mission');
  const [code, ...lessons] = oauthVariants;
  const codePaths = workspacePaths(code, runtimeEnabled);
  const title = t('simulation.lessons.groupTitle');

  useEffect(() => {
    document.title = `${title} · Auth Protocol Playground`;
  }, [title]);

  return (
    <main id="main-content" className="catalog variant-catalog" tabIndex={-1}>
      <header className="variant-heading">
        <Link className="variant-back" to="/missions">
          {t('common:actions.backArrow')}
        </Link>
        <h1>{title}</h1>
        <p className="intro-copy">{t('simulation.lessons.groupIntro')}</p>
      </header>

      <article className="variant-card variant-featured">
        <div className="variant-featured-content">
          <h2>{t('simulation.lessons.code')}</h2>
          <p>{t('simulation.lessons.codeDescription')}</p>
          <div className="variant-actions">
            <Link className="button primary" to={codePaths.simulation}>
              <WorkspaceIcon name="play" />
              {t('catalog.simulationAction')}
            </Link>
            {codePaths.live ? (
              <Link className="button secondary" to={codePaths.live}>
                <WorkspaceIcon name="arrow" />
                {t('catalog.liveAction')}
              </Link>
            ) : (
              <button className="button secondary" type="button" disabled>
                {t('catalog.liveAction')}
              </button>
            )}
          </div>
          {!codePaths.live && (
            <p className="variant-availability">{t('catalog.liveUnavailable')}</p>
          )}
        </div>
        <div className="variant-artwork" aria-hidden="true">
          <img src="/assets/oauth-card-header.jpg" alt="" width={800} height={400} />
        </div>
      </article>

      <section className="variant-lessons" aria-labelledby="variant-lessons-title">
        <h2 id="variant-lessons-title">{t('simulation.lessons.moreFlows')}</h2>
        <div className="variant-grid">
          {lessons.map((mission) => (
            <article className="variant-card variant-lesson" key={mission.id}>
              <div className="variant-lesson-copy">
                <h3>{t(mission.titleKey)}</h3>
                <p>{t(mission.outcomeKey)}</p>
              </div>
              <Link
                className="button secondary"
                to={workspacePaths(mission, runtimeEnabled).simulation}
              >
                {t('catalog.simulationAction')}
                <WorkspaceIcon name="arrow" />
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
