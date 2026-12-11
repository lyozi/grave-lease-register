import { chakra } from "@chakra-ui/react";
import React from "react";
import {
  LOGO_BAND_PATH,
  LOGO_STONE_PATH,
  LOGO_VIEW_BOX,
} from "./logoGeometry";

const Svg = chakra("svg");

interface LogoProps {
  boxSize?: React.ComponentProps<typeof Svg>["boxSize"];
}

const Logo: React.FC<LogoProps> = ({ boxSize = "40px" }) => (
  <Svg
    viewBox={LOGO_VIEW_BOX}
    boxSize={boxSize}
    flexShrink={0}
    aria-hidden="true"
    focusable="false"
  >
    <path fillRule="evenodd" d={LOGO_STONE_PATH} fill="currentColor" />
    <path d={LOGO_BAND_PATH} fill="var(--chakra-colors-warm)" />
  </Svg>
);

export default Logo;
