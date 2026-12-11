import { AddIcon, ArrowBackIcon } from '@chakra-ui/icons'
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Grid,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  SimpleGrid,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react'
import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react'
import { send, type ErrorCode, type GraveDetails, type Lease, type User } from './api'
import { HeroPanel, PageShell, SectionLabel, Surface } from './components/primitives'
import PulseBox from './components/PulseBox'
import { StatusBadge } from './components/StatusBadge'
import useAppToast from './components/useAppToast'
import { ErrorMessage, PageTitle } from './parts'
import { modalProps } from './theme'
import { formatDate, type Texts } from './texts'

interface Props {
  t: Texts
  graveId: string
  user: User
  onError: (error: unknown) => ErrorCode
}

export function GravePage({ t, graveId, user, onError }: Props) {
  const [grave, setGrave] = useState<GraveDetails | null>(null)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [savedId, setSavedId] = useState<number | null>(null)
  const recordModal = useDisclosure()
  const renewModal = useDisclosure()
  const toast = useAppToast()
  // Where the focus goes when a dialog closes: the Renew button may be gone by then.
  const leasesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    setError(null)
    try {
      setGrave(await send<GraveDetails>('GET', `/graves/${graveId}`))
    } catch (error) {
      setError(onError(error))
    }
  }

  /** Says what was saved, and marks the new lease in the list. */
  async function showSaved(title: string, lease: Lease) {
    toast.success(title, `${formatDate(lease.start, t.locale)} – ${formatDate(lease.end, t.locale)}`)
    setSavedId(lease.id)
    await load()
  }

  const isManager = user.role === 'manager'

  return (
    <PageShell>
      <Button as="a" href="#" variant="link" leftIcon={<ArrowBackIcon />} mb={4}>
        {t.backToList}
      </Button>

      {error && (
        <>
          <ErrorMessage t={t} code={error} mb={4} />
          <Button variant="primary" onClick={load}>{t.tryAgain}</Button>
        </>
      )}
      {!grave && !error && <PageSkeleton label={t.loading} />}

      {grave && (
        <>
          <HeroPanel borderRadius="lg" overflow="hidden" boxShadow="lift" px={{ base: 5, md: 7 }} py={{ base: 5, md: 6 }}>
            <SectionLabel tone="whiteAlpha.700">{t.grave}</SectionLabel>
            <Flex align={{ base: 'flex-start', md: 'center' }} direction={{ base: 'column', md: 'row' }} gap={3} justify="space-between">
              <PageTitle color="heroText" size={{ base: 'lg', md: 'xl' }}>{t.graveName(grave)}</PageTitle>
              <StatusBadge t={t} status={grave.status} />
            </Flex>
            <SimpleGrid columns={3} spacing={4} mt={5} maxW="420px">
              {[[t.section, grave.section], [t.row, grave.row], [t.place, grave.place]].map(([label, value]) => (
                <Box key={label}>
                  <Text textStyle="sectionLabel" color="whiteAlpha.700">{label}</Text>
                  <Text textStyle="serifDisplay" fontSize="3xl">{value}</Text>
                </Box>
              ))}
            </SimpleGrid>
          </HeroPanel>

          <Grid templateColumns={{ base: '1fr', md: isManager ? 'minmax(0, 1.6fr) minmax(0, 1fr)' : '1fr' }} gap={5} mt={6} alignItems="start">
            <Surface p={{ base: 5, md: 6 }}>
              <Box ref={leasesRef} tabIndex={-1} outline="none" _focusVisible={{ boxShadow: 'outline' }} borderRadius="sm">
                <SectionLabel>{t.leases}</SectionLabel>
              </Box>
              <LeaseHistory t={t} leases={grave.leases} savedId={savedId} />
            </Surface>

            {isManager && (
              <VStack spacing={5} align="stretch">
                {grave.canRenew && (
                  <Surface p={{ base: 5, md: 6 }}>
                    <SectionLabel>{t.renewTitle}</SectionLabel>
                    <Text fontSize="sm" color="textMuted" mb={4}>{t.renewHint}</Text>
                    <Button variant="primary" w="100%" onClick={renewModal.onOpen}>{t.renew}</Button>
                  </Surface>
                )}
                <Surface p={{ base: 5, md: 6 }}>
                  <SectionLabel>{t.recordTitle}</SectionLabel>
                  <Text fontSize="sm" color="textMuted" mb={4}>{t.recordHint}</Text>
                  <Button variant="secondary" w="100%" leftIcon={<AddIcon boxSize={3} />} onClick={recordModal.onOpen}>
                    {t.newLease}
                  </Button>
                </Surface>
              </VStack>
            )}
          </Grid>

          {isManager && (
            <>
              <RenewModal
                t={t}
                isOpen={renewModal.isOpen}
                onClose={renewModal.onClose}
                graveId={graveId}
                leaseholder={grave.leases[0]?.leaseholder ?? ''}
                onError={onError}
                onRenewed={(lease) => showSaved(t.leaseRenewed, lease)}
                onRefused={load}
                finalFocusRef={leasesRef}
              />
              <RecordModal
                t={t}
                isOpen={recordModal.isOpen}
                onClose={recordModal.onClose}
                graveId={graveId}
                onError={onError}
                onSaved={(lease) => showSaved(t.leaseSaved, lease)}
                finalFocusRef={leasesRef}
              />
            </>
          )}
        </>
      )}
    </PageShell>
  )
}

/** The leases, the latest first, on a line like a timeline. */
function LeaseHistory({ t, leases, savedId }: { t: Texts; leases: Lease[]; savedId: number | null }) {
  if (leases.length === 0) return <Text color="textMuted" mt={2}>{t.noLeases}</Text>

  return (
    <Box as="ol" listStyleType="none" mt={3} position="relative">
      {leases.map((lease, index) => {
        const isLatest = index === 0
        return (
          <Box
            as="li"
            key={lease.id}
            position="relative"
            pl={7}
            pb={index === leases.length - 1 ? 0 : 5}
            _before={{
              // The line between the dots.
              content: '""',
              position: 'absolute',
              left: '6px',
              top: '14px',
              bottom: index === leases.length - 1 ? 'auto' : '-4px',
              width: '1px',
              bg: 'border',
            }}
          >
            <Box
              position="absolute"
              left={0}
              top="6px"
              boxSize="13px"
              borderRadius="full"
              borderWidth="2px"
              borderColor={isLatest ? 'warm' : 'borderStrong'}
              bg={isLatest ? 'warm' : 'surface'}
              aria-hidden="true"
            />
            <Flex align="center" gap={2} flexWrap="wrap">
              <Text textStyle="serifName" fontSize="xl" color="text">{lease.leaseholder}</Text>
              {isLatest && <Tag>{t.latest}</Tag>}
              {lease.id === savedId && <Tag warm>{t.justSaved}</Tag>}
            </Flex>
            <Flex fontSize="sm" color="textMuted" mt={0.5} columnGap={4} flexWrap="wrap">
              <Text><Box as="span" color="textSubtle">{t.start}: </Box>{formatDate(lease.start, t.locale)}</Text>
              <Text><Box as="span" color="textSubtle">{t.end}: </Box>{formatDate(lease.end, t.locale)}</Text>
            </Flex>
          </Box>
        )
      })}
    </Box>
  )
}

function Tag({ children, warm = false }: { children: string; warm?: boolean }) {
  return (
    <Box
      as="span"
      px={2}
      py="1px"
      borderRadius="full"
      fontSize="11px"
      fontWeight={600}
      letterSpacing="wide"
      textTransform="uppercase"
      bg={warm ? 'warmSoft' : 'accentSoft'}
      color={warm ? 'warmStrong' : 'accent'}
    >
      {children}
    </Box>
  )
}

interface RenewModalProps {
  t: Texts
  isOpen: boolean
  onClose: () => void
  graveId: string
  leaseholder: string
  onError: (error: unknown) => ErrorCode
  onRenewed: (lease: Lease) => Promise<void>
  onRefused: () => Promise<void>
  finalFocusRef: RefObject<HTMLDivElement | null>
}

/** Asks before renewing. The dates of the new lease come from the API. */
function RenewModal({ t, isOpen, onClose, graveId, leaseholder, onError, onRenewed, onRefused, finalFocusRef }: RenewModalProps) {
  const [error, setError] = useState<ErrorCode | null>(null)
  const [busy, setBusy] = useState(false)

  function close() {
    setError(null)
    onClose()
  }

  async function renew() {
    setBusy(true)
    setError(null)
    try {
      const lease = await send<Lease>('POST', `/graves/${graveId}/renewal`)
      close()
      await onRenewed(lease)
    } catch (error) {
      const code = onError(error)
      setError(code)
      // Someone else has just changed it: show what is there now.
      if (code === 'leaseStillActive' || code === 'noLeaseToRenew') await onRefused()
    }
    setBusy(false)
  }

  return (
    <Modal {...modalProps} isOpen={isOpen} onClose={close} finalFocusRef={finalFocusRef}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{t.renewTitle}</ModalHeader>
        <ModalCloseButton aria-label={t.close} />
        <ModalBody>
          <Text fontSize="lg" mb={2}>{t.renewQuestion(leaseholder)}</Text>
          <Text fontSize="sm" color="textMuted">{t.renewHint}</Text>
          <ErrorMessage t={t} code={error} mt={4} />
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={close}>{t.cancel}</Button>
          <Button variant="primary" onClick={renew} isLoading={busy} isDisabled={error === 'leaseStillActive' || error === 'noLeaseToRenew'}>
            {t.renew}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

interface RecordModalProps {
  t: Texts
  isOpen: boolean
  onClose: () => void
  graveId: string
  onError: (error: unknown) => ErrorCode
  onSaved: (lease: Lease) => Promise<void>
  finalFocusRef: RefObject<HTMLDivElement | null>
}

/** The codes that belong to one box of the form. Any other is shown under the form. */
const leaseholderErrors: ErrorCode[] = ['leaseholderRequired']
const startErrors: ErrorCode[] = ['startInvalid', 'startInFuture']

function RecordModal({ t, isOpen, onClose, graveId, onError, onSaved, finalFocusRef }: RecordModalProps) {
  // Kept after a refusal, so nothing typed is lost.
  const [leaseholder, setLeaseholder] = useState('')
  const [start, setStart] = useState('')
  const [error, setError] = useState<ErrorCode | null>(null)
  const [busy, setBusy] = useState(false)
  const firstBox = useRef<HTMLInputElement>(null)

  function close() {
    setError(null)
    onClose()
  }

  async function submit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const lease = await send<Lease>('POST', `/graves/${graveId}/leases`, { leaseholder, start })
      setLeaseholder('')
      setStart('')
      close()
      await onSaved(lease)
    } catch (error) {
      setError(onError(error))
    }
    setBusy(false)
  }

  const fieldError = (codes: ErrorCode[]) => (error && codes.includes(error) ? error : null)
  const otherError = error && !leaseholderErrors.includes(error) && !startErrors.includes(error) ? error : null

  return (
    <Modal {...modalProps} isOpen={isOpen} onClose={close} initialFocusRef={firstBox} finalFocusRef={finalFocusRef}>
      <ModalOverlay />
      {/* noValidate: the browser's own messages would not be in the chosen language. */}
      <ModalContent as="form" onSubmit={submit} noValidate>
        <ModalHeader>{t.recordTitle}</ModalHeader>
        <ModalCloseButton aria-label={t.close} />
        <ModalBody>
          <Text fontSize="sm" color="textMuted" mb={4}>{t.recordHint}</Text>
          <VStack spacing={4} align="stretch">
            <FormControl isInvalid={!!fieldError(leaseholderErrors)}>
              <FormLabel>{t.leaseholder}</FormLabel>
              <Input ref={firstBox} name="leaseholder" autoComplete="off" value={leaseholder}
                onChange={(event) => setLeaseholder(event.target.value)} />
              <FormErrorMessage>{t.errors[fieldError(leaseholderErrors) ?? 'unexpected']}</FormErrorMessage>
            </FormControl>
            <FormControl isInvalid={!!fieldError(startErrors)}>
              <FormLabel>{t.start}</FormLabel>
              <Input name="start" type="date" value={start} onChange={(event) => setStart(event.target.value)} />
              {/* The date box follows the browser's language. This repeats the date in the chosen one. */}
              {start && !fieldError(startErrors) && <FormHelperText>{formatDate(start, t.locale)}</FormHelperText>}
              <FormErrorMessage>{t.errors[fieldError(startErrors) ?? 'unexpected']}</FormErrorMessage>
            </FormControl>
            <ErrorMessage t={t} code={otherError} />
          </VStack>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={close}>{t.cancel}</Button>
          <Button type="submit" variant="primary" isLoading={busy}>{t.save}</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}

function PageSkeleton({ label }: { label: string }) {
  return (
    <Box aria-busy="true" aria-label={label}>
      <PulseBox h={{ base: '160px', md: '180px' }} borderRadius="lg" />
      <PulseBox h="220px" borderRadius="lg" mt={6} />
    </Box>
  )
}
