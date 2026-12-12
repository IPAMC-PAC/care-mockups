// The four profiles of the application (specifications, part 2.1) and the menu of each one.
// In WPF: MainViewModel builds the same menu from the rights of the connected user.
// "view" is the file in views/ without ".html". A view that does not exist yet shows "screen to come".
const PROFILES = {
  secretary: {
    label: 'Secrétaire', user: 'Sophie Lambert', home: 'views/MemberListView',
    menu: [
      { label: 'Personnes', view: 'MemberListView' },
      { label: 'Calendrier des samedis', view: 'CalendarView' },
      { label: 'Jeux', view: 'GameListView' },
      { label: 'Comité de l\'année', view: 'CommitteeView' },
      { label: 'Délégations', view: 'DelegationView' }
    ]
  },
  treasurer: {
    label: 'Trésorier', user: 'Patrick Delcroix', home: 'views/DebtListView',
    menu: [
      { label: 'Qui doit quoi', view: 'DebtListView' },
      { label: 'Personnes', view: 'MemberListView' },
      { label: 'Articles', view: 'ItemListView' },
      { label: 'Achats en magasin', view: 'PurchaseView' },
      { label: 'Montants de référence', view: 'ReferenceAmountsView' },
      { label: 'Délégations', view: 'DelegationView' }
    ]
  },
  presidency: {
    label: 'Présidence', user: 'Jean Dupont', home: 'views/UserAccountListView',
    menu: [
      { label: 'Comptes des utilisateurs', view: 'UserAccountListView' },
      { label: 'Délégations', view: 'DelegationView' },
      { label: 'Personnes', view: 'MemberListView' },
      { label: 'Calendrier des samedis', view: 'CalendarView' },
      { label: 'Jeux', view: 'GameListView' },
      { label: 'Comité de l\'année', view: 'CommitteeView' },
      { label: 'Qui doit quoi', view: 'DebtListView' },
      { label: 'Articles', view: 'ItemListView' }
    ]
  },
  auditor: {
    label: 'Vérificateur des comptes', user: 'Laurent Goffin', home: 'views/DebtListView',
    menu: [
      { label: 'Qui doit quoi', view: 'DebtListView' }
    ]
  }
};

// The mockup remembers the chosen profile, so that a page refresh keeps it.
function currentProfileKey() {
  const key = localStorage.getItem('care-profile');
  return PROFILES[key] ? key : 'secretary';
}
function currentProfile() { return PROFILES[currentProfileKey()]; }
function setProfile(key) { localStorage.setItem('care-profile', key); }
