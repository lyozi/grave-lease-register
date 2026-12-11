import { Box, Flex, type FlexProps } from '@chakra-ui/react'
import type { Status } from '../api'
import type { Texts } from '../texts'

// The status is always written out, so it never depends on colour alone.
const looks: Record<Status, FlexProps> = {
  free: { bg: 'surfaceAlt', color: 'textMuted', borderColor: 'borderStrong' },
  active: { bg: 'moss.50', color: 'moss.700', borderColor: 'moss.300', _dark: { bg: 'moss.900', color: 'moss.200', borderColor: 'moss.700' } },
  expiringSoon: { bg: 'warmSoft', color: 'brass.700', borderColor: 'warm', _dark: { color: 'brass.100' } },
  expired: { bg: 'dangerSoft', color: 'danger', borderColor: 'brick.200', _dark: { borderColor: 'brick.700' } },
}

export function StatusBadge({ t, status, ...rest }: { t: Texts; status: Status } & FlexProps) {
  return (
    <Flex
      as="span"
      display="inline-flex"
      align="center"
      gap={1.5}
      h="26px"
      px={2.5}
      borderWidth="1px"
      borderRadius="full"
      fontSize="xs"
      fontWeight={600}
      whiteSpace="nowrap"
      flexShrink={0}
      data-status={status}
      {...looks[status]}
      {...rest}
    >
      <Box boxSize="7px" borderRadius="full" bg="currentColor" aria-hidden="true" />
      {t.statuses[status]}
    </Flex>
  )
}
