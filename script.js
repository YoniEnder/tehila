const $ = id => document.getElementById(id);
const groups = [];

// Builds a clickable image and registers it with the viewer.
function tile(work, group, caption) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tile';
  if (work.ratio) button.style.setProperty('--r', work.ratio);
  const img = new Image();
  img.loading = 'lazy';
  img.alt = work.alt;
  img.src = 'img/' + work.file;
  button.append(img);
  if (caption) {
    const span = document.createElement('span');
    span.className = 'word';
    span.dir = 'ltr';
    const day = document.createElement('b');
    day.textContent = work.day;
    span.append(day, ' ' + work.word);
    button.append(span);
  }
  const index = group.push(work) - 1;
  button.addEventListener('click', () => show(group, index));
  return button;
}

function newGroup() { const g = []; groups.push(g); return g; }

function rows(el, list) {
  const group = newGroup();
  for (const row of list) {
    const div = document.createElement('div');
    div.className = 'row';
    div.append(...row.map(w => tile(w, group)));
    el.append(div);
  }
}
function flat(el, list, caption) {
  const group = newGroup();
  el.append(...list.map(w => tile(w, group, caption)));
}

rows($('paintings'), PAINTINGS);
flat($('ink'), INK, true);
flat($('books'), BOOKS);
flat($('wear'), WEAR);
flat($('makeup-lead'), [MAKEUP_LEAD]);
rows($('looks'), LOOKS);

// Sketchbook strip. The page is right to left, so "next" scrolls left.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const slide = dir => $('books').scrollBy({ left: dir * $('books').clientWidth * .7, behavior: calm.matches ? 'auto' : 'smooth' });
$('book-next').addEventListener('click', () => slide(-1));
$('book-prev').addEventListener('click', () => slide(1));

// Full-screen viewer
const viewer = $('viewer');
let group = [], at = 0;
function show(g, i) {
  group = g;
  at = (i + g.length) % g.length;
  const w = g[at];
  $('v-img').src = 'img/' + w.file;
  $('v-img').alt = w.alt;
  $('v-cap').textContent = w.alt;
  $('v-link').hidden = !w.post;
  if (w.post) $('v-link').href = 'https://www.instagram.com/' + w.post + '/';
  $('v-prev').hidden = $('v-next').hidden = g.length < 2;
  if (!viewer.open) viewer.showModal();
}
$('v-next').addEventListener('click', () => show(group, at + 1));
$('v-prev').addEventListener('click', () => show(group, at - 1));
$('v-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', e => { if (e.target === viewer || e.target.tagName === 'FIGURE') viewer.close(); });
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(group, at + 1);
  if (e.key === 'ArrowRight') show(group, at - 1);
});
let startX = null;
viewer.addEventListener('touchstart', e => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener('touchend', e => {
  if (startX === null || group.length < 2) return;
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(group, at + (dx > 0 ? 1 : -1));
  startX = null;
});
