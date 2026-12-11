/* Forno Tre Ulivi - sito DEMO. Tutto simulato: niente viene inviato o salvato. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var eur = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };

  /* ---------- tre domande e proposta ---------- */
  var dom = $('#domande');
  if (dom) {
    var FORMULE = {
      pizza:     { nome: 'Pizza e via',        testo: 'Una pizza a scelta dal forno, con l’olio della casa sul tavolo.', prezzo: 8.5, min: 35 },
      antipasto: { nome: 'Pizza e pittule',    testo: 'Pittule calde da dividere, poi la vostra pizza.',                      prezzo: 13,  min: 60 },
      completo:  { nome: 'Serata Tre Ulivi',   testo: 'Antipasto, pizza, pasticciotto caldo e un calice a testa.',            prezzo: 22,  min: 95 }
    };
    var aggiorna = function () {
      var v = function (n) { return dom.querySelector('input[name=' + n + ']:checked').value; };
      var f = FORMULE[v('q3')], n = +v('q1'), dove = v('q2');
      var pers = n === 1 ? 2 : (n === 3 ? 4 : 6);
      var pp = f.prezzo, durata = f.min + ' minuti', nome = f.nome, testo = f.testo;
      if (dove === 'asporto') { pp -= 1.5; durata = 'pronta in 15 minuti'; nome += ' da portare via'; testo += ' Si ritira al banco, senza coperto.'; }
      if (dove === 'casa')    { pp += 2;   durata = 'a casa in circa 40 minuti'; nome += ' a domicilio'; testo += ' Consegna a Lecce e dintorni, 2 euro a testa.'; }
      $('#p-nome').textContent = nome;
      $('#p-testo').textContent = testo + ' Per ' + pers + ' persone, circa ' + eur(pp * pers) + '.';
      $('#p-prezzo').textContent = eur(pp) + ' a testa';
      $('#p-durata').textContent = durata;
      var vai = $('#p-vai');
      if (dove === 'tavolo') {
        vai.textContent = 'Prenota il tavolo';
        vai.setAttribute('href', $('#prenota-home') ? '#prenota-home' : 'prenota.html?p=' + pers);
        vai.onclick = function () { var s = $('#pers'); if (s) s.value = String(Math.min(pers, 8)); };
      } else {
        vai.textContent = 'Vedi il menu';
        vai.setAttribute('href', 'menu.html');
        vai.onclick = null;
      }
    };
    dom.addEventListener('change', aggiorna);
    aggiorna();
  }

  /* ---------- prenotazione con conferma simulata ---------- */
  var pre = $('#prenota');
  if (pre) {
    var GIORNI = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
    var MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
    var ORE = ['12:30', '13:00', '13:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
    var scelta = { g: null, o: null };
    var boxG = $('#giorni'), boxO = $('#ore');
    var gg = [], d = new Date(); d.setHours(12, 0, 0, 0);
    for (var i = 0; i < 9 && gg.length < 7; i++) {
      if (d.getDay() !== 1) gg.push(new Date(d.getTime()));   // il lunedi' e' chiuso
      d.setDate(d.getDate() + 1);
    }
    var segna = function (box, el) {
      Array.prototype.forEach.call(box.children, function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); });
    };
    var pieno = function (gi, oi) { return ((gi * 7 + oi * 3 + 2) % 5) === 0 || (gg[gi].getDay() === 6 && oi > 4 && oi < 8); };
    var disegnaOre = function () {
      boxO.innerHTML = ''; scelta.o = null;
      ORE.forEach(function (h, oi) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ora'; b.textContent = h; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        if (pieno(scelta.gi, oi)) { b.disabled = true; b.title = 'Completo'; }
        b.onclick = function () { scelta.o = h; segna(boxO, b); };
        boxO.appendChild(b);
      });
    };
    gg.forEach(function (dt, gi) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'giorno'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
      b.innerHTML = (gi === 0 ? 'Oggi' : GIORNI[dt.getDay()]) + ' ' + dt.getDate() + '<small>' + MESI[dt.getMonth()] + '</small>';
      b.onclick = function () { scelta.g = dt; scelta.gi = gi; segna(boxG, b); disegnaOre(); };
      boxG.appendChild(b);
    });
    boxG.firstChild.click();
    var q = /[?&]p=(\d+)/.exec(location.search);
    if (q && $('#pers')) $('#pers').value = String(Math.min(+q[1], 8));

    pre.addEventListener('submit', function () {
      if (!scelta.o) { alert('Scegli un’ora libera.'); return; }
      var nome = ($('#nome').value || '').trim() || 'Ospite';
      var etich = GIORNI[scelta.g.getDay()] + ' ' + scelta.g.getDate() + ' ' + MESI[scelta.g.getMonth()];
      $('#r-nome').textContent = nome;
      $('#r-giorno').textContent = etich;
      $('#r-ora').textContent = scelta.o;
      $('#r-pers').textContent = $('#pers').value;
      $('#r-cod').textContent = 'FTU-' + (scelta.g.getDate() * 37 + parseInt(scelta.o.replace(':', ''), 10) % 997).toString(36).toUpperCase();
      pre.hidden = true; $('#ricevuta').hidden = false;
      $('#ricevuta').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#r-nuova').onclick = function () { $('#ricevuta').hidden = true; pre.hidden = false; };
  }

  /* ---------- costruttore di pizza ---------- */
  var tela = $('#tela');
  if (tela) {
    var P = 'img/ing/';
    var ING = [
      { id: 'pomodoro',   thumb: 0, nome: 'Pomodoro fresco',  prezzo: 1,   img: ['pomodoro-1', 'pomodoro-2', 'pomodoro-3'], n: 5, w: 10, z: 1, rot: 360, d: 0.9 },
      { id: 'mozzarella', thumb: 4, nome: 'Fior di latte',    prezzo: 1.5, img: ['fior-1','fior-2','fior-3','fior-4','fior-5','fior-6','fior-7','fior-8','fior-9','fior-10'], n: 8, w: 13, z: 2, rot: 360, d: 0.8 },
      { id: 'salame',     thumb: 0, nome: 'Salame piccante',  prezzo: 2,   img: ['salame-1','salame-2','salame-3','salame-4','salame-5','salame-6','salame-7','salame-8'], n: 9, w: 11.5, z: 3, rot: 360, d: 0.95 },
      { id: 'funghi',     thumb: 0, nome: 'Funghi',           prezzo: 1.5, img: ['funghi-1','funghi-2','funghi-3','funghi-4','funghi-5'], n: 7, w: 9, z: 3, rot: 360, d: 0.8 },
      { id: 'olive',      thumb: 0, nome: 'Olive nere',       prezzo: 1,   img: ['oliva-1','oliva-2','oliva-3','oliva-4','oliva-5','oliva-6','oliva-7','oliva-8','oliva-9','oliva-10'], n: 11, w: 5, z: 4, rot: 360, d: 0.9 },
      { id: 'basilico',   thumb: 2, nome: 'Basilico',         prezzo: 0.5, img: ['basilico-1','basilico-2','basilico-3'], n: 6, w: 11, z: 5, rot: 360, d: 0.5 },
      { id: 'rucola',     thumb: 0, nome: 'Rucola',           prezzo: 1,   img: ['rucola-1','rucola-2','rucola-3','rucola-4','rucola-5'], n: 6, w: 9.5, z: 6, rot: 360, d: 0.8 }
    ];
    var BASE = 6;
    // zona del sugo dentro la foto (in % della tela): centro e raggi
    var C = { x: 51.1, y: 49.7, rx: 29.5, ry: 31 };
    var ASP = 1000 / 982;   // larghezza / altezza della tela
    var contatore = 0;
    var hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; };
    // posizioni nuove per ogni combinazione: il seme dipende da ingrediente, ingredienti gia' accesi e numero di ricominciamenti
    var genera = function (g, seme, altri) {
      var rnd = function () { seme = (seme * 16807) % 2147483647; return seme / 2147483647; };
      var pezzi = [], tent = 0;
      while (pezzi.length < g.n && tent++ < 500) {
        var t = rnd() * 6.2832, r = Math.sqrt(rnd()) * 0.97;
        var x = C.x + Math.cos(t) * r * C.rx, y = C.y + Math.sin(t) * r * C.ry, ok = true;
        var dist = function (p, q, lim) { var dx = p.x - q.x, dy = (p.y - q.y) * (1 / ASP); return Math.sqrt(dx * dx + dy * dy) < lim; };
        pezzi.forEach(function (p) { if (dist(p, { x: x, y: y }, g.w * g.d)) ok = false; });
        if (ok && tent < 400) altri.forEach(function (o) { if ((g.w >= 9 || o.w >= 9) && dist(o, { x: x, y: y }, (g.w + o.w) * 0.32)) ok = false; });
        if (!ok) continue;
        pezzi.push({ x: x, y: y, r: Math.round(rnd() * g.rot), w: g.w * (0.86 + rnd() * 0.3), img: g.img[Math.floor(rnd() * g.img.length)] });
      }
      // usa tutte le varianti se bastano i pezzi
      var ord = g.img.slice().sort(function () { return rnd() - 0.5; });
      if (pezzi.length >= ord.length) pezzi.forEach(function (p, i) { if (i < ord.length) p.img = ord[i]; });
      return pezzi;
    };
    var attivi = {};
    var lista = $('#ingredienti');
    ING.forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ing'; b.setAttribute('aria-pressed', 'false'); b.dataset.id = g.id;
      b.innerHTML = '<img src="img/thumb-' + g.id + '.jpg" alt="" width="44" height="44"><span>' + g.nome + '<small>+ ' + eur(g.prezzo) + '</small></span>';
      b.onclick = function () { alterna(g, b); };
      lista.appendChild(b);
    });
    var alterna = function (g, b) {
      var on = !attivi[g.id];
      attivi[g.id] = on; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('#b-ok').hidden = true;
      if (on) {
        var altri = [];
        ING.forEach(function (o) { if (o !== g && attivi[o.id] && o.pezzi) o.pezzi.forEach(function (p) { altri.push({ x: p.x, y: p.y, w: p.w }); }); });
        var chiave = ING.filter(function (o) { return o !== g && attivi[o.id]; }).map(function (o) { return o.id; }).sort().join(',');
        g.pezzi = genera(g, hash(g.id + '|' + chiave + '|' + contatore), altri);
        var gr = document.createElement('div'); gr.className = 'grp'; gr.dataset.g = g.id; gr.style.zIndex = g.z + 1; tela.appendChild(gr);
        g.pezzi.forEach(function (p, i) {
          var im = document.createElement('img');
          im.className = 'pezzo'; im.src = P + p.img + '.png'; im.alt = '';
          im.dataset.g = g.id;
          im.style.cssText = 'left:' + p.x + '%;top:' + p.y + '%;width:' + p.w + '%;--r:' + p.r + 'deg;transform:translate(-50%,-50%) rotate(' + p.r + 'deg);animation-delay:' + (i * 55) + 'ms';
          gr.appendChild(im);
        });
      } else {
        var gg = tela.querySelector('.grp[data-g=' + g.id + ']');
        if (gg) { Array.prototype.forEach.call(gg.children, function (im) { im.classList.add('va'); }); setTimeout(function () { gg.remove(); }, 260); }
      }
      riepilogo();
    };
    var NOMI = [
      ['mozzarella,basilico', 'Margherita'], ['mozzarella,pomodoro,basilico', 'Margherita'],
      ['mozzarella,basilico,olive', 'Tre Ulivi'], ['mozzarella,olive', 'Tre Ulivi'],
      ['mozzarella,salame', 'Diavola'], ['funghi,mozzarella', 'Funghi'],
      ['mozzarella,rucola', 'Rucola'], ['', 'Marinara']
    ];
    var riepilogo = function () {
      var sel = ING.filter(function (g) { return attivi[g.id]; });
      var chiave = sel.map(function (g) { return g.id; }).sort().join(',');
      var nome = 'La tua pizza';
      NOMI.forEach(function (c) { if (c[0] === chiave) nome = c[1]; });
      var tot = BASE + sel.reduce(function (s, g) { return s + g.prezzo; }, 0);
      $('#b-nome').textContent = nome;
      $('#b-prezzo').textContent = eur(tot);
      $('#b-elenco').textContent = 'Base di pizza col sugo' + sel.map(function (g) { return ', ' + g.nome.toLowerCase(); }).join('') + '.';
      return { nome: nome, tot: tot };
    };
    $('#b-svuota').onclick = function () {
      contatore++;
      ING.forEach(function (g) { attivi[g.id] = false; });
      Array.prototype.forEach.call(lista.children, function (b) { b.setAttribute('aria-pressed', 'false'); });
      Array.prototype.slice.call(tela.querySelectorAll('.grp')).forEach(function (im) { im.remove(); });
      $('#b-ok').hidden = true; riepilogo();
    };
    $('#b-ordina').onclick = function () {
      var r = riepilogo();
      $('#b-ok-t').textContent = r.nome + ', ' + eur(r.tot) + '. ' + $('#b-elenco').textContent;
      $('#b-ok').hidden = false;
      $('#b-ok').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    riepilogo();
  }
})();

/* forno vivo: temperatura che oscilla e conto alla rovescia dell'infornata (simulato) */
(function () {
  var t = document.getElementById('f-temp'), c = document.getElementById('f-tempo');
  if (!t || !c) return;
  var resto = 192;
  setInterval(function () {
    resto = resto <= 0 ? 240 : resto - 1;
    c.textContent = ('0' + Math.floor(resto / 60)).slice(-2) + ':' + ('0' + (resto % 60)).slice(-2);
    t.textContent = Math.round(440 + Math.sin(Date.now() / 3500) * 8);
  }, 1000);
})();
