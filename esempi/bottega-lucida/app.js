/* Bottega Lucida - sito DEMO. Tutto simulato: niente viene inviato o salvato. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.dataset.n) {
          var fin = +e.target.dataset.n, t0 = performance.now();
          (function passo(t) {
            var k = Math.min(1, (t - t0) / 1200);
            e.target.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(passo);
          })(t0);
        } else e.target.classList.add('vista');
      });
    }, { threshold: 0.2 });
    $$('.numeri b[data-n]').forEach(function (n) { n.textContent = '0'; io.observe(n); });
    $$('.passi li,.listino li,.prodotti li,.barbieri li,.elenco-pagine li').forEach(function (n) { n.classList.add('rivela'); io.observe(n); });
  }

  var sc = $('#sceglitore');
  if (sc) {
    var S = {
      capelli: ['Taglio', 18, 30, 'Sfumatura con la macchinetta, forbici sopra, rifinitura con il rasoio.', ['Si parla di come li porti', 'Si taglia e si controlla allo specchio', 'Pomata, se la vuoi']],
      barba: ['Barba', 12, 20, 'Forbici sulle lunghezze, rasoio sui contorni, olio per finire.', ['Si sceglie la forma', 'Si sagoma a forbice e rasoio', 'Olio e consigli per farla durare']],
      tutto: ['Taglio e barba', 26, 45, 'Due lavori in una poltrona, con un solo appuntamento.', ['Capelli: sfumatura e forbici', 'Barba: forma e contorni', 'Un solo specchio finale']],
      rasatura: ['Rasatura con asciugamano caldo', 18, 30, 'Asciugamano caldo, schiuma a pennello, rasoio libero, balsamo.', ['Asciugamano caldo sul viso', 'Rasoio libero a più passate', 'Balsamo e asciugamano freddo']]
    };
    var QUANDO = { oggi: 'Oggi stesso: guarda i posti liberi qui sotto e scegli il primo.', sett: 'Questa settimana: ci sono posti ogni giorno, mattina e pomeriggio.', evento: 'Per un evento: prenota con qualche giorno di anticipo, così il lavoro non ha fretta.' };
    var agg = function () {
      var c = $('#s-cosa').value, l = $('#s-lung').value, q = $('#s-quando').value, s = S[c];
      var prezzo = s[1] + ((l === 'lunghi' && (c === 'capelli' || c === 'tutto')) ? 4 : 0);
      var durata = s[2] + ((l === 'lunghi' && (c === 'capelli' || c === 'tutto')) ? 5 : 0);
      $('#e-nome').textContent = s[0];
      $('#e-testo').textContent = s[3] + ' ' + QUANDO[q];
      $('#e-prezzo').textContent = prezzo + ' €';
      $('#e-durata').textContent = durata + ' min';
      $('#e-lista').innerHTML = s[4].map(function (x) { return '<li>' + x + '</li>'; }).join('');
    };
    sc.addEventListener('change', agg); agg();
  }

  var pre = $('#prenota');
  if (pre) {
    var G = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'], M = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
    var ORE = ['9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'];
    var sel = { d: null, gi: 0, o: null }, bg = $('#giorni'), bo = $('#ore');
    var gg = [], d = new Date(); d.setHours(12, 0, 0, 0);
    while (gg.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() >= 2 && d.getDay() <= 6) gg.push(new Date(d.getTime())); }
    var mark = function (box, el) { Array.prototype.forEach.call(box.children, function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); }); };
    var occupato = function (gi, oi) { return ((gi * 5 + oi * 3 + 2) % 4) === 0; };
    var ore = function () {
      bo.innerHTML = ''; sel.o = null;
      ORE.forEach(function (h, oi) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ora'; b.textContent = h; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        if (occupato(sel.gi, oi)) { b.disabled = true; b.title = 'Occupato'; }
        b.onclick = function () { sel.o = h; mark(bo, b); };
        bo.appendChild(b);
      });
    };
    gg.forEach(function (dt, gi) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'giorno'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
      b.innerHTML = G[dt.getDay()] + ' ' + dt.getDate() + '<small>' + M[dt.getMonth()] + '</small>';
      b.onclick = function () { sel.d = dt; sel.gi = gi; mark(bg, b); ore(); };
      bg.appendChild(b);
    });
    bg.firstChild.click();
    pre.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!sel.o) { alert('Scegli un’ora libera.'); return; }
      var v = $('#servizio').value.split('|');
      $('#c-nome').textContent = ($('#nome').value || '').trim() || 'a presto';
      $('#c-serv').textContent = v[2];
      $('#c-giorno').textContent = G[sel.d.getDay()] + ' ' + sel.d.getDate() + ' ' + M[sel.d.getMonth()];
      $('#c-ora').textContent = sel.o;
      $('#c-prezzo').textContent = v[0] + ' € · ' + v[1] + ' min';
      $('#c-num').textContent = ('0000' + (40 + Math.floor(Math.random() * 50))).slice(-4);
      pre.hidden = true; $('#conferma').hidden = false;
      $('#conferma').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#c-nuova').onclick = function () { $('#conferma').hidden = true; pre.hidden = false; };
  }

  /* tabellone della coda: numeri che avanzano da soli (simulato) */
  var qo = $('#q-ora');
  if (qo) {
    var n = 41, att = 3;
    var scrivi = function (el, v) { el.textContent = v; el.classList.remove('cambia'); void el.offsetWidth; el.classList.add('cambia'); };
    setInterval(function () {
      if (att > 1 && Math.random() > 0.35) { n += 1; att -= 1; } else { att += 1 + Math.floor(Math.random() * 2); }
      scrivi(qo, 'N° ' + ('0000' + n).slice(-4)); scrivi($('#q-att'), String(att)); scrivi($('#q-min'), (att * 8) + '′');
    }, 7000);
  }
})();
