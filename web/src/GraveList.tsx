import { useEffect, useState } from 'react'
import { send, type ErrorCode, type ListedGrave, type Status } from './api'
import { ErrorMessage, PageTitle, StatusLabel } from './parts'
import { formatDate, type Texts } from './texts'

export type Filter = Status | 'all'

interface Props {
  t: Texts
  filter: Filter
  onFilter: (filter: Filter) => void
  onError: (error: unknown) => ErrorCode
}

export function GraveList({ t, filter, onFilter, onError }: Props) {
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

  if (error) {
    return (
      <>
        <ErrorMessage t={t} code={error} />
        <button onClick={load}>{t.tryAgain}</button>
      </>
    )
  }
  if (!graves) return <p>{t.loading}</p>

  const shown = graves.filter((grave) => filter === 'all' || grave.status === filter)

  return (
    <>
      <PageTitle>{t.graves}</PageTitle>
      <label className="filter">
        {t.filter}
        <select value={filter} onChange={(event) => onFilter(event.target.value as Filter)}>
          <option value="all">{t.allStatuses}</option>
          {Object.entries(t.statuses).map(([status, text]) => (
            <option key={status} value={status}>{text}</option>
          ))}
        </select>
      </label>

      {shown.length === 0 ? (
        <p>{t.noMatches}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>{t.section}</th>
              <th>{t.row}</th>
              <th>{t.place}</th>
              <th>{t.status}</th>
              <th>{t.leaseholder}</th>
              <th>{t.end}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* On a phone there are no column headings, so each cell shows its data-label. */}
            {shown.map((grave) => (
              <tr key={grave.id}>
                <td data-label={t.section}>{grave.section}</td>
                <td data-label={t.row}>{grave.row}</td>
                <td data-label={t.place}>{grave.place}</td>
                <td data-label={t.status}><StatusLabel t={t} status={grave.status} /></td>
                <td data-label={t.leaseholder}>{grave.latestLease?.leaseholder ?? '–'}</td>
                <td data-label={t.end}>{grave.latestLease ? formatDate(grave.latestLease.end, t.locale) : '–'}</td>
                <td>
                  <a href={`#grave-${grave.id}`} aria-label={`${t.open}: ${t.graveName(grave)}`}>{t.open}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}
