/** Presentation default only. The BFF independently enforces its own finite allowlist. */
export const syntheticResource = { resourceType: 'Basic', resourceId: 'playground-demo' } as const;

export interface ResourceSelection {
  readonly resourceType: string;
  readonly resourceId: string;
}

export interface SyntheticBasic {
  readonly resourceType: 'Basic';
  readonly id: 'playground-demo';
  readonly code: {
    readonly coding: readonly [
      {
        readonly system: 'https://example.invalid/playground/demo';
        readonly code: 'oauth-learning-demo';
        readonly display: 'Fictional protocol learning resource';
      },
    ];
    readonly text: 'Synthetic non-clinical OAuth demonstration; no patient data';
  };
  readonly meta?: { readonly versionId?: string; readonly lastUpdated?: string };
}

interface ReadResult {
  readonly status: number | null;
  readonly source: 'hapi' | 'bff' | 'boundary' | 'unavailable';
  readonly messageKey: string;
}
export type ResourceReadResult = ReadResult &
  (
    | { readonly outcome: 'allowed'; readonly resource: SyntheticBasic }
    | { readonly outcome: 'denied' | 'not-found' | 'rejected' | 'unavailable' }
    | { readonly outcome: 'throttled'; readonly retryAfterSeconds: number | null }
  );

export type DemoToken = `DEMO_ONLY_${number}_NOT_A_TOKEN`;

export interface SimulatedResourceRequest {
  readonly method: 'GET';
  readonly path: `/fhir/${typeof syntheticResource.resourceType}/${typeof syntheticResource.resourceId}`;
  readonly headers: {
    readonly Authorization: `Bearer ${DemoToken}`;
    readonly Accept: 'application/fhir+json';
  };
}

interface SimulatedPermissionError {
  readonly resourceType: 'OperationOutcome';
  readonly issue: readonly [{ readonly severity: 'error'; readonly code: 'forbidden' }];
}

export type SimulatedResourceResult = {
  readonly source: 'simulated';
  readonly messageKey: string;
} & (
  | {
      readonly status: 200;
      readonly outcome: 'allowed';
      readonly request: SimulatedResourceRequest;
      readonly resource: SyntheticBasic;
    }
  | {
      readonly status: 403;
      readonly outcome: 'denied';
      readonly request: SimulatedResourceRequest;
      readonly body: SimulatedPermissionError;
    }
  | { readonly status: null; readonly outcome: 'conceptual' }
);

export type PresentedResourceResult = ResourceReadResult | SimulatedResourceResult;
