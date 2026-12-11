import { Box, BoxProps } from "@chakra-ui/react";
import React from "react";

interface EngravedRuleProps extends BoxProps {
  brass?: boolean;
}

const EngravedRule: React.FC<EngravedRuleProps> = ({ brass = false, ...rest }) => (
  <Box
    role="separator"
    h="1px"
    w="100%"
    bg={brass ? "warm" : "border"}
    boxShadow="engravedRule"
    {...rest}
  />
);

export default EngravedRule;
