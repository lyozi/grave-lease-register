import { keyframes } from "@emotion/react";

// Reduced motion stops movement and keeps fades. A consumer swaps each moving
// keyframe for its reduced counterpart under this query (or drops it: floaty).
export const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

export const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;

export const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

export const flicker = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  45%      { opacity: 0.82; transform: scale(0.98); }
  55%      { opacity: 0.96; transform: scale(1.01); }
`;

export const flickerReduced = keyframes`
  0%, 100% { opacity: 1; }
  45%      { opacity: 0.82; }
  55%      { opacity: 0.96; }
`;

// A burnt-out candle's smoke: each puff drifts along its own --dx/--dy, and the
// whole plume breathes. Reduced motion stops the drift and keeps the breathe.
export const smokeDrift = keyframes`
  0%, 100% { transform: translate(0, 0); }
  50%      { transform: translate(var(--dx), var(--dy)); }
`;

export const smokeBreathe = keyframes`
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.72; }
`;

export const floaty = keyframes`
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-5px); }
`;

// Skeleton pulse: a colour swap, not movement, so reduced motion only slows
// it (theme.duration.reducedPulse) rather than stopping it.
export const skeletonShimmer = keyframes`
  from { background-color: var(--chakra-colors-skeleton); }
  to   { background-color: var(--chakra-colors-skeletonPulse); }
`;

export const loaderBounce = keyframes`
  0%, 100% { opacity: 0.35; transform: translateY(0); }
  50%      { opacity: 1; transform: translateY(-5px); }
`;

export const loaderBounceReduced = keyframes`
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 1; }
`;
