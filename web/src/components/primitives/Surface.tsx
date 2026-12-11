import { Box, BoxProps } from "@chakra-ui/react";
import React from "react";

const Surface: React.FC<BoxProps> = (props) => <Box layerStyle="card" {...props} />;

export default Surface;
