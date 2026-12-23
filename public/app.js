/* Kafmax Cars. Edit the cars, words and WhatsApp number here. */
const PHONE = '2348072470751';
// id = picture name in img/. Engine, power and the other facts were checked against maker pages or Wikipedia on 23 Dec 2026.
const CARS = [
  { id: 'svj', make: 'Lamborghini', name: 'Aventador SVJ Roadster', line: 'The loud one. No turbos, no hybrid help, and a roof you can leave at home.', facts: [['Engine', '6.5-litre V12'], ['Power', '770 PS'], ['Built', '800 in total']], alt: 'Yellow Lamborghini Aventador SVJ Roadster in a pit garage, seen from behind', by: ['Wes Tindel', 'ATLsyGPLqyk'] },
  { id: 'g63', make: 'Mercedes-Benz', name: 'AMG G 63', line: 'Square, black and completely sure of itself.', facts: [['Engine', '4.0-litre twin-turbo V8'], ['Power', '585 PS'], ['Torque', '850 Nm']], alt: 'Black Mercedes-AMG G 63 on a wet track under a grey sky', by: ['D Panyukov', 'bYR-hWhX2so'] },
  { id: 'm4', make: 'BMW', name: 'M4 Coupé', line: 'The F82. Six cylinders in a row, two turbos and rear-wheel drive.', facts: [['Engine', '3.0-litre twin-turbo straight-six'], ['Power', '431 PS'], ['Torque', '550 Nm']], alt: 'Grey-blue BMW M4 Coupé on a road at dawn with mist behind it', by: ['Josh Berquist', '_4sWbzH5fp8'] },
  { id: 'f8', make: 'Ferrari', name: 'F8 Tributo', line: 'Red car, red doors. Some decisions make themselves.', facts: [['Engine', '3.9-litre twin-turbo V8'], ['Power', '720 PS'], ['Torque', '770 Nm']], alt: 'Red Ferrari F8 Tributo in front of worn red garage doors', by: ['Lance Asper', 'dxJ80oNvnhE'] },
  { id: 'gt3', make: 'Porsche', name: '911 GT3 RS', line: 'The 991, in matte black, with a wing that is there to work.', facts: [['Engine', '4.0-litre flat-six'], ['Power', '500 PS'], ['Torque', '460 Nm']], alt: 'Matte black Porsche 911 GT3 RS beside a harbour at sunset', by: ['Josh Berquist', 'pjxe3p4u5aI'] },
  { id: 'lc', make: 'Lexus', name: 'LC 500', line: 'A grand tourer with a V8 that still likes to sing.', facts: [['Engine', '5.0-litre V8'], ['Power', '471 hp'], ['Gearbox', '10-speed automatic']], alt: 'Silver Lexus LC 500 driving past palm trees at sunset', by: ['Mohammad Abbasi', 'hoBxOMee0yg'] },
  { id: 'lx', make: 'Lexus', name: 'LX 570', wide: 1, line: 'Three rows, a big V8, and no fear of a bad road.', facts: [['Engine', '5.7-litre V8'], ['Power', '362 to 383 hp, by market'], ['Drive', 'All four wheels']], alt: 'White Lexus LX 570 on a forest road under a pink evening sky', by: ['NAM CZ', 'zE12YnazKbY'] },
  { id: 'amg', make: 'Mercedes-Benz', name: 'AMG GT S', line: 'Long bonnet, short tail, and a cabin sitting right over the back wheels.', facts: [['Engine', '4.0-litre twin-turbo V8'], ['Power', '510 PS'], ['Torque', '650 Nm']], alt: 'Black Mercedes-AMG GT S outside a concrete underpass', by: ['Tim Vegas', 'VH_oOHVhAdI'] },
  { id: 'r8', make: 'Audi', name: 'R8', line: 'The first R8, the one that made people take Audi seriously as a supercar maker.', facts: [['Engine', '4.2 V8 or 5.2 V10'], ['Power', 'From 420 PS'], ['Built', '2006 to 2015']], alt: 'Matte Audi R8 with its lights on, on a forest road in autumn', by: ['Roberto Nickson', 'Yp9FdEqaCdk'] },
  { id: 'turbo', make: 'Porsche', name: '911 Turbo S', line: 'The 992. Quiet in traffic, then very much not.', facts: [['Engine', '3.7-litre twin-turbo flat-six'], ['Power', '650 PS'], ['Torque', '800 Nm']], alt: 'Silver Porsche 911 Turbo S from behind on a wet cobbled street', by: ['redcharlie', 't8kgpZYWRUE'] },
  { id: 'rr', make: 'Range Rover', name: 'Sport SVR', line: 'Room for the family, and a supercharger for after you drop them off.', facts: [['Engine', '5.0-litre supercharged V8'], ['Power', '575 PS'], ['Exhaust', 'Four pipes']], alt: 'Grey Range Rover Sport SVR under a concrete building', by: ['Robin Le Mee', 'aEcWlfs2emg'] }
];
const TILTS = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.4, -.9, 2, -2.3, 1.5, -1.4];
// scroll point, chapter, car in shot, film frame (of 242) at that point
const CHAPTERS = [[0, 'Lights on', 'Lamborghini Huracán STO', 0], [.2, 'Up close', 'Lamborghini Huracán STO', 49], [.35, 'Your seat', 'Ferrari', 75], [.48, 'Start it up', 'Bentley', 96], [.64, 'Out of town', 'Lamborghini Aventador', 132], [.82, 'Into the sun', 'Ferrari', 182], [1, '', '', 241]];
const CLIPS = [['Lamborghini Huracán STO, garage', 'Mirlind Krasniqi', 'lamborghini-huracan-sto-in-dark-garage-41457868'], ['Headlight', 'Mirlind Krasniqi', 'close-up-of-luxurious-sports-car-headlight-41457940'], ['Ferrari cockpit', 'Mirlind Krasniqi', 'luxury-ferrari-interior-with-steering-wheel-focus-41457938'], ['Bentley in a garage', 'Tima Miroshnichenko', 'headlights-of-a-black-bentley-6872095'], ['Lamborghini on the road', 'Ojyrai Films', 'a-lamborghini-car-on-the-road-7727416'], ['Ferrari on the road', 'Igor Vieira', 'sleek-red-sports-car-on-scenic-highway-32098956']];
const FILM_V = '1';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const still = document.documentElement.classList.contains('still');
const lite = (navigator.deviceMemory || 8) <= 4;   // weaker computers and phones keep fewer pictures ready
const full = c => c.make === 'Mercedes-Benz' ? 'Mercedes-' + c.name : c.make + ' ' + c.name;
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

/* ---------- film player: many pictures in one download, rough ones first so it can play early ---------- */
class Reel {
  constructor(canvas, keep) { Object.assign(this, { cv: canvas, c: canvas.getContext('2d', { alpha: false }), keep, blobs: [], made: new Map(), busy: new Set(), want: 0, last: 0, shown: -1, n: 0 }); }
  async load(url, tell) {
    this.stop?.abort(); const ctl = this.stop = new AbortController(), r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error(r.status + ' ' + url);
    const rd = r.body.getReader(), blobs = []; let parts = [], have = 0, head = null, k = 0;
    // take exactly n bytes off the front of what has arrived
    const take = n => { const out = new Uint8Array(n); let at = 0; while (at < n) { const p = parts[0], m = Math.min(p.length, n - at); out.set(p.subarray(0, m), at); at += m; m === p.length ? parts.shift() : parts[0] = p.subarray(m); } have -= n; return out; };
    let count = 0;
    for (;;) {
      const { done, value } = await rd.read(); if (done) break; parts.push(value); have += value.length;
      if (!count && have >= 4) count = new DataView(take(4).buffer).getUint32(0, true);
      if (count && !head && have >= count * 8) { const v = new DataView(take(count * 8).buffer); head = Array.from({ length: count }, (_, i) => [v.getUint32(i * 8, true), v.getUint32(i * 8 + 4, true)]); this.reset(count, blobs); }
      while (head && k < count && have >= head[k][1]) { blobs[head[k][0]] = new Blob([take(head[k][1])], { type: 'image/webp' }); k++; tell?.(k / count); this.pump(); }
    }
  }
  reset(n, blobs) { this.made.forEach(b => b.close()); this.made.clear(); this.busy.clear(); this.blobs = blobs; this.n = n; this.shown = -1; }
  near(i, has) { for (let d = 0; d < this.n; d++) { if (has(i - d)) return i - d; if (has(i + d)) return i + d; } return -1; }
  seek(i) { i = clamp(Math.round(i), 0, Math.max(0, this.n - 1)); if (i === this.want && i === this.shown) return; this.want = i; this.pump(); this.draw(); }
  pump() {
    const blobs = this.blobs, dir = Math.sign(this.want - this.last) || 1; this.last = this.want;
    for (const o of [0, dir, 2 * dir, 3 * dir, -dir, 4 * dir]) {
      if (this.busy.size > (lite ? 1 : 2)) return; const i = o ? this.want + o : this.near(this.want, j => blobs[j]); if (i < 0 || !blobs[i] || this.made.has(i) || this.busy.has(i)) continue;
      this.busy.add(i); createImageBitmap(blobs[i]).then(b => {
        if (blobs !== this.blobs) return b.close(); this.busy.delete(i); this.made.set(i, b);
        if (this.made.size > this.keep) { const far = [...this.made.keys()].reduce((a, j) => Math.abs(j - this.want) > Math.abs(a - this.want) ? j : a); this.made.get(far).close(); this.made.delete(far); }
        this.draw(); this.pump();
      }, () => this.busy.delete(i));
    }
  }
  draw() { const i = this.near(this.want, j => this.made.has(j)); if (i < 0 || i === this.shown) return; const b = this.made.get(i); if (this.cv.width !== b.width || this.cv.height !== b.height) { this.cv.width = b.width; this.cv.height = b.height; } this.c.drawImage(b, 0, 0); this.shown = i; this.onshow?.(); }
}

/* ---------- sound: a real Porsche flat-six, louder when you scroll ---------- */
let sound = null, vol = 0;
$('#sound').onclick = e => {
  const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.lastElementChild.textContent = on ? 'Sound on' : 'Sound off';
  if (on) { sound ??= Object.assign(new Audio('film/engine.mp3?v=' + FILM_V), { loop: true, volume: 0 }); vol = .25; sound.volume = vol; sound.play().catch(() => { b.setAttribute('aria-pressed', false); b.lastElementChild.textContent = 'Sound off'; }); } else sound?.pause();
};
document.addEventListener('visibilitychange', () => { if (!sound || $('#sound').getAttribute('aria-pressed') !== 'true') return; document.hidden ? sound.pause() : sound.play().catch(() => { }); });

/* ---------- the cars ---------- */
$('#track').innerHTML = CARS.map((c, i) => `<button type="button" class="car${c.wide ? ' wide' : ''}" data-open="${c.id}" data-make="${c.make}" style="--r:${c.wide ? 1.5 : .8};--tilt:${TILTS[i]}deg">
  <span class="pic"><img src="img/${c.id}.webp" alt="${c.alt}" width="${c.wide ? 1080 : 760}" height="${c.wide ? 720 : 950}" loading="${i < 3 ? 'eager' : 'lazy'}" decoding="async"></span>
  <h3>${full(c)}</h3><p>${c.facts[0][1]}, ${c.facts[1][1].replace(', by market', '').replace(/^From/, 'from')}</p></button>`).join('');
const cards = $$('.car'), makes = [...new Set(CARS.map(c => c.make))].sort();
$('#marques').innerHTML = makes.map(m => `<button type="button" data-make="${m}">${m}</button>`).join('');
const tabs = $$('#marques button');
$('#askcar').innerHTML = CARS.map(c => `<option value="${c.id}">${full(c)}</option>`).join('') + '<option value="">Something else, or not sure yet</option>';
$('#askcar').onchange = e => { const c = CARS.find(x => x.id === e.target.value); if (c) $('#askpic').src = `img/${c.id}.webp`; };
$('#creditlist').innerHTML = CARS.map(c => `<p>${full(c)}: photo by <a href="https://unsplash.com/photos/${c.by[1]}" target="_blank" rel="noopener">${c.by[0]}</a>, Unsplash License</p>`).join('')
  + `<p>Lexus LC 500, large picture: photo by <a href="https://unsplash.com/photos/eRARymcdNi0" target="_blank" rel="noopener">Mohammad Abbasi</a>, Unsplash License</p>`
  + CLIPS.map(c => `<p>Film, ${c[0]}: <a href="https://www.pexels.com/video/${c[2]}/" target="_blank" rel="noopener">${c[1]}</a>, Pexels License</p>`).join('')
  + `<p>Sound: <a href="https://commons.wikimedia.org/wiki/File:2006_Porsche_Cayman_S_engine_sound.wav" target="_blank" rel="noopener">2006 Porsche Cayman S engine sound</a> by John64, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>. Shortened, evened out and looped; the edited sound is under the same licence.</p><p>Number plates have been softened and pictures cropped.</p>`;

/* ---------- look closer ---------- */
const look = $('#look'); let open = 0;
function show(i) {
  open = (i + CARS.length) % CARS.length; const c = CARS[open], im = $('#lookpic');
  look.classList.toggle('wide', !!c.wide); im.width = c.wide ? 1600 : 1280; im.height = c.wide ? 1067 : 1600; im.src = `img/${c.id}-l.webp`; im.alt = c.alt;
  $('#lookmake').textContent = c.make; $('#lookname').textContent = c.name; $('#lookline').textContent = c.line; $('#lookby').textContent = `Photo by ${c.by[0]} on Unsplash`;
  $('#lookfacts').innerHTML = c.facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('');
  $('#lookask').href = wa(`Hello Kafmax, I would like to ask about the ${full(c)}.`); $('#askcar').value = c.id; $('#askpic').src = `img/${c.id}.webp`;
  if (!look.open) look.showModal(); look.scrollTop = 0;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) show(CARS.findIndex(c => c.id === b.dataset.open)); });
$('#shut').onclick = () => look.close(); $('#prev').onclick = () => show(open - 1); $('#next').onclick = () => show(open + 1);
look.onclick = e => { if (e.target === look) look.close(); };
look.onkeydown = e => { if (e.key === 'ArrowLeft') show(open - 1); if (e.key === 'ArrowRight') show(open + 1); };

/* ---------- ask on WhatsApp ---------- */
$('#form').onsubmit = e => {
  e.preventDefault(); const f = new FormData(e.target), v = k => (f.get(k) || '').trim(), c = CARS.find(x => x.id === v('car'));
  window.open(wa([c ? `Hello Kafmax, I would like to ask about the ${full(c)}.` : 'Hello Kafmax, I would like to ask about a car.', 'Name: ' + v('name'), v('place') && 'Where I am: ' + v('place'), v('more')].filter(Boolean).join('\n')), '_blank', 'noopener');
};

/* ---------- jumping around ---------- */
const slide = y => scrollTo({ top: y, behavior: still || Math.abs(y - scrollY) > innerHeight * 4 ? 'instant' : 'smooth' });
function go(id) { const t = $(id); if (!t) return; slide(id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY); t.tabIndex = -1; t.focus({ preventScroll: true }); }
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); go(a.getAttribute('href')); } });
function toCard(el) { if (sizes.pinned) slide(sizes.ct + clamp((sizes.mids[cards.indexOf(el)] - sizes.W * .18) / (1 + .64 * sizes.W / sizes.w), 0, sizes.w)); else $('#track').scrollTo({ left: el.offsetLeft - 20, behavior: still ? 'instant' : 'smooth' }); }
$('#marques').onclick = e => { const b = e.target.closest('button'); if (b) toCard(cards.find(c => c.dataset.make === b.dataset.make)); };
$('#track').addEventListener('focusin', e => { const c = e.target.closest('.car'); if (c && sizes.pinned && c.matches(':focus-visible')) { $('.cars .pin').scrollLeft = 0; toCard(c); } });

/* ---------- film set-up ---------- */
if (still) $$('.stage>.say').slice(1).forEach((el, i) => el.insertAdjacentHTML('beforebegin', `<img class="shot" src="img/film-${i + 2}.webp" alt="" width="1280" height="720" loading="lazy">`));   // calm version: six pictures, no moving film
$('#ticks').innerHTML = '<i></i>'.repeat(6);
const says = $$('.say').map(el => [el, +el.dataset.from, +el.dataset.to]), ticks = [...$('#ticks').children], tones = $$('[data-tone]'), head = $('#head'), film = $('#film'), carsEl = $('#cars'), track = $('#track'), grow = $('#grow'), pic = $('#growpic'), growText = $('#growtext'), flare = $('#flare');
const reel = new Reel($('#reel'), lite ? 12 : innerWidth < 760 ? 18 : 26); reel.onshow = () => { reel.onshow = null; $('#reel').classList.add('on'); $('.stage').classList.add('rolling'); };
const tall = matchMedia('(max-aspect-ratio:4/5)'); let got = '';
function getFilm() { const k = tall.matches ? 'tall' : 'wide', l = $('#load'); if (still || got === k) return; got = k; l.classList.remove('off'); reel.load(`film/${k}.bin?v=${FILM_V}`, d => { l.textContent = 'Loading the film, ' + Math.round(d * 100) + '%'; if (d > .13) l.classList.add('off'); }).catch(e => { if (e.name === 'AbortError') return; l.classList.add('off'); got = ''; }); }
if (navigator.connection?.saveData) $('#load').classList.add('off'); else { document.readyState === 'complete' ? getFilm() : addEventListener('load', getFilm); tall.onchange = getFilm; }

/* ---------- sizes are read once, not on every frame ---------- */
let sizes = null, at = 0, lastY = scrollY, speed = 0, chapter = -1, tx = -1, tab = null, headY = scrollY, before = performance.now(), wasWhite = -1, wasClip = -1;
function measure() {
  const pinned = !still && innerWidth > 860; track.style.transform = ''; carsEl.style.height = ''; const w = Math.max(0, track.scrollWidth - innerWidth); if (pinned) carsEl.style.height = innerHeight + w + 'px';
  sizes = { pinned, w, W: innerWidth, H: innerHeight, fh: film.offsetHeight - innerHeight, ct: carsEl.offsetTop, gt: grow.offsetTop, gh: grow.offsetHeight - innerHeight, tops: tones.map(k => k.offsetTop), mids: cards.map(c => c.offsetLeft + c.offsetWidth / 2) }; tx = -1; wasClip = -1;
}
addEventListener('resize', () => { if (innerWidth !== sizes.W || sizes.pinned) measure(); }); addEventListener('load', measure); document.fonts?.ready.then(measure); measure();
function lightTab(x) { const i = sizes.mids.reduce((a, m, j) => Math.abs(m - x) < Math.abs(sizes.mids[a] - x) ? j : a, 0), m = CARS[i].make; if (m === tab) return; tab = m; tabs.forEach(b => { const on = b.dataset.make === m; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); if (on && !sizes.pinned) { const n = b.parentElement; n.scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' }); } }); }
track.addEventListener('scroll', () => { if (!sizes.pinned) lightTab(track.scrollLeft + (track.scrollLeft > sizes.w - 8 ? innerWidth : innerWidth * .4)); }, { passive: true }); lightTab(0);

function tick(now) {
  requestAnimationFrame(tick); const dt = Math.min(250, now - before) / 1000, y = scrollY, S = sizes; before = now;
  speed += (Math.min(3, Math.abs(y - lastY) / Math.max(dt, .008) / S.H) - speed) * (1 - Math.exp(-dt * 4)); lastY = y;
  if (sound && !sound.paused) { const v = clamp(.22 + speed * .3, 0, .85); if (Math.abs(v - vol) > .01) sound.volume = vol = v; }
  if (!still && y < S.fh + S.H) {
    const p = clamp(y / S.fh); at += (p - at) * (1 - Math.exp(-dt * 9)); if (Math.abs(p - at) < .0003) at = p;
    const c = Math.min(5, CHAPTERS.findLastIndex(k => at >= k[0])), A = CHAPTERS[c], B = CHAPTERS[c + 1], q = clamp((at - A[0]) / (B[0] - A[0]));
    if (reel.n) reel.seek((A[3] + (B[3] - A[3]) * q) / 241 * (reel.n - 1));
    says.forEach(([el, a, b]) => el.classList.toggle('on', at >= a && at <= b));
    if (c !== chapter) { chapter = c; $('#chapter').textContent = A[1]; $('#which').textContent = A[2]; $('#num').textContent = c + 1; ticks.forEach((t, i) => t.style.setProperty('--p', i < c ? 1 : 0)); }
    const qq = Math.round(q * 40) / 40; if (ticks[c].q !== qq) { ticks[c].q = qq; ticks[c].style.setProperty('--p', qq); }
    const white = Math.round(clamp((at - .955) / .045) * 100) / 100; if (white !== wasWhite) { wasWhite = white; flare.style.opacity = white; }
  }
  if (S.pinned && y > S.ct - S.H && y < S.ct + S.w + S.H) { const x = clamp(y - S.ct, 0, S.w); if (x !== tx) { tx = x; track.style.transform = `translate3d(${-x}px,0,0)`; lightTab(x + S.W * (.18 + .64 * x / (S.w || 1))); } }
  if (!still && y > S.gt - S.H && y < S.gt + S.gh + S.H) { const p = clamp((y - S.gt + S.H * .25) / (S.gh * .8)), e = 1 - p * p * (3 - 2 * p), small = S.W < 760; if (e !== wasClip) { wasClip = e; pic.style.clipPath = `inset(${(small ? 20 : 16) * e}% ${(small ? 12 : 31) * e}% round ${26 * e}px)`; growText.classList.toggle('on', p > .8); } }
  const i = Math.max(0, S.tops.findLastIndex(t => t <= y + 34)), inFilm = y < S.fh; head.classList.toggle('dark', tones[i].dataset.tone === 'dark' && !(inFilm && at > .975) || (y >= S.gt && wasClip < .05 && y < S.gt + S.gh + S.H - 34));
  if (Math.abs(y - headY) > 6) { head.classList.toggle('away', y > headY && !inFilm && !head.contains(document.activeElement)); headY = y; } if (inFilm) head.classList.remove('away');
}
requestAnimationFrame(tick);
