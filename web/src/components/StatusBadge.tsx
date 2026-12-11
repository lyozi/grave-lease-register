import { Box, Flex, type FlexProps } from '@chakra-ui/react'
import type { Status } from '../api'
import type { Texts } from '../texts'

// The status is always written out, so it never depends on colour alone.
const looks: Record<Status, FlexProps> = {
  free: { bg: 'surfaceAlt', color: 'textMuted', borderColor: 'borderStrong' },
  active: { bg: 'successSoft', color: 'successText', borderColor: 'successBorder' },
  expiringSoon: { bg: 'warmSoft', color: 'warmText', borderColor: 'warm' },
  expired: { bg: 'dangerSoft', color: 'danger', borderColor: 'dangerBorder' },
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
