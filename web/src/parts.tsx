import { useEffect, useRef, type ReactNode } from 'react'
import type { ErrorCode, Status } from './api'
import type { Texts } from './texts'

// Small pieces that several screens use.

/** Moves the keyboard focus to an element when it appears, so a screen reader reads it out. */
function useFocus<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => ref.current?.focus(), [])
  return ref
}

export function PageTitle({ children }: { children: ReactNode }) {
  const ref = useFocus<HTMLHeadingElement>()
  return <h1 ref={ref} tabIndex={-1}>{children}</h1>
}

export function SuccessMessage({ children }: { children: ReactNode }) {
  const ref = useFocus<HTMLParagraphElement>()
  return <p ref={ref} tabIndex={-1} role="status" className="message success">{children}</p>
}

export function ErrorMessage({ t, code }: { t: Texts; code: ErrorCode | null }) {
  return code && <p role="alert" className="message error">{t.errors[code] ?? t.errors.unexpected}</p>
}

export function StatusLabel({ t, status }: { t: Texts; status: Status }) {
  return <span className={`status ${status}`}>{t.statuses[status]}</span>
}
