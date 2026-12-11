import { Box, Button, Flex, Spinner } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { getErrorCode, send, type ErrorCode, type User } from './api'
import { Header } from './components/Header'
import { PageShell } from './components/primitives'
import { SiteFooter } from './components/SiteFooter'
import { GraveList, type Filter } from './GraveList'
import { GravePage } from './GravePage'
import { LoginForm } from './LoginForm'
import { ErrorMessage } from './parts'
import { duration, easing, seconds } from './theme/foundations/motion'
import { languages, readLanguage, type Language } from './texts'

/** The grave in the address, such as 5 in "/#grave-5". Null means the list. */
function readGraveId(): string | null {
  return location.hash.match(/^#grave-(\d+)$/)?.[1] ?? null
}

export function App() {
  const [language, setLanguage] = useState<Language>(readLanguage)
  const [user, setUser] = useState<User | null | 'unknown'>('unknown')
  const [sessionEnded, setSessionEnded] = useState(false)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [graveId, setGraveId] = useState(readGraveId)
  // Kept here, so they outlive a visit to a grave.
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')
  const t = languages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.appName
  }, [language, t])

  // A link to a grave, and the browser's Back button, change the part of the address after #.
  useEffect(() => {
    const update = () => {
      setGraveId(readGraveId())
      scrollTo({ top: 0 })
    }
    addEventListener('hashchange', update)
    return () => removeEventListener('hashchange', update)
  }, [])

  // Someone who logged in earlier still has the cookie.
  useEffect(() => {
    findUser()
  }, [])

  async function findUser() {
    setError(null)
    try {
      setUser(await send<User>('GET', '/me'))
    } catch (error) {
      const code = getErrorCode(error)
      if (code === 'loginRequired') setUser(null)
      else setError(code)
    }
  }

  function chooseLanguage(language: Language) {
    localStorage.setItem('language', language)
    setLanguage(language)
  }

  function logIn(user: User) {
    setSessionEnded(false)
    setError(null)
    setUser(user)
  }

  async function logOut() {
    setError(null)
    try {
      await send('POST', '/logout')
      location.hash = ''
      setFilter('all')
      setSearch('')
      setUser(null)
    } catch (error) {
      setError(handleError(error))
    }
  }

  /** Returns the error's code. If the session has ended, also goes back to the login. */
  function handleError(error: unknown): ErrorCode {
    const code = getErrorCode(error)
    if (code === 'loginRequired') {
      setUser(null)
      setSessionEnded(true)
    }
    return code
  }

  // Which page is showing. A new page fades in, as in the Cemetery Registry.
  const page = user === null ? 'login' : user === 'unknown' ? 'loading' : graveId ? `grave-${graveId}` : 'list'

  return (
    <Flex direction="column" minH="100dvh">
      <Header
        t={t}
        language={language}
        onLanguage={chooseLanguage}
        user={user === 'unknown' ? null : user}
        onLogOut={logOut}
      />

      <Box as="main" flex="1" bg="page">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: seconds(duration.routeIn), ease: easing.decelerate } }}
        >
          {user === null ? (
            <LoginForm t={t} sessionEnded={sessionEnded} onLogIn={logIn} />
          ) : user === 'unknown' ? (
            <PageShell maxW="480px">
              <ErrorMessage t={t} code={error} mb={4} />
              {error ? (
                <Button variant="primary" onClick={findUser}>{t.tryAgain}</Button>
              ) : (
                <Flex justify="center" py={16}>
                  <Spinner size="xl" label={t.loading} />
                </Flex>
              )}
            </PageShell>
          ) : (
            <>
              {error && (
                <PageShell minH="auto" pb={0}>
                  <ErrorMessage t={t} code={error} />
                </PageShell>
              )}
              {graveId ? (
                <GravePage key={graveId} t={t} graveId={graveId} user={user} onError={handleError} />
              ) : (
                <GraveList t={t} filter={filter} onFilter={setFilter} search={search} onSearch={setSearch} onError={handleError} />
              )}
            </>
          )}
        </motion.div>
      </Box>

      <SiteFooter t={t} />
    </Flex>
  )
}
