import { Box, BoxProps } from "@chakra-ui/react";
import React from "react";

const HeroPanel: React.FC<BoxProps> = ({ children, ...rest }) => (
  <Box
    layerStyle="hero"
    position="relative"
    px={{ base: 4, md: 6 }}
    py={{ base: 4, md: 5 }}
    {...rest}
  >
    {children}
    <Box
      position="absolute"
      left={0}
      right={0}
      bottom={0}
      h="2px"
      bg="warm"
      opacity={0.85}
      aria-hidden="true"
    />
  </Box>
);

export default HeroPanel;
