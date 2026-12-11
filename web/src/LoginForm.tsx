import { Button, FormControl, FormLabel, Input, VStack } from '@chakra-ui/react'
import { useState, type FormEvent } from 'react'
import { getErrorCode, send, type ErrorCode, type User } from './api'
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

/** The Cemetery Registry's login page: one card in the middle. */
export function LoginForm({ t, sessionEnded, onLogIn }: Props) {
  const [error, setError] = useState<ErrorCode | null>(sessionEnded ? 'loginRequired' : null)
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    const input = new FormData(event.currentTarget as HTMLFormElement)
    setBusy(true)
    setError(null)
    try {
      onLogIn(await send<User>('POST', '/login', { name: input.get('name'), password: input.get('password') }))
    } catch (error) {
      const code = getErrorCode(error)
      setError(code === 'loginRequired' ? 'loginFailed' : code)
      setBusy(false)
    }
  }

  return (
    <PageShell maxW="480px">
      <Surface as="form" onSubmit={submit} onChange={() => setError(null)} position="relative" p={{ base: 6, md: 8 }}>
        <SpinnerOverlay isLoading={busy} label={t.loading} />
        <SectionLabel>{t.appName}</SectionLabel>
        <PageTitle size="lg" mb={6}>{t.logIn}</PageTitle>

        <VStack spacing={4} align="stretch">
          <FormControl>
            <FormLabel>{t.userName}</FormLabel>
            <Input name="name" size="lg" autoComplete="username" autoCapitalize="none" />
          </FormControl>
          <FormControl>
            <FormLabel>{t.password}</FormLabel>
            <PasswordInput t={t} name="password" autoComplete="current-password" enterKeyHint="go" />
          </FormControl>
          <ErrorMessage t={t} code={error} />
          <Button type="submit" variant="primary" size="lg" w="100%" isDisabled={busy}>
            {t.logIn}
          </Button>
        </VStack>
      </Surface>
    </PageShell>
  )
}
