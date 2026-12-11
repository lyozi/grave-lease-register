import { extendTheme } from "@chakra-ui/react";
import { components } from "./components";
import { colors } from "./foundations/colors";
import { layerStyles } from "./foundations/layerStyles";
import { transition } from "./foundations/motion";
import { radii } from "./foundations/radii";
import { shadows } from "./foundations/shadows";
import { textStyles } from "./foundations/textStyles";
import { fonts, letterSpacings } from "./foundations/typography";
import { semanticTokens } from "./semanticTokens";
import { styles } from "./styles";

export const theme = extendTheme({
  config: { initialColorMode: "system", useSystemColorMode: false },
  colors,
  fonts,
  letterSpacings,
  radii,
  shadows,
  transition,
  textStyles,
  layerStyles,
  semanticTokens,
  styles,
  components,
});

export { modalProps } from "./components";
