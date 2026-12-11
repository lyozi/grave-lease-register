import { useEffect, useState } from 'react'
import { getErrorCode, send, type ErrorCode, type Status, type User } from './api'
import { GraveList } from './GraveList'
import { GravePage } from './GravePage'
import { LoginForm } from './LoginForm'
import { ErrorMessage } from './parts'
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
  const [filter, setFilter] = useState<Status | 'all'>('all') // kept here, so it outlives a visit to a grave
  const t = languages[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.appName
  }, [language, t])

  // A link to a grave, and the browser's Back button, change the part of the address after #.
  useEffect(() => {
    const update = () => setGraveId(readGraveId())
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

  return (
    <>
      <header>
        <strong>{t.appName}</strong>
        <label>
          {t.language}
          <select value={language} onChange={(event) => chooseLanguage(event.target.value as Language)}>
            {Object.entries(languages).map(([code, texts]) => (
              <option key={code} value={code} lang={code}>
                {texts.languageName}
              </option>
            ))}
          </select>
        </label>
        {user !== null && user !== 'unknown' && (
          <>
            <span>
              {user.name} ({t.roles[user.role]})
            </span>
            <button onClick={logOut}>{t.logOut}</button>
          </>
        )}
      </header>

      <main>
        {user === null ? (
          <LoginForm t={t} sessionEnded={sessionEnded} onLogIn={logIn} />
        ) : (
          <>
            <ErrorMessage t={t} code={error} />
            {user === 'unknown' ? (
              error ? <button onClick={findUser}>{t.tryAgain}</button> : <p>{t.loading}</p>
            ) : graveId ? (
              <GravePage key={graveId} t={t} graveId={graveId} user={user} onError={handleError} />
            ) : (
              <GraveList t={t} filter={filter} onFilter={setFilter} onError={handleError} />
            )}
          </>
        )}
      </main>
    </>
  )
}
