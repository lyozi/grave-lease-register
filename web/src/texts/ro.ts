import type { Texts } from './en'

export const ro: Texts = {
  languageName: 'Română',
  locale: 'ro-RO',

  appName: 'Registrul concesiunilor de morminte',
  language: 'Limba',
  loading: 'Se încarcă…',
  tryAgain: 'Încercați din nou',

  logIn: 'Autentificare',
  logOut: 'Deconectare',
  userName: 'Nume de utilizator',
  password: 'Parolă',

  graves: 'Morminte',
  section: 'Parcela',
  row: 'Rândul',
  place: 'Locul',
  status: 'Stare',
  leaseholder: 'Concesionar',
  start: 'Data începerii',
  end: 'Data expirării',
  open: 'Deschide',
  filter: 'Filtrare după stare',
  allStatuses: 'Toate stările',
  noMatches: 'Niciun mormânt nu are această stare.',
  graveName: (grave) => `Parcela ${grave.section}, rândul ${grave.row}, locul ${grave.place}`,

  backToList: 'Înapoi la morminte',
  leases: 'Concesiuni',
  noLeases: 'Acest mormânt nu are încă nicio concesiune.',

  renewTitle: 'Prelungirea concesiunii',
  renewHint: 'Concesionarul rămâne același. Datele noii concesiuni se calculează automat.',
  renew: 'Prelungește',
  leaseRenewed: 'Concesiunea a fost prelungită',

  recordTitle: 'Înregistrarea unei concesiuni noi',
  recordHint: 'Data expirării se calculează automat.',
  save: 'Înregistrează concesiunea',
  leaseSaved: 'Concesiunea a fost înregistrată',

  statuses: {
    free: 'Liber',
    active: 'Concesiune activă',
    expiringSoon: 'Expiră în curând',
    expired: 'Concesiune expirată',
  },

  roles: {
    manager: 'administrator',
    viewer: 'vizualizare',
  },

  errors: {
    requestInvalid: 'Serverul nu a putut interpreta cererea.',
    graveNotFound: 'Acest mormânt nu figurează în registru.',
    leaseholderRequired: 'Introduceți numele concesionarului.',
    startInvalid: 'Introduceți o dată de începere validă.',
    startInFuture: 'Data începerii nu poate fi ulterioară zilei de astăzi.',
    leaseOverlaps: 'Mormântul are deja o concesiune pentru o parte din această perioadă. Alegeți altă dată de începere.',
    noLeaseToRenew: 'Acest mormânt nu are nicio concesiune care să poată fi prelungită.',
    leaseStillActive: 'Concesiunea este încă activă, deci nu poate fi prelungită deocamdată.',
    loginFailed: 'Nume de utilizator sau parolă greșită.',
    loginRequired: 'Sesiunea a expirat. Autentificați-vă din nou.',
    notAllowed: 'Nu aveți dreptul să efectuați această operațiune.',
    serverUnreachable: 'Serverul nu poate fi contactat. Verificați conexiunea și încercați din nou.',
    unexpected: 'A apărut o eroare neașteptată. Încercați din nou.',
  },
}
