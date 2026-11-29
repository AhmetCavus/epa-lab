import type { Mission } from '../domain/mission';
import type {
  ProtocolWalkthrough,
  WalkthroughId,
  WalkthroughState,
} from '../domain/protocol-walkthrough';
import { walkthroughSteps } from '../domain/protocol-walkthrough';
import { parseSimulationEvent } from './simulation-contract';

export const protocolWalkthroughs: readonly ProtocolWalkthrough[] = [
  {
    id: 'device',
    missionId: 'oauth-device',
    actors: [
      {
        id: 'device',
        labelKey: 'mission:simulation.lessons.actors.device.label',
        roleKey: 'mission:simulation.lessons.actors.device.role',
        descriptionKey: 'mission:simulation.lessons.actors.device.description',
      },
      {
        id: 'browser',
        labelKey: 'mission:simulation.lessons.actors.browser.label',
        roleKey: 'mission:simulation.lessons.actors.browser.role',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
      },
      {
        id: 'authorization-server',
        labelKey: 'mission:simulation.lessons.actors.authorization-server.label',
        roleKey: 'mission:simulation.lessons.actors.authorization-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
      },
      {
        id: 'resource-server',
        labelKey: 'mission:simulation.lessons.actors.resource-server.label',
        roleKey: 'mission:simulation.lessons.actors.resource-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
      },
    ],
    participants: [
      {
        id: 'device',
        actorIds: ['device'],
        titleKey: 'mission:simulation.lessons.actors.device.label',
        descriptionKey: 'mission:simulation.lessons.actors.device.description',
        icon: 'server',
      },
      {
        id: 'browser',
        actorIds: ['browser'],
        titleKey: 'mission:simulation.lessons.actors.browser.label',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
        icon: 'browser',
      },
      {
        id: 'authorization-server',
        actorIds: ['authorization-server'],
        titleKey: 'mission:simulation.lessons.actors.authorization-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
        icon: 'key',
      },
      {
        id: 'resource-server',
        actorIds: ['resource-server'],
        titleKey: 'mission:simulation.lessons.actors.resource-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
        icon: 'database',
      },
    ],
    steps: [
      {
        id: 'request',
        source: 'device',
        target: 'authorization-server',
        channel: 'back',
      },
      {
        id: 'instructions',
        source: 'authorization-server',
        target: 'device',
        channel: 'back',
      },
      {
        id: 'browser-approval',
        source: 'browser',
        target: 'authorization-server',
        channel: 'front',
      },
      {
        id: 'pending',
        source: 'device',
        target: 'authorization-server',
        channel: 'back',
      },
      {
        id: 'slow-down',
        source: 'authorization-server',
        target: 'device',
        channel: 'back',
      },
      {
        id: 'approve',
        source: 'authorization-server',
        channel: 'internal',
      },
      {
        id: 'issue',
        source: 'authorization-server',
        target: 'device',
        channel: 'back',
      },
      {
        id: 'access',
        source: 'device',
        target: 'resource-server',
        channel: 'back',
      },
    ],
    rejectionAfter: 4,
    rejection: {
      id: 'expired',
      source: 'authorization-server',
      target: 'device',
      channel: 'back',
    },
  },
  {
    id: 'client-credentials',
    missionId: 'oauth-client-credentials',
    actors: [
      {
        id: 'service-client',
        labelKey: 'mission:simulation.lessons.actors.service-client.label',
        roleKey: 'mission:simulation.lessons.actors.service-client.role',
        descriptionKey: 'mission:simulation.lessons.actors.service-client.description',
      },
      {
        id: 'authorization-server',
        labelKey: 'mission:simulation.lessons.actors.authorization-server.label',
        roleKey: 'mission:simulation.lessons.actors.authorization-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
      },
      {
        id: 'resource-server',
        labelKey: 'mission:simulation.lessons.actors.resource-server.label',
        roleKey: 'mission:simulation.lessons.actors.resource-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
      },
    ],
    participants: [
      {
        id: 'service-client',
        actorIds: ['service-client'],
        titleKey: 'mission:simulation.lessons.actors.service-client.label',
        descriptionKey: 'mission:simulation.lessons.actors.service-client.description',
        icon: 'server',
      },
      {
        id: 'authorization-server',
        actorIds: ['authorization-server'],
        titleKey: 'mission:simulation.lessons.actors.authorization-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
        icon: 'key',
      },
      {
        id: 'resource-server',
        actorIds: ['resource-server'],
        titleKey: 'mission:simulation.lessons.actors.resource-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
        icon: 'database',
      },
    ],
    steps: [
      {
        id: 'request',
        source: 'service-client',
        target: 'authorization-server',
        channel: 'back',
      },
      {
        id: 'validate',
        source: 'authorization-server',
        channel: 'internal',
      },
      {
        id: 'issue',
        source: 'authorization-server',
        target: 'service-client',
        channel: 'back',
      },
      {
        id: 'access',
        source: 'service-client',
        target: 'resource-server',
        channel: 'back',
      },
      {
        id: 'decision',
        source: 'resource-server',
        channel: 'internal',
      },
    ],
    rejectionAfter: 1,
    rejection: {
      id: 'invalid-client',
      source: 'authorization-server',
      target: 'service-client',
      channel: 'back',
    },
  },
  {
    id: 'refresh-token',
    missionId: 'oauth-refresh-token',
    actors: [
      {
        id: 'bff',
        labelKey: 'mission:simulation.lessons.actors.bff.label',
        roleKey: 'mission:simulation.lessons.actors.bff.role',
        descriptionKey: 'mission:simulation.lessons.actors.bff.description',
      },
      {
        id: 'authorization-server',
        labelKey: 'mission:simulation.lessons.actors.authorization-server.label',
        roleKey: 'mission:simulation.lessons.actors.authorization-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
      },
      {
        id: 'resource-server',
        labelKey: 'mission:simulation.lessons.actors.resource-server.label',
        roleKey: 'mission:simulation.lessons.actors.resource-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
      },
    ],
    participants: [
      {
        id: 'bff',
        actorIds: ['bff'],
        titleKey: 'mission:simulation.lessons.actors.bff.label',
        descriptionKey: 'mission:simulation.lessons.actors.bff.description',
        icon: 'server',
      },
      {
        id: 'authorization-server',
        actorIds: ['authorization-server'],
        titleKey: 'mission:simulation.lessons.actors.authorization-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
        icon: 'key',
      },
      {
        id: 'resource-server',
        actorIds: ['resource-server'],
        titleKey: 'mission:simulation.lessons.actors.resource-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.resource-server.description',
        icon: 'database',
      },
    ],
    steps: [
      {
        id: 'prior-grant',
        source: 'bff',
        channel: 'internal',
      },
      {
        id: 'request',
        source: 'bff',
        target: 'authorization-server',
        channel: 'back',
      },
      {
        id: 'validate',
        source: 'authorization-server',
        channel: 'internal',
      },
      {
        id: 'issue',
        source: 'authorization-server',
        target: 'bff',
        channel: 'back',
      },
      {
        id: 'rotation',
        source: 'bff',
        channel: 'internal',
      },
      {
        id: 'access',
        source: 'bff',
        target: 'resource-server',
        channel: 'back',
      },
    ],
    rejectionAfter: 2,
    rejection: {
      id: 'invalid-grant',
      source: 'authorization-server',
      target: 'bff',
      channel: 'back',
    },
  },
  {
    id: 'oidc',
    missionId: 'openid-connect',
    actors: [
      {
        id: 'browser',
        labelKey: 'mission:simulation.lessons.actors.browser.label',
        roleKey: 'mission:simulation.lessons.actors.browser.role',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
      },
      {
        id: 'bff',
        labelKey: 'mission:simulation.lessons.actors.bff.label',
        roleKey: 'mission:simulation.lessons.actors.bff.role',
        descriptionKey: 'mission:simulation.lessons.actors.bff.description',
      },
      {
        id: 'authorization-server',
        labelKey: 'mission:simulation.lessons.actors.authorization-server.label',
        roleKey: 'mission:simulation.lessons.actors.authorization-server.role',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
      },
    ],
    participants: [
      {
        id: 'browser',
        actorIds: ['browser'],
        titleKey: 'mission:simulation.lessons.actors.browser.label',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
        icon: 'browser',
      },
      {
        id: 'bff',
        actorIds: ['bff'],
        titleKey: 'mission:simulation.lessons.actors.bff.label',
        descriptionKey: 'mission:simulation.lessons.actors.bff.description',
        icon: 'server',
      },
      {
        id: 'authorization-server',
        actorIds: ['authorization-server'],
        titleKey: 'mission:simulation.lessons.actors.authorization-server.label',
        descriptionKey: 'mission:simulation.lessons.actors.authorization-server.description',
        icon: 'key',
      },
    ],
    steps: [
      {
        id: 'request',
        source: 'bff',
        channel: 'internal',
      },
      {
        id: 'authorize',
        source: 'browser',
        target: 'authorization-server',
        channel: 'front',
      },
      {
        id: 'callback',
        source: 'browser',
        target: 'bff',
        channel: 'front',
      },
      {
        id: 'exchange',
        source: 'bff',
        target: 'authorization-server',
        channel: 'back',
      },
      {
        id: 'validate',
        source: 'bff',
        channel: 'internal',
      },
      {
        id: 'identity',
        source: 'bff',
        channel: 'internal',
      },
    ],
    rejectionAfter: 4,
    rejection: {
      id: 'nonce-mismatch',
      source: 'bff',
      channel: 'internal',
    },
  },
  {
    id: 'saml',
    missionId: 'saml-basics',
    actors: [
      {
        id: 'browser',
        labelKey: 'mission:simulation.lessons.actors.browser.label',
        roleKey: 'mission:simulation.lessons.actors.browser.role',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
      },
      {
        id: 'service-provider',
        labelKey: 'mission:simulation.lessons.actors.service-provider.label',
        roleKey: 'mission:simulation.lessons.actors.service-provider.role',
        descriptionKey: 'mission:simulation.lessons.actors.service-provider.description',
      },
      {
        id: 'identity-provider',
        labelKey: 'mission:simulation.lessons.actors.identity-provider.label',
        roleKey: 'mission:simulation.lessons.actors.identity-provider.role',
        descriptionKey: 'mission:simulation.lessons.actors.identity-provider.description',
      },
    ],
    participants: [
      {
        id: 'browser',
        actorIds: ['browser'],
        titleKey: 'mission:simulation.lessons.actors.browser.label',
        descriptionKey: 'mission:simulation.lessons.actors.browser.description',
        icon: 'browser',
      },
      {
        id: 'service-provider',
        actorIds: ['service-provider'],
        titleKey: 'mission:simulation.lessons.actors.service-provider.label',
        descriptionKey: 'mission:simulation.lessons.actors.service-provider.description',
        icon: 'server',
      },
      {
        id: 'identity-provider',
        actorIds: ['identity-provider'],
        titleKey: 'mission:simulation.lessons.actors.identity-provider.label',
        descriptionKey: 'mission:simulation.lessons.actors.identity-provider.description',
        icon: 'key',
      },
    ],
    steps: [
      {
        id: 'visit',
        source: 'browser',
        target: 'service-provider',
        channel: 'front',
      },
      {
        id: 'request',
        source: 'service-provider',
        target: 'browser',
        channel: 'front',
      },
      {
        id: 'identity',
        source: 'browser',
        target: 'identity-provider',
        channel: 'front',
      },
      {
        id: 'response',
        source: 'identity-provider',
        target: 'browser',
        channel: 'front',
      },
      {
        id: 'acs',
        source: 'browser',
        target: 'service-provider',
        channel: 'front',
      },
      {
        id: 'validate',
        source: 'service-provider',
        channel: 'internal',
      },
      {
        id: 'session',
        source: 'service-provider',
        channel: 'internal',
      },
    ],
    rejectionAfter: 5,
    rejection: {
      id: 'audience-mismatch',
      source: 'service-provider',
      channel: 'internal',
    },
  },
];

export function findWalkthrough(id: WalkthroughId): ProtocolWalkthrough {
  const found = protocolWalkthroughs.find((entry) => entry.id === id);
  if (!found) throw new Error('Unknown local walkthrough');
  return found;
}

export const walkthroughMissions: readonly Mission[] = protocolWalkthroughs.map((definition) => ({
  id: definition.missionId,
  family: definition.id === 'saml' ? 'saml' : 'oauth',
  walkthroughId: definition.id,
  titleKey: `mission:simulation.lessons.${definition.id}.title`,
  subtitleKey: `mission:simulation.lessons.${definition.id}.title`,
  outcomeKey: `mission:simulation.lessons.${definition.id}.description`,
  objectiveKey: `mission:simulation.lessons.${definition.id}.description`,
  topicKeys: [],
  availability: 'fixture',
  previewLabelKey: 'mission:catalog.simulationAction',
  illustration: definition.id === 'saml' ? 'federation' : 'identity',
  groups: [
    {
      id: definition.id,
      labelKey: `mission:simulation.lessons.${definition.id}.title`,
      actors: definition.actors,
    },
  ],
  channels: [],
  checkpoints: [],
  preview: {
    kind: 'fixture',
    noteKey: 'mission:simulation.disclaimer',
    loadLabelKey: 'mission:catalog.simulationAction',
    events: [],
  },
}));

export function presentWalkthrough(definition: ProtocolWalkthrough, state: WalkthroughState) {
  const traceId = `simulation:${definition.id}:${state.attempt}`;
  return walkthroughSteps(definition, state)
    .slice(0, state.revealed)
    .map((step, index) => {
      const outcome =
        index === state.revealed - 1 && state.phase === 'failed' ? 'rejected' : 'succeeded';
      const prefix = `mission:simulation.lessons.${definition.id}.steps.${step.id}`;
      return parseSimulationEvent({
        id: `${traceId}:${step.id}`,
        titleKey: `${prefix}.title`,
        summaryKey: `${prefix}.summary`,
        explanationKey: `${prefix}.explanation`,
        visibility: 'simulated',
        evidence: [],
        ...(step.target
          ? {
              kind: 'message',
              sourceActorId: step.source,
              targetActorId: step.target,
              channel: { kind: step.channel, labelKey: `protocol-flow:channels.${step.channel}` },
            }
          : {
              kind: 'internal',
              actorId: step.source,
              channel: { kind: 'internal', labelKey: 'protocol-flow:simulation.local' },
            }),
        simulation: {
          traceId,
          sequence: index + 1,
          elapsedMs: index * 800,
          outcome,
          outcomeKey: `protocol-flow:simulation.outcomes.${outcome}`,
          conceptual: false,
        },
      });
    });
}
