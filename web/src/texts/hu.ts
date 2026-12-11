import type { Texts } from './en'

export const hu: Texts = {
  languageName: 'Magyar',
  locale: 'hu-HU',

  appName: 'Sírhelybérleti nyilvántartó',
  language: 'Nyelv',
  loading: 'Betöltés…',
  tryAgain: 'Újrapróbálás',

  logIn: 'Bejelentkezés',
  logOut: 'Kijelentkezés',
  userName: 'Felhasználónév',
  password: 'Jelszó',

  graves: 'Sírhelyek',
  section: 'Tábla',
  row: 'Sor',
  place: 'Hely',
  status: 'Állapot',
  leaseholder: 'Bérlő',
  start: 'Kezdet',
  end: 'Lejárat',
  filter: 'Szűrés állapot szerint',
  allStatuses: 'Minden állapot',
  noMatches: 'Nincs a keresésnek és a szűrőnek megfelelő sírhely.',
  graveName: (grave) => `${grave.section}. tábla, ${grave.row}. sor, ${grave.place}. hely`,

  backToList: 'Vissza a sírhelyekhez',
  leases: 'Bérletek',
  noLeases: 'Ehhez a sírhelyhez még nem tartozik bérlet.',

  renewTitle: 'A bérlet meghosszabbítása',
  renewHint: 'A bérlő ugyanaz marad, az új bérlet kezdetét és lejáratát a rendszer számítja ki.',
  renew: 'Meghosszabbítás',
  leaseRenewed: 'A bérlet meghosszabbítása sikerült',

  recordTitle: 'Új bérlet rögzítése',
  recordHint: 'A lejáratot a rendszer számítja ki.',
  save: 'Bérlet rögzítése',
  leaseSaved: 'A bérlet rögzítése sikerült',

  tagline: 'Ki bérli az egyes sírhelyeket, és meddig.',
  menu: 'Menü',
  toDarkMode: 'Váltás sötét módra',
  toLightMode: 'Váltás világos módra',
  showPassword: 'Jelszó megjelenítése',
  hidePassword: 'Jelszó elrejtése',
  search: 'Keresés bérlő vagy sírhely szerint',
  clearSearch: 'Keresés törlése',
  graveCount: (count) => `${count} sírhely a nyilvántartásban`,
  until: (date) => `Lejárat: ${date}`,
  noLease: 'Még nincs bérlet',
  latest: 'Legutóbbi',
  justSaved: 'Új',
  grave: 'Sírhely',
  cancel: 'Mégse',
  newLease: 'Új bérlet',
  renewQuestion: (leaseholder) => `Meghosszabbítja ${leaseholder} bérletét?`,

  statuses: {
    free: 'Szabad',
    active: 'Aktív',
    expiringSoon: 'Hamarosan lejár',
    expired: 'Lejárt',
  },

  roles: {
    manager: 'kezelő',
    viewer: 'megtekintő',
  },

  errors: {
    requestInvalid: 'A kiszolgáló nem tudta értelmezni a kérést.',
    graveNotFound: 'Ez a sírhely nem szerepel a nyilvántartásban.',
    leaseholderRequired: 'Adja meg a bérlő nevét.',
    startInvalid: 'Adjon meg érvényes kezdő dátumot.',
    startInFuture: 'A bérlet kezdete nem lehet a mai napnál későbbi.',
    leaseOverlaps: 'A megadott időszak egy részére már van bérlet ezen a sírhelyen. Válasszon másik kezdő dátumot.',
    noLeaseToRenew: 'Ezen a sírhelyen nincs meghosszabbítható bérlet.',
    leaseStillActive: 'Ez a bérlet még aktív, ezért egyelőre nem hosszabbítható meg.',
    loginFailed: 'Hibás felhasználónév vagy jelszó.',
    loginRequired: 'A munkamenet lejárt. Jelentkezzen be újra.',
    notAllowed: 'Ehhez a művelethez nincs jogosultsága.',
    serverUnreachable: 'A kiszolgáló nem érhető el. Ellenőrizze a kapcsolatot, majd próbálja újra.',
    unexpected: 'Váratlan hiba történt. Próbálja újra.',
  },
}
