import { useEffect, useState, type FormEvent } from 'react'
import { send, type ErrorCode, type GraveDetails, type Lease, type User } from './api'
import { ErrorMessage, PageTitle, StatusLabel, SuccessMessage } from './parts'
import { formatDate, type Texts } from './texts'

interface Props {
  t: Texts
  graveId: string
  user: User
  onError: (error: unknown) => ErrorCode
}

/** The lease just saved, and how it came about. */
interface Saved {
  how: 'leaseSaved' | 'leaseRenewed'
  lease: Lease
}

export function GravePage({ t, graveId, user, onError }: Props) {
  const [grave, setGrave] = useState<GraveDetails | null>(null)
  const [error, setError] = useState<ErrorCode | null>(null)
  const [renewError, setRenewError] = useState<ErrorCode | null>(null)
  const [saved, setSaved] = useState<Saved | null>(null)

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

  async function showSaved(saved: Saved) {
    setSaved(saved)
    await load()
  }

  async function renew() {
    setRenewError(null)
    try {
      const lease = await send<Lease>('POST', `/graves/${graveId}/renewal`)
      await showSaved({ how: 'leaseRenewed', lease })
    } catch (error) {
      const code = onError(error)
      setRenewError(code)
      // Someone else has just renewed it: show their lease.
      if (code === 'leaseStillActive') await load()
    }
  }

  const isManager = user.role === 'manager'

  return (
    <>
      <p><a href="#">{t.backToList}</a></p>
      <ErrorMessage t={t} code={error} />
      {error && <button onClick={load}>{t.tryAgain}</button>}
      {!grave && !error && <p>{t.loading}</p>}

      {grave && (
        <>
          <PageTitle>{t.graveName(grave)}</PageTitle>
          <p>{t.status}: <StatusLabel t={t} status={grave.status} /></p>
          {saved && (
            <SuccessMessage key={saved.lease.id}>
              {t[saved.how]}: {formatDate(saved.lease.start, t.locale)} – {formatDate(saved.lease.end, t.locale)}
            </SuccessMessage>
          )}

          <h2>{t.leases}</h2>
          <LeaseTable t={t} leases={grave.leases} />

          <ErrorMessage t={t} code={renewError} />
          {isManager && grave.canRenew && <RenewForm t={t} onRenew={renew} />}
          {isManager && (
            <RecordForm t={t} graveId={graveId} onError={onError}
              onSaved={(lease) => showSaved({ how: 'leaseSaved', lease })} />
          )}
        </>
      )}
    </>
  )
}

function LeaseTable({ t, leases }: { t: Texts; leases: Lease[] }) {
  if (leases.length === 0) return <p>{t.noLeases}</p>

  return (
    <table>
      <thead>
        <tr>
          <th>{t.leaseholder}</th>
          <th>{t.start}</th>
          <th>{t.end}</th>
        </tr>
      </thead>
      <tbody>
        {leases.map((lease) => (
          <tr key={lease.id}>
            <td data-label={t.leaseholder}>{lease.leaseholder}</td>
            <td data-label={t.start}>{formatDate(lease.start, t.locale)}</td>
            <td data-label={t.end}>{formatDate(lease.end, t.locale)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface RecordFormProps {
  t: Texts
  graveId: string
  onError: (error: unknown) => ErrorCode
  onSaved: (lease: Lease) => Promise<void>
}

function RenewForm({ t, onRenew }: { t: Texts; onRenew: () => Promise<void> }) {
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    await onRenew()
    setBusy(false)
  }

  return (
    <form onSubmit={submit}>
      <h2>{t.renewTitle}</h2>
      <p>{t.renewHint}</p>
      <button className="primary" disabled={busy}>{t.renew}</button>
    </form>
  )
}

function RecordForm({ t, graveId, onError, onSaved }: RecordFormProps) {
  const [start, setStart] = useState('')
  const [error, setError] = useState<ErrorCode | null>(null)
  const [busy, setBusy] = useState(false)

  // The browser keeps what was typed until the form is reset, so nothing is lost after an error.
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const input = new FormData(form)
    setBusy(true)
    setError(null)
    try {
      const lease = await send<Lease>('POST', `/graves/${graveId}/leases`, {
        leaseholder: input.get('leaseholder'),
        start: input.get('start'),
      })
      form.reset()
      setStart('')
      await onSaved(lease)
    } catch (error) {
      setError(onError(error))
    }
    setBusy(false)
  }

  // noValidate: the browser's own messages would not be in the chosen language.
  return (
    <form onSubmit={submit} noValidate>
      <h2>{t.recordTitle}</h2>
      <p>{t.recordHint}</p>
      <label>
        {t.leaseholder}
        <input name="leaseholder" autoComplete="off" aria-invalid={error === 'leaseholderRequired'} />
      </label>
      <label>
        {t.start}
        <input name="start" type="date" onChange={(event) => setStart(event.target.value)}
          aria-invalid={error === 'startInvalid' || error === 'startInFuture'} />
      </label>
      {/* The date box follows the browser's language. This repeats the date in the chosen one. */}
      {start && <p>{formatDate(start, t.locale)}</p>}
      <ErrorMessage t={t} code={error} />
      <button className="primary" disabled={busy}>{t.save}</button>
    </form>
  )
}
