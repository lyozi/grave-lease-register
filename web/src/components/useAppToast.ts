import { useToast } from "@chakra-ui/react";
import { useMemo } from "react";

const SUCCESS_DURATION_MS = 3000;
const ERROR_DURATION_MS = 5000;
const WARNING_DURATION_MS = 4000;

export interface AppToast {
  success: (title: string, description?: string) => void;
  error: (title: string, description?: string) => void;
  warning: (title: string, description?: string) => void;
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
          isClosable: true,
        });
      },
      error: (title, description) => {
        toast({
          title,
          description,
          status: "error",
          colorScheme: "brick",
          duration: ERROR_DURATION_MS,
          isClosable: true,
        });
      },
      warning: (title, description) => {
        toast({
          title,
          description,
          status: "warning",
          colorScheme: "brass",
          duration: WARNING_DURATION_MS,
          isClosable: true,
        });
      },
    }),
    [toast]
  );
};

export default useAppToast;
