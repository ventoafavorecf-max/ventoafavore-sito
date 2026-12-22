(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // Menu da telefono
  const apri = $('.apri'), menu = $('#menu');
  const chiudi = () => { menu.classList.remove('aperto'); apri.setAttribute('aria-expanded', 'false'); document.documentElement.style.overflow = ''; };
  apri.addEventListener('click', () => {
    if (menu.classList.contains('aperto')) return chiudi();
    menu.classList.add('aperto'); apri.setAttribute('aria-expanded', 'true'); document.documentElement.style.overflow = 'hidden';
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('aperto')) { chiudi(); apri.focus(); } });
  matchMedia('(min-width:861px)').addEventListener('change', chiudi);

  // Orari (da confermare): giorno di oggi e stato, ora di Roma
  const parti = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const g = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parti.weekday), m = +parti.hour * 60 + +parti.minute;
  const aperto = (g > 0 && m >= 540 && m < 780) || (g > 0 && g !== 4 && m >= 960 && m < 1170);
  $$(`.orari [data-g="${g}"]`).forEach(x => x.classList.add('oggi'));
  $$('[data-aperto]').forEach(x => { x.textContent = aperto ? 'Adesso risulta aperto.' : 'Adesso risulta chiuso.'; });

  // Filtro del tacco
  $$('.filtri button').forEach(b => b.addEventListener('click', () => {
    $$('.filtri button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const fai = () => $$('.filtrabile li').forEach(li => { li.hidden = !!b.dataset.f && li.dataset.a !== b.dataset.f; });
    document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches ? document.startViewTransition(fai) : fai();
  }));

  // Misuratore: numero = (centimetri del piede + 1,1 di spazio) x 1,5
  const cm = $('#cm');
  if (cm) {
    const agg = () => {
      const v = +cm.value, n = Math.round((v + 1.1) * 1.5);
      $('[data-cm]').textContent = v.toFixed(1).replace('.', ','); $('[data-num]').textContent = n;
      cm.setAttribute('aria-valuetext', `${v.toFixed(1).replace('.', ',')} centimetri, numero ${n}`);
      $('.m-giraffa').style.setProperty('--q', (v - 9) / 15);
      $('[data-verso]').href = `contatti.html?reparto=${n <= 24 ? 'Baby' : 'Junior'}&numero=${n}`;
    };
    cm.addEventListener('input', agg); agg();
  }

  // Buono regalo
  const buono = $('[data-buono]');
  if (buono) {
    const agg = () => {
      const per = $('#b-per').value.trim() || '...', da = $('#b-da').value.trim() || '...', v = new FormData(buono).get('v');
      $('[data-per]').textContent = per; $('[data-da]').textContent = da; $('[data-v]').textContent = v;
      $('[data-chiedi-buono]').href = 'contatti.html?' + new URLSearchParams({ buono: v });
    };
    buono.addEventListener('input', agg); buono.addEventListener('submit', e => e.preventDefault()); agg();
  }

  // Chiedi la tua misura: il messaggio si compone qui, niente viene inviato
  const f = $('[data-misura]');
  if (f) {
    const q = new URLSearchParams(location.search), sel = f.numero, GAMME = { Baby: [16, 24], Junior: [25, 39], Donna: [34, 42] };
    const rep = () => new FormData(f).get('reparto');
    const numeri = scelto => {
      const [a, b] = GAMME[rep()]; sel.replaceChildren(new Option('Non lo so ancora', ''));
      for (let n = a; n <= b; n++) sel.add(new Option(n, n));
      if (scelto >= a && scelto <= b) sel.value = scelto;
    };
    const testo = () => {
      if (q.get('buono') && !f.tipo.value) return `Buongiorno, vorrei un buono regalo da ${parseInt(q.get('buono'), 10) || 50} euro. Come si fa?` + (f.nota.value.trim() ? ` ${f.nota.value.trim()}` : '');
      const t = f.tipo.value.trim(), r = { Baby: 'per un bambino piccolo', Junior: 'da bambino o ragazzo', Donna: 'da donna' }[rep()];
      return `Buongiorno, cerco ${t ? `«${t}»` : 'un paio di scarpe'} ${r}` + (sel.value ? `, numero ${sel.value}. Lo avete?` : '. Il numero non lo so ancora, mi aiutate?') + (f.parte.checked ? (sel.value ? ' Se c\'è, me lo mettete da parte? Passo a provarlo.' : ' Passo in negozio a provarle.') : '') + (f.nota.value.trim() ? ` ${f.nota.value.trim()}` : '');
    };
    const agg = () => { const t = testo(); $('[data-testo]').textContent = t; $('[data-wa]').href = 'https://wa.me/393333971562?text=' + encodeURIComponent(t); };
    if (GAMME[q.get('reparto')]) f.querySelector(`[value="${q.get('reparto')}"]`).checked = true;
    f.tipo.value = (q.get('tipo') || '').slice(0, 60); numeri(+q.get('numero'));
    f.addEventListener('change', e => { if (e.target.name === 'reparto') numeri(+sel.value); agg(); });
    f.addEventListener('input', agg); f.addEventListener('submit', e => e.preventDefault()); agg();
    $('[data-copia]').addEventListener('click', async e => {
      const s = $('span', e.currentTarget);
      try { await navigator.clipboard.writeText(testo()); s.textContent = 'Copiato'; } catch { s.textContent = 'Copia non riuscita'; }
      setTimeout(() => { s.textContent = 'Copia'; }, 2000);
    });
  }
  $('[data-stampa]')?.addEventListener('click', () => print());
})();
