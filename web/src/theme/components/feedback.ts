import { defineStyleConfig } from "@chakra-ui/react";
import { loaderBounceReduced, REDUCED_MOTION } from "../../styles/animations";
import { css } from "../foundations/motion";

// Chakra spins the ring with a CSS rotation, which MotionConfig does not reach.
// Under reduced motion it pulses in place instead, like LoaderDots (spec §4.4).
export const Spinner = defineStyleConfig({
  baseStyle: {
    color: "accent",
    [REDUCED_MOTION]: {
      animation: `${loaderBounceReduced} ${css.duration.reducedPulse} ease-in-out infinite`,
    },
  },
});

export const Divider = defineStyleConfig({
  baseStyle: { borderColor: "border", opacity: 1 },
});
