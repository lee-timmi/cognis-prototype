(function(){
  const q = new URLSearchParams(location.search);
  const body = document.body;
  const screens = [...document.querySelectorAll('.screen')];
  const theme = 'd';
  body.dataset.theme = theme;

  if (q.get('print')) {               // export mode: every screen = one PDF page sized to its content
    body.classList.remove('viewer');
    const only = q.get('only');
    if (only) screens.forEach(s => { if (!only.split(',').includes(s.id)) s.remove(); });
    document.fonts.ready.then(() => {
      let css = '';
      document.querySelectorAll('.screen').forEach(s => {
        const h = Math.ceil(s.getBoundingClientRect().height);
        css += `@page pg-${s.id}{size:1440px ${h}px;margin:0}#${s.id}{page:pg-${s.id}}`;
      });
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    });
    return;
  }

  // ---- clickable viewer ----
  const bar = document.createElement('div'); bar.className = 'vbar';
  const opts = screens.map(s => `<option value="${s.id}">${s.dataset.title}</option>`).join('');
  bar.innerHTML = `<button id="pv">&#8592;</button><select id="sel">${opts}</select><button id="nx">&#8594;</button>`;
  body.appendChild(bar);
  const sel = bar.querySelector('#sel');
  const setTheme = t => { body.dataset.theme = t; localStorage.setItem('cognis-theme', t);
    bar.querySelectorAll('.tb button').forEach(b => b.classList.toggle('on', b.dataset.t === t)); };
  bar.querySelectorAll('.tb button').forEach(b => b.onclick = () => setTheme(b.dataset.t));
  setTheme(theme);
  const show = () => {
    const id = (location.hash || '#p0').slice(1);
    const tgt = document.getElementById(id) && document.getElementById(id).closest('.screen') ? document.getElementById(id).closest('.screen') : screens[0];
    screens.forEach(s => s.classList.toggle('on', s === tgt));
    sel.value = tgt.id; window.scrollTo(0, 0);
  };
  const step = d => { const i = screens.findIndex(s => s.classList.contains('on')); location.hash = screens[(i + d + screens.length) % screens.length].id; };
  sel.onchange = () => location.hash = sel.value;
  bar.querySelector('#pv').onclick = () => step(-1);
  bar.querySelector('#nx').onclick = () => step(1);
  document.addEventListener('keydown', e => { if (e.target.tagName === 'SELECT') return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  window.addEventListener('hashchange', show); show();
})();
