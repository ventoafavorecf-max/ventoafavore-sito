/* Gelateria Fior di Luna - sito DEMO. Tutto simulato: niente viene inviato o salvato. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var eur = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };
  var hash = function (s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483646 + 1; };
  var rng = function (seme) { return function () { seme = (seme * 16807) % 2147483647; return seme / 2147483647; }; };

  /*SCENE-INIZIO*/
  var SCN = {"coppetta:pistacchio":{"f":"coppetta-pistacchio.webp","c":[[449,83,395]]},"coppetta:cioccolato":{"f":"coppetta-cioccolato.webp","c":[[447,81,371]]},"coppetta:nocciola":{"f":"coppetta-nocciola.webp","c":[[444,78,347]]},"coppetta:fiordifragola":{"f":"coppetta-fiordifragola.webp","c":[[455,81,378]]},"coppetta:limone":{"f":"coppetta-limone.webp","c":[[447,74,376]]},"coppetta:fragola":{"f":"coppetta-fragola.webp","c":[[451,84,388]]},"coppetta:pistacchio+fragola":{"f":"coppetta-pistacchio-fragola.webp","c":[[317,87,262],[579,122,262]]},"coppetta:cioccolato+fragola":{"f":"coppetta-cioccolato-fragola.webp","c":[[312,87,267],[579,123,267]]},"coppetta:nocciola+fragola":{"f":"coppetta-nocciola-fragola.webp","c":[[344,83,235],[579,123,235]]},"coppetta:nocciola+limone":{"f":"coppetta-nocciola-limone.webp","c":[[341,84,258],[599,116,258]]},"coppetta:limone+fragola":{"f":"coppetta-limone-fragola.webp","c":[[306,85,273],[579,123,273]]},"coppetta:fiordifragola+fragola":{"f":"coppetta-fiordifragola-fragola.webp","c":[[323,93,256],[579,122,256]]},"coppetta:pistacchio+cioccolato":{"f":"coppetta-pistacchio-cioccolato.webp","c":[[309,88,276],[585,123,276]]},"coppetta:cioccolato+nocciola":{"f":"coppetta-cioccolato-nocciola.webp","c":[[308,88,334],[642,114,334]]},"coppetta:pistacchio+nocciola":{"f":"coppetta-pistacchio-nocciola.webp","c":[[311,87,297],[608,116,297]]},"coppetta:pistacchio+fiordifragola":{"f":"coppetta-pistacchio-fiordifragola.webp","c":[[309,88,254],[563,129,254]]},"coppetta:cioccolato+limone":{"f":"coppetta-cioccolato-limone.webp","c":[[309,92,294],[603,123,294]]},"coppetta:nocciola+fiordifragola":{"f":"coppetta-nocciola-fiordifragola.webp","c":[[304,85,260],[564,128,260]]},"coppetta:limone+fiordifragola":{"f":"coppetta-limone-fiordifragola.webp","c":[[307,85,256],[563,126,256]]},"coppetta:cioccolato+fiordifragola":{"f":"coppetta-cioccolato-fiordifragola.webp","c":[[306,86,262],[568,127,262]]},"cono:pistacchio+fragola":{"f":"cono-pistacchio-fragola.webp","c":[[365,90,172],[537,113,172]]},"cono:cioccolato+fragola":{"f":"cono-cioccolato-fragola.webp","c":[[369,89,167],[536,114,167]]},"cono:nocciola+fragola":{"f":"cono-nocciola-fragola.webp","c":[[378,86,159],[537,114,159]]},"cono:fiordifragola+fragola":{"f":"cono-fiordifragola-fragola.webp","c":[[382,93,154],[536,114,154]]},"cono:limone+fragola":{"f":"cono-limone-fragola.webp","c":[[365,88,171],[536,114,171]]}};
  /*SCENE-FINE*/
  /* ---------- dati del costruttore: pezzi ritagliati da foto vere ---------- */
  var P = 'img/ing/';
  var AR = {'pis-1':0.7931,'pis-2':0.8,'pis-3':0.8014,'pis-4':0.7931,'pis-5':0.7944,'coc-1':0.7972,'coc-2':0.8083,'coc-3':0.8014,'coc-4':0.8,'coc-5':0.7875,'fr-1':0.7958,'fr-2':0.8014,'fr-3':0.7986,'fr-4':0.7958,'fr-5':0.7931,'car-1':0.7931,'car-2':0.8111,'car-3':0.7903,'car-4':0.8,'car-5':0.7903,'lim-1':0.7972,'lim-2':0.8083,'lim-3':0.7944,'lim-4':0.7986,'lim-5':0.7986,'ff-1':0.8042,'ff-2':0.8069,'ff-3':0.7944,'ff-4':0.7931,'ff-5':0.7986};  // palline in Blender: altezza/larghezza di ogni variante
  var CIA = {'pis-4':[0.364,144.44,-22.15],'pis-5':[0.3213,144.44,-22.27],'coc-4':[0.3438,144.44,-22.15],'coc-5':[0.323,144.17,-22.08],'fr-4':[0.3318,144.44,-22.17],'fr-5':[0.3356,144.17,-22.08],'car-4':[0.3542,144.44,-22.22],'car-5':[0.3319,144.17,-22.08],'lim-4':[0.3386,144.44,-22.22],'lim-5':[0.3256,144.17,-22.08],'ff-4':[0.3643,144.44,-22.17],'ff-5':[0.3381,144.17,-22.08],'pis-1':[0.4328,144.31,-22.08],'pis-2':[0.4377,144.58,-22.37],'pis-3':[0.4484,144.58,-22.3],'coc-1':[0.4336,144.31,-22.08],'coc-2':[0.4538,144.58,-22.37],'coc-3':[0.4332,144.44,-22.17],'fr-1':[0.4334,144.31,-22.08],'fr-2':[0.4424,144.58,-22.37],'fr-3':[0.446,144.31,-22.15],'car-1':[0.4256,144.31,-22.08],'car-2':[0.4446,144.58,-22.37],'car-3':[0.4285,144.31,-22.15],'lim-1':[0.4531,144.31,-22.08],'lim-2':[0.4482,144.58,-22.37],'lim-3':[0.4396,144.31,-22.15],'ff-1':[0.4354,144.31,-22.08],'ff-2':[0.4507,144.58,-22.37],'ff-3':[0.4393,144.31,-22.15]};  // cialda in Blender: sporgenza sopra la pallina (in larghezze)
  var PAN = {'pis-4':0.4182,'pis-5':0.4157,'coc-4':0.4146,'coc-5':0.4133,'fr-4':0.4137,'fr-5':0.4092,'car-4':0.4181,'car-5':0.4139,'lim-4':0.4011,'lim-5':0.3881,'ff-4':0.3962,'ff-5':0.3964,'pis-1':0.5522,'pis-2':0.5558,'pis-3':0.5734,'coc-1':0.5545,'coc-2':0.5663,'coc-3':0.5596,'fr-1':0.5528,'fr-2':0.5647,'fr-3':0.5696,'car-1':0.5492,'car-2':0.5599,'car-3':0.5507,'lim-1':0.585,'lim-2':0.5941,'lim-3':0.5646,'ff-1':0.5854,'ff-2':0.5841,'ff-3':0.5588};  // panna in Blender: sporgenza sopra la pallina (in larghezze)
  var GUSTI = [
    { id: 'pistacchio', nome: 'Pistacchio', corto: 'pistacchio', pezzi: ['pis'], nota: 'crema di pistacchio', cat: 'frutta secca' },
    { id: 'cioccolato', nome: 'Cioccolato fondente', corto: 'cioccolato fondente', pezzi: ['coc'], nota: 'cacao amaro', cat: 'cioccolato' },
    { id: 'fragola', nome: 'Fragola', corto: 'fragola', pezzi: ['fr'], nota: 'sorbetto di fragola', cat: 'frutta' },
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
    cono:     { nome: 'Cono',     img: 'cono',     w: 38, ar: 1121 / 520, left: 31, top: 40, y0: 55, bw: 34.5, max: 2, pw: 520, ph: 1121, clip: [[0,75],[20,75],[37,71],[50,90],[80,105],[100,109],[145,130],[165,145],[190,160],[215,165],[240,180],[250,195],[265,190],[280,167],[310,155],[340,150],[365,145],[395,115],[410,95],[425,92],[440,100],[460,90],[475,75],[485,75],[495,100],[520,65],[520,1121],[0,1121]] },
    coppetta: { nome: 'Coppetta', img: 'coppetta', w: 60, ar: 546 / 720,  left: 20, top: 73.5, y0: 84.5, bw: 46.5, max: 2, dietro: 'coppetta-dietro', dy: -0.78 }
  };
  var ALT = 124;                       // altezza della tela, in unita' di larghezza
  var PREZZO = [0, 2.5, 3.5, 4.5];
  var NGRAN = 12;
  var gustoDi = function (id) { return GUSTI.filter(function (g) { return g.id === id; })[0]; };

  /* Costruttore a pallina (pezzi Blender): serve per il cono e per le combinazioni che non hanno ancora una foto di scena. Stato condiviso col costruttore a scene. */
  function CostruttoreVecchio(tela, stato) {
    var elCont = null, suolo = document.createElement('div');
    suolo.className = 'suolo'; tela.appendChild(suolo);
    var els = {};                       // id gusto -> elemento .sc

    var VARIANTI = {pis:[1,2,3],coc:[1,2,3],fr:[1,2,3],car:[1,2,3],lim:[1,2,3],ff:[1,2,3]};   // panna e cialda pronte per le forme 1-3 (4-5 in arrivo dall'iMac)   // la variante 2 della nocciola ha una goccia lunga in basso: non si usa
    var pezzoPer = function (g, i) { var v = VARIANTI[g.pezzi[0]] || [1, 2, 3, 4, 5]; return g.pezzi[0] + '-' + v[hash(g.id + stato.giro + 'v' + i) % v.length]; };   // 5 varianti di forma per gusto

    var elFr = null, elOm = null, contDis = null;
    function disegnaCont() {
      var c = CONT[stato.cont];
      if (elCont) elCont.remove();
      if (elFr) { elFr.remove(); elFr = null; }
      if (elOm) { elOm.remove(); elOm = null; }
      var stile = 'left:' + c.left + '%;top:' + (c.top / ALT * 100) + '%;width:' + c.w + '%';
      elCont = document.createElement('img');
      elCont.className = 'cont' + (stato.cont === 'coppetta' ? ' cop' : ' dietro');
      elCont.src = P + c.img + '.webp'; elCont.alt = ''; elCont.draggable = false;
      elCont.style.cssText = stile;
      tela.appendChild(elCont);
      if (c.clip) {
        // il cono e' disegnato due volte: dietro (pareti interne) e davanti, ritagliato sotto il bordo anteriore,
        // cosi' la pallina sta DENTRO il cono: copre la parete di fondo e sparisce dietro la parete davanti
        elFr = document.createElement('img');
        elFr.className = 'cont fronte'; elFr.src = elCont.src; elFr.alt = ''; elFr.draggable = false;
        elFr.style.cssText = stile + ';clip-path:polygon(' + c.clip.map(function (p) { return (p[0] / c.pw * 100).toFixed(2) + '% ' + (p[1] / c.ph * 100).toFixed(2) + '%'; }).join(',') + ')';
        tela.appendChild(elFr);
      }
      if (c.dietro) {
        // la coppetta e' fatta di due strati: bordo posteriore e parete interna dietro le palline, parete anteriore e labbro davanti
        elFr = document.createElement('img');
        elFr.className = 'cont dietro cdb'; elFr.src = P + c.dietro + '.webp'; elFr.alt = ''; elFr.draggable = false;
        elFr.style.cssText = 'left:' + c.left + '%;top:' + ((c.top + c.dy) / ALT * 100) + '%;width:' + c.w + '%';
        tela.appendChild(elFr);
      }
      if (c.dietro) {   // giro 8: ombra di occlusione dove la pallina entra nella coppetta (il bordo ha spessore, non taglia netto)
        var om = document.createElement('div'), hc = c.w * c.ar;
        om.className = 'orlo-ombra';
        om.style.cssText = 'left:' + (c.left + c.w * 0.05) + '%;width:' + (c.w * 0.90) + '%;top:' + ((c.top + hc * 0.015) / ALT * 100) + '%;height:' + (hc * 0.105 / ALT * 100) + '%';
        tela.appendChild(om); elOm = om;
      }
      tela.classList.toggle('cop', stato.cont === 'coppetta');
    }

    function calcola() {
      var c = CONT[stato.cont], n = stato.sel.length, k = 1, out = [];
      var cono = stato.cont === 'cono';
      var LARG = cono ? [1, 0.86, 0.8] : [1, 0.92, 0.84];
      var DX = cono ? [0, 1.5, -1] : [0, 1.4, -1.2];
      var ROT = cono ? [-2, 3, -3] : [-1.5, 2.5, -3];
      for (var it = 0; it < 12; it++) {
        out = []; var y = c.y0, cima = c.y0;
        for (var i = 0; i < n; i++) {
          var g = gustoDi(stato.sel[i]), pz = pezzoPer(g, i);
          var w = c.bw * LARG[i] * k, h = w * AR[pz];
          out.push({ g: g, pz: pz, w: w, h: h, y: y, x: 50 + DX[i] * k, r: ROT[i] });
          cima = y - h; y = y - h * 0.53;
        }
        var alto = 0;
        if (n) {
          var u = out[n - 1];
          var pa = stato.top.panna ? (PAN[u.pz] != null ? PAN[u.pz] : 0.5) * u.w : 0, ci = stato.top.cialda ? (CIA[u.pz] ? CIA[u.pz][0] : 0.4) * u.w : 0;
          alto = Math.max(0, pa, ci);
        }
        if (n === 0 || cima - alto >= 6) break;
        k *= 0.94;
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
      if (stato.top.cialda) { var c = document.createElement('img'), ci = CIA[u.pz] || [0.4, 100, 0]; c.className = 'cialda'; c.alt = ''; c.src = P + 'cia-' + u.pz + '.webp'; c.draggable = false; c.style.cssText = 'width:' + ci[1] + '%;left:' + ci[2] + '%;transform:scaleX(' + (el._mir || 1) + ');transform-origin:' + (50 - ci[2] * (el._mir < 0 ? -1 : 1) * 0) + '% 100%'; el.appendChild(c); }
      if (stato.top.panna) { var p = document.createElement('img'); p.className = 'panna'; p.alt = ''; p.src = P + 'pan-' + u.pz + '.webp'; p.draggable = false; p.style.transform = 'scaleX(' + (el._mir || 1) + ')'; el.appendChild(p); }
    }

    // Ombre che seguono davvero le forme: la pallina sopra proietta la propria sagoma (spostata verso destra e in basso,
    // la luce viene da sinistra in alto) sulla pallina sotto, e solo dentro la pallina sotto; la prima pallina e' piu' scura
    // vicino al bordo del contenitore. Si disegnano in un canvas per pallina (nessuna maschera CSS: funziona anche da file).
    function ombre(pos) {
      pos.forEach(function (lo, i) {
        var el = els[lo.g.id]; if (!el) return;
        var fl = $('.fl', el), im = $('img', fl), up = pos[i + 1], eu = up ? els[up.g.id] : null;
        var cv = $('canvas.oms', fl);
        if (!cv) { cv = document.createElement('canvas'); cv.className = 'oms'; cv.setAttribute('aria-hidden', 'true'); fl.appendChild(cv); }
        var iu = eu ? $('.fl img', eu) : null;
        var chiave = [im.getAttribute('src'), iu ? iu.getAttribute('src') : '-', i, Math.round(lo.w * 10), up ? [Math.round(up.w * 10), Math.round((up.x - lo.x) * 10), Math.round((lo.y - up.y) * 10), up.r, eu._mir] : '', lo.r, el._mir].join('|');
        if (cv._k === chiave) return;
        var pronte = function () {
          if (!im.naturalWidth || (iu && !iu.naturalWidth)) return false;
          var W = Math.round(im.naturalWidth / 2), H = Math.round(im.naturalHeight / 2), s = W / lo.w, m = el._mir;
          cv.width = W; cv.height = H; cv._k = chiave;
          var cx = cv.getContext('2d'); cx.clearRect(0, 0, W, H);
          if (up) {
            var w = up.w * s * 1.03, h = up.h * s * 1.03;
            var sil = document.createElement('canvas'); sil.width = Math.ceil(w); sil.height = Math.ceil(h);
            var sx = sil.getContext('2d'); sx.drawImage(iu, 0, 0, sil.width, sil.height);
            sx.globalCompositeOperation = 'source-in'; sx.fillStyle = 'rgb(38,16,9)'; sx.fillRect(0, 0, sil.width, sil.height);
            var X = (up.x - lo.x + lo.w / 2) * s, Y = (up.y - (lo.y - lo.h)) * s;
            var dx = 0.04 * up.w * s, dy = 0.085 * up.h * s;
            if (m < 0) X = W - X;
            var blur = Math.max(2, W / 70), nativo = false;
            try { cx.filter = 'blur(' + blur + 'px)'; nativo = cx.filter === 'blur(' + blur + 'px)'; } catch (e) {}
            cx.save(); cx.globalAlpha = 0.68;
            cx.translate(X + dx * m, Y + dy); cx.rotate(m * (up.r - lo.r) * Math.PI / 180); cx.scale(eu._mir * m, 1);
            cx.drawImage(sil, -w / 2, -h, w, h); cx.restore();
            if (nativo) cx.filter = 'none';
            cv.style.filter = nativo ? 'none' : 'blur(' + (blur / 2) + 'px)';
          } else cv.style.filter = 'none';
          if (i === 0) {   // prima pallina: piu' scura vicino al contenitore
            var g = cx.createLinearGradient(0, H, 0, H * 0.45); g.addColorStop(0, 'rgba(34,14,8,.7)'); g.addColorStop(0.3, 'rgba(34,14,8,.5)'); g.addColorStop(0.7, 'rgba(34,14,8,.16)'); g.addColorStop(1, 'rgba(34,14,8,0)');
            cx.fillStyle = g; cx.fillRect(0, 0, W, H);
          }
          cx.globalCompositeOperation = 'destination-in'; cx.drawImage(im, 0, 0, W, H); cx.globalCompositeOperation = 'source-over';
          return true;
        };
        if (!pronte()) { var rifai = function () { cv._k = ''; ombre(pos); }; if (!im.naturalWidth) im.addEventListener('load', rifai, { once: true }); if (iu && !iu.naturalWidth) iu.addEventListener('load', rifai, { once: true }); }
      });
    }

    function dispone() {
      if (contDis !== stato.cont || !elCont) { disegnaCont(); contDis = stato.cont; Object.keys(els).forEach(function (id) { els[id]._chiave = ''; }); }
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
          el._mir = (hash(u.g.id + stato.giro) % 2 ? -1 : 1);
          fl.style.transform = 'scaleX(' + el._mir + ')';
          tela.appendChild(el); els[u.g.id] = el;
          setTimeout(function (e) { e.classList.remove('entra'); }, 620, el);
        }
        el.style.zIndex = 3 + i; el.classList.toggle('sopra', i > 0);
        el.style.left = u.x + '%'; el.style.top = (u.y / ALT * 100) + '%'; el.style.width = u.w + '%';
        el.style.setProperty('--r', u.r + 'deg');
        el.style.transform = 'translate(-50%,-100%) rotate(' + u.r + 'deg)';
        guarnisci(el, u, i === pos.length - 1);
      });
      ombre(pos);
    }

    function svuota() {
      Object.keys(els).forEach(function (id) { els[id].remove(); delete els[id]; });
      if (elCont) { elCont.remove(); elCont = null; }
      if (elFr) { elFr.remove(); elFr = null; }
      if (elOm) { elOm.remove(); elOm = null; }
      contDis = null;
    }
    return { dispone: dispone, svuota: svuota };
  }

  /* ---------- costruttore a scene: foto intere (coppetta con 1 gusto, o con 2 gusti gia' a contatto), fondo crema ---------- */
  // Chiave della foto di scena per contenitore + gusti. L'ordine di scelta non conta e la foto non si specchia mai (la luce verrebbe da destra).
  function chiaveScena(cont, sel) {
    if (sel.length === 1) { var u = cont + ':' + sel[0]; return SCN[u] ? u : null; }
    if (sel.length === 2) { var a = cont + ':' + sel[0] + '+' + sel[1], b = cont + ':' + sel[1] + '+' + sel[0]; return SCN[a] ? a : (SCN[b] ? b : null); }
    return null;
  }
  function haScena(cont, id) { return Object.keys(SCN).some(function (k) { if (k.indexOf(cont + ':') !== 0) return false; return k.slice(cont.length + 1).split('+').indexOf(id) >= 0; }); }
  var haCono = Object.keys(SCN).some(function (k) { return k.indexOf('cono:') === 0; });
  var SCN_T = 28;                                  // in che punto della tela (in unita' di larghezza) comincia la foto; sopra resta spazio per le guarnizioni
  function CostruttoreScena(tela, stato) {
    var box = null, img = null, top = null, chiaveAtt = null;
    function chiave() {
      return chiaveScena(stato.cont, stato.sel);
    }
    function crea() {
      box = document.createElement('div'); box.className = 'scena';
      box.style.cssText = 'left:0;top:' + (SCN_T / ALT * 100) + '%;width:100%';
      top = document.createElement('div'); top.className = 'scena-top';
      box.appendChild(top); tela.appendChild(box);
    }
    function guarnizioni(sc) {
      top.innerHTML = '';
      var cp = sc.c.slice().sort(function (a, b) { return a[1] - b[1]; })[0];   // la cupola piu' alta: la pallina «in cima»
      var ax = cp[0], ay = cp[1], aw = cp[2], X = function (v) { return (v / 9) + '%'; }, Y = function (v) { return (v / 7.87) + '%'; };
      var t = stato.top;
      if (t.cialda) { var c = document.createElement('img'); c.className = 'g-cialda'; c.alt = ''; c.src = P + 'cia-pis-1.webp'; c.draggable = false; c.style.cssText = 'left:' + X(ax + aw * 0.15) + ';top:' + Y(ay + aw * 0.50) + ';width:' + X(aw * 0.85); top.appendChild(c); }
      if (t.sciroppo) { var d = document.createElement('div'); d.className = 'g-sciroppo'; d.style.cssText = 'left:' + X(ax - aw * 0.5) + ';top:' + Y(ay) + ';width:' + X(aw) + ';height:' + Y(aw * 0.62); var im = document.createElement('img'); im.alt = ''; im.src = P + 'sciroppo-1.webp'; d.appendChild(im); top.appendChild(d); }
      if (t.granella) {
        var r = rng(hash(stato.sel.join() + stato.giro + 'g'));
        for (var i = 0; i < 15; i++) {
          var tt = r() * 6.2832, rr = Math.sqrt(r()), gx = ax + Math.cos(tt) * rr * aw * 0.36, gy = ay + aw * 0.30 + Math.sin(tt) * rr * aw * 0.20;
          var n = 1 + Math.floor(r() * NGRAN), g = document.createElement('img');
          g.className = 'g-gran'; g.alt = ''; g.src = P + 'gran-' + (n < 10 ? '0' : '') + n + '.webp';
          g.style.cssText = 'left:' + X(gx) + ';top:' + Y(gy) + ';width:' + X(aw * (0.07 + r() * 0.05)) + ';transform:translate(-50%,-50%) rotate(' + Math.round(r() * 360) + 'deg)';
          top.appendChild(g);
        }
      }
      if (t.panna) { var p = document.createElement('img'); p.className = 'g-panna'; p.alt = ''; p.src = P + 'panna-s.webp'; p.draggable = false; p.style.cssText = 'left:' + X(ax) + ';top:' + Y(ay + aw * 0.19) + ';width:' + X(aw * 0.80); var po = document.createElement('div'); po.className = 'g-panna-ombra'; po.style.cssText = 'left:' + X(ax) + ';top:' + Y(ay + aw * 0.19) + ';width:' + X(aw * 0.62) + ';height:' + Y(aw * 0.16); top.appendChild(po); top.appendChild(p); }
    }
    function dispone() {
      var k = chiave(); if (!k) return;
      if (!box) crea();
      var sc = SCN[k];
      if (k !== chiaveAtt) {
        var nuova = document.createElement('img'); nuova.className = 'scena-img'; nuova.alt = ''; nuova.draggable = false; nuova.src = 'img/scene/' + sc.f;
        var vecchia = img; img = nuova; chiaveAtt = k;
        box.insertBefore(nuova, top);
        if (vecchia) { vecchia.style.zIndex = 0; setTimeout(function () { vecchia.remove(); }, 380); }
      }
      guarnizioni(sc);
    }
    function nascondi() { if (box) { box.remove(); box = null; img = null; top = null; chiaveAtt = null; } }
    return { possibile: function () { return !!chiave(); }, dispone: dispone, nascondi: nascondi };
  }

  /* Costruttore: sceglie fra la foto di scena (se esiste per quella scelta) e i pezzi Blender (cono e combinazioni senza foto). */
  function Costruttore(tela) {
    var stato = { cont: 'coppetta', sel: [], top: {}, giro: 0 };
    var V = CostruttoreVecchio(tela, stato), S = CostruttoreScena(tela, stato), modo = null;
    function applica() {
      var m = S.possibile() ? 's' : 'n';
      if (m !== modo) { if (modo === 's') S.nascondi(); else if (modo === 'v') V.svuota(); modo = m; tela.classList.toggle('modo-scena', m === 's'); }
      if (m === 's') S.dispone(); else if (m === 'v') V.dispone();
    }
    return {
      stato: stato,
      imposta: function (o) {
        if (o.cont) stato.cont = o.cont;
        if (o.sel) stato.sel = o.sel.slice();
        if (o.top) stato.top = o.top;
        applica();
      },
      ricomincia: function () { stato.giro++; stato.sel = []; stato.top = {}; if (modo === 's') { S.nascondi(); modo = null; } else if (modo === 'v') { V.svuota(); modo = null; } applica(); }
    };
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
        else if (b.classList.contains('in-arrivo')) { avviso.textContent = 'Questa scelta arriva presto: provane un\u2019altra.'; return; }
        else if (sel.length >= CONT[st.cont].max) { avviso.textContent = 'Due gusti al massimo: togli un gusto per sceglierne un altro.'; return; }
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
      if (b.dataset.c === 'cono' && !haCono) { b.disabled = true; b.title = 'In arrivo'; b.innerHTML = 'Cono <small>in arrivo</small>'; }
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
      var pl = $('#pill'); if (pl) pl.textContent = eur(n ? tot : 0);
      return { nome: nome, tot: tot };
    }
    function aggiorna(o) {
      var cc = o.cont || st.cont, sx = o.sel || st.sel;
      if (sx.length > CONT[cc].max) { o.sel = sx.slice(0, CONT[cc].max); avviso.textContent = 'Due gusti al massimo: ho tolto l\u2019ultimo.'; }
      C.imposta(o);
      $$('#lista-gusti .ing').forEach(function (b) { b.setAttribute('aria-pressed', st.sel.indexOf(b.dataset.id) >= 0 ? 'true' : 'false'); });
      $$('#lista-top .ing').forEach(function (b) { b.setAttribute('aria-pressed', st.top[b.dataset.id] ? 'true' : 'false'); });
      $$('.segm button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === st.cont ? 'true' : 'false'); });
      $$('#lista-gusti .ing').forEach(function (b) {
        var manca = st.sel.indexOf(b.dataset.id) >= 0 || st.sel.length >= 2 ? false : (st.sel.length ? !chiaveScena(st.cont, st.sel.concat([b.dataset.id])) : !haScena(st.cont, b.dataset.id));
        b.classList.toggle('in-arrivo', manca); b.setAttribute('aria-disabled', manca ? 'true' : 'false');
      });
      if (st.sel.length === 1 && !chiaveScena(st.cont, st.sel)) avviso.textContent = 'Questo gusto da solo arriva presto: aggiungi un secondo gusto per vedere la foto.';
      else if (/arriva presto: aggiungi/.test(avviso.textContent)) avviso.textContent = '';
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
    var gq = q ? q[1].split(',').filter(function (x) { return gustoDi(x); }).slice(0, 2) : [];
    aggiorna({ sel: gq.every(function (x) { return haScena(st.cont, x); }) ? gq : [] });
  }

  /* ---------- piccola vetrina animata nella home ---------- */
  var mini = $('#mini-tela');
  if (mini) {
    var M = Costruttore(mini);
    var serie = [
      { cont: 'coppetta', sel: ['pistacchio', 'fragola'], top: {} },
      { cont: 'coppetta', sel: ['cioccolato', 'nocciola'], top: {} },
      { cont: 'coppetta', sel: ['fiordifragola'], top: {} },
      { cont: 'coppetta', sel: ['limone'], top: {} },
      { cont: 'coppetta', sel: ['pistacchio', 'cioccolato'], top: {} }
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
    var pieno = function (gi, oi) { if (oi === 0 || oi === ORE.length - 1) return false; return ((gi * 5 + oi * 3 + 1) % 7) === 0 || (gg2[gi].getDay() === 6 && oi > 3 && oi < 7); };
    var ore = function () {
      boxO.innerHTML = ''; scelta.o = null;
      ORE.forEach(function (h2, oi) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ora'; b.textContent = h2; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
        var completo = pieno(scelta.gi, oi);
        if (completo) { b.classList.add('piena'); b.setAttribute('aria-label', h2 + ', completo'); b.title = 'Completo'; }
        b.onclick = function () {
          if (completo) { $('#p-avviso').textContent = 'Le ' + h2 + ' sono al completo: scegli un altro orario.'; return; }
          $('#p-avviso').textContent = ''; scelta.o = h2; segna(boxO, b);
        };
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
