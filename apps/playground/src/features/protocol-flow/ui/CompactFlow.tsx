import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { FlowParticipant, SimulatedEvent } from '../domain/protocol-flow';

export function CompactFlow({
  event,
  participants,
  renderIcon,
}: {
  event: SimulatedEvent;
  participants: readonly FlowParticipant[];
  renderIcon: (participant: FlowParticipant) => ReactNode;
}) {
  const { t } = useTranslation('protocol-flow');
  const sourceId = event.kind === 'message' ? event.sourceActorId : event.actorId;
  const source = participants.find((entry) => entry.actorIds.includes(sourceId));
  const target =
    event.kind === 'message'
      ? participants.find((entry) => entry.actorIds.includes(event.targetActorId))
      : undefined;

  if (!source) return null;

  const exchange = Boolean(target && target.id !== source.id);
  const outcome = event.simulation.outcome;
  let tone = 'ternary';
  if (outcome === 'allowed' || outcome === 'established') tone = 'positive';
  if (outcome === 'rejected' || outcome === 'denied') tone = 'negative';

  return (
    <div
      className="compact-flow"
      data-tone={tone}
      data-channel={event.channel.kind}
      data-kind={exchange ? 'message' : 'local'}
    >
      <span className="compact-flow-actor" data-source={sourceId}>
        {renderIcon(source)}
        {t(source.titleKey)}
      </span>
      {exchange && target && event.kind === 'message' ? (
        <>
          <span className="compact-flow-connection">
            <span>{t(event.channel.labelKey)}</span>
            <span className="compact-flow-track" aria-hidden="true">
              <span className="compact-flow-signal" />
            </span>
          </span>
          <span className="compact-flow-actor" data-target={event.targetActorId}>
            {renderIcon(target)}
            {t(target.titleKey)}
          </span>
        </>
      ) : (
        <span className="compact-flow-channel">{t('simulation.local')}</span>
      )}
    </div>
  );
}
