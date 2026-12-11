// What the API sends. Dates are text: "2051-12-01".

export type Status = 'free' | 'active' | 'expiringSoon' | 'expired'

export type Role = 'manager' | 'viewer'

export interface User {
  name: string
  role: Role
}

export interface Lease {
  id: number
  leaseholder: string
  start: string
  end: string
}

export interface Grave {
  id: number
  section: number
  row: number
  place: number
  status: Status
}

/** A grave in the list. */
export interface ListedGrave extends Grave {
  latestLease: Lease | null
}

/** One grave with all its leases, the latest first. */
export interface GraveDetails extends Grave {
  canRenew: boolean
  leases: Lease[]
}

/** Why something failed. Each code has a sentence in every language. */
export type ErrorCode =
  // Sent by the API: see Refusals.cs.
  | 'requestInvalid'
  | 'graveNotFound'
  | 'leaseholderRequired'
  | 'startInvalid'
  | 'startInFuture'
  | 'leaseOverlaps'
  | 'noLeaseToRenew'
  | 'leaseStillActive'
  | 'nameInvalid'
  | 'passwordTooShort'
  | 'nameTaken'
  // Noticed by the website.
  | 'passwordMismatch'
  | 'tooManyRequests'
  | 'loginFailed'
  | 'loginRequired'
  | 'notAllowed'
  | 'serverUnreachable'
  | 'unexpected'

export class ApiError extends Error {
  code: ErrorCode

  constructor(code: ErrorCode) {
    super(code)
    this.code = code
  }
}

export function getErrorCode(error: unknown): ErrorCode {
  return error instanceof ApiError ? error.code : 'unexpected'
}

/** Sends a request to the API and returns its answer. Throws an ApiError if it is refused or fails. */
export async function send<T>(method: 'GET' | 'POST', path: string, body?: object): Promise<T> {
  let response: Response
  try {
    response = await fetch('/api' + path, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10_000), // give up after 10 seconds
    })
  } catch {
    throw new ApiError('serverUnreachable')
  }

  if (response.status === 401) throw new ApiError('loginRequired')
  if (response.status === 403) throw new ApiError('notAllowed')
  if (response.status === 429) throw new ApiError('tooManyRequests')
  if (response.status === 204) return undefined as T // no content

  const answer = await response.json()
  if (!response.ok) throw new ApiError(answer.code)
  return answer
}
