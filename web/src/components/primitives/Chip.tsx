import { ChevronDownIcon } from "@chakra-ui/icons";
import { chakra, forwardRef, HTMLChakraProps, useStyleConfig } from "@chakra-ui/react";
import React from "react";

export interface ChipProps extends HTMLChakraProps<"button"> {
  variant?: "default" | "applied" | "ghost";
  icon?: React.ReactElement;
  // A trailing chevron, for a chip that opens a sheet.
  caret?: boolean;
}

// Forwards its ref and spreads the rest, so a PopoverTrigger can clone it with
// aria-haspopup, aria-expanded and its own click handler.
// The label has its own span so a chip wider than its row clips only the words,
// never the icon or caret; the full label stays in the accessible name and title.
const Chip = forwardRef<ChipProps, "button">(
  ({ variant, icon, caret = false, children, title, ...rest }, ref) => {
    const styles = useStyleConfig("Chip", { variant });
    return (
      <chakra.button
        ref={ref}
        type="button"
        __css={styles}
        title={title ?? (typeof children === "string" ? children : undefined)}
        {...rest}
      >
        {icon}
        <chakra.span minW={0} overflow="hidden" textOverflow="ellipsis">
          {children}
        </chakra.span>
        {caret && <ChevronDownIcon aria-hidden />}
      </chakra.button>
    );
  }
);

export default Chip;
