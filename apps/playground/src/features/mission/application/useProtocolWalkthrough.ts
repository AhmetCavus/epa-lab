import { useCallback, useMemo, useReducer } from 'react';
import { findWalkthrough, presentWalkthrough } from '../data/protocol-walkthroughs';
import {
  initialWalkthrough,
  reduceWalkthrough,
  walkthroughSteps,
  type WalkthroughId,
  type WalkthroughState,
  type WalkthroughCommand,
} from '../domain/protocol-walkthrough';
import type { MissionStage, SimulationExperience } from '../domain/mission-experience';

export function useProtocolWalkthrough(id: WalkthroughId) {
  const definition = findWalkthrough(id);
  const [state, dispatch] = useReducer(
    (current: WalkthroughState, command: WalkthroughCommand) =>
      reduceWalkthrough(current, command, definition),
    initialWalkthrough,
  );
  const events = useMemo(() => presentWalkthrough(definition, state), [definition, state]);
  const advance = useCallback(
    () => dispatch({ type: 'advance', attempt: state.attempt }),
    [state.attempt],
  );
  const finished = state.phase === 'complete' || state.phase === 'failed';
  let primaryAction: SimulationExperience['primaryAction'] = null;
  if (state.phase === 'idle') {
    primaryAction = 'start';
  }
  if (state.phase === 'authorizing') {
    primaryAction = 'advance';
  }
  const titleKeys = {
    idle: 'idle',
    authorizing: 'running',
    complete: 'complete',
    failed: 'failed',
  };
  const experience: SimulationExperience = {
    titleKey: `mission:simulation.lessons.${titleKeys[state.phase]}`,
    descriptionKey: `mission:simulation.lessons.${id}.description`,
    primaryAction,
    tone: state.phase === 'failed' ? 'warning' : 'neutral',
    simulatedSessionEstablished: false,
    participants: definition.participants,
    stages: ['understand', 'follow', 'outcome'].map((stage, index) => {
      let outcome: MissionStage['outcome'] = 'pending';
      if (finished) {
        outcome = state.phase === 'failed' && index === 2 ? 'failed' : 'complete';
      } else if (
        Math.floor((state.revealed / walkthroughSteps(definition, state).length) * 3) === index
      ) {
        outcome = 'current';
      }
      return {
        id: `lesson-stage-${index}`,
        titleKey: `mission:simulation.lessons.stages.${stage}.title`,
        descriptionKey: `mission:simulation.lessons.stages.${stage}.description`,
        outcome,
      };
    }),
  };
  return {
    kind: 'simulation' as const,
    conceptual: false,
    events,
    experience,
    state,
    actions: [
      {
        id: 'start',
        labelKey: 'mission:simulation.actions.start',
        disabled: state.phase !== 'idle',
        primary: primaryAction === 'start',
        invoke: () => dispatch({ type: 'start' }),
      },
      {
        id: 'advance',
        labelKey: 'mission:simulation.actions.advance',
        disabled: state.phase !== 'authorizing',
        primary: primaryAction === 'advance',
        invoke: advance,
      },
      {
        id: 'reset',
        labelKey: 'mission:simulation.actions.reset',
        disabled: state.phase === 'idle',
        primary: false,
        invoke: () => dispatch({ type: 'reset' }),
      },
    ],
    scenarios: [
      { id: 'success', labelKey: 'mission:simulation.lessons.success' },
      { id: 'rejected', labelKey: 'mission:simulation.lessons.rejection' },
    ],
    chooseScenario(value: string) {
      if (value === 'success' || value === 'rejected')
        dispatch({ type: 'scenario', scenario: value });
    },
    advance,
    canAdvance: state.phase === 'authorizing',
    phase: 'ready' as const,
    channels: [
      { kind: 'front', labelKey: 'protocol-flow:channels.front' },
      { kind: 'back', labelKey: 'protocol-flow:channels.back' },
      { kind: 'internal', labelKey: 'protocol-flow:simulation.local' },
    ] as const,
    runId: `simulation:${id}:${state.attempt}`,
    runExpiresAt: undefined,
    resourceResult: null,
    resourceMessageKey: undefined,
    problemKey: undefined,
    messages: [] as readonly string[],
  };
}
export type ProtocolWalkthroughExecution = ReturnType<typeof useProtocolWalkthrough>;
