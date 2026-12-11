import { WarningTwoIcon } from '@chakra-ui/icons'
import { Flex, Heading, Text, type FlexProps, type HeadingProps } from '@chakra-ui/react'
import { useEffect, useRef } from 'react'
import type { ErrorCode } from './api'
import type { Texts } from './texts'

// Small pieces that several screens use.

/** Moves the keyboard focus to an element when it appears, so a screen reader reads it out. */
function useFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => ref.current?.focus(), [])
  return ref
}

/** The page's heading. It takes the focus when the page opens. */
export function PageTitle(props: HeadingProps) {
  const ref = useFocus<HTMLHeadingElement>()
  return <Heading ref={ref} tabIndex={-1} as="h1" size="xl" outline="none" {...props} />
}

/** A refusal or failure, in the chosen language. */
export function ErrorMessage({ t, code, ...rest }: { t: Texts; code: ErrorCode | null } & FlexProps) {
  if (!code) return null
  return (
    <Flex
      role="alert"
      align="flex-start"
      gap={2.5}
      px={4}
      py={3}
      bg="dangerSoft"
      color="danger"
      borderWidth="1px"
      borderColor="danger"
      borderRadius="md"
      {...rest}
    >
      <WarningTwoIcon mt="3px" flexShrink={0} aria-hidden />
      <Text fontWeight={500}>{t.errors[code] ?? t.errors.unexpected}</Text>
    </Flex>
  )
}
