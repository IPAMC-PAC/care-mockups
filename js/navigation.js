// Small router without any framework: a single page (index.html), the content changes with the address.
// Same idea as MainLayout + @Body in Blazor, or MainWindow + ContentControl in WPF.
// Address  index.html#views/MemberListView  ->  loads  views/MemberListView.html
const DEFAULT_PAGE = 'guide/Colors';

async function loadFile(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(file + ' not found');
  return response.text();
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
    content.innerHTML = '<div class="message message-error">Page « ' + path + ' » introuvable. ' +
      'Si la page est ouverte par double-clic, lancez-la avec un serveur local ou utilisez le lien en ligne.</div>';
  }
  showExampleCode(content);
  showColors(content);
  const title = content.querySelector('[data-title]');
  document.getElementById('screen-title').textContent = title ? title.dataset.title : '';
  document.querySelectorAll('#menu a').forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + path));
  window.scrollTo(0, 0);
}

// Confirmation dialogs: data-open-dialog="id" opens the dialog with that id, data-close-dialog closes it.
document.addEventListener('click', event => {
  const opener = event.target.closest('[data-open-dialog]');
  if (opener) document.getElementById(opener.dataset.openDialog).classList.add('open');
  const closer = event.target.closest('[data-close-dialog]');
  if (closer) closer.closest('.dialog-backdrop').classList.remove('open');
});

async function start() {
  try { document.getElementById('menu').innerHTML = await loadFile('layout/menu.html'); }
  catch (error) { document.getElementById('menu').textContent = 'Menu indisponible'; }
  window.addEventListener('hashchange', showPage);
  showPage();
}
start();
