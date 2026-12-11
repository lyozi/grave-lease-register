import { Box, Flex, FlexProps } from "@chakra-ui/react";
import React from "react";

interface SectionLabelProps extends Omit<FlexProps, "children"> {
  children: React.ReactNode;
  tone?: FlexProps["color"];
}

const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  tone,
  ...rest
}) => (
  <Flex align="center" gap={1.5} mb={1.5} {...rest}>
    <Box w="2px" h="11px" bg="warm" flexShrink={0} aria-hidden="true" />
    <Box as="span" textStyle="sectionLabel" {...(tone ? { color: tone } : {})}>
      {children}
    </Box>
  </Flex>
);

export default SectionLabel;
