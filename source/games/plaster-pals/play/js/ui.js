/* Plaster Pals: panels, buttons and icons. What the choices are; js/game.js decides what they do. */
const icon = (d, extra = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${extra}>${d}</svg>`;
const ICON = {
  shelf: '<path d="M3 11h18M3 20h18M5 4v16M19 4v16"/><path d="M9 11V8a2 2 0 0 1 4 0v3M10 20v-3a2 2 0 0 1 4 0v3"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18V6L7.500 9.500z"/><path d="M15.500 9.500a4 4 0 0 1 0 5M18 7a7.500 7.500 0 0 1 0 10"/>', mute: '<path d="M4 9.500v5h3.500L12 18V6L7.500 9.500z"/><path d="m16 10 4 4M20 10l-4 4"/>', kit: '<path d="M4 9h16v11H4zM3 5h18v4H3zM12 5v15"/><path d="M12 5c-1-3-5-3-5-1 0 1 2 1 5 1zM12 5c1-3 5-3 5-1 0 1-2 1-5 1z"/>',
  plus: '<path d="M12 6v12M6 12h12"/>', minus: '<path d="M6 12h12"/>', x: '<path d="m7 7 10 10M17 7 7 17"/>', check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', down: '<path d="m6 9 6 6 6-6"/>',
  fill: '<path d="m5 12.500 7-7 7 7-6 6a1.500 1.500 0 0 1-2 0z"/><path d="M12 5.500 9.500 3M5.500 12.500h13"/><path d="M20.500 16.500s1.500 2 1.500 3a1.500 1.500 0 0 1-3 0c0-1 1.500-3 1.500-3z" fill="currentColor"/>', brush: '<path d="M20 4 11.500 12.500M9.500 12a3.500 3.500 0 0 1 2.500 2.500c0 3-3 5-8 5 1.500-1 1.500-2 1.500-3.500A4 4 0 0 1 9.500 12z"/>',
  sponge: '<rect x="4" y="7" width="16" height="11" rx="3.500"/><path d="M8.500 11h.01M12 14.500h.01M15.500 11h.01M8.500 15h.01M12.500 10h.01M16 14.500h.01" stroke-width="2.600"/>', stamp: '<path d="M9 13c1-2 0-3.500-.5-5a3.500 3.500 0 1 1 7 0c-.5 1.500-1.500 3-.5 5z"/><path d="M5 13h14v4H5zM6 21h12"/>', eraser: '<path d="m9 19-5-5a1.500 1.500 0 0 1 0-2l8-8a1.500 1.500 0 0 1 2 0l5.500 5.500a1.500 1.500 0 0 1 0 2L12 19zM8 8.500l7.500 7.500M8 19.500h12"/>',
  undo: '<path d="M9 7 4.500 11.500 9 16"/><path d="M5 11.500h9a5 5 0 0 1 0 10h-2"/>', redo: '<path d="m15 7 4.500 4.500L15 16"/><path d="M19 11.500h-9a5 5 0 0 0 0 10h2"/>', wand: '<path d="m4 20 10-10M12.500 8.500l3 3"/><path d="M18 3v4M16 5h4M7 4v3M5.500 5.500h3M19.500 14v3M18 15.500h3"/>',
  mirror: '<path d="M12 3v18" stroke-dasharray="2.500 3"/><path d="M8.500 7.500v9H3zM15.500 7.500v9H21z"/>', lines: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="M8 15c2-6 3 1 5-3 1-2 2-2.500 3-2.500"/>', camera: '<path d="M4 8h3.500L9 5.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/>', dice: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 15.500h.01M12 12h.01M15.500 8.500h.01M8.500 15.500h.01" stroke-width="2.800"/>',
  blow: '<path d="M3 9h10a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7a2 2 0 1 1-2 2"/>'
};
const SOLID = ' style="fill:currentColor;stroke:none"', SHAPE = {
  snowflake: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M12 6.5L9.3 4M12 6.5L14.7 4M12 17.5L9.3 20M12 17.5l2.7 2.5" style="fill:none;stroke:currentColor;stroke-width:2.2"/>', tree: '<path d="M12 2l4.5 6H14l4 5.5h-3l4.5 5.5h-6V22h-3v-3H4.5L9 13.5H6L10 8H7.5z"/>',
  star: '<path d="m12 2.500 2.900 6.200 6.800.8-5 4.600 1.300 6.700L12 17.500l-6 3.300 1.300-6.700-5-4.600 6.800-.8z"/>', heart: '<path d="M12 21C-3 11 5 1.500 12 7.500 19 1.500 27 11 12 21z"/>', flower: '<path fill-rule="evenodd" d="M12 2.500c2.600 0 3.700 2.500 3 4.800 2-1.300 4.700-.8 5.500 1.600.8 2.500-1.200 4.200-3.600 4.300 1.800 1.500 2.300 4.200.2 5.700s-4.300.3-5.100-2c-.8 2.300-3 3.500-5.100 2s-1.600-4.200.2-5.700c-2.400-.1-4.400-1.800-3.600-4.300C4.300 6.500 7 6 9 7.300c-.7-2.300.4-4.800 3-4.800zm0 7a2.300 2.300 0 1 0 0 4.600 2.300 2.300 0 0 0 0-4.600z"/>',
  dot: '<circle cx="12" cy="12" r="8"/>', ring: '<path fill-rule="evenodd" d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 4.500a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/>', moon: '<path d="M20.500 14.800A9 9 0 1 1 9.300 3.400a7.500 7.500 0 0 0 11.200 11.400z"/>', paw: '<ellipse cx="12" cy="16" rx="5" ry="4.300"/><ellipse cx="5" cy="11" rx="2" ry="2.600"/><ellipse cx="9.500" cy="6.800" rx="2.100" ry="2.800"/><ellipse cx="14.500" cy="6.800" rx="2.100" ry="2.800"/><ellipse cx="19" cy="11" rx="2" ry="2.600"/>', sparkle: '<path d="M12 1.500c.8 6.600 3.200 9.700 10 10.500-6.800.8-9.200 3.900-10 10.500-.8-6.600-3.200-9.700-10-10.500 6.800-.8 9.200-3.900 10-10.500z"/>'
};
const SETS = {
  Classic: ['#f6f1e6', '#e4483f', '#f08a34', '#f6c945', '#7dbb5a', '#2f9e8f', '#3f8fdc', '#6a5ccc', '#f093b5', '#9a6440', '#8b9094', '#2a2c38'], Wildlife: ['#f3e7cf', '#d9a066', '#b87440', '#7a4a2c', '#4d3226', '#d9682f', '#8a9a5b', '#5d6f45', '#a7a29a', '#6d7078', '#e6b0a2', '#26262b'],
  Pastel: ['#fff6ec', '#f9b8c4', '#fcd0a8', '#fbeaa6', '#c5e5b4', '#aee3d9', '#b3d6f5', '#c6c0f0', '#e6bfe8', '#d9bfa9', '#c5cad1', '#6d6a82'], Forest: ['#f0ead6', '#c9d59a', '#8fae5d', '#5a8a4c', '#2f6143', '#1f4a45', '#a5713f', '#6f4a2f', '#c8443a', '#e6a43c', '#8d98a0', '#2b2f2a'],
  Ocean: ['#f3f7f4', '#b9e6e6', '#6fcad0', '#2fa3b5', '#1f73a8', '#234d8c', '#1d2f57', '#f7b79a', '#ee7d6a', '#f4dca0', '#8c80c9', '#20242e'], Sunset: ['#fff2dc', '#ffd36e', '#ffab4a', '#f77f45', '#e6533f', '#c23a55', '#8e2f68', '#573072', '#f7a3a0', '#e98bb8', '#8ca6d9', '#2c2140'],
  Candy: ['#ffffff', '#ff6fa3', '#ff9ec4', '#ffc93f', '#fff07a', '#7ee0a0', '#4fd3d6', '#58a8ff', '#a07bff', '#e07bff', '#ff7b5a', '#4a3a5e'], Autumn: ['#f8ecd2', '#edc25e', '#e29a35', '#cf6b2a', '#a8432a', '#7c2f2c', '#8a7a3a', '#59603a', '#c99c74', '#8a5e3f', '#5a4032', '#2d2522'],
  Jewel: ['#f4f1ea', '#d4af37', '#c7c9cc', '#c98254', '#c2185b', '#8e1f3f', '#1f8a5b', '#0f6a73', '#1f5fbf', '#5a35a8', '#8a5fd0', '#1c1b2b'], Galaxy: ['#f1f0ff', '#8ef0d0', '#5fd4ff', '#5a8cff', '#7a5cff', '#b45cff', '#ff5cc8', '#ff8a7a', '#ffe27a', '#39407a', '#232752', '#12142b']
};
const TOOLS = [['fill', 'Fill a part', 'fill'], ['brush', 'Brush', 'brush'], ['sponge', 'Sponge', 'sponge'], ['stamp', 'Stamp', 'stamp'], ['eraser', 'Eraser', 'eraser']];
const PNAME = { solid: 'Solid', fade: 'Fade', spots: 'Spots', stripes: 'Stripes', speckles: 'Speckles', checks: 'Checks' }, SZ = ['Small', 'Medium', 'Large'];
/* the current choices */
const ui = Object.assign({ tool: 'fill', color: '#e4483f', finish: 'matte', pattern: 'solid', stamp: 'star', size: 1, set: 'Classic', mirror: false, lines: true, own: '' }, store.get('pp-ui', {}));
if (window.Festive && Festive.on) SETS.Christmas = ['#fbf6ec', '#d3212f', '#8f1524', '#1f8a4c', '#0f5132', '#8cc152', '#d4af37', '#f6c945', '#b06a32', '#f0c9a0', '#cfe8f7', '#2a2c38'];
if (!SETS[ui.set]) ui.set = 'Classic';
const keepUi = () => store.set('pp-ui', ui);

/* ---------- messages ---------- */
let sayT = 0;
function say(t, ms = 0) { const e = $('#say'); clearTimeout(sayT); if (t) { if (e.textContent !== t) e.textContent = t; e.classList.remove('off'); if (ms) sayT = setTimeout(() => e.classList.add('off'), ms); } else e.classList.add('off'); }

/* ---------- the paint tray ---------- */
const mk = (cls, label, html, attrs = {}) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.setAttribute('aria-label', label); b.title = label; b.innerHTML = html; for (const k in attrs) b.setAttribute(k, attrs[k]); return b; };
const gap = () => { const s = document.createElement('span'); s.className = 'gap'; return s; };
/* a set of buttons of which one is on: arrow keys move between them, like radio buttons */
function radio(box, items, on, choose) {
  items.forEach(([v, b]) => { b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', v === on); b.tabIndex = v === on ? 0 : -1; b.onclick = () => { aud(); choose(v); items.forEach(([w, c]) => { c.setAttribute('aria-checked', w === v); c.tabIndex = w === v ? 0 : -1; }); };
    b.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const i = items.findIndex(q => q[1] === b), n = items[(i + d + items.length) % items.length][1]; n.focus(); n.click(); }; box.append(b); });
  if (!items.some(q => q[0] === on) && items.length) items[0][1].tabIndex = 0;
}
function drawTools() {
  const t = $('#tools'), f = document.activeElement && document.activeElement.id; t.textContent = '';
  radio(t, TOOLS.map(([k, n, i]) => [k, mk('sq', $t(n), icon(ICON[i]), { id: 't-' + k })]), ui.tool, k => { setTool(k); });
  const u = mk('sq push', $t('Undo'), icon(ICON.undo), { id: 'undo' }), r = mk('sq', $t('Redo'), icon(ICON.redo), { id: 'redo' }); u.onclick = () => { aud(); doUndo(); }; r.onclick = () => { aud(); doRedo(); }; t.append(u, r); if (f && $('#' + f)) $('#' + f).focus();
}
const TOOLSAY = { fill: 'Tap a part to fill it', brush: 'Drag on your pal to paint', sponge: 'Dab or drag to sponge on paint', stamp: 'Tap to stamp', eraser: 'Drag to rub paint off' };
function setTool(k, quiet) { ui.tool = k; keepUi(); drawOpts(); if (!quiet) { sfx.click(); say($t(TOOLSAY[k]), 2600); } $$('#tools [role=radio]').forEach(b => { const on = b.id === 't-' + k; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); if (window.onToolChange) onToolChange(); }
function drawOpts() {
  const o = $('#opts'); o.textContent = ''; o.scrollLeft = 0; const T = ui.tool, set = (k, name) => v => { ui[k] = v; keepUi(); sfx.click(); say(name(v), 1200); };
  const group = (label, els) => { const g = document.createElement('div'); g.setAttribute('role', 'radiogroup'); g.setAttribute('aria-label', $t(label)); g.style.display = 'flex'; g.style.gap = '2px'; o.append(g); return g; };
  if (T === 'fill') { radio(group('Pattern'), PATTERN.map(p => [p, mk('chip pat', $t(PNAME[p]), '<i></i>', { 'data-p': p })]), ui.pattern, set('pattern', v => $t(PNAME[v]))); o.append(gap()); }
  if (T === 'stamp') { radio(group('Stamp'), STAMP.filter(s => !/^(snowflake|tree)$/.test(s) || (window.Festive && Festive.on) || s === ui.stamp).map(s => [s, mk('chip', $t(s[0].toUpperCase() + s.slice(1)), icon(SHAPE[s], SOLID))]), ui.stamp, set('stamp', v => $t(v[0].toUpperCase() + v.slice(1)))); o.append(gap()); }
  if (T !== 'fill') { radio(group('Size'), SZ.map((s, i) => [i, mk('chip size', $t(s), `<i style="width:${8 + i * 7}px;height:${8 + i * 7}px"></i>`)]), ui.size, set('size', v => $t(SZ[v]))); o.append(gap()); }
  if (T !== 'eraser') radio(group('Paint'), Object.keys(FINISH).map(f => [f, mk('chip fin', $t(FINISH[f].n), '<i></i>', { 'data-f': f })]), ui.finish, set('finish', v => v === 'glow' && room.goal < .5 ? $t('Glow in the dark. Try it by lamplight') : $t(FINISH[v].n)));
  if (T !== 'fill') {
    const tog = (k, name, ic, on, off) => { const b = mk('chip', $t(name), icon(ICON[ic]), { 'aria-pressed': ui[k] }); b.onclick = () => { ui[k] = !ui[k]; keepUi(); b.setAttribute('aria-pressed', ui[k]); sfx.click(); say($t(ui[k] ? on : off), 1600); }; return b; };
    if (T !== 'eraser') o.append(gap()); o.append(tog('mirror', 'Paint both sides', 'mirror', 'Both sides at once', 'One side at a time')); if (T !== 'stamp') o.append(tog('lines', 'Stay inside the part', 'lines', 'Paint stays inside the part you start on', 'Paint goes anywhere'));
  }
}
function setColor(c, quiet) { ui.color = c; keepUi(); document.documentElement.style.setProperty('--paint', c); if (!quiet) { sfx.click(); say(colorName(c), 1000); if (ui.tool === 'eraser') setTool('fill', true); } if (window.onColor) onColor(); }
function drawColors() {
  const o = $('#cols'); o.textContent = ''; const b = mk('', $t('Color set: {0}', $t(ui.set)), $t(ui.set) + icon(ICON.down), { id: 'setB', 'aria-expanded': 'false', 'aria-controls': 'setsM' }); b.onclick = () => { aud(); toggleSets(); }; o.append(b);
  const own = document.createElement('label'); own.className = 'sw' + (ui.own ? ' has' : ''); own.id = 'own'; own.title = $t('Your own color'); own.style.cssText = 'display:grid;place-items:center;height:44px'; if (ui.own) own.style.setProperty('--c', ui.own); own.innerHTML = `<i></i><input type="color" aria-label="${$t('Your own color')}" value="${ui.own || '#7fb7be'}">`;
  const items = SETS[ui.set].map(c => { const e = mk('sw', colorName(c), '<i></i>'); e.style.setProperty('--c', c); return [c, e]; }); radio(o, items, ui.color, c => setColor(c)); o.append(own);
  const inp = own.querySelector('input'), take = () => { ui.own = inp.value; own.classList.add('has'); own.style.setProperty('--c', ui.own); items.forEach(([, e]) => { e.setAttribute('aria-checked', false); }); setColor(ui.own); }; inp.oninput = take; inp.onclick = () => { if (ui.own) take(); };
}
function toggleSets(show = $('#setsM').hidden) {
  const m = $('#setsM'), b = $('#setB'); m.hidden = !show; if (b) b.setAttribute('aria-expanded', show); if (!show) return; m.textContent = '';
  radio(m, Object.keys(SETS).map(k => { const e = mk('', $t(k), `${$t(k)}<span>${SETS[k].slice(1, 11).map(c => `<i style="background:${c}"></i>`).join('')}</span>`); return [k, e]; }), ui.set, k => { ui.set = k; keepUi(); drawColors(); setColor(SETS[k][1], true); $$('#cols [role=radio]').forEach((e, i) => { e.setAttribute('aria-checked', i === 1); e.tabIndex = i === 1 ? 0 : -1; }); say($t('{0} colors', $t(k)), 1200); sfx.click(); });
}
/* rows that hold more than fits fade out at the edge you can scroll toward; a mouse wheel scrolls them too */
const edges = r => { r.classList.toggle('l', r.scrollLeft > 4); r.classList.toggle('r', r.scrollLeft + r.clientWidth < r.scrollWidth - 4); };
$$('.row').forEach(r => {
  r.addEventListener('scroll', () => edges(r), { passive: true });
  r.addEventListener('wheel', e => { if (r.scrollWidth > r.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { r.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  if (window.ResizeObserver) new ResizeObserver(() => edges(r)).observe(r);
  if (window.MutationObserver) new MutationObserver(() => edges(r)).observe(r, { childList: true });
});
addEventListener('pointerdown', e => { if (!$('#setsM').hidden &&!e.target.closest('#setsM,#setB')) toggleSets(false); if (!$('#sndM').hidden && !e.target.closest('#sndM,#sndB')) soundMenu(false); }, true);

/* ---------- top buttons ---------- */
function soundMenu(show = $('#sndM').hidden) { $('#sndM').hidden = !show; $('#sndB').setAttribute('aria-expanded', show); if (show) $('#musT').focus({ preventScroll: true }); }
function soundIcon() { $('#sndB').innerHTML = icon(snd.on || snd.music ? ICON.sound : ICON.mute); $('#musT').setAttribute('aria-checked', snd.music); $('#fxT').setAttribute('aria-checked', snd.on); }
{
  const s = store.get('pp-snd', {}); if (typeof s.on === 'boolean') snd.on = s.on; if (typeof s.music === 'boolean') snd.music = s.music;
  const put = (id, i, t) => { const e = $(id); e.innerHTML = icon(ICON[i]) + (t ? e.innerHTML : ''); };
  put('#shelfB', 'shelf'); put('#nxt', 'kit'); put('#zi', 'plus'); put('#zo', 'minus'); put('#dice', 'dice'); put('#wand', 'wand', 1); put('#done', 'check', 1); put('#blow', 'blow', 1); $$('[data-close]').forEach(b => { b.innerHTML = icon(ICON.x); b.onclick = () => b.closest('dialog').close(); });
  $('#sndB').onclick = () => { aud(); soundMenu(); }; const flip = () => { store.set('pp-snd', snd); soundIcon(); };
  $('#musT').onclick = () => { aud(); setMusic(!snd.music); flip(); }; $('#fxT').onclick = () => { aud(); snd.on = !snd.on; flip(); sfx.click(); }; soundIcon();
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
}
const openDialog = d => { if (!d.open) d.showModal(); };
function setStep(phase, p = 0) { const at = ['break', 'dust', 'paint'].indexOf(phase === 'done' ? 'paint' : phase); $$('#steps li').forEach((li, i) => { li.classList.toggle('on', i === at); if (i === at) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.style.setProperty('--p', phase === 'done' || i < at ? 1 : i === at ? p : 0); }); }
function lampIcon(night) { $('#lampB').innerHTML = icon(night ? ICON.moon : ICON.sun); $('#lampB').setAttribute('aria-pressed', night); document.documentElement.dataset.room = night ? 'night' : 'day'; }
