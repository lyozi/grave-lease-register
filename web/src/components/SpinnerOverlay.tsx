import { Box, Spinner } from "@chakra-ui/react";
import React from "react";

interface SpinnerOverlayProps {
  isLoading: boolean;
  isTransparent?: boolean;
}

const SpinnerOverlay: React.FC<SpinnerOverlayProps> = ({
  isLoading,
  isTransparent = false,
}) => {
  if (!isLoading) return null;

  return (
    <Box
      position="absolute"
      top="0"
      left="0"
      width="100%"
      height="100%"
      display="flex"
      alignItems="center"
      justifyContent="center"
      backgroundColor={isTransparent ? "transparent" : "scrim"}
      borderRadius="xl"
      zIndex="1000"
    >
      <Spinner size="xl" />
    </Box>
  );
};

export default SpinnerOverlay;
