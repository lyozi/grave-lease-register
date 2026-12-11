import { Box, BoxProps, usePrefersReducedMotion } from "@chakra-ui/react";
import React from "react";
import { skeletonShimmer } from "../styles/animations";
import { css } from "../theme/foundations/motion";

// One pulsing block, shared by every skeleton piece. Reduced motion keeps the
// pulse (it's a colour change, not movement) but slows it per §4.1.
const PulseBox: React.FC<BoxProps> = ({ sx, ...rest }) => {
  const reduce = usePrefersReducedMotion({ ssr: false });
  const duration = reduce ? css.duration.reducedPulse : css.duration.pulse;

  return (
    <Box
      bg="skeleton"
      data-testid="pulse"
      sx={{
        animation: `${skeletonShimmer} ${duration} linear infinite alternate`,
        ...sx,
      }}
      {...rest}
    />
  );
};

export default PulseBox;
