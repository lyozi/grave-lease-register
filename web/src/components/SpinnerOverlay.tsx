import { Box, Spinner } from "@chakra-ui/react";
import React from "react";

interface SpinnerOverlayProps {
  isLoading: boolean;
  // What a screen reader says, in the chosen language.
  label: string;
}

const SpinnerOverlay: React.FC<SpinnerOverlayProps> = ({
  isLoading,
  label,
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
      backgroundColor="scrim"
      borderRadius="xl"
      zIndex="1000"
    >
      <Spinner size="xl" label={label} />
    </Box>
  );
};

export default SpinnerOverlay;
