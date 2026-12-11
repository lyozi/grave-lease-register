import { Box, Button, Divider, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, Input, Stack, Text, VStack } from '@chakra-ui/react'
import { useState, type FormEvent } from 'react'
import { getErrorCode, send, type ErrorCode, type Role, type User } from './api'
import { PasswordInput } from './components/PasswordInput'
import { PageShell, SectionLabel, Surface } from './components/primitives'
import SpinnerOverlay from './components/SpinnerOverlay'
import { ErrorMessage, PageTitle } from './parts'
import type { Texts } from './texts'

interface Props {
  t: Texts
  sessionEnded: boolean
  onLogIn: (user: User) => void
}

/** The errors shown under a field of the registration form rather than above the button. */
const nameErrors: ErrorCode[] = ['nameInvalid', 'nameTaken']
const passwordErrors: ErrorCode[] = ['passwordTooShort', 'passwordMismatch']

/** The Cemetery Registry's login page: one card in the middle. It also starts a guest or registers someone. */
export function LoginForm({ t, sessionEnded, onLogIn }: Props) {
  const [registering, setRegistering] = useState(false)
  const [error, setError] = useState<ErrorCode | null>(sessionEnded ? 'loginRequired' : null)
  const [busy, setBusy] = useState(false)

  /** Sends a login, guest or registration request. A refusal keeps the card and what was typed. */
  async function enter(path: '/login' | '/guest' | '/register', body: object) {
    setBusy(true)
    setError(null)
    try {
      onLogIn(await send<User>('POST', path, body))
    } catch (error) {
      const code = getErrorCode(error)
      setError(code === 'loginRequired' ? 'loginFailed' : code)
      setBusy(false)
    }
  }

  function startAsGuest(role: Role) {
    enter('/guest', { role })
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    const input = new FormData(event.currentTarget as HTMLFormElement)
    const body = { name: input.get('name'), password: input.get('password') }
    if (!registering) return enter('/login', body)
    if (input.get('password') !== input.get('passwordAgain')) return setError('passwordMismatch')
    enter('/register', body)
  }

  function switchForm() {
    setRegistering(!registering)
    setError(null)
  }

  const formError = error && !nameErrors.includes(error) && !passwordErrors.includes(error) ? error : null

  return (
    <PageShell maxW="480px">
      <Surface position="relative" p={{ base: 6, md: 8 }}>
        <SpinnerOverlay isLoading={busy} label={t.loading} />
        <SectionLabel>{t.appName}</SectionLabel>
        <PageTitle size="lg" mb={6}>{registering ? t.registerTitle : t.logIn}</PageTitle>

        {!registering && (
          <Box mb={6} p={4} bg="accentSoft" borderWidth="1px" borderColor="border" borderRadius="md">
            <Text fontWeight={600} mb={1}>{t.tryWithoutAccount}</Text>
            <Text fontSize="sm" color="textMuted" mb={4}>{t.guestHint}</Text>
            <Stack spacing={3}>
              <Button variant="primary" onClick={() => startAsGuest('manager')} isDisabled={busy}>
                {t.asGuestManager}
              </Button>
              <Button variant="secondary" onClick={() => startAsGuest('viewer')} isDisabled={busy}>
                {t.asGuestViewer}
              </Button>
            </Stack>
          </Box>
        )}

        {!registering && (
          <Flex align="center" gap={3} mb={6}>
            <Divider borderColor="border" />
            <Text fontSize="sm" color="textMuted" flexShrink={0}>{t.orLogIn}</Text>
            <Divider borderColor="border" />
          </Flex>
        )}

        {registering && <Text color="textMuted" mb={6}>{t.registerHint}</Text>}

        {/* The key gives each form its own empty fields. */}
        <VStack key={registering ? 'register' : 'login'} as="form" onSubmit={submit} onChange={() => setError(null)}
          spacing={4} align="stretch" noValidate>
          <FormControl isInvalid={!!error && nameErrors.includes(error)}>
            <FormLabel>{t.userName}</FormLabel>
            <Input name="name" size="lg" autoComplete="username" autoCapitalize="none" spellCheck={false} />
            {registering && <FormHelperText color="textMuted">{t.nameRules}</FormHelperText>}
            {error && <FormErrorMessage>{t.errors[error]}</FormErrorMessage>}
          </FormControl>
          <FormControl isInvalid={error === 'passwordTooShort'}>
            <FormLabel>{t.password}</FormLabel>
            <PasswordInput t={t} name="password" autoComplete={registering ? 'new-password' : 'current-password'}
              enterKeyHint={registering ? 'next' : 'go'} />
            {registering && <FormHelperText color="textMuted">{t.passwordRules}</FormHelperText>}
            {error && <FormErrorMessage>{t.errors[error]}</FormErrorMessage>}
          </FormControl>
          {registering && (
            <FormControl isInvalid={error === 'passwordMismatch'}>
              <FormLabel>{t.passwordAgain}</FormLabel>
              <PasswordInput t={t} name="passwordAgain" autoComplete="new-password" enterKeyHint="go" />
              {error && <FormErrorMessage>{t.errors[error]}</FormErrorMessage>}
            </FormControl>
          )}
          <ErrorMessage t={t} code={formError} />
          <Button type="submit" variant="primary" size="lg" w="100%" isDisabled={busy}>
            {registering ? t.register : t.logIn}
          </Button>
        </VStack>

        <Flex justify="center" align="center" gap={1} mt={6} wrap="wrap">
          <Text color="textMuted">{registering ? t.haveAccount : t.noAccount}</Text>
          <Button variant="link" onClick={switchForm}>{registering ? t.logIn : t.register}</Button>
        </Flex>
      </Surface>
    </PageShell>
  )
}
