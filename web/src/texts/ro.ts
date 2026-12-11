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
  filter: 'Filtrare după stare',
  allStatuses: 'Toate stările',
  noMatches: 'Niciun mormânt nu corespunde căutării și filtrului.',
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

  tagline: 'Cine concesionează fiecare mormânt și până când.',
  menu: 'Meniu',
  toDarkMode: 'Treceți la modul întunecat',
  toLightMode: 'Treceți la modul luminos',
  showPassword: 'Afișați parola',
  hidePassword: 'Ascundeți parola',
  search: 'Căutați după concesionar sau mormânt',
  clearSearch: 'Ștergeți căutarea',
  // 1 mormânt, 2–19 morminte, 20 de morminte (and 101–119 without "de" again).
  graveCount: (count) =>
    count === 1
      ? '1 mormânt în registru'
      : `${count} ${count % 100 === 0 || count % 100 >= 20 ? 'de ' : ''}morminte în registru`,
  until: (date) => `Până la ${date}`,
  noLease: 'Încă nu există concesiune',
  latest: 'Cea mai recentă',
  justSaved: 'Nouă',
  grave: 'Mormânt',
  close: 'Închide',
  cancel: 'Anulare',
  newLease: 'Concesiune nouă',
  renewQuestion: (leaseholder) => `Prelungiți concesiunea deținută de ${leaseholder}?`,

  tryWithoutAccount: 'Încercați fără cont',
  guestHint: 'Ca vizitator primiți propria copie a mormintelor de exemplu, pe care nu o vede nimeni altcineva. Accesul de vizitator este valabil o zi.',
  asGuestManager: 'Încercați ca administrator',
  asGuestViewer: 'Încercați ca vizualizator',
  orLogIn: 'sau autentificați-vă',
  register: 'Creați un cont',
  registerTitle: 'Creați un cont',
  registerHint: 'Un cont nou administrează propria copie a mormintelor de exemplu.',
  noAccount: 'Nu aveți încă un cont?',
  haveAccount: 'Aveți deja un cont?',
  nameRules: '3–32 de caractere: litere fără diacritice, cifre, „.”, „-” sau „_”.',
  passwordRules: 'Cel puțin 8 caractere.',
  passwordAgain: 'Parola din nou',
  guestName: 'Vizitator',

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
    nameInvalid: 'Numele de utilizator trebuie să aibă 3–32 de caractere: litere fără diacritice, cifre, „.”, „-” sau „_”.',
    nameTaken: 'Acest nume de utilizator este deja folosit. Alegeți altul.',
    passwordTooShort: 'Parola trebuie să aibă cel puțin 8 caractere.',
    passwordMismatch: 'Cele două parole diferă.',
    tooManyRequests: 'Prea multe conturi noi de la această adresă. Încercați din nou peste o oră.',
    loginFailed: 'Nume de utilizator sau parolă greșită.',
    loginRequired: 'Sesiunea a expirat. Autentificați-vă din nou.',
    notAllowed: 'Nu aveți dreptul să efectuați această operațiune.',
    serverUnreachable: 'Serverul nu poate fi contactat. Verificați conexiunea și încercați din nou.',
    unexpected: 'A apărut o eroare neașteptată. Încercați din nou.',
  },
}
