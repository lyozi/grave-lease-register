import { useToast } from "@chakra-ui/react";
import { useMemo } from "react";

// The Cemetery Registry's green toast. Without its close button, whose label
// Chakra writes in English; it stays long enough to read instead.
const SUCCESS_DURATION_MS = 6000;

export interface AppToast {
  success: (title: string, description?: string) => void;
}

const useAppToast = (): AppToast => {
  const toast = useToast();

  return useMemo(
    () => ({
      success: (title, description) => {
        toast({
          title,
          description,
          status: "success",
          colorScheme: "moss",
          duration: SUCCESS_DURATION_MS,
          isClosable: false,
        });
      },
    }),
    [toast]
  );
};

export default useAppToast;
