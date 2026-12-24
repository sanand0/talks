const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
const scenes = $$('.scene');

// State lives in the URL, so any view can be shared: ?models=5&string=3&year=2025&era=now&theme=dark#scene
function save(key, value) {
  if (key) params.set(key, value);
  const q = params.toString();
  history.replaceState(null, '', (q ? '?' + q : location.pathname) + (current ? '#' + current.id : ''));
}
const arrival = document.getElementById(location.hash.slice(1)); // read before the observers rewrite the URL
let current = null;

/* ---------- Theme ---------- */
const root = document.documentElement;
if (params.has('theme')) root.dataset.theme = params.get('theme');
const flipTheme = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  save('theme', root.dataset.theme = dark ? 'light' : 'dark');
};
$('#theme').onclick = flipTheme;

/* ---------- Navigation and audio ---------- */
const audio = $('#audio'), jump = $('#jump'), play = $('#play');
let follow = true;
jump.append(new Option('Start', 'top'), ...scenes.map(s => new Option(s.dataset.name, s.id)));
const go = el => el?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
const step = d => { const i = scenes.indexOf(current) + d; go(i < 0 ? $('#top') : scenes[Math.min(i, scenes.length - 1)]); };
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
jump.onchange = () => go(document.getElementById(jump.value));

new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) {
    current = e.target.id === 'top' ? null : e.target;
    jump.value = e.target.id;
    save();
  }
}, { rootMargin: '-45% 0px -54% 0px' }).observe($('#top'));
const seen = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { current = e.target; jump.value = current.id; save(); }
}, { rootMargin: '-45% 0px -54% 0px' });
scenes.forEach(s => seen.observe(s));

const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const spoken = t => scenes.findLast(s => +s.dataset.t <= t + .3);
for (const s of scenes) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'hear'; b.textContent = `▶ Hear this (${clock(+s.dataset.t)})`;
  b.onclick = () => {
    if (!audio.paused && spoken(audio.currentTime) === s) return audio.pause();
    follow = true; audio.currentTime = +s.dataset.t; lastSpoken = s; audio.play();
  };
  s.hear = b;
  $$('.words', s).at(-1).append(b);
}
let lastSpoken = null;
play.onclick = () => {
  if (!audio.paused) return audio.pause();
  if (!audio.currentTime) audio.currentTime = +(current ?? scenes[0]).dataset.t;
  follow = true; audio.play();
};
function paint() {
  const s = spoken(audio.currentTime), on = !audio.paused;
  play.textContent = on ? '❚❚' : '▶';
  play.setAttribute('aria-label', on ? 'Pause the talk' : 'Play the talk');
  $('#clock').textContent = clock(audio.currentTime);
  for (const x of scenes) {
    x.hear.classList.toggle('on', on && x === s);
    x.hear.textContent = on && x === s ? '❚❚ Pause' : `▶ Hear this (${clock(+x.dataset.t)})`;
  }
  if (on && s && s !== lastSpoken) { lastSpoken = s; if (follow) go(s); }
}
['timeupdate', 'play', 'pause', 'seeked'].forEach(e => audio.addEventListener(e, paint));
// The page follows the voice until the reader scrolls for themselves
['wheel', 'touchmove'].forEach(e => addEventListener(e, () => { follow = false; }, { passive: true }));

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, select')) return;
  if (e.key === 'j') step(1);
  if (e.key === 'k') step(-1);
  if (e.key === 'd') flipTheme();
});

/* ---------- The pile: paper lands faster than you can stamp ---------- */
{
  const c = $('#stampToy canvas'), g = c.getContext('2d'), out = $('#stampOut'), btn = $('#stampBtn');
  const W = c.width, H = c.height, TOTAL = 240, settled = document.createElement('canvas');
  settled.width = W; settled.height = H;
  const sg = settled.getContext('2d');
  let level, falling, landed, made, checked, running = false, last, due;
  const sheet = (ctx, p) => {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
    ctx.fillStyle = '#f5ead2'; ctx.strokeStyle = '#160f0a'; ctx.lineWidth = 3;
    ctx.fillRect(-32, -42, 64, 84); ctx.strokeRect(-32, -42, 64, 84);
    ctx.lineWidth = 2; ctx.beginPath();
    for (let y = -26; y < 30; y += 11) { ctx.moveTo(-21, y); ctx.lineTo(y > 15 ? 4 : 21, y); }
    ctx.stroke(); ctx.restore();
  };
  const draw = () => { g.clearRect(0, 0, W, H); g.drawImage(settled, 0, 0); falling.forEach(p => sheet(g, p)); };
  const report = () => { out.textContent = `The machine has made ${made}. You have checked ${checked}.`; };
  const reset = () => { level = new Array(20).fill(0); falling = []; landed = []; made = checked = due = 0; sg.clearRect(0, 0, W, H); };
  const land = p => { p.y = p.to; sheet(sg, p); landed.push(p); };
  function emit() {
    // Prefer lower columns, so the drift rises evenly and buries the frame
    const a = Math.floor(Math.random() * 20), b = Math.floor(Math.random() * 20), k = level[a] < level[b] ? a : b;
    level[k] += 42;
    falling.push({ x: 25 + k * 50 + Math.random() * 20 - 10, y: -50, to: H - 20 - level[k] + 42, a: (Math.random() - .5) * 1.6, v: 300 });
    made++;
  }
  function frame(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    due += dt * (5 + made / 14);
    while (due > 1 && made < TOTAL) { due--; emit(); }
    for (const p of falling) { p.v += 900 * dt; p.y += p.v * dt; if (p.y >= p.to) { p.done = true; land(p); } }
    falling = falling.filter(p => !p.done);
    draw(); report();
    if (made >= TOTAL && !falling.length) {
      running = false; btn.textContent = 'Start again';
      out.textContent = `The machine made ${TOTAL}. You checked ${checked}. It isn’t tired.`;
      return;
    }
    requestAnimationFrame(frame);
  }
  btn.onclick = () => {
    if (!running) { reset(); running = true; last = performance.now(); btn.textContent = 'Stamp'; return requestAnimationFrame(frame); }
    const p = landed.findLast(p => !p.ok);
    if (!p) return;
    p.ok = true; checked++;
    sg.save(); sg.translate(p.x, p.y); sg.rotate(p.a - .3); sg.strokeStyle = '#c5341f'; sg.lineWidth = 6;
    sg.beginPath(); sg.arc(0, 0, 21, 0, 7); sg.stroke(); sg.beginPath(); sg.moveTo(-10, 0); sg.lineTo(-2, 9); sg.lineTo(12, -9); sg.stroke(); sg.restore();
  };
  reset();
  for (let i = 0; i < 26; i++) emit();
  falling.forEach(land); falling = []; draw();
}

/* ---------- Five opinions: 1,000 messages, real medians from the llmevals double-checking study ---------- */
{
  // [wrong and nobody noticed, models disagree so a person checks], per 1,000 messages
  const DATA = [null, [141, 0], [37, 126], [22, 185], [15, 230], [7, 281]];
  const c = $('#agreeToy canvas'), g = c.getContext('2d'), box = $('.robots'), out = $('#agreeOut');
  const face = '<svg viewBox="0 0 60 66" aria-hidden="true"><g stroke="#160f0a" stroke-width="3"><path d="M30 12V4" /><circle cx="30" cy="5" r="4" fill="#f6b912"/><rect x="7" y="13" width="46" height="42" rx="5" fill="#17777a"/><circle cx="20" cy="29" r="7" fill="#f6b912"/><circle cx="40" cy="29" r="7" fill="#f6b912"/><path d="M18 42h24v7H18zM26 42v7M34 42v7" fill="#f5ead2"/></g></svg>';
  // A fixed shuffle, so the same messages change state as models are added
  const order = [...Array(1000).keys()]; let seed = 7;
  for (let i = 999; i; i--) { seed = seed * 16807 % 2147483647; const j = seed % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement('button');
    b.type = 'button'; b.innerHTML = face; b.setAttribute('role', 'radio'); b.setAttribute('aria-label', `${i} model${i > 1 ? 's' : ''}`);
    b.onclick = () => { show(i); save('models', i); };
    b.onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); const t = box.children[Math.max(0, Math.min(4, i - 1 + d))]; t.focus(); t.click(); } };
    box.append(b);
  }
  function show(n) {
    const [wrong, human] = DATA[n];
    [...box.children].forEach((b, i) => { b.classList.toggle('in', i < n); b.setAttribute('aria-checked', i === n - 1); b.tabIndex = i === n - 1 ? 0 : -1; });
    g.clearRect(0, 0, c.width, c.height);
    order.forEach((cell, rank) => {
      const x = 10 + (cell % 50) * 20, y = 12.5 + Math.floor(cell / 50) * 25;
      const kind = rank < wrong ? 'bad' : rank < wrong + human ? 'ask' : 'ok';
      g.fillStyle = { bad: '#d23a22', ask: '#f6b912', ok: '#4c8a89' }[kind];
      g.beginPath(); g.arc(x, y, { bad: 9.5, ask: 7.5, ok: 5 }[kind], 0, 7); g.fill();
      if (kind !== 'ok') { g.strokeStyle = '#160f0a'; g.lineWidth = 1.5; g.stroke(); }
    });
    const slipped = `<span class="k" style="background:#d23a22"></span><b>${wrong}</b> wrong, and nobody noticed`;
    out.innerHTML = `Of 1,000 messages, with ${n === 1 ? 'one model on its own' : n + ' models that must agree'}: ${slipped}. ` +
      (n === 1 ? 'Nothing tells you which ones.' : `<span class="k" style="background:#f6b912"></span><b>${human}</b> disagreements for you to check.`);
  }
  show(Math.min(5, Math.max(1, +params.get('models') || 1)));
}

/* ---------- The string: five amounts of delegation ---------- */
{
  const RUNGS = [
    ['“I ask AI to choose the method.”', 700, 520, .55],
    ['“AI recommends the method and then I decide.”', 860, 440, .6],
    ['“AI finishes the whole thing, but I review the draft.”', 1020, 375, .66],
    ['“You test it, and as long as your tests pass, I’m fine.”', 1180, 300, .72],
    ['“Sometimes I just delegate.”', 1340, 240, .78],
  ];
  const HAND = [410, 478], range = $('#kiteRange'), kite = $('#kite'), line = $('#line');
  let pos = null;
  const string = (x, y, cut) => cut
    ? `M${x} ${y}q-60 130-150 170t-120 150` // let go: the end trails free
    : `M${HAND}Q${(HAND[0] + x) / 2 + 40} ${(HAND[1] + y) / 2 + 60} ${x} ${y}`;
  function show(n) {
    const [text, x, y, k] = RUNGS[n - 1];
    range.value = n; range.setAttribute('aria-valuetext', text); $('#kiteOut').textContent = text;
    // JS rather than a CSS transition, so that the string stays tied to the kite
    const from = pos ?? [x, y, k], start = performance.now(), cut = n === 5;
    const tick = now => {
      const t = calm ? 1 : Math.min(1, (now - start) / 900), e = 1 - (1 - t) ** 3;
      pos = [x, y, k].map((v, i) => from[i] + (v - from[i]) * e);
      kite.setAttribute('transform', `translate(${pos[0]} ${pos[1]}) scale(${pos[2]})`);
      line.setAttribute('d', string(pos[0], pos[1], cut));
      if (t < 1 && +range.value === n) requestAnimationFrame(tick);
    };
    tick(start);
  }
  range.oninput = () => { show(+range.value); save('string', range.value); };
  show(Math.min(5, Math.max(1, +params.get('string') || 1)));
}

/* ---------- $15 of graduates, and the sandwich ---------- */
function segmented(el, key, initial, apply) {
  const buttons = $$('.seg button', el);
  const set = v => { buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); apply(v); };
  buttons.forEach(b => b.onclick = () => { set(b.dataset.v); save(key, b.dataset.v); });
  set(buttons.some(b => b.dataset.v === params.get(key)) ? params.get(key) : initial);
}
{
  const caps = $('.caps');
  caps.innerHTML = Array.from({ length: 100 }, (_, i) => `<svg viewBox="0 0 24 20" style="--i:${i}" fill="currentColor" aria-hidden="true"><path d="M12 1 0 7l12 6 9-4.500V15h2V7zM5 11.500V16c3 3 11 3 14 0v-4.500l-7 3.500z"/></svg>`).join('');
  segmented($('#grads'), 'year', '2024', v => {
    const n = v === '2024' ? 1 : 100;
    [...caps.children].forEach((s, i) => s.classList.toggle('in', i < n));
    caps.setAttribute('aria-label', n === 1 ? 'One graduate' : 'One hundred graduates');
  });
}
segmented($('#breadToy'), 'era', 'before', v => { $('.stack').dataset.era = v; });

// Land on the shared scene once layout has settled
if (arrival) addEventListener('load', () => arrival.scrollIntoView({ behavior: 'instant' }));
