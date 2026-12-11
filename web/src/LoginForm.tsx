import { useState, type FormEvent } from 'react'
import { getErrorCode, send, type ErrorCode, type User } from './api'
import { ErrorMessage, PageTitle } from './parts'
import type { Texts } from './texts'

interface Props {
  t: Texts
  sessionEnded: boolean
  onLogIn: (user: User) => void
}

export function LoginForm({ t, sessionEnded, onLogIn }: Props) {
  const [error, setError] = useState<ErrorCode | null>(sessionEnded ? 'loginRequired' : null)
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = new FormData(event.currentTarget)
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
    <form onSubmit={submit}>
      <PageTitle>{t.logIn}</PageTitle>
      <label>
        {t.userName}
        <input name="name" autoComplete="username" autoCapitalize="none" />
      </label>
      <label>
        {t.password}
        <input name="password" type="password" autoComplete="current-password" />
      </label>
      <ErrorMessage t={t} code={error} />
      <button className="primary" disabled={busy}>{t.logIn}</button>
    </form>
  )
}
