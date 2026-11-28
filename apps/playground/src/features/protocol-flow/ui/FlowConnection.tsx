import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { FlowEvent, FlowParticipant } from '../domain/protocol-flow';

type Message = Extract<FlowEvent, { kind: 'message' }>;

export function FlowConnection({
  event,
  source,
  target,
  sourceIndex,
  targetIndex,
  participantCount,
  playing,
}: {
  event: Message;
  source: FlowParticipant;
  target: FlowParticipant;
  sourceIndex: number;
  targetIndex: number;
  participantCount: number;
  playing: boolean;
}) {
  const arrowId = useId();
  const svg = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = svg.current;
    if (!element) return;

    setWidth(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const from = ((sourceIndex + 0.5) / participantCount) * width;
  const to = ((targetIndex + 0.5) / participantCount) * width;
  const direction = Math.sign(to - from);
  const radius = Math.min(10, Math.abs(to - from) / 2);
  const path = [
    `M${from} 6 V23`,
    `Q${from} 33 ${from + direction * radius} 33`,
    `H${to - direction * radius}`,
    `Q${to} 33 ${to} 23 V6`,
  ].join(' ');

  return (
    <svg
      ref={svg}
      className="flow-path"
      viewBox={width > 0 ? `0 0 ${width} 44` : undefined}
      data-channel={event.channel.kind}
      aria-hidden="true"
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 10 10"
          markerWidth="10"
          markerHeight="10"
          markerUnits="userSpaceOnUse"
          refX="9"
          refY="5"
          orient="auto"
        >
          <path d="M1 1.5 8 5 1 8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </marker>
      </defs>
      {width > 0 && (
        <>
          <path
            d={path}
            vectorEffect="non-scaling-stroke"
            markerEnd={`url(#${arrowId})`}
            data-source={event.sourceActorId}
            data-target={event.targetActorId}
            data-source-participant={source.id}
            data-target-participant={target.id}
            data-channel={event.channel.kind}
          />
          <g key={`${event.id}:${playing}`}>
            <path
              className="flow-signal"
              d={path}
              pathLength="100"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </>
      )}
    </svg>
  );
}
