/* Gelateria Fior di Luna - sito DEMO. Tutto simulato: niente viene inviato o salvato. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var eur = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };
  var hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; };
  var rng = function (seme) { return function () { seme = (seme * 16807) % 2147483647; return seme / 2147483647; }; };

  /* ---------- dati del costruttore: pezzi ritagliati da foto vere ---------- */
  var P = 'img/ing/';
  var AR = { pis: 302 / 620, coc: 523 / 620, 'coc-sup': 352 / 520, fr: 478 / 620, 'fr-cupola': 256 / 560, car: 431 / 620, lim: 249 / 620, ff: 330 / 620 };
  var GUSTI = [
    { id: 'pistacchio', nome: 'Pistacchio', corto: 'pistacchio', pezzi: ['pis'], nota: 'crema di pistacchio', cat: 'frutta secca' },
    { id: 'cioccolato', nome: 'Cioccolato fondente', corto: 'cioccolato fondente', pezzi: ['coc', 'coc-sup'], nota: 'cacao amaro', cat: 'cioccolato' },
    { id: 'fragola', nome: 'Fragola', corto: 'fragola', pezzi: ['fr', 'fr-cupola'], nota: 'sorbetto di fragola', cat: 'frutta' },
    { id: 'nocciola', nome: 'Nocciola e caramello', corto: 'nocciola e caramello', pezzi: ['car'], nota: 'crema di nocciola', cat: 'frutta secca' },
    { id: 'limone', nome: 'Limone', corto: 'limone', pezzi: ['lim'], nota: 'sorbetto di limone', cat: 'frutta' },
    { id: 'fiordifragola', nome: 'Fior di fragola', corto: 'fior di fragola', pezzi: ['ff'], nota: 'fior di latte e fragola', cat: 'frutta' }
  ];
  var TOP = [
    { id: 'panna', nome: 'Panna montata', prezzo: 0.5, ico: 'P' },
    { id: 'granella', nome: 'Granella di nocciole', prezzo: 0.5, ico: 'G' },
    { id: 'sciroppo', nome: 'Sciroppo al cioccolato', prezzo: 0.5, ico: 'S' },
    { id: 'cialda', nome: 'Cialda', prezzo: 0.5, ico: 'C' }
  ];
  var CONT = {
    cono:     { nome: 'Cono',     img: 'cono',     w: 34, ar: 1121 / 520, left: 33, top: 48, y0: 55, bw: 41 },
    coppetta: { nome: 'Coppetta', img: 'coppetta', w: 56, ar: 468 / 640,  left: 22, top: 79, y0: 83, bw: 47 }
  };
  var ALT = 124;                       // altezza della tela, in unita' di larghezza
  var PREZZO = [0, 2.5, 3.5, 4.5];
  var NGRAN = 22;
  var gustoDi = function (id) { return GUSTI.filter(function (g) { return g.id === id; })[0]; };

  function Costruttore(tela) {
    var stato = { cont: 'cono', sel: [], top: {}, giro: 0 };
    var elCont = null, suolo = document.createElement('div');
    suolo.className = 'suolo'; tela.appendChild(suolo);
    var els = {};                       // id gusto -> elemento .sc

    var pezzoPer = function (g, i) { return i === 0 ? g.pezzi[0] : g.pezzi[g.pezzi.length - 1]; };

    function disegnaCont() {
      var c = CONT[stato.cont];
      if (elCont) elCont.remove();
      elCont = document.createElement('img');
      elCont.className = 'cont' + (stato.cont === 'coppetta' ? ' cop' : '');
      elCont.src = P + c.img + '.webp'; elCont.alt = ''; elCont.draggable = false;
      elCont.style.cssText = 'left:' + c.left + '%;top:' + (c.top / ALT * 100) + '%;width:' + c.w + '%';
      tela.appendChild(elCont);
      tela.classList.toggle('cop', stato.cont === 'coppetta');
    }

    function calcola() {
      var c = CONT[stato.cont], n = stato.sel.length, k = 1, out = [];
      for (var it = 0; it < 10; it++) {
        out = []; var y = c.y0, cima = c.y0;
        for (var i = 0; i < n; i++) {
          var g = gustoDi(stato.sel[i]), pz = pezzoPer(g, i);
          var w = c.bw * [1, 0.9, 0.8][i] * k, h = w * AR[pz];
          out.push({ g: g, pz: pz, w: w, h: h, y: y, x: 50 + [0, 2.4, -1.8][i] * k, r: [-1.5, 2.5, -3][i] });
          cima = y - h; y = y - h * 0.64;
        }
        var alto = 0;
        if (n) {
          var u = out[n - 1];
          var pa = stato.top.panna ? 0.5 * u.w - 0.38 * u.h : 0, ci = stato.top.cialda ? 0.36 * u.w - 0.3 * u.h : 0;
          alto = Math.max(0, pa, ci);
        }
        if (n === 0 || cima - alto >= 3) break;
        k *= 0.92;
      }
      return out;
    }

    function guarnisci(el, u, ultimo) {
      var chiave = ultimo ? [stato.top.panna ? 1 : 0, stato.top.granella ? 1 : 0, stato.top.cialda ? 1 : 0, stato.top.sciroppo ? 1 : 0, u.pz].join('') : 'x' + u.pz;
      if (el._chiave === chiave) return;
      el._chiave = chiave;
      $$('.panna,.cialda,.gr', el).forEach(function (e) { e.remove(); });
      var im = $('.fl img', el);
      im.src = P + u.pz + (ultimo && stato.top.sciroppo ? '-sir' : '') + '.webp';
      if (!ultimo) return;
      if (stato.top.granella) {
        var r = rng(hash(u.g.id + stato.giro + 'g'));
        for (var i = 0; i < 15; i++) {
          var t = r() * 6.2832, rr = Math.sqrt(r()) ;
          var x = 50 + Math.cos(t) * rr * 30, y = 38 + Math.sin(t) * rr * 24 - 6;
          var n = 1 + Math.floor(r() * NGRAN), s = document.createElement('img');
          s.className = 'gr'; s.alt = ''; s.src = P + 'gran-' + (n < 10 ? '0' : '') + n + '.webp';
          s.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + (3.2 + r() * 2.6) + '%;transform:translate(-50%,-50%) rotate(' + Math.round(r() * 360) + 'deg)';
          el.appendChild(s);
        }
      }
      if (stato.top.cialda) { var c = document.createElement('img'); c.className = 'cialda'; c.alt = ''; c.src = P + 'cialda.webp'; el.appendChild(c); }
      if (stato.top.panna) { var p = document.createElement('img'); p.className = 'panna'; p.alt = ''; p.src = P + 'panna.webp'; el.appendChild(p); }
    }

    function dispone() {
      var pos = calcola(), c = CONT[stato.cont];
      // gli elementi dei gusti tolti escono
      Object.keys(els).forEach(function (id) {
        if (stato.sel.indexOf(id) < 0) { var e = els[id]; delete els[id]; e.classList.add('esce'); setTimeout(function () { e.remove(); }, 280); }
      });
      pos.forEach(function (u, i) {
        var el = els[u.g.id], nuovo = false;
        if (!el) {
          nuovo = true;
          el = document.createElement('div'); el.className = 'sc entra'; el._chiave = '';
          var fl = document.createElement('div'); fl.className = 'fl';
          var im = document.createElement('img'); im.alt = ''; im.draggable = false; fl.appendChild(im); el.appendChild(fl);
          fl.style.transform = (hash(u.g.id + stato.giro) % 2 ? 'scaleX(-1)' : 'scaleX(1)');
          tela.appendChild(el); els[u.g.id] = el;
          setTimeout(function (e) { e.classList.remove('entra'); }, 620, el);
        }
        el.style.zIndex = 3 + i;
        el.style.left = u.x + '%'; el.style.top = (u.y / ALT * 100) + '%'; el.style.width = u.w + '%';
        el.style.setProperty('--r', u.r + 'deg');
        el.style.transform = 'translate(-50%,-100%) rotate(' + u.r + 'deg)';
        guarnisci(el, u, i === pos.length - 1);
      });
    }

    var api = {
      stato: stato,
      imposta: function (o) {
        if (o.cont && o.cont !== stato.cont) { stato.cont = o.cont; disegnaCont(); Object.keys(els).forEach(function (id) { els[id]._chiave = ''; }); }
        if (o.sel) stato.sel = o.sel.slice();
        if (o.top) stato.top = o.top;
        dispone();
      },
      ricomincia: function () {
        stato.giro++; stato.sel = []; stato.top = {};
        Object.keys(els).forEach(function (id) { els[id].remove(); delete els[id]; });
        dispone();
      }
    };
    disegnaCont();
    return api;
  }

  /* ---------- pagina componi ---------- */
  var tela = $('#tela');
  if (tela) {
    var C = Costruttore(tela);
    var st = C.stato;
    var listaG = $('#lista-gusti'), listaT = $('#lista-top');
    var avviso = $('#avviso');
    GUSTI.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ing'; b.dataset.id = g.id; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<img src="img/gusto-' + g.id + '.jpg" alt="" width="42" height="42"><span>' + g.nome + '<small>' + g.nota + '</small></span>';
      b.onclick = function () {
        var i = st.sel.indexOf(g.id), sel = st.sel.slice();
        if (i >= 0) sel.splice(i, 1);
        else if (sel.length >= 3) { avviso.textContent = 'Tre gusti al massimo: togli un gusto per sceglierne un altro.'; return; }
        else sel.push(g.id);
        avviso.textContent = ''; aggiorna({ sel: sel });
      };
      listaG.appendChild(b);
    });
    TOP.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ing'; b.dataset.id = t.id; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<span class="ico">' + t.ico + '</span><span>' + t.nome + '<small>+ ' + eur(t.prezzo) + '</small></span>';
      b.onclick = function () {
        var tp = Object.assign({}, st.top); tp[t.id] = !tp[t.id];
        if (tp[t.id] && !st.sel.length) { avviso.textContent = 'Scegli prima almeno un gusto: le guarnizioni vanno sulla pallina in cima.'; return; }
        avviso.textContent = ''; aggiorna({ top: tp });
      };
      listaT.appendChild(b);
    });
    $$('.segm button').forEach(function (b) {
      b.onclick = function () { aggiorna({ cont: b.dataset.c }); };
    });
    var numeri = ['', 'primo', 'secondo', 'terzo'];
    function riepilogo() {
      var n = st.sel.length, c = CONT[st.cont];
      var tot = PREZZO[n] + TOP.reduce(function (s, t) { return s + (st.top[t.id] ? t.prezzo : 0); }, 0);
      var nomi = st.sel.map(function (id) { return gustoDi(id).corto; });
      var elenco = nomi.length > 1 ? nomi.slice(0, -1).join(', ') + ' e ' + nomi[nomi.length - 1] : (nomi[0] || '');
      var cond = TOP.filter(function (t) { return st.top[t.id]; }).map(function (t) { return t.nome.toLowerCase(); });
      var cc = cond.length > 1 ? cond.slice(0, -1).join(', ') + ' e ' + cond[cond.length - 1] : (cond[0] || '');
      var q = ['', 'un gusto', 'due gusti', 'tre gusti'][n];
      var nome = n ? (c.nome + ' ' + q + ': ' + elenco + (cc ? ', con ' + cc : '')) : (c.nome + ' vuoto: scegli i gusti');
      $('#b-nome').textContent = n ? nome : nome;
      $('#b-prezzo').textContent = n ? eur(tot) : eur(0);
      $('#b-elenco').textContent = n ? (c.nome + ' con ' + q + (cc ? ' e ' + cc : '') + '. Dal basso: ' + nomi.join(', poi ') + '.') : 'Il primo gusto va in fondo, gli altri si appoggiano sopra.';
      $('#b-ordina').disabled = !n;
      return { nome: nome, tot: tot };
    }
    function aggiorna(o) {
      C.imposta(o);
      $$('#lista-gusti .ing').forEach(function (b) { b.setAttribute('aria-pressed', st.sel.indexOf(b.dataset.id) >= 0 ? 'true' : 'false'); });
      $$('#lista-top .ing').forEach(function (b) { b.setAttribute('aria-pressed', st.top[b.dataset.id] ? 'true' : 'false'); });
      $$('.segm button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === st.cont ? 'true' : 'false'); });
      $('#b-ok').hidden = true;
      riepilogo();
    }
    $('#b-svuota').onclick = function () { avviso.textContent = ''; C.ricomincia(); aggiorna({}); };
    $('#b-ordina').onclick = function () {
      var r = riepilogo();
      var cod = 'FL-' + (hash(r.nome) % 9000 + 1000);
      $('#b-ok-t').textContent = r.nome + ', ' + eur(r.tot) + '. Ordine ' + cod + ': pronto al banco tra circa 6 minuti. Niente è stato inviato: è una prova.';
      $('#b-ok').hidden = false;
      $('#b-ok').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    // partenza: cono vuoto
    var q = /[?&]g=([a-z,]+)/.exec(location.search);
    aggiorna({ sel: q ? q[1].split(',').filter(function (x) { return gustoDi(x); }).slice(0, 3) : [] });
  }

  /* ---------- piccola vetrina animata nella home ---------- */
  var mini = $('#mini-tela');
  if (mini) {
    var M = Costruttore(mini);
    var serie = [
      { cont: 'cono', sel: ['pistacchio', 'fragola'], top: {} },
      { cont: 'cono', sel: ['cioccolato', 'nocciola', 'limone'], top: { sciroppo: true } },
      { cont: 'coppetta', sel: ['fiordifragola', 'pistacchio'], top: { panna: true, granella: true } },
      { cont: 'cono', sel: ['limone', 'fragola'], top: { cialda: true } }
    ];
    var k = 0;
    var gira = function () { M.ricomincia(); setTimeout(function () { M.imposta(serie[k % serie.length]); k++; }, 350); };
    gira(); setInterval(gira, 5200);
    var nome = $('#mini-nome');
  }

  /* ---------- pagina gusti: filtri e gusto di oggi ---------- */
  var filtri = $('#filtri');
  if (filtri) {
    $$('button', filtri).forEach(function (b) {
      b.onclick = function () {
        $$('button', filtri).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $$('.gusto[data-cat]').forEach(function (c) { c.hidden = !(b.dataset.f === 'tutti' || c.dataset.cat.indexOf(b.dataset.f) >= 0); });
      };
    });
  }
  var oggi = $$('.gusto[data-id]');
  if (oggi.length) {
    var gi = oggi[new Date().getDate() % oggi.length];
    var bd = document.createElement('span'); bd.className = 'gusto-oggi'; bd.textContent = 'Gusto di oggi'; gi.appendChild(bd);
  }

  /* ---------- orari: riga di oggi e aperti/chiusi ---------- */
  var tab = $('#orari');
  if (tab) {
    var now = new Date(), gg = now.getDay();
    var riga = $('tr[data-g="' + gg + '"]', tab); if (riga) riga.classList.add('oggi');
    var apre = [12, 12, 12, 12, 12, 11, 11], h = now.getHours() + now.getMinutes() / 60;  // dom=0
    var ap = (gg === 0 ? 11 : (gg === 6 ? 11 : 12)), ch = (gg === 5 || gg === 6 ? 24 : 23);
    var aperto = h >= ap && h < ch;
    var s = $('#stato');
    if (s) { s.className = 'stato' + (aperto ? '' : ' chiuso'); s.innerHTML = '<i></i>' + (aperto ? 'Aperto adesso, fino alle ' + (ch === 24 ? '24:00' : ch + ':00') : 'Chiuso adesso, apre domani'); }
  }

  /* ---------- prenotazione con conferma simulata ---------- */
  var pre = $('#prenota');
  if (pre) {
    var GIORNI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    var MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
    var ORE = ['15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '20:00', '20:30', '21:00', '21:30'];
    var scelta = { g: null, o: null }, boxG = $('#giorni'), boxO = $('#ore');
    var gg2 = [], d = new Date(); d.setHours(12, 0, 0, 0);
    for (var i = 0; i < 8 && gg2.length < 7; i++) { gg2.push(new Date(d.getTime())); d.setDate(d.getDate() + 1); }
    var segna = function (box, el) { $$('button', box).forEach(function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); }); };
    var pieno = function (gi, oi) { return ((gi * 5 + oi * 3 + 1) % 7) === 0 || (gg2[gi].getDay() === 6 && oi > 3 && oi < 7); };
    var ore = function () {
      boxO.innerHTML = ''; scelta.o = null;
      ORE.forEach(function (h2, oi) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ora'; b.textContent = h2; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        if (pieno(scelta.gi, oi)) { b.disabled = true; b.title = 'Completo'; }
        b.onclick = function () { scelta.o = h2; segna(boxO, b); };
        boxO.appendChild(b);
      });
    };
    gg2.forEach(function (dt, gi) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'giorno'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
      b.innerHTML = (gi === 0 ? 'Oggi' : GIORNI[dt.getDay()]) + ' ' + dt.getDate() + '<small>' + MESI[dt.getMonth()] + '</small>';
      b.onclick = function () { scelta.g = dt; scelta.gi = gi; segna(boxG, b); ore(); };
      boxG.appendChild(b);
    });
    boxG.firstChild.click();
    pre.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!scelta.o) { $('#p-avviso').textContent = 'Scegli un’ora libera.'; return; }
      $('#p-avviso').textContent = '';
      var nome = ($('#nome').value || '').trim() || 'Ospite';
      $('#r-nome').textContent = nome;
      $('#r-giorno').textContent = GIORNI[scelta.g.getDay()] + ' ' + scelta.g.getDate() + ' ' + MESI[scelta.g.getMonth()];
      $('#r-ora').textContent = scelta.o; $('#r-pers').textContent = $('#pers').value;
      $('#r-cod').textContent = 'FL-' + ((scelta.g.getDate() * 41 + parseInt(scelta.o.replace(':', ''), 10)) % 9000 + 1000);
      pre.hidden = true; $('#ricevuta').hidden = false;
      $('#ricevuta').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#r-nuova').onclick = function () { $('#ricevuta').hidden = true; pre.hidden = false; };
  }
})();
