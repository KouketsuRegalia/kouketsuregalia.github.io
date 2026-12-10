// 一覧表示・所属フィルター・画像拡大を担当する。通常の更新では変更不要。
const list = document.querySelector('#character-list');
const filters = document.querySelector('#filters');
const count = document.querySelector('#result-count');
const dialog = document.querySelector('#profile-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogName = document.querySelector('#dialog-name');
let activeGroup = '全員';
let lastFocus = null;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function makePlaceholder(character) {
  const placeholder = element('span', 'placeholder');
  const diamond = element('span', 'diamond', '◆');
  diamond.setAttribute('aria-hidden', 'true');
  placeholder.append(diamond, element('span', '', 'プロフィール画像 準備中'), element('span', '', character.image));
  return placeholder;
}
function makeImage(character) {
  const img = element('img', 'profile-image');
  img.alt = character.name + 'の公式キャラクター紹介画像';
  img.addEventListener('error', () => img.replaceWith(makePlaceholder(character)), { once: true });
  img.src = 'images/' + character.image;
  return img;
}
function render() {
  const visible = characters.filter(c => activeGroup === '全員' || c.group === activeGroup);
  list.replaceChildren();
  count.textContent = visible.length + ' 人のキャラクター';
  for (const c of visible) {
    const card = element('button', 'character-card');
    card.type = 'button';
    card.setAttribute('aria-label', c.name + 'のプロフィールを拡大');
    const frame = element('span', 'image-frame');
    frame.append(makeImage(c));
    const info = element('span', 'card-text');
    info.style.display = 'block';
    info.append(element('span', 'number', 'CHARACTER No.' + c.no), element('span', 'name', c.name), element('span', 'role', c.role));
    card.append(frame, info);
    card.addEventListener('click', () => {
      lastFocus = card;
      dialogName.textContent = 'No.' + c.no + '　' + c.name;
      dialogImage.replaceChildren(makeImage(c));
      dialog.showModal();
    });
    list.append(card);
  }
}
for (const group of ['全員', ...new Set(characters.map(c => c.group))]) {
  const button = element('button', '', group);
  button.type = 'button';
  button.setAttribute('aria-pressed', String(group === activeGroup));
  button.addEventListener('click', () => {
    activeGroup = group;
    for (const b of filters.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
    render();
  });
  filters.append(button);
}
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });
render();
