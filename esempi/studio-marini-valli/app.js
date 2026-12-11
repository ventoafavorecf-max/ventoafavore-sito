/* Studio Marini & Valli - sito DEMO. Tutto simulato: niente viene inviato o salvato. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* numeri che contano e blocchi che si scoprono */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.dataset.n) {
          var fin = +e.target.dataset.n, t0 = performance.now();
          (function passo(t) {
            var k = Math.min(1, (t - t0) / 1100);
            e.target.textContent = Math.round(fin * (1 - Math.pow(1 - k, 3)));
            if (k < 1) requestAnimationFrame(passo);
          })(t0);
        } else e.target.classList.add('vista');
      });
    }, { threshold: 0.25 });
    $$('.numeri b[data-n]').forEach(function (n) { n.textContent = '0'; io.observe(n); });
    $$('.schede li,.soci li,.passi li,.promesse li,.elenco-pagine li').forEach(function (n) { n.classList.add('rivela'); io.observe(n); });
  }

  /* tre domande: cosa portare, prezzo e durata */
  var sc = $('#sceglitore');
  if (sc) {
    var SERV = {
      dich: {
        dip:  ['Dichiarazione dei redditi (730)', '85 €', '40 minuti', 'Compiliamo il 730, controlliamo le detrazioni e inviamo noi.'],
        piva: ['Dichiarazione dei redditi (Redditi PF)', 'da 140 €', '1 settimana', 'Redditi, contributi e saldo: tutto in un unico appuntamento.'],
        soc:  ['Dichiarazioni della società', 'su preventivo', 'secondo il caso', 'Il preventivo si fa nei venti minuti gratuiti, dopo aver visto i documenti.']
      },
      aprire: {
        dip:  ['Apertura partita IVA', '120 €', '3 giorni', 'Scegliamo il regime, apriamo la posizione e Le spieghiamo come fatturare.'],
        piva: ['Apertura partita IVA', '120 €', '3 giorni', 'Scegliamo il regime, apriamo la posizione e Le spieghiamo come fatturare.'],
        soc:  ['Costituzione di una società', 'da 690 €', '10 giorni', 'Statuto con il notaio, iscrizione e avvio. Notaio e imposte si pagano a parte.']
      },
      gest: {
        dip:  ['Assistenza fiscale annuale', '15 € al mese', 'tutto l’anno', 'Una persona a cui chiedere, e le scadenze scritte in un calendario.'],
        piva: ['Gestione partita IVA forfettaria', '35 € al mese', 'ogni mese', 'Fatture, bollo, contributi e un foglio di una pagina con i numeri.'],
        soc:  ['Contabilità e bilancio', 'da 180 € al mese', 'ogni mese', 'Registrazioni, IVA, bilancio e deposito: un referente fisso.']
      }
    };
    var DOCS = {
      base: ['Documento di identità valido e codice fiscale', 'Tessera sanitaria'],
      dich: { dip: ['Certificazione Unica del datore di lavoro', 'Ricevute di spese mediche e scolastiche', 'Contratti di affitto o mutuo, se ci sono'],
              piva: ['Fatture emesse e ricevute dell’anno', 'Estratti dei versamenti di contributi e acconti', 'Ricevute delle spese deducibili'],
              soc: ['Bilancio e libri contabili', 'F24 pagati nell’anno', 'Visura camerale aggiornata'] },
      aprire: { dip: ['Eventuale licenza o iscrizione all’albo', 'Indirizzo e PEC', 'Descrizione dell’attività in due righe'],
                piva: ['Eventuale licenza o iscrizione all’albo', 'Indirizzo e PEC', 'Descrizione dell’attività in due righe'],
                soc: ['Documenti e codici fiscali di tutti i soci', 'Nome scelto per la società e sede', 'Capitale che si vuole versare'] },
      gest: { dip: ['Ultimo 730 e CU', 'Elenco delle spese detraibili'],
              piva: ['Credenziali del cassetto fiscale', 'Fatture elettroniche dell’anno', 'Ultima dichiarazione presentata'],
              soc: ['Libro giornale e registri IVA', 'Estratti conto bancari', 'Fatture e ricevute del trimestre'] }
    };
    var QUANDO = { ora: 'Primo appuntamento entro tre giorni.', mese: 'Primo appuntamento entro tre settimane.', calma: 'Senza fretta: scelga Lei la data.' };
    var agg = function () {
      var chi = $('#s-chi').value, cosa = $('#s-cosa').value, q = $('#s-quando').value;
      var s = SERV[cosa][chi];
      $('#e-nome').textContent = s[0];
      $('#e-testo').textContent = s[3] + ' ' + QUANDO[q];
      $('#e-prezzo').textContent = s[1];
      $('#e-durata').textContent = s[2];
      var elenco = DOCS[cosa][chi].concat(DOCS.base);
      $('#e-docs').innerHTML = elenco.map(function (d) { return '<li>' + d.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</li>'; }).join('');
    };
    sc.addEventListener('change', agg); agg();
  }

  /* prenotazione di 20 minuti con conferma simulata */
  var pre = $('#prenota');
  if (pre) {
    var G = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'], M = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
    var ORE = ['9:00', '9:20', '9:40', '10:00', '10:20', '11:00', '11:40', '14:30', '14:50', '15:30', '16:10', '17:00'];
    var sel = { d: null, gi: 0, o: null }, bg = $('#giorni'), bo = $('#ore');
    var gg = [], d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 1);
    while (gg.length < 6) { if (d.getDay() !== 0 && d.getDay() !== 6) gg.push(new Date(d.getTime())); d.setDate(d.getDate() + 1); }
    var mark = function (box, el) { Array.prototype.forEach.call(box.children, function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); }); };
    var occupato = function (gi, oi) { return ((gi * 5 + oi * 3 + 1) % 4) === 0; };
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
      $('#c-nome').textContent = ($('#nome').value || '').trim() || 'a presto';
      $('#c-giorno').textContent = G[sel.d.getDay()] + ' ' + sel.d.getDate() + ' ' + M[sel.d.getMonth()];
      $('#c-ora').textContent = sel.o;
      $('#c-motivo').textContent = $('#motivo').value;
      pre.hidden = true; $('#conferma').hidden = false;
      $('#conferma').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    $('#c-nuova').onclick = function () { $('#conferma').hidden = true; pre.hidden = false; };
  }

  /* il foglio di una pagina: esempio mensile con numeri inventati */
  var mesiBox = $('#mesi');
  if (mesiBox) {
    var DATI = [['Gennaio', 3200, 'versamento INPS, 16 febbraio'], ['Febbraio', 4100, 'versamento INPS, 16 marzo'], ['Marzo', 3800, 'imposta sostitutiva, 30 giugno'],
                ['Aprile', 4600, 'versamento INPS, 16 maggio'], ['Maggio', 3500, 'imposta sostitutiva, 30 giugno'], ['Giugno', 5200, 'saldo e primo acconto, 30 giugno']];
    var euro = function (n) { return n.toLocaleString('it-IT') + ' €'; };
    var vai = function (i, el) {
      var d = DATI[i], tasse = Math.round(d[1] * 0.19), resta = d[1] - tasse, max = 5200;
      Array.prototype.forEach.call(mesiBox.children, function (b) { b.setAttribute('aria-checked', b === el ? 'true' : 'false'); });
      $('#f-mese').textContent = d[0];
      $('#f-fatt').textContent = euro(d[1]); $('#f-tasse').textContent = euro(tasse); $('#f-resta').textContent = euro(resta);
      $('#f-pf').textContent = '100%'; $('#f-pt').textContent = '19%'; $('#f-pr').textContent = '81%';
      $('#b-fatt').style.transform = 'scaleX(' + (d[1] / max).toFixed(3) + ')';
      $('#b-tasse').style.transform = 'scaleX(' + (tasse / max).toFixed(3) + ')';
      $('#b-resta').style.transform = 'scaleX(' + (resta / max).toFixed(3) + ')';
      $('#f-scad').textContent = d[2];
      var tb = $('#timbro'); $('#t-mese').textContent = d[0].slice(0, 3).toUpperCase() + ' 2026';
      tb.classList.remove('batte'); void tb.offsetWidth; tb.classList.add('batte');
    };
    DATI.forEach(function (d, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'mese'; b.textContent = d[0].slice(0, 3); b.setAttribute('role', 'radio');
      b.onclick = function () { vai(i, b); };
      mesiBox.appendChild(b);
    });
    vai(2, mesiBox.children[2]);
  }
})();
