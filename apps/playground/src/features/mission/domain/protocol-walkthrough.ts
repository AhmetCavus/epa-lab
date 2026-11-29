import type { Actor, FlowParticipant } from '../../protocol-flow/contracts';

export type WalkthroughId = 'device' | 'client-credentials' | 'refresh-token' | 'oidc' | 'saml';
export interface WalkthroughStep {
  readonly id: string;
  readonly source: string;
  readonly target?: string;
  readonly channel: 'front' | 'back' | 'internal';
}
export interface ProtocolWalkthrough {
  readonly id: WalkthroughId;
  readonly missionId: string;
  readonly actors: readonly Actor[];
  readonly participants: readonly FlowParticipant[];
  readonly steps: readonly WalkthroughStep[];
  readonly rejectionAfter: number;
  readonly rejection: WalkthroughStep;
}
export interface WalkthroughState {
  readonly attempt: number;
  readonly revealed: number;
  readonly scenario: 'success' | 'rejected';
  readonly phase: 'idle' | 'authorizing' | 'complete' | 'failed';
}
export type WalkthroughCommand =
  | { readonly type: 'start' }
  | { readonly type: 'reset' }
  | { readonly type: 'advance'; readonly attempt: number }
  | { readonly type: 'scenario'; readonly scenario: 'success' | 'rejected' };
export const initialWalkthrough: WalkthroughState = {
  attempt: 1,
  revealed: 0,
  scenario: 'success',
  phase: 'idle',
};

export function walkthroughSteps(
  definition: ProtocolWalkthrough,
  state: WalkthroughState,
): readonly WalkthroughStep[] {
  return state.scenario === 'rejected'
    ? [...definition.steps.slice(0, definition.rejectionAfter), definition.rejection]
    : definition.steps;
}
export function reduceWalkthrough(
  state: WalkthroughState,
  command: WalkthroughCommand,
  definition: ProtocolWalkthrough,
): WalkthroughState {
  if (command.type === 'reset') {
    return { ...initialWalkthrough, attempt: state.attempt + 1, scenario: state.scenario };
  }
  if (command.type === 'scenario') {
    return state.phase === 'idle' ? { ...state, scenario: command.scenario } : state;
  }
  if (command.type === 'start') {
    return state.phase === 'idle' ? { ...state, phase: 'authorizing', revealed: 1 } : state;
  }
  if (state.phase !== 'authorizing' || command.attempt !== state.attempt) {
    return state;
  }
  const length = walkthroughSteps(definition, state).length;
  const revealed = Math.min(state.revealed + 1, length);
  let phase: WalkthroughState['phase'] = 'authorizing';
  if (revealed === length) {
    phase = state.scenario === 'rejected' ? 'failed' : 'complete';
  }
  return { ...state, revealed, phase };
}
