// Small router without any framework: a single page (index.html), the content changes with the address.
// Same idea as MainLayout + @Body in Blazor, or MainWindow + ContentControl in WPF.
// Address  app.html#views/MemberListView  ->  loads  views/MemberListView.html
const DEFAULT_PAGE = document.body.dataset.site === 'charter' ? 'guide/Colors' : 'views/LoginView';

async function loadFile(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(file + ' not found');
  return response.text();
}

// Two separate spaces share this router: the application mockup (app.html) and the component charter (charter.html).
const IS_CHARTER = document.body.dataset.site === 'charter';

// Menu of the application mockup: the mockup-only profile switch, then the screens of the current profile.
// Menu of the charter: the fixed list of layout/charter-menu.html.
async function showMenu() {
  if (IS_CHARTER) {
    try { document.getElementById('menu').innerHTML = await loadFile('layout/charter-menu.html'); }
    catch (error) { document.getElementById('menu').textContent = 'Menu indisponible'; }
    return;
  }
  const profile = currentProfile();
  const links = profile.menu.map(item => '<a href="#views/' + item.view + '">' + item.label + '</a>').join('');
  const options = Object.keys(PROFILES).map(key =>
    '<option value="' + key + '"' + (key === currentProfileKey() ? ' selected' : '') + '>' + PROFILES[key].label + '</option>').join('');
  document.getElementById('menu').innerHTML =
    '<div class="brand">CARE</div>' +
    '<div class="mockup-tools"><label class="small muted" for="profile-switch">Maquette : voir comme</label>' +
    '<select id="profile-switch">' + options + '</select></div>' +
    links +
    '<span class="small muted mockup-note">Maquette de travail, données fictives. L\'application sera en WPF.</span>';
  document.getElementById('current-user').textContent = profile.user + ', ' + profile.label.toLowerCase();
}

// Charter pages: under each example marked with data-code, show the HTML to copy.
// The code is read from the example itself, so the two can never differ.
function showExampleCode(content) {
  content.querySelectorAll('[data-code]').forEach(example => {
    const lines = example.innerHTML.split('\n').filter(line => line.trim() !== '');
    const indent = Math.min(...lines.map(line => line.match(/^ */)[0].length));
    const label = document.createElement('p');
    label.className = 'guide-label';
    label.textContent = 'Code à copier dans la maquette';
    const code = document.createElement('pre');
    code.className = 'guide-code';
    code.textContent = lines.map(line => line.slice(indent)).join('\n').replace(/=""/g, '');
    example.after(label, code);
  });
}

// Colours page: fill each row marked with data-color from the values of styles/colors.css.
function showColors(content) {
  const styles = getComputedStyle(document.documentElement);
  content.querySelectorAll('tr[data-color]').forEach(row => {
    const name = row.dataset.color;                                   // --text-muted
    const brush = name.slice(2).split('-').map(word => word[0].toUpperCase() + word.slice(1)).join('') + 'Brush'; // TextMutedBrush
    const cells = row.children;
    cells[0].innerHTML = '<div class="guide-swatch" style="background: var(' + name + ')"></div>';
    cells[1].innerHTML = '<span class="guide-name">' + name + '</span>';
    cells[2].innerHTML = '<span class="guide-name">' + brush + '</span>';
    cells[3].innerHTML = '<span class="guide-name">' + styles.getPropertyValue(name).trim() + '</span>';
  });
}

async function showPage() {
  const path = location.hash.slice(1) || DEFAULT_PAGE;
  const content = document.getElementById('content');
  try {
    content.innerHTML = await loadFile(path + '.html');
  } catch (error) {
    // A screen of the map that is not drawn yet, or a page opened by double-click.
    content.innerHTML = '<div data-title="Écran à venir" class="column"><div class="message">L\'écran « ' + path.split('/').pop() +
      ' » est prévu dans le MVP, mais il n\'est pas encore dessiné.</div>' +
      '<p class="small muted">Si aucune page ne s\'affiche, la maquette est sans doute ouverte par double-clic : utilisez un serveur local ou le lien en ligne.</p></div>';
  }
  showExampleCode(content);
  showColors(content);
  const root = content.querySelector('[data-title]');
  document.getElementById('screen-title').textContent = root ? root.dataset.title : '';
  // A view with data-layout="blank" (login) is shown alone, without the menu and the header.
  document.getElementById('shell').classList.toggle('blank', !!root && root.dataset.layout === 'blank');
  document.querySelectorAll('#menu a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + path));
  window.scrollTo(0, 0);
}

// Clicks handled for the whole mockup.
document.addEventListener('click', event => {
  // Confirmation dialogs: data-open-dialog="id" opens the dialog with that id, data-close-dialog closes it.
  const opener = event.target.closest('[data-open-dialog]');
  if (opener) document.getElementById(opener.dataset.openDialog).classList.add('open');
  const closer = event.target.closest('[data-close-dialog]');
  if (closer) closer.closest('.dialog-backdrop').classList.remove('open');
  // Login: data-login opens the first screen of the current profile.
  if (event.target.closest('[data-login]')) location.hash = currentProfile().home;
});

// Mockup only: change the profile, rebuild the menu and open the first screen of that profile.
document.addEventListener('change', async event => {
  if (event.target.id !== 'profile-switch') return;
  setProfile(event.target.value);
  await showMenu();
  if (location.hash.slice(1) === currentProfile().home) showPage(); else location.hash = currentProfile().home;
});

async function start() {
  await showMenu();
  window.addEventListener('hashchange', showPage);
  showPage();
}
start();
