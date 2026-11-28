import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SourceLink } from './SiteControls';

function StorageDialog({ close }: { close: () => void }) {
  const { t } = useTranslation('common');
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);
  return (
    <dialog
      className="shell-storage-dialog"
      ref={dialog}
      onClose={close}
      aria-labelledby="storage-dialog-title"
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current?.close();
      }}
    >
      <h2 id="storage-dialog-title">{t('site.storage')}</h2>
      <p>{t('site.storageText')}</p>
      <p>{t('site.liveStorage')}</p>
      <p>{t('site.noTracking')}</p>
      <Link to="/privacy" onClick={() => dialog.current?.close()}>
        {t('site.privacy')}
      </Link>
      <form method="dialog">
        <button className="mc-button">{t('site.close')}</button>
      </form>
    </dialog>
  );
}
export function SiteFooter() {
  const { t, i18n } = useTranslation('common');
  const [settings, setSettings] = useState(false);
  const locale = i18n.resolvedLanguage === 'en' ? 'en' : 'de';
  return (
    <footer className="site-footer shell-footer">
      <div>
        <Link to="/missions">
          <strong>Auth Protocol Playground</strong>
        </Link>
        <p>{t('footer.publicNotice')}</p>
      </div>
      <nav aria-label={t('site.legal')}>
        <Link to="/privacy">{t('site.privacy')}</Link>
        <button type="button" onClick={() => setSettings(true)}>
          {t('site.storage')}
        </button>
        <a
          href={`https://yappai.de/${locale}/${locale === 'de' ? 'impressum' : 'imprint'}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('site.imprint')}
        </a>
        <SourceLink />
      </nav>
      <a href="https://yappai.de/" target="_blank" rel="noopener noreferrer">
        {t('site.product')} <strong>{t('site.operatorBrand')}</strong>
      </a>
      {settings && <StorageDialog close={() => setSettings(false)} />}
    </footer>
  );
}
export function PrivacyPage() {
  const { t } = useTranslation('common');
  useEffect(() => {
    document.title = `${t('site.privacy')} · Auth Protocol Playground`;
  }, [t]);
  return (
    <main id="main-content" className="catalog shell-privacy" tabIndex={-1}>
      <Link to="/missions">{t('actions.backArrow')}</Link>
      <h1>{t('site.privacy')}</h1>
      <section>
        <h2>{t('site.storage')}</h2>
        <p>{t('site.storageText')}</p>
        <p>{t('site.liveStorage')}</p>
        <p>{t('site.noTracking')}</p>
      </section>
      <section>
        <h2>{t('site.usage')}</h2>
        <p>{t('site.usageText')}</p>
      </section>
      <section>
        <h2>{t('site.contact')}</h2>
        <p>
          {t('site.contactText')} <a href="mailto:ahmet.cavus@yappai.de">{t('site.email')}</a>
        </p>
        <p>{t('site.hosting')}</p>
      </section>
    </main>
  );
}
