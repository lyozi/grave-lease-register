import type { Texts } from './en'

export const de: Texts = {
  languageName: 'Deutsch',
  locale: 'de-DE',

  appName: 'Verzeichnis der Grabnutzungsrechte',
  language: 'Sprache',
  loading: 'Wird geladen…',
  tryAgain: 'Erneut versuchen',

  logIn: 'Anmelden',
  logOut: 'Abmelden',
  userName: 'Benutzername',
  password: 'Passwort',

  graves: 'Gräber',
  section: 'Feld',
  row: 'Reihe',
  place: 'Platz',
  status: 'Status',
  leaseholder: 'Nutzungsberechtigte Person',
  start: 'Beginn',
  end: 'Ablaufdatum',
  filter: 'Nach Status filtern',
  allStatuses: 'Alle Status',
  noMatches: 'Kein Grab passt zur Suche und zum Filter.',
  graveName: (grave) => `Feld ${grave.section}, Reihe ${grave.row}, Platz ${grave.place}`,

  backToList: 'Zurück zu den Gräbern',
  leases: 'Nutzungsrechte',
  noLeases: 'Für dieses Grab besteht noch kein Nutzungsrecht.',

  renewTitle: 'Nutzungsrecht verlängern',
  renewHint: 'Die nutzungsberechtigte Person bleibt dieselbe. Beginn und Ablaufdatum werden automatisch berechnet.',
  renew: 'Verlängern',
  leaseRenewed: 'Das Nutzungsrecht wurde verlängert',

  recordTitle: 'Neues Nutzungsrecht eintragen',
  recordHint: 'Das Ablaufdatum wird automatisch berechnet.',
  save: 'Nutzungsrecht eintragen',
  leaseSaved: 'Das Nutzungsrecht wurde eingetragen',

  tagline: 'Wer welches Grab nutzt – und bis wann.',
  menu: 'Menü',
  toDarkMode: 'Zum dunklen Modus wechseln',
  toLightMode: 'Zum hellen Modus wechseln',
  showPassword: 'Passwort anzeigen',
  hidePassword: 'Passwort verbergen',
  search: 'Nach nutzungsberechtigter Person oder Grab suchen',
  clearSearch: 'Suche löschen',
  graveCount: (count) => (count === 1 ? '1 Grab im Verzeichnis' : `${count} Gräber im Verzeichnis`),
  until: (date) => `Bis ${date}`,
  noLease: 'Noch kein Nutzungsrecht',
  latest: 'Aktuellstes',
  justSaved: 'Neu',
  grave: 'Grab',
  close: 'Schließen',
  cancel: 'Abbrechen',
  newLease: 'Neues Nutzungsrecht',
  renewQuestion: (leaseholder) => `Das Nutzungsrecht von ${leaseholder} verlängern?`,

  statuses: {
    free: 'Frei',
    active: 'Gültig',
    expiringSoon: 'Läuft bald ab',
    expired: 'Abgelaufen',
  },

  roles: {
    manager: 'Verwaltung',
    viewer: 'nur Ansicht',
  },

  errors: {
    requestInvalid: 'Der Server konnte die Anfrage nicht verstehen.',
    graveNotFound: 'Dieses Grab ist nicht im Verzeichnis.',
    leaseholderRequired: 'Geben Sie den Namen der nutzungsberechtigten Person ein.',
    startInvalid: 'Geben Sie ein gültiges Datum für den Beginn ein.',
    startInFuture: 'Der Beginn darf nicht in der Zukunft liegen.',
    leaseOverlaps:
      'Für einen Teil dieses Zeitraums besteht an diesem Grab bereits ein Nutzungsrecht. Wählen Sie einen anderen Beginn.',
    noLeaseToRenew: 'Für dieses Grab besteht kein Nutzungsrecht, das verlängert werden kann.',
    leaseStillActive: 'Das Nutzungsrecht ist noch länger gültig und kann deshalb noch nicht verlängert werden.',
    loginFailed: 'Benutzername oder Passwort ist falsch.',
    loginRequired: 'Ihre Sitzung ist abgelaufen. Bitte melden Sie sich erneut an.',
    notAllowed: 'Sie sind dazu nicht berechtigt.',
    serverUnreachable: 'Der Server ist nicht erreichbar. Prüfen Sie die Verbindung und versuchen Sie es erneut.',
    unexpected: 'Es ist ein unerwarteter Fehler aufgetreten. Versuchen Sie es erneut.',
  },
}
