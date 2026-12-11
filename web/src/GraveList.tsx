import { Search2Icon, SmallCloseIcon } from '@chakra-ui/icons'
import { Box, Button, Flex, IconButton, Input, InputGroup, InputLeftElement, InputRightElement, Text } from '@chakra-ui/react'
import { useEffect, useState } from 'react'
import { send, type ErrorCode, type ListedGrave, type Status } from './api'
import { Chip, Logo, PageShell, Surface } from './components/primitives'
import PulseBox from './components/PulseBox'
import { StatusBadge } from './components/StatusBadge'
import { ErrorMessage, PageTitle } from './parts'
import { formatDate, type Texts } from './texts'

export type Filter = Status | 'all'

interface Props {
  t: Texts
  filter: Filter
  onFilter: (filter: Filter) => void
  search: string
  onSearch: (search: string) => void
  onError: (error: unknown) => ErrorCode
}

/** Lower case, without accents, so "Muller" finds "Müller" and "sirhely" finds "sírhely". */
function simplify(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

/** Whether every word searched for is in the grave's name or its leaseholder's. */
function matches(grave: ListedGrave, search: string, t: Texts): boolean {
  const text = simplify(`${t.graveName(grave)} ${grave.latestLease?.leaseholder ?? ''}`)
  return simplify(search).split(/\s+/).every((word) => text.includes(word))
}

export function GraveList({ t, filter, onFilter, search, onSearch, onError }: Props) {
  const [graves, setGraves] = useState<ListedGrave[] | null>(null)
  const [error, setError] = useState<ErrorCode | null>(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setError(null)
    try {
      setGraves(await send<ListedGrave[]>('GET', '/graves'))
    } catch (error) {
      setError(onError(error))
    }
  }

  const found = graves?.filter((grave) => matches(grave, search, t)) ?? []
  const withStatus = (status: Filter) => found.filter((grave) => status === 'all' || grave.status === status)
  const shown = withStatus(filter)
  // Every status has a text, so a new status gets its chip too.
  const statuses = Object.keys(t.statuses) as Status[]

  return (
    <PageShell>
      <PageTitle>{t.graves}</PageTitle>
      <Text color="textMuted" mt={1} mb={6} minH="1.5em">
        {graves && t.graveCount(graves.length)}
      </Text>

      <InputGroup>
        <InputLeftElement pointerEvents="none">
          <Search2Icon color="warm" />
        </InputLeftElement>
        <Input
          placeholder={t.search}
          aria-label={t.search}
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          autoComplete="off"
          enterKeyHint="search"
          pr={search ? 10 : undefined}
        />
        {search && (
          <InputRightElement>
            <IconButton
              aria-label={t.clearSearch}
              icon={<SmallCloseIcon boxSize={5} />}
              variant="ghost"
              size="sm"
              color="textMuted"
              onClick={() => onSearch('')}
            />
          </InputRightElement>
        )}
      </InputGroup>

      {/* The Cemetery Registry's chips. Each says how many graves it would show. */}
      <Flex role="group" aria-label={t.filter} mt={2.5} mb={5} gap={2} flexWrap="wrap">
        {(['all', ...statuses] as Filter[]).map((status) => (
          <Chip
            key={status}
            variant={filter === status ? 'applied' : 'default'}
            aria-pressed={filter === status}
            onClick={() => onFilter(status)}
          >
            {status === 'all' ? t.allStatuses : t.statuses[status]}
            <Box as="span" ml={1.5} opacity={0.75} fontWeight={500}>{graves ? withStatus(status).length : ''}</Box>
          </Chip>
        ))}
      </Flex>

      {error ? (
        <>
          <ErrorMessage t={t} code={error} mb={4} />
          <Button variant="primary" onClick={load}>{t.tryAgain}</Button>
        </>
      ) : !graves ? (
        <Surface aria-busy="true" aria-label={t.loading} p={1}>
          {Array.from({ length: 6 }, (_, index) => <RowSkeleton key={index} />)}
        </Surface>
      ) : shown.length === 0 ? (
        <Surface p={6}>
          <Text color="textMuted">{t.noMatches}</Text>
        </Surface>
      ) : (
        <Surface as="ul" listStyleType="none" p={1}>
          {shown.map((grave) => (
            <Box as="li" key={grave.id} _notLast={{ borderBottomWidth: '1px', borderColor: 'borderSubtle' }}>
              <GraveRow t={t} grave={grave} />
            </Box>
          ))}
        </Surface>
      )}
    </PageShell>
  )
}

/** One grave in the list, drawn like a result row in the Cemetery Registry. */
function GraveRow({ t, grave }: { t: Texts; grave: ListedGrave }) {
  const lease = grave.latestLease
  const litRule = { opacity: 1, transform: 'scaleY(1)' }

  return (
    <Flex
      as="a"
      href={`#grave-${grave.id}`}
      align="center"
      gap={3}
      pl={3}
      pr={3}
      py={3}
      borderRadius="md"
      position="relative"
      transition="background-color 140ms ease"
      _before={{
        content: '""',
        position: 'absolute',
        left: '2px',
        top: '8px',
        bottom: '8px',
        width: '2px',
        borderRadius: 'full',
        bg: 'accent',
        opacity: 0,
        transform: 'scaleY(0.35)',
        transition: 'transform 140ms ease, opacity 140ms ease',
      }}
      _hover={{ bg: 'surfaceAlt', '&::before': litRule }}
      _focusVisible={{ outline: 'none', boxShadow: 'outline', '&::before': litRule }}
    >
      <Flex boxSize="48px" flexShrink={0} align="center" justify="center" bg="surfaceMuted" color="textSubtle" borderRadius="base" aria-hidden="true">
        <Logo boxSize="34px" />
      </Flex>

      <Box flex="1" minW={0}>
        <Text textStyle="serifName" fontSize="lg" color="text">{t.graveName(grave)}</Text>
        <Text fontSize="sm" color={lease ? 'textMuted' : 'textSubtle'} noOfLines={1}>
          {lease ? lease.leaseholder : t.noLease}
        </Text>
        {lease && (
          <Text fontSize="xs" color="textSubtle">{t.until(formatDate(lease.end, t.locale))}</Text>
        )}
        {/* On a phone the status goes under the text, so the name keeps its width. */}
        <StatusBadge t={t} status={grave.status} display={{ base: 'inline-flex', sm: 'none' }} mt={2} />
      </Box>

      <StatusBadge t={t} status={grave.status} display={{ base: 'none', sm: 'inline-flex' }} />
    </Flex>
  )
}

function RowSkeleton() {
  return (
    <Flex align="center" gap={3} px={3} py={3} aria-hidden="true">
      <PulseBox boxSize="48px" flexShrink={0} borderRadius="base" />
      <Box flex="1">
        <PulseBox h="14px" w="45%" borderRadius="sm" />
        <PulseBox h="12px" w="30%" borderRadius="sm" mt={2} />
      </Box>
      <PulseBox h="26px" w="80px" borderRadius="full" />
    </Flex>
  )
}
