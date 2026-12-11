import { Box, BoxProps } from "@chakra-ui/react";
import React from "react";
import { CONTENT_H, PAGE_MAX_W } from "../../styles/layout";

interface PageShellProps extends BoxProps {
  maxW?: BoxProps["maxW"];
}

const PageShell: React.FC<PageShellProps> = ({
  children,
  maxW = PAGE_MAX_W,
  ...rest
}) => (
  <Box
    minH={CONTENT_H}
    w="100%"
    px={{ base: 4, md: 6 }}
    py={{ base: 6, md: 10 }}
    {...rest}
  >
    <Box maxW={maxW} mx="auto" w="100%">
      {children}
    </Box>
  </Box>
);

export default PageShell;
