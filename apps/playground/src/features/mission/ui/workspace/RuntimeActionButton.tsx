import { useTranslation } from 'react-i18next';
import type { MissionWorkspace } from '../../application/useMissionWorkspace';

type RuntimeAction = NonNullable<MissionWorkspace['execution']>['actions'][number];

export function RuntimeActionButton({
  action,
  labelKey = action.labelKey,
  onInvoke,
}: {
  action: RuntimeAction;
  labelKey?: string;
  onInvoke?: (id: string) => void;
}) {
  const { t } = useTranslation('mission');
  let style = 'mc-button';
  if (action.primary) style += ' mc-primary';
  if (action.id === 'reset') style += ' mc-destructive';
  return (
    <button
      data-runtime-action={action.id}
      className={style}
      disabled={action.disabled}
      onClick={() => {
        onInvoke?.(action.id);
        action.invoke();
      }}
    >
      {t(labelKey)}
    </button>
  );
}
