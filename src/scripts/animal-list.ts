import { josa } from '../lib/text';
import { rememberListQuery } from './list-query';

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const input = byId<HTMLInputElement>('q');
const form = input.form!;
const title = byId('results-title');
const buttons = [...document.querySelectorAll<HTMLButtonElement>('button[data-category]')];
const cards = [...document.querySelectorAll<HTMLElement>('[data-card]')];

const normalize = (text: string) => text.normalize('NFC').trim().toLowerCase();

// 적용한 조건은 주소에 남깁니다. 새로 고치거나 뒤로 가도 같은 결과가 나옵니다.
function readQuery() {
  const params = new URLSearchParams(location.search);
  const word = (params.get('q') ?? '').trim();
  const category = buttons.find((button) => button.dataset.category === params.get('category'));
  return { word, category };
}

function writeQuery(word: string, category?: string) {
  const params = new URLSearchParams();
  if (word.trim()) params.set('q', word.trim());
  if (category) params.set('category', category);
  const query = params.size > 0 ? `?${params}` : '';
  if (query !== location.search) history.pushState(null, '', location.pathname + query);
  render();
}

function render() {
  const { word, category } = readQuery();
  const search = normalize(word);
  let count = 0;

  for (const card of cards) {
    const isMatch =
      (!category || card.dataset.category === category.dataset.category) &&
      (card.dataset.search ?? '').includes(search);
    card.hidden = !isMatch;
    if (isMatch) count += 1;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === category));
  }

  // 아직 공개한 동물이 없는 분류와, 찾는 이름이 없는 경우를 다르게 안내합니다.
  const isSoon = count === 0 && !search && category?.dataset.count === '0';
  const condition = [category?.dataset.name ?? '전체 분류', word && `‘${word}’`].filter(Boolean).join(', ');

  byId('count').textContent = `${count}종`;
  byId('condition').textContent = condition;
  byId('order').hidden = count === 0;
  byId('reset').hidden = !word && !category;
  byId('cards').hidden = count === 0;
  byId('soon').hidden = !isSoon;
  byId('none').hidden = count > 0 || isSoon;
  byId('none-condition').textContent = condition;
  if (category) byId('soon-title').textContent = `${josa(category.dataset.name!, '은', '는')} 준비 중입니다`;

  rememberListQuery(location.search);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  writeQuery(input.value, readQuery().category?.dataset.category);
});

for (const button of buttons) {
  button.addEventListener('click', () => {
    const isPressed = button.getAttribute('aria-pressed') === 'true';
    writeQuery(readQuery().word, isPressed ? undefined : button.dataset.category);
  });
}

for (const button of document.querySelectorAll('[data-reset]')) {
  button.addEventListener('click', () => {
    input.value = '';
    writeQuery('');
    // 누른 버튼이 사라지므로 초점을 결과 제목으로 옮깁니다.
    title.focus({ preventScroll: true });
  });
}

// 검색창의 글자는 주소에서 조건을 불러올 때만 바꿉니다. 분류를 눌러도 입력하던 글자가 남습니다.
function load() {
  input.value = readQuery().word;
  render();
}

window.addEventListener('popstate', load);
window.addEventListener('pageshow', load);
load();
