import { keyframes } from "@emotion/react";

// The Cemetery Registry's keyframes that this app uses.
// Reduced motion stops movement and keeps fades.
export const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)";

// Skeleton pulse: a colour swap, not movement, so reduced motion only slows it.
export const skeletonShimmer = keyframes`
  from { background-color: var(--chakra-colors-skeleton); }
  to   { background-color: var(--chakra-colors-skeletonPulse); }
`;

export const loaderBounceReduced = keyframes`
  0%, 100% { opacity: 0.35; }
  50%      { opacity: 1; }
`;
