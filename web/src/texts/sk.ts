import type { Texts } from './en'

export const sk: Texts = {
  languageName: 'Slovenčina',
  locale: 'sk-SK',

  appName: 'Evidencia nájmov hrobových miest',
  language: 'Jazyk',
  loading: 'Načítava sa…',
  tryAgain: 'Skúsiť znova',

  logIn: 'Prihlásiť sa',
  logOut: 'Odhlásiť sa',
  userName: 'Používateľské meno',
  password: 'Heslo',

  graves: 'Hrobové miesta',
  section: 'Sektor',
  row: 'Rad',
  place: 'Miesto',
  status: 'Stav',
  leaseholder: 'Nájomca',
  start: 'Začiatok',
  end: 'Koniec',
  filter: 'Filtrovať podľa stavu',
  allStatuses: 'Všetky stavy',
  noMatches: 'Hľadaniu a filtru nezodpovedá žiadne hrobové miesto.',
  graveName: (grave) => `Sektor ${grave.section}, rad ${grave.row}, miesto ${grave.place}`,

  backToList: 'Späť na hrobové miesta',
  leases: 'Nájmy',
  noLeases: 'Toto hrobové miesto zatiaľ nemá žiadny nájom.',

  renewTitle: 'Predĺženie nájmu',
  renewHint: 'Nájomca zostáva ten istý. Začiatok a koniec nového nájmu sa vypočítajú automaticky.',
  renew: 'Predĺžiť',
  leaseRenewed: 'Nájom bol predĺžený',

  recordTitle: 'Zapísanie nového nájmu',
  recordHint: 'Koniec nájmu sa vypočíta automaticky.',
  save: 'Zapísať nájom',
  leaseSaved: 'Nájom bol zapísaný',

  tagline: 'Kto má prenajaté ktoré hrobové miesto a dokedy.',
  menu: 'Ponuka',
  toDarkMode: 'Prepnúť na tmavý režim',
  toLightMode: 'Prepnúť na svetlý režim',
  showPassword: 'Zobraziť heslo',
  hidePassword: 'Skryť heslo',
  search: 'Hľadať podľa nájomcu alebo hrobového miesta',
  clearSearch: 'Vymazať hľadanie',
  // 1 hrobové miesto, 2–4 hrobové miesta, 5 a viac hrobových miest.
  graveCount: (count) =>
    count === 1
      ? '1 hrobové miesto v evidencii'
      : count >= 2 && count <= 4
        ? `${count} hrobové miesta v evidencii`
        : `${count} hrobových miest v evidencii`,
  until: (date) => `Do ${date}`,
  noLease: 'Zatiaľ bez nájmu',
  latest: 'Najnovší',
  justSaved: 'Nový',
  grave: 'Hrobové miesto',
  close: 'Zavrieť',
  cancel: 'Zrušiť',
  newLease: 'Nový nájom',
  renewQuestion: (leaseholder) => `Predĺžiť nájom, ktorý má ${leaseholder}?`,

  tryWithoutAccount: 'Vyskúšať bez účtu',
  guestHint: 'Ako hosť dostanete vlastnú kópiu vzorových hrobov, ktorú nikto iný nevidí. Prihlásenie hosťa platí jeden deň.',
  asGuestManager: 'Vyskúšať ako správca',
  asGuestViewer: 'Vyskúšať ako čitateľ',
  orLogIn: 'alebo sa prihláste',
  register: 'Vytvoriť účet',
  registerTitle: 'Vytvoriť účet',
  registerHint: 'Nový účet spravuje vlastnú kópiu vzorových hrobov.',
  noAccount: 'Ešte nemáte účet?',
  haveAccount: 'Už máte účet?',
  nameRules: '3 až 32 znakov: písmená bez diakritiky, číslice, „.“, „-“ alebo „_“.',
  passwordRules: 'Aspoň 8 znakov.',
  passwordAgain: 'Heslo znova',
  guestName: 'Hosť',

  statuses: {
    free: 'Voľné',
    active: 'Nájom platný',
    expiringSoon: 'Nájom sa čoskoro skončí',
    expired: 'Nájom sa skončil',
  },

  roles: {
    manager: 'správca',
    viewer: 'len na čítanie',
  },

  errors: {
    requestInvalid: 'Server nerozumel požiadavke.',
    graveNotFound: 'Toto hrobové miesto nie je v evidencii.',
    leaseholderRequired: 'Zadajte meno nájomcu.',
    startInvalid: 'Zadajte platný dátum začiatku nájmu.',
    startInFuture: 'Začiatok nájmu nemôže byť neskôr ako dnes.',
    leaseOverlaps: 'Na časť tohto obdobia už má hrobové miesto nájom. Zvoľte iný začiatok.',
    noLeaseToRenew: 'Toto hrobové miesto nemá nájom, ktorý by sa dal predĺžiť.',
    leaseStillActive: 'Nájom je ešte platný, preto ho zatiaľ nemožno predĺžiť.',
    nameInvalid: 'Používateľské meno musí mať 3 až 32 znakov: písmená bez diakritiky, číslice, „.“, „-“ alebo „_“.',
    nameTaken: 'Toto používateľské meno je obsadené. Vyberte si iné.',
    passwordTooShort: 'Heslo musí mať aspoň 8 znakov.',
    passwordMismatch: 'Heslá sa nezhodujú.',
    tooManyRequests: 'Z tejto adresy vzniklo príliš veľa nových účtov. Skúste to znova o hodinu.',
    loginFailed: 'Nesprávne používateľské meno alebo heslo.',
    loginRequired: 'Vaše prihlásenie vypršalo. Prihláste sa znova.',
    notAllowed: 'Na túto operáciu nemáte oprávnenie.',
    serverUnreachable: 'Server nie je dostupný. Skontrolujte pripojenie a skúste to znova.',
    unexpected: 'Nastala neočakávaná chyba. Skúste to znova.',
  },
}
