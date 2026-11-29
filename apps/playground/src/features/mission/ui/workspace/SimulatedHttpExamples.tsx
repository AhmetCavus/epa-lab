import { useTranslation } from 'react-i18next';
import type { SimulatedTokenResponse } from '../../domain/oauth-simulation';
import type { SimulatedResourceRequest } from '../../domain/synthetic-resource';
import { WorkspaceIcon } from './WorkspaceIcon';

export function TokenResponseExample({ body }: Pick<SimulatedTokenResponse, 'body'>) {
  const { t } = useTranslation('mission');

  return (
    <div className="mc-http-example" data-example="token">
      <p className="mc-http-label">
        <WorkspaceIcon name="key" />
        <strong>{t('simulation.http.tokenResponse')}</strong>
      </p>
      <p className="mc-http-note">{t('simulation.http.demoToken')}</p>
      <pre>
        <code>{JSON.stringify(body, null, 2)}</code>
      </pre>
    </div>
  );
}

export function ResourceRequestExample({ request }: { request: SimulatedResourceRequest }) {
  const { t } = useTranslation('mission');
  const requestLine = `${request.method} ${request.path}`;
  const headers = Object.entries(request.headers).map(([name, value]) => `${name}: ${value}`);

  return (
    <div className="mc-http-example" data-example="request">
      <p className="mc-http-label">
        <WorkspaceIcon name="arrow" />
        <strong>{t('simulation.http.clientRequest')}</strong>
      </p>
      <p className="mc-http-note">{t('simulation.http.demoToken')}</p>
      <pre>
        <code>{[requestLine, ...headers].join('\n')}</code>
      </pre>
    </div>
  );
}
