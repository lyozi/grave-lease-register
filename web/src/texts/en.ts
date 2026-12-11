import type { ErrorCode, Grave, Role, Status } from '../api'

const statuses: Record<Status, string> = {
  free: 'Free',
  active: 'Active',
  expiringSoon: 'Expiring soon',
  expired: 'Expired',
}

const roles: Record<Role, string> = {
  manager: 'manager',
  viewer: 'viewer',
}

const errors: Record<ErrorCode, string> = {
  requestInvalid: 'The server could not understand the request.',
  graveNotFound: 'This grave is not in the register.',
  leaseholderRequired: 'Enter the leaseholder’s name.',
  startInvalid: 'Enter a valid start date.',
  startInFuture: 'The start date cannot be later than today.',
  leaseOverlaps: 'This grave already has a lease on some of these days. Choose another start date.',
  noLeaseToRenew: 'This grave has no lease to renew.',
  leaseStillActive: 'This lease is still active, so it cannot be renewed yet.',
  nameInvalid: 'Choose a user name of 3 to 32 characters: letters without accents, digits, “.”, “-” or “_”.',
  nameTaken: 'This user name is taken. Choose another one.',
  passwordTooShort: 'The password must be at least 8 characters long.',
  passwordMismatch: 'The two passwords are different.',
  tooManyRequests: 'Too many new accounts from this address. Try again in an hour.',
  loginFailed: 'Wrong user name or password.',
  loginRequired: 'Your session has ended. Log in again.',
  notAllowed: 'You do not have permission to do this.',
  serverUnreachable: 'The server cannot be reached. Check the connection and try again.',
  unexpected: 'Something went wrong. Try again.',
}

export const en = {
  languageName: 'English',
  locale: 'en-GB', // how dates are written

  appName: 'Grave Lease Register',
  language: 'Language',
  loading: 'Loading…',
  tryAgain: 'Try again',

  logIn: 'Log in',
  logOut: 'Log out',
  userName: 'User name',
  password: 'Password',

  graves: 'Graves',
  section: 'Section',
  row: 'Row',
  place: 'Place',
  status: 'Status',
  leaseholder: 'Leaseholder',
  start: 'Start date',
  end: 'End date',
  filter: 'Filter by status',
  allStatuses: 'All statuses',
  noMatches: 'No grave matches the search and the filter.',
  graveName: (grave: Grave) => `Section ${grave.section}, row ${grave.row}, place ${grave.place}`,

  backToList: 'Back to the graves',
  leases: 'Leases',
  noLeases: 'This grave has no leases yet.',

  renewTitle: 'Renew the lease',
  renewHint: 'The leaseholder stays the same. The dates of the new lease are calculated for you.',
  renew: 'Renew',
  leaseRenewed: 'The lease has been renewed',

  recordTitle: 'Record a new lease',
  recordHint: 'The end date is calculated for you.',
  save: 'Save lease',
  leaseSaved: 'The lease has been saved',

  // The look copied from the Cemetery Registry.
  tagline: 'Who leases each grave, and until when.',
  menu: 'Menu',
  toDarkMode: 'Switch to dark mode',
  toLightMode: 'Switch to light mode',
  showPassword: 'Show the password',
  hidePassword: 'Hide the password',
  search: 'Search by leaseholder or grave',
  clearSearch: 'Clear the search',
  graveCount: (count: number) => (count === 1 ? '1 grave in the register' : `${count} graves in the register`),
  until: (date: string) => `Until ${date}`,
  noLease: 'No lease yet',
  latest: 'Latest',
  justSaved: 'New',
  grave: 'Grave',
  close: 'Close',
  cancel: 'Cancel',
  newLease: 'New lease',
  renewQuestion: (leaseholder: string) => `Renew the lease held by ${leaseholder}?`,

  // Guests and registration.
  tryWithoutAccount: 'Try it without an account',
  guestHint: 'A guest gets its own copy of the sample graves, which nobody else sees. A guest login lasts one day.',
  asGuestManager: 'Try as a manager',
  asGuestViewer: 'Try as a viewer',
  orLogIn: 'or log in',
  register: 'Create an account',
  registerTitle: 'Create an account',
  registerHint: 'A new account is a manager of its own copy of the sample graves.',
  noAccount: 'No account yet?',
  haveAccount: 'Already have an account?',
  nameRules: '3 to 32 characters: letters without accents, digits, “.”, “-” or “_”.',
  passwordRules: 'At least 8 characters.',
  passwordAgain: 'Password again',
  guestName: 'Guest',

  statuses,
  roles,
  errors,
}

/** What every language must have. A missing text fails the build. */
export type Texts = typeof en
