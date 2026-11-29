import { Fragment, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import {
  interactionActorIds,
  matchesEventPresentation,
  type FlowEvent,
  type FlowParticipant,
} from '../domain/protocol-flow';
import type { ProtocolPlayback } from '../application/useProtocolPlayback';
import { PlaybackControls } from './PlaybackControls';
import { FlowConnection } from './FlowConnection';

interface RecordedFlowProps {
  events: readonly FlowEvent[];
  participants: readonly FlowParticipant[];
  event: FlowEvent | undefined;
  select: (id: string) => void;
  playback: ProtocolPlayback;
  incomplete: boolean;
  renderIcon: (participant: FlowParticipant) => ReactNode;
  presentation?: 'observed' | 'simulated';
  stepSupplement?: ReactNode;
}

export function RecordedFlow({
  events: providedEvents,
  participants,
  event: providedEvent,
  select,
  playback,
  incomplete,
  renderIcon,
  presentation = 'observed',
  stepSupplement,
}: RecordedFlowProps) {
  const { t } = useTranslation('protocol-flow');
  const events = providedEvents.filter((event) => matchesEventPresentation(event, presentation));
  const event =
    providedEvent && matchesEventPresentation(providedEvent, presentation)
      ? providedEvent
      : undefined;
  const highlighted = event ? interactionActorIds(event) : [];
  const source =
    event?.kind === 'message'
      ? participants.findIndex((entry) => entry.actorIds.includes(event.sourceActorId))
      : -1;
  const target =
    event?.kind === 'message'
      ? participants.findIndex((entry) => entry.actorIds.includes(event.targetActorId))
      : -1;
  const sourceParticipant = participants[source];
  const targetParticipant = participants[target];
  const message =
    event?.kind === 'message' && sourceParticipant && targetParticipant && source !== target
      ? { event, source: sourceParticipant, target: targetParticipant }
      : undefined;
  const observed = event?.visibility === 'observed' ? event.observation : undefined;
  let observerText = t('inspector.noObserver');
  if (event?.visibility === 'simulated') {
    observerText = `${t('simulation.source')} · ${t('simulation.elapsed', { milliseconds: event.simulation.elapsedMs })}`;
  } else if (observed) {
    observerText = `${t('inspector.observer')}: ${observed.observedBy}`;
  }

  let localNoteKey = event ? 'playback.local' : 'playback.empty';
  if (presentation === 'simulated') {
    localNoteKey = event ? 'simulation.local' : 'simulation.empty';
  }
  const emptyDescriptionKey =
    presentation === 'simulated' ? 'simulation.empty' : 'playback.emptyDescription';

  return (
    <div className="recorded-flow" data-playing={playback.playing}>
      <header className="flow-heading">
        <h2>{t('playback.title')}</h2>
        <p>{t(presentation === 'simulated' ? 'simulation.flowNote' : 'playback.reconstruction')}</p>
      </header>
      {incomplete && (
        <p className="flow-gap" role="status">
          {t('playback.incomplete')}
        </p>
      )}
      <div className="flow-layout">
        <div className="flow-main">
          <div
            className="flow-diagram-scroll"
            role="group"
            aria-label={t('playback.participants')}
            tabIndex={0}
          >
            <div
              className="flow-diagram"
              style={participants.length > 4 ? { minWidth: participants.length * 170 } : undefined}
            >
              <div
                className="flow-participants"
                style={{ gridTemplateColumns: `repeat(${participants.length}, minmax(0, 1fr))` }}
              >
                {participants.map((participant) => {
                  const active = participant.actorIds.some((id) => highlighted.includes(id));
                  return (
                    <div
                      className="flow-participant"
                      key={participant.id}
                      data-participant={participant.id}
                      data-active={active}
                    >
                      <Fragment key={active ? event?.id : undefined}>
                        {renderIcon(participant)}
                      </Fragment>
                      <strong>{t(participant.titleKey)}</strong>
                      <span>{t(participant.descriptionKey)}</span>
                    </div>
                  );
                })}
              </div>
              {message ? (
                <FlowConnection
                  event={message.event}
                  source={message.source}
                  target={message.target}
                  sourceIndex={source}
                  targetIndex={target}
                  participantCount={participants.length}
                  playing={playback.playing}
                />
              ) : (
                <div className="flow-connection">
                  <p className="flow-local">{t(localNoteKey)}</p>
                </div>
              )}
            </div>
          </div>
          {message && (
            <p className="flow-route-caption">
              {t('diagram.messageDirection', {
                source: t(message.source.titleKey),
                target: t(message.target.titleKey),
              })}{' '}
              · {t(message.event.channel.labelKey)}
            </p>
          )}
          <label className="flow-progress">
            <span>
              {t(
                presentation === 'simulated' ? 'simulation.position' : 'playback.recordedPosition',
              )}
            </span>
            <input
              type="range"
              min="1"
              max={Math.max(1, events.length)}
              value={Math.max(1, playback.index + 1)}
              disabled={!events.length}
              onChange={(change) => {
                const next = events[Number(change.target.value) - 1];
                if (next) {
                  playback.pause();
                  select(next.id);
                }
              }}
            />
          </label>
          <section className="flow-step" aria-live="polite" aria-atomic="true">
            <div className="flow-step-heading">
              <h3>{t(event?.titleKey ?? 'playback.empty')}</h3>
              <span>
                {t('playback.position', { current: playback.index + 1, total: events.length })}
              </span>
            </div>
            <p>{t(event?.explanationKey ?? emptyDescriptionKey)}</p>
            <p className="flow-observer">{observerText}</p>
          </section>
          {stepSupplement}
        </div>
        <aside className="flow-overview" aria-labelledby="flow-overview-title">
          <h3 id="flow-overview-title">{t('playback.overview')}</h3>
          <ol>
            {events.map((entry, index) => (
              <li key={entry.id}>
                <button
                  aria-pressed={entry.id === event?.id}
                  onClick={() => {
                    playback.pause();
                    select(entry.id);
                  }}
                >
                  <span>{index + 1}</span>
                  <div>
                    <strong>{t(entry.titleKey)}</strong>
                    <small>{t(entry.channel.labelKey)}</small>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
      <PlaybackControls playback={playback} simulated={presentation === 'simulated'} />
    </div>
  );
}
