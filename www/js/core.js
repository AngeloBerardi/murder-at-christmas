/* Motore del telefono: stato, orologio della storia, round, visibilità dei contenuti, ricerca, notifiche, UI di sistema. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const sym = (n, f) => `<span class="sym${f ? ' f' : ''}">${n}</span>`;

  /* ---------- stato persistente ---------- */
  const KEY = 'mac-telefono-v1';
  const DEF = { tel: null, round: 1, inizio: {}, modo: 'libero', limite: 10, ricerche: {}, rivelati: [], letti: {}, opz: { oraViva: true, fotoPoker: false, pin: '' }, viste: {}, ultimoTick: null, sbloccato: false };
  let S;
  try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); S.opz = Object.assign({}, DEF.opz, S.opz); } catch (e) { S = { ...DEF }; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  const params = new URLSearchParams(location.search);
  if (!window.NO_AVVIO && params.get('tel') && !S.tel) { S.tel = params.get('tel'); save(); }

  /* ---------- tempo della storia ---------- */
  const ROUND_ORA = { 1: '2026-12-19 21:15', 2: '2026-12-19 22:30', 3: '2026-12-19 23:45' };
  const ROUND_FINE = { 1: '2026-12-19 22:29', 2: '2026-12-19 23:44', 3: '2026-12-20 00:59' };
  const P = s => { const [d, t = '00:00'] = s.split(' '); const [y, m, g] = d.split('-').map(Number); const [hh, mm] = t.split(':').map(Number); return new Date(y, m - 1, g, hh, mm); };
  function ora() {
    const base = P(ROUND_ORA[S.round]);
    if (!S.opz.oraViva) return base;
    const st = S.inizio[S.round] || Date.now();
    const t = new Date(base.getTime() + (Date.now() - st));
    const fine = P(ROUND_FINE[S.round]);
    return t > fine ? fine : t;
  }
  const GG = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'], GGL = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
  const MM = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'], MML = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  const p2 = n => String(n).padStart(2, '0');
  const F = {
    hm: d => `${p2(d.getHours())}:${p2(d.getMinutes())}`,
    breve(d) { // stile elenco chat/mail: ora se oggi, "ieri", giorno settimana, data
      const n = ora(), g0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()), diff = (g0 - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5;
      if (diff <= 0) return F.hm(d); if (diff === 1) return 'Ieri'; if (diff < 7) return GGL[d.getDay()][0].toUpperCase() + GGL[d.getDay()].slice(1);
      return d.getFullYear() === n.getFullYear() ? `${d.getDate()} ${MM[d.getMonth()]}` : `${p2(d.getDate())}/${p2(d.getMonth() + 1)}/${String(d.getFullYear()).slice(2)}`;
    },
    giorno(d) { const n = ora(), g0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()), diff = Math.round((g0 - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
      if (diff === 0) return 'Oggi'; if (diff === 1) return 'Ieri'; return `${d.getDate()} ${MML[d.getMonth()]} ${d.getFullYear()}`; },
    data: d => `${GG[d.getDay()]} ${d.getDate()} ${MM[d.getMonth()]}`,
    lunga: d => `${GGL[d.getDay()]} ${d.getDate()} ${MML[d.getMonth()]} ${d.getFullYear()}`,
    completa: d => `${d.getDate()} ${MM[d.getMonth()]} ${d.getFullYear()}, ${F.hm(d)}`,
  };

  /* ---------- dati del telefono e visibilità ---------- */
  const TEL = window.TEL = { dati: {}, def(id, d) { this.dati[id] = d; } };
  let D = null; // telefono attivo
  const riv = () => new Set(S.rivelati);
  // un elemento si vede se: il suo round è sbloccato, la sua ora è già passata e (in modalità ricerca) è stato trovato
  function vis(it, conto = true) {
    if (!it) return false;
    if ((it.round || 1) > S.round) return false;
    if (it.opz && !S.opz[it.opz]) return false;
    if (it._t && it._t > ora()) return false;
    if (conto && S.modo === 'ricerca' && it._k && !riv().has(it._k)) return false;
    return true;
  }
  function prepara(d) {
    const T = s => s ? P(s) : null;
    const msgs = (arr, base) => arr.map((m, i) => { const o = Object.assign({ t: m[0], da: m[1], testo: m[2] || '' }, m[3] || {}); o._t = T(o.t); o._k = base + ':' + i; return o; });
    (d.chat || []).forEach(c => { c.msg = msgs(c.msg, 'c:' + c.id); });
    (d.sms || []).forEach(c => { c.msg = msgs(c.msg, 's:' + c.id); });
    if (d.segnale) { d.segnale.msg = msgs(d.segnale.msg, 'sg').map(m => Object.assign(m, { round: Math.max(m.round || 1, d.segnale.round || 2) })); }
    const lst = (arr, pre, map) => (arr || []).map((x, i) => { const o = map ? map(x) : x; o._t = T(o.t); o._k = o._k || pre + ':' + (o.id || i); return o; });
    d.chiamate = lst(d.chiamate, 'k', x => Array.isArray(x) ? Object.assign({ t: x[0], con: x[1], tipo: x[2], dur: x[3] }, x[4] || {}) : x);
    d.mail = lst(d.mail, 'm'); d.mail.forEach(m => { m.da = m.da || { nome: d.proprietario.nome, mail: d.proprietario.mail }; }); d.note = lst(d.note, 'n'); d.foto = lst(d.foto, 'f'); d.eventi = lst(d.eventi, 'e');
    d.registratore = lst(d.registratore, 'v'); d.file = lst(d.file, 'fl'); d.avvisi = lst(d.avvisi, 'a');
    if (d.mappe) d.mappe.cronologia = lst(d.mappe.cronologia, 'mp', x => Array.isArray(x) ? Object.assign({ t: x[0], luogo: x[1], ind: x[2], dur: x[3] }, x[4] || {}) : x);
    if (d.web) { d.web.cronologia = lst(d.web.cronologia, 'w', x => Array.isArray(x) ? Object.assign({ t: x[0], titolo: x[1], url: x[2] }, x[3] || {}) : x); d.web.ricerche = lst(d.web.ricerche, 'q', x => Array.isArray(x) ? Object.assign({ t: x[0], q: x[1] }, x[2] || {}) : x); }
    if (d.banca) d.banca.mov = lst(d.banca.mov, 'b', x => Array.isArray(x) ? Object.assign({ t: x[0], desc: x[1], imp: x[2], cat: x[3] }, x[4] || {}) : x);
    if (d.insta) { d.insta.post = lst(d.insta.post, 'ip'); d.insta.storie = lst(d.insta.storie, 'is'); (d.insta.dm || []).forEach(c => { c.msg = msgs(c.msg, 'id:' + c.id); }); d.insta.notifiche = lst(d.insta.notifiche, 'in'); }
    if (d.shop) d.shop.ordini = lst(d.shop.ordini, 'o');
    if (d.musica) d.musica.recenti = lst(d.musica.recenti, 'mu');
    if (d.casa) d.casa.registro = lst(d.casa.registro, 'h', x => Array.isArray(x) ? Object.assign({ t: x[0], testo: x[1] }, x[2] || {}) : x);
    if (d.salute) d.salute.giorni = lst(d.salute.giorni, 'hs');
    d.contatti.forEach(c => { c.nomeC = c.nome + (c.cognome ? ' ' + c.cognome : ''); });
    d._prep = true;
  }
  const contatto = id => D.contatti.find(c => c.id === id) || { id, nome: id, nomeC: id, col: '#777' };
  const nomeDi = id => id === 'me' ? 'Tu' : (contatto(id).nomeC);
  const COLORI = ['#c2185b', '#7b1fa2', '#3949ab', '#0288d1', '#00897b', '#689f38', '#f57c00', '#6d4c41', '#5e35b1', '#d81b60', '#00838f', '#ef6c00'];
  function colore(id) { const c = D.contatti.find(x => x.id === id); if (c && c.col) return c.col; let s = 0; for (const ch of String(id)) s += ch.charCodeAt(0); return COLORI[s % COLORI.length]; }
  function avatar(id, cls = '') {
    const c = contatto(id), n = (c.nome || '?').replace(/[^A-Za-zÀ-ÿ0-9]/g, '');
    if (c.foto) { const f = D.foto.find(x => x.id === c.foto) || { id: c.foto, tipo: 'luci', p: {} }; return `<div class="av ${cls}" style="background-image:url('${FOTO.svg(f)}')"></div>`; }
    return `<div class="av ${cls}" style="background:${colore(id)}">${esc((n[0] || '?').toUpperCase())}</div>`;
  }

  /* ---------- ricerca globale ---------- */
  function indice() {
    const out = [], add = (app, k, titolo, sotto, testo, it, apri, ic) => out.push({ app, k, titolo, sotto, testo: norm(testo + ' ' + (it.kw || '')), kw: norm(it.kw || ''), it, apri, ic });
    D.chat.forEach(c => c.msg.forEach((m, i) => add('wazzapp', m._k, chatNome(c), (m.da === 'me' ? 'Tu: ' : c.gruppo ? nomeDi(m.da).split(' ')[0] + ': ' : '') + (m.testo || (m.voce ? 'Messaggio vocale' : 'Foto')), [m.testo, m.voce && m.voce.tr, m.foto && fotoTesto(m.foto), chatNome(c), m.da !== 'me' ? nomeDi(m.da) : ''].join(' '), m, { app: 'wazzapp', chat: c.id, msg: i }, 'chat')));
    if (D.segnale) D.segnale.msg.forEach((m, i) => add('segnale', m._k, D.segnale.nome, (m.da === 'me' ? 'Tu: ' : '') + m.testo, m.testo + ' ' + D.segnale.nome, m, { app: 'segnale', msg: i }, 'lock'));
    D.sms.forEach(c => c.msg.forEach((m, i) => add('messaggi', m._k, nomeDi(c.id), m.testo, m.testo + ' ' + nomeDi(c.id), m, { app: 'messaggi', chat: c.id, msg: i }, 'sms')));
    D.mail.forEach(m => add('mail', m._k, m.ogg, m.da.nome + ' · ' + m.testo.slice(0, 60), [m.ogg, m.testo, m.da.nome, m.da.mail, (m.all || []).map(a => a.nome).join(' ')].join(' '), m, { app: 'mail', id: m.id }, 'mail'));
    D.note.forEach(n => add('note', n._k, n.titolo || n.testo.slice(0, 30), n.testo.slice(0, 70), n.titolo + ' ' + n.testo, n, { app: 'note', id: n.id }, 'note'));
    D.foto.forEach(f => add('foto', f._k, f.didascalia || 'Foto', (f.luogo || '') + ' · ' + F.completa(f._t), fotoTesto(f.id), f, { app: 'foto', id: f.id }, 'foto'));
    D.eventi.forEach(e => add('calendario', e._k, e.titolo, F.completa(e._t) + (e.luogo ? ' · ' + e.luogo : ''), [e.titolo, e.luogo, e.note].join(' '), e, { app: 'calendario', id: e._k }, 'event'));
    D.chiamate.forEach(c => add('telefono', c._k, nomeDi(c.con), ({ in: 'Chiamata ricevuta', out: 'Chiamata effettuata', persa: 'Chiamata persa' })[c.tipo] + ' · ' + F.completa(c._t), nomeDi(c.con) + ' ' + (c.tr || ''), c, { app: 'telefono' }, 'call'));
    D.registratore.forEach(v => add('registratore', v._k, v.titolo, F.completa(v._t) + ' · ' + v.dur, v.titolo + ' ' + v.tr, v, { app: 'registratore', id: v._k }, 'mic'));
    D.file.forEach(f => add('file', f._k, f.nome, f.desc || '', f.nome + ' ' + (f.testo || ''), f, { app: 'file', id: f._k }, 'draft'));
    if (D.mappe) D.mappe.cronologia.forEach(m => add('mappe', m._k, m.luogo, F.completa(m._t), m.luogo + ' ' + m.ind + ' ' + (m.nota || ''), m, { app: 'mappe', id: m._k }, 'location_on'));
    if (D.mappe) (D.mappe.salvati || []).forEach((s, i) => { s._k = s._k || 'ms:' + i; add('mappe', s._k, s.nome, s.ind, s.nome + ' ' + s.ind + ' ' + (s.nota || ''), s, { app: 'mappe' }, 'bookmark'); });
    if (D.web) { D.web.cronologia.forEach(w => add('browser', w._k, w.titolo, w.url, w.titolo + ' ' + w.url, w, { app: 'browser', id: w._k }, 'public')); D.web.ricerche.forEach(w => add('browser', w._k, w.q, 'Ricerca · ' + F.completa(w._t), w.q, w, { app: 'browser' }, 'search')); }
    if (D.banca) D.banca.mov.forEach(b => add('banca', b._k, b.desc, F.completa(b._t) + ' · ' + euro(b.imp), b.desc + ' ' + (b.nota || ''), b, { app: 'banca', id: b._k }, 'payments'));
    if (D.insta) { D.insta.post.forEach(p => add('insta', p._k, 'Post di ' + D.insta.utente, p.testo, p.testo + ' ' + (p.commenti || []).map(c => c.join(' ')).join(' ') + ' ' + fotoTesto(p.foto), p, { app: 'insta', post: p._k }, 'photo_camera'));
      D.insta.storie.forEach(p => add('insta', p._k, 'Storia', p.testo || '', (p.testo || '') + ' ' + (p.viste || []).join(' ') + ' ' + fotoTesto(p.foto), p, { app: 'insta', storia: p._k }, 'motion_photos_on'));
      (D.insta.dm || []).forEach(c => c.msg.forEach((m, i) => add('insta', m._k, 'Direct · ' + c.nome, m.testo, m.testo + ' ' + c.nome, m, { app: 'insta', dm: c.id }, 'send'))); }
    if (D.shop) D.shop.ordini.forEach(o => add('shop', o._k, o.articolo, 'Ordine · ' + F.completa(o._t), o.articolo + ' ' + (o.nota || ''), o, { app: 'shop' }, 'shopping_bag'));
    if (D.casa) D.casa.registro.forEach(r => add('casa', r._k, r.testo, F.completa(r._t), r.testo, r, { app: 'casa' }, 'home'));
    return out;
  }
  function fotoTesto(id) { const f = D.foto.find(x => x.id === id); if (!f) return ''; const p = f.p || {}; return [f.didascalia, f.luogo, f.kw, p.testo, p.titolo, p.negozio, (p.righe || []).join ? (p.righe || []).map(r => Array.isArray(r) ? r.join(' ') : r).join(' ') : '', (p.lato1 || []).join(' '), (p.lato2 || []).join(' '), (p.nomi || []).join(' '), p.nota1, p.nota2, p.insegna, p.scritta].filter(Boolean).join(' '); }
  function cerca(q, max) {
    const parole = norm(q).split(/\s+/).filter(w => w.length > 1);
    if (!parole.length) return [];
    const out = [];
    for (const e of indice()) {
      if (!vis(e.it, false)) continue;
      let sc = 0; for (const w of parole) { const re = new RegExp('(^|[^a-z0-9])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); if (re.test(e.testo)) sc += 3; else if (e.testo.includes(w)) sc += 1; else { sc = -1; break; } if (e.kw && re.test(e.kw)) sc += 6; }
      if (sc > 0) out.push(Object.assign({ sc }, e));
    }
    out.sort((a, b) => b.sc - a.sc || (b.it._t || 0) - (a.it._t || 0));
    return max ? out.slice(0, max) : out;
  }
  const ricercheUsate = () => S.ricerche[S.round] || 0;

  /* ---------- notifiche ---------- */
  let notifiche = []; // {id, app, titolo, testo, t, apri}
  function notificaDa(e) { return e; }
  function raccogliNotifiche(da, a, live) {
    const nuove = [], morte = D.proprietario.morte ? P(D.proprietario.morte) : null;
    const inRange = it => it._t && it._t > da && it._t <= a && vis(it, false);
    D.chat.forEach(c => c.msg.forEach((m, i) => { if (m.da !== 'me' && inRange(m) && !c.muta && (!morte || m._t > morte)) nuove.push({ id: m._k, app: 'wazzapp', titolo: c.gruppo ? chatNome(c) : nomeDi(m.da), testo: (c.gruppo ? nomeDi(m.da).split(' ')[0] + ': ' : '') + (m.testo || (m.voce ? '🎤 Messaggio vocale (' + m.voce.dur + ')' : '📷 Foto')), t: m._t, apri: { app: 'wazzapp', chat: c.id }, chiave: 'c:' + c.id }); }));
    D.sms.forEach(c => c.msg.forEach(m => { if (m.da !== 'me' && inRange(m) && (!morte || m._t > morte)) nuove.push({ id: m._k, app: 'messaggi', titolo: nomeDi(c.id), testo: m.testo, t: m._t, apri: { app: 'messaggi', chat: c.id } }); }));
    D.chiamate.forEach(c => { if (c.tipo === 'persa' && inRange(c)) nuove.push({ id: c._k, app: 'telefono', titolo: 'Chiamata persa', testo: nomeDi(c.con), t: c._t, apri: { app: 'telefono' } }); });
    D.mail.forEach(m => { if (m.cartella === 'inbox' && inRange(m) && (!morte || m._t > morte)) nuove.push({ id: m._k, app: 'mail', titolo: m.da.nome, testo: m.ogg, t: m._t, apri: { app: 'mail', id: m.id } }); });
    D.eventi.forEach(e => { if (e.avviso && inRange(e)) nuove.push({ id: e._k, app: 'calendario', titolo: e.titolo, testo: F.hm(e._t) + (e.luogo ? ' · ' + e.luogo : ''), t: e._t, apri: { app: 'calendario', id: e._k } }); });
    D.avvisi.forEach(e => { if (inRange(e)) nuove.push({ id: e._k, app: e.app, titolo: e.titolo, testo: e.testo, t: e._t, apri: e.apri || { app: e.app } }); });
    if (D.insta) D.insta.notifiche.forEach(e => { if (inRange(e)) nuove.push({ id: e._k, app: 'insta', titolo: 'Instaframe', testo: e.testo, t: e._t, apri: { app: 'insta' } }); });
    return nuove;
  }
  // elementi sbloccati dal round anche se datati nel passato: una notifica "riepilogo" per app
  function notificheRound(r) {
    const per = {};
    const add = (app, it) => { if ((it.round || 1) === r && it._t <= ora()) per[app] = (per[app] || 0) + 1; };
    D.chat.forEach(c => c.msg.forEach(m => add('wazzapp', m))); if (D.segnale) D.segnale.msg.forEach(m => add('segnale', m)); D.sms.forEach(c => c.msg.forEach(m => add('messaggi', m)));
    D.mail.forEach(m => add('mail', m)); D.note.forEach(m => add('note', m)); D.foto.forEach(m => add('foto', m)); D.registratore.forEach(m => add('registratore', m));
    D.eventi.forEach(m => add('calendario', m)); D.file.forEach(m => add('file', m));
    const T = { segnale: ['Segnale', 'messaggi da leggere'], wazzapp: ['Backup delle chat ripristinato', 'nuovi messaggi recuperati'], messaggi: ['Messaggi sincronizzati', 'nuovi messaggi'], mail: ['Sincronizzazione completata', 'nuove email scaricate'], note: ['Note sincronizzate', 'note ripristinate dal backup'], foto: ['Backup completato', 'elementi ripristinati dalla Cartella protetta'], registratore: ['Registrazioni', 'registrazioni recuperate'], calendario: ['Calendario sincronizzato', 'eventi aggiornati'], file: ['Download', 'file recuperati'] };
    return Object.entries(per).map(([app, n]) => ({ id: 'r' + r + app, app, titolo: T[app][0], testo: n + ' ' + T[app][1], t: ora(), apri: { app } }));
  }

  /* ---------- app: registro e icone ---------- */
  const APPS = window.APPS = {};
  const ICONE = {
    telefono: `<div class="ico" style="background:#1a73e8">${sym('call', 1)}</div>`,
    messaggi: `<div class="ico" style="background:#c2e7ff;color:#0b57d0">${sym('chat', 1)}</div>`,
    wazzapp: `<div class="ico" style="background:#25d366"><svg viewBox="0 0 48 48"><path d="M24 10a14 14 0 0 0-12 21l-2 7 7-2A14 14 0 1 0 24 10z" fill="none" stroke="#fff" stroke-width="3"/><path d="M19 18c1-1 2 0 2.5 1.5s-1 2 0 3.5 3 3 4 3.3 1.5-1.3 2.5-1.3 2.5 1 2.5 2-1.5 2.5-3 2.5-5-1-7.5-4-2-6-1-7.5z" fill="#fff"/></svg></div>`,
    browser: `<div class="ico" style="background:conic-gradient(from 30deg,#db4437 0 33%,#0f9d58 0 66%,#f4b400 0)"><div style="width:24px;height:24px;border-radius:50%;background:#4285f4;box-shadow:0 0 0 4px #fff"></div></div>`,
    fotocamera: `<div class="ico" style="background:#3c4043;color:#e8eaed">${sym('photo_camera', 1)}</div>`,
    foto: `<div class="ico" style="background:#fff"><svg viewBox="0 0 48 48"><path d="M24 24V10a7 7 0 0 1 0 14z" fill="#ea4335"/><path d="M24 24h14a7 7 0 0 1-14 0z" fill="#4285f4"/><path d="M24 24v14a7 7 0 0 1 0-14z" fill="#34a853"/><path d="M24 24H10a7 7 0 0 1 14 0z" fill="#fbbc04"/></svg></div>`,
    mail: `<div class="ico" style="background:#fff;color:#ea4335">${sym('mail', 1)}</div>`,
    calendario: `<div class="ico" style="background:#fff;color:#1a73e8;font-weight:700;font-size:22px">19</div>`,
    mappe: `<div class="ico" style="background:linear-gradient(135deg,#34a853 50%,#fbbc04 0)">${sym('location_on', 1).replace('class="sym f"', 'class="sym f" style="color:#ea4335;font-size:34px"')}</div>`,
    note: `<div class="ico" style="background:#fbbc04;color:#fff">${sym('lightbulb', 1)}</div>`,
    orologio: `<div class="ico" style="background:#174ea6;color:#d2e3fc">${sym('schedule')}</div>`,
    meteo: `<div class="ico" style="background:linear-gradient(#4f7ccf,#8fb3e8);color:#fff">${sym('partly_cloudy_night', 1)}</div>`,
    contatti: `<div class="ico" style="background:#d3e3fd;color:#0842a0">${sym('person', 1)}</div>`,
    impostazioni: `<div class="ico" style="background:#c4c7c5;color:#1f1f1f">${sym('settings', 1)}</div>`,
    calcolatrice: `<div class="ico" style="background:#a8c7fa;color:#062e6f">${sym('calculate', 1)}</div>`,
    file: `<div class="ico" style="background:#d3e3fd;color:#0b57d0">${sym('folder', 1)}</div>`,
    insta: `<div class="ico" style="background:radial-gradient(circle at 30% 110%,#fdf497 0,#fd5949 45%,#d6249f 60%,#285aeb 90%)"><div style="width:30px;height:30px;border:3px solid #fff;border-radius:9px;display:grid;place-items:center"><div style="width:11px;height:11px;border:3px solid #fff;border-radius:50%"></div></div></div>`,
    musica: `<div class="ico" style="background:#1ed760"><svg viewBox="0 0 48 48"><path d="M13 18q12-4 23 2M14.5 24q10-3 18.5 1.5M16 30q8-2 14 1" stroke="#000" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg></div>`,
    shop: `<div class="ico" style="background:#232f3e;color:#ff9900">${sym('shopping_cart', 1)}</div>`,
    banca: `<div class="ico" style="background:linear-gradient(135deg,#0f4c81,#1d7a8c);color:#fff">${sym('account_balance', 1)}</div>`,
    casa: `<div class="ico" style="background:#fff"><svg viewBox="0 0 48 48"><path d="M10 22 24 11l14 11v15H10z" fill="none" stroke="#4285f4" stroke-width="3.5" stroke-linejoin="round"/><path d="M19 37V27h10v10" stroke="#ea4335" stroke-width="3.5" fill="none"/></svg></div>`,
    salute: `<div class="ico" style="background:#fff"><svg viewBox="0 0 48 48"><path d="M24 36 12 24a7 7 0 0 1 12-9 7 7 0 0 1 12 9z" fill="none" stroke="#ea4335" stroke-width="4"/><path d="M14 24h7l3-5 4 9 3-4h5" stroke="#4285f4" stroke-width="3" fill="none"/></svg></div>`,
    registratore: `<div class="ico" style="background:#ffdad6;color:#b3261e">${sym('mic', 1)}</div>`,
    segnale: `<div class="ico" style="background:#3a76f0"><svg viewBox="0 0 48 48"><circle cx="24" cy="23" r="12" fill="#fff"/><path d="M15 33l-3 5 7-2z" fill="#fff"/><circle cx="24" cy="23" r="15.5" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/></svg></div>`,
    regia: `<div class="ico" style="background:#000;color:#e8a3b5">${sym('theater_comedy', 1)}</div>`,
  };
  const NOMI = { telefono: 'Telefono', messaggi: 'Messaggi', wazzapp: 'WazzApp', browser: 'Chromo', fotocamera: 'Fotocamera', foto: 'Foto', mail: 'Mail', calendario: 'Calendario', mappe: 'Mappe', note: 'Note', orologio: 'Orologio', meteo: 'Meteo', contatti: 'Contatti', impostazioni: 'Impostazioni', calcolatrice: 'Calcolatrice', file: 'File', insta: 'Instaframe', musica: 'Spotifai', shop: 'Amazzonia', banca: 'Banca Smart', casa: 'Casa', salute: 'Fit', registratore: 'Registratore', segnale: 'Segnale' };
  const icona = (id, size) => (ICONE[id] || ICONE.impostazioni);
  function iconaPiccola(id) { return `<div class="ai" style="transform:scale(.62);transform-origin:0 0;width:58px;height:58px;margin:0 -22px -22px 0">${icona(id)}</div>`; }
  function badge(id) {
    if (id === 'wazzapp') return D.chat.reduce((n, c) => n + nonLetti(c), 0);
    if (id === 'messaggi') return D.sms.reduce((n, c) => n + nonLetti(c), 0);
    if (id === 'telefono') return D.chiamate.filter(c => c.tipo === 'persa' && vis(c) && !S.letti['k'] && D.proprietario.morte && c._t > P(D.proprietario.morte)).length;
    if (id === 'mail') return D.mail.filter(m => m.cartella === 'inbox' && vis(m) && !m.letta && !S.letti[m._k]).length;
    return 0;
  }
  function nonLetti(c) {
    const morte = D.proprietario.morte ? P(D.proprietario.morte) : null; const visti = S.letti[c.id] || 0;
    return c.msg.filter(m => m.da !== 'me' && vis(m) && ((morte && m._t > morte) || m.nonletto) && m._t.getTime() > visti).length;
  }
  function chatNome(c) { return c.gruppo ? c.gruppo.nome : (c.alias || nomeDi(c.id)); }
  const euro = n => (n < 0 ? '−' : '+') + ' ' + Math.abs(n).toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

  /* ---------- finestre e navigazione ---------- */
  const stack = []; // finestre aperte [{app, el, schermate:[]}]
  function apriApp(id, opz = {}, origine) {
    if (!APPS[id] || (APPS[id].se && !APPS[id].se())) return toast('App non disponibile');
    chiudiTendina(); chiudiCassetto();
    while (stack.length) { const w = stack.pop(); w.el.remove(); }
    const el = h(`<div class="appwin ${APPS[id].cls || ''}"></div>`);
    if (origine) { const r = origine.getBoundingClientRect(), d = $('#device').getBoundingClientRect(); el.style.setProperty('--ox', (r.left + r.width / 2 - d.left) + 'px'); el.style.setProperty('--oy', (r.top + r.height / 2 - d.top) + 'px'); }
    $('#apps').appendChild(el);
    const win = { app: id, el, schermate: [] };
    stack.push(win);
    barre(APPS[id].chiara);
    APPS[id].apri(win, opz);
  }
  // una schermata dentro l'app: render(el) disegna; push anima
  function schermata(win, html, anim = true) {
    const el = h(`<div class="scr${anim && win.schermate.length ? ' push' : ''}">${html}</div>`);
    win.el.appendChild(el); win.schermate.push(el);
    el.querySelectorAll('[data-back]').forEach(b => b.onclick = indietro);
    FOTO_REALI(el);
    return el;
  }
  function indietro() {
    if ($('.pinpad')) return;
    if ($('#shade').classList.contains('open')) return chiudiTendina();
    if ($('#drawer').classList.contains('open')) return chiudiCassetto();
    const w = stack[stack.length - 1];
    if (!w) return;
    const top = w.el.lastElementChild;
    if (top && top.dataset.overlay) { top.remove(); const s = w.el.querySelector('.scrim'); if (s) s.remove(); return; }
    if (w.schermate.length > 1) {
      const el = w.schermate.pop(); el.classList.add('pop'); setTimeout(() => el.remove(), 220);
      const cur = w.schermate[w.schermate.length - 1]; if (cur._onshow) cur._onshow();
      return;
    }
    home();
  }
  function home() {
    chiudiTendina(); chiudiCassetto();
    const w = stack.pop(); if (w) { w.el.classList.add('closing'); setTimeout(() => w.el.remove(), 250); }
    barre(false); aggiornaHome();
  }
  function overlay(win, html, cls = 'sheet') {
    const scrim = h('<div class="scrim"></div>'), el = h(`<div class="${cls}" data-overlay="1">${html}</div>`);
    const chiudi = () => { scrim.remove(); el.remove(); };
    scrim.onclick = chiudi; win.el.append(scrim, el); FOTO_REALI(el); el.chiudi = chiudi; return el;
  }
  window.__back = () => { if (stack.length || $('#shade').classList.contains('open') || $('#drawer').classList.contains('open')) { indietro(); return true; } return false; };

  /* ---------- foto vere opzionali ---------- */
  const reali = {};
  function FOTO_REALI(root) {
    root.querySelectorAll('img[data-real]').forEach(im => {
      const u = im.dataset.real;
      if (reali[u] === true) { im.src = u; return; } if (reali[u] === false) return;
      const t = new Image(); t.onload = () => { reali[u] = true; im.src = u; }; t.onerror = () => { reali[u] = false; }; t.src = u;
    });
  }

  /* ---------- UI di sistema ---------- */
  function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200); }
  function barre(chiara) { $('#statusbar').classList.toggle('dark', !!chiara); $('#navbar').classList.toggle('dark', !!chiara); }
  function batteria() { const r = D.batteria || 60; const min = (ora() - P(ROUND_ORA[1])) / 60000; return Math.max(4, Math.round(r - min / 9)); }
  function statusBar() {
    const n = ora(), b = batteria();
    const ic = [...new Set(notifiche.slice(0, 4).map(x => x.app))].map(a => `<span class="sym ni f">${({ wazzapp: 'chat', messaggi: 'sms', telefono: 'phone_missed', mail: 'mail', calendario: 'event', insta: 'favorite', note: 'sticky_note_2', foto: 'cloud_done' })[a] || 'notifications'}</span>`).join('');
    $('#statusbar').innerHTML = `<div class="l"><span>${F.hm(n)}</span>${ic}</div><div class="cam"></div><div class="r">${sym('signal_cellular_alt', 1)}${sym('wifi', 1)}<span class="bat">${sym(b < 20 ? 'battery_2_bar' : b < 50 ? 'battery_4_bar' : 'battery_6_bar', 1)}${b}%</span></div>`;
  }
  function ncard(n) {
    return `<button class="ncard" data-n="${esc(n.id)}">${iconaPiccola(n.app)}<div class="bd"><div class="top"><span>${esc(NOMI[n.app] || n.app)}</span>·<span>${F.hm(n.t)}</span></div><div class="tt">${esc(n.titolo)}</div><div class="tx">${esc(n.testo)}</div></div></button>`;
  }
  function apriNotifica(id) { const n = notifiche.find(x => x.id === id); if (!n) return; notifiche = notifiche.filter(x => x !== n); salvaNot(); sblocca(() => apriApp(n.apri.app, n.apri)); }
  function salvaNot() { S.viste.not = notifiche.map(n => ({ ...n, t: n.t.getTime() })); save(); }
  function caricaNot() { notifiche = (S.viste.not || []).map(n => ({ ...n, t: new Date(n.t) })); }

  function lockScreen() {
    const n = ora(), el = $('#lock');
    el.innerHTML = `<div class="wall" style="${D.tema.sfondo}"></div><div class="shade"></div>
<div class="clock">${p2(n.getHours())}<br>${p2(n.getMinutes())}</div>
<div class="date">${F.data(n)} · ${sym('partly_cloudy_night')} ${D.meteo ? D.meteo.ora : 3}°C</div>
<div class="ntf">${notifiche.slice(0, 5).map(ncard).join('')}${notifiche.length > 5 ? `<div style="text-align:center;font-size:13px;color:#fff;opacity:.8;padding:8px">+${notifiche.length - 5} notifiche</div>` : ''}</div>
<div class="bottom"><div class="fp">${sym('fingerprint')}</div><div class="hint">Scorri verso l'alto per sbloccare</div></div>
<div class="owner">${esc(D.proprietario.lockInfo || '')}</div>`;
    $$('.ncard', el).forEach(b => b.onclick = () => apriNotifica(b.dataset.n));
    let y0 = null;
    el.onpointerdown = e => { y0 = e.clientY; };
    el.onpointerup = e => { if (y0 != null && y0 - e.clientY > 60) sblocca(); y0 = null; };
    $('.fp', el).onclick = () => sblocca();
  }
  let dopoSblocco = null;
  function sblocca(cb) {
    if (S.sbloccato) { cb && cb(); return; }
    if (S.opz.pin) {
      dopoSblocco = cb;
      const pad = h(`<div class="pinpad"><div class="pt">Inserisci il PIN</div><div class="dots"></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button>${k}</button>`).join('')}<button class="act" data-a="x">Annulla</button><button>0</button><button class="act" data-a="d">${sym('backspace')}</button></div></div>`);
      let v = '';
      const dots = () => { $('.dots', pad).innerHTML = '<i></i>'.repeat(v.length); };
      $$('button', pad).forEach(b => b.onclick = () => {
        if (b.dataset.a === 'x') return pad.remove(); if (b.dataset.a === 'd') { v = v.slice(0, -1); return dots(); }
        v += b.textContent; dots();
        if (v.length >= S.opz.pin.length) { if (v === S.opz.pin) { pad.remove(); fatto(); } else { v = ''; $('.pt', pad).textContent = 'PIN errato'; navigator.vibrate && navigator.vibrate(200); setTimeout(dots, 300); } }
      });
      $('#lock').appendChild(pad);
      const fatto = () => { S.sbloccato = true; save(); $('#lock').classList.add('gone'); aggiornaHome(); const c = dopoSblocco; dopoSblocco = null; c && setTimeout(c, 200); };
      return;
    }
    S.sbloccato = true; save(); $('#lock').classList.add('gone'); aggiornaHome(); cb && setTimeout(cb, 200);
  }
  function blocca() { S.sbloccato = false; save(); while (stack.length) stack.pop().el.remove(); chiudiTendina(); chiudiCassetto(); lockScreen(); $('#lock').classList.remove('gone'); barre(false); }

  function appIc(id, etichetta = true) {
    const b = badge(id);
    return `<button class="app-ic" data-app="${id}"><div class="wrap">${icona(id)}${b ? `<span class="badge">${b > 99 ? '99+' : b}</span>` : ''}</div>${etichetta ? `<span class="lbl">${NOMI[id]}</span>` : ''}</button>`;
  }
  function elencoApp() { return Object.keys(NOMI).filter(a => APPS[a] && (!APPS[a].se || APPS[a].se())); }
  function aggiornaHome() {
    const n = ora(), el = $('#home'), ev = D.eventi.filter(e => vis(e) || ((e.round || 1) <= S.round && e._t > n)).filter(e => e._t > n && e._t - n < 6 * 36e5).sort((a, b) => a._t - b._t)[0];
    const grid = D.home || ['mail', 'calendario', 'foto', 'mappe', 'insta', 'note', 'musica', 'banca', 'orologio', 'meteo', 'shop', 'impostazioni'];
    const dock = ['telefono', 'messaggi', 'wazzapp', 'browser', 'fotocamera'];
    el.innerHTML = `<div class="wall" style="${D.tema.sfondo}"></div>
<div class="glance"><div class="d">${F.data(n)}</div><div class="w">${sym('partly_cloudy_night')} ${D.meteo ? D.meteo.ora : 3}°C · Roma</div>${ev ? `<div class="ev">${sym('event')} ${esc(ev.titolo)} · ${F.hm(ev._t)}</div>` : ''}</div>
<div class="grid">${grid.filter(a => APPS[a]).map(a => appIc(a)).join('')}</div>
<div class="dots"><i class="on"></i><i></i></div>
<div class="dock">${dock.map(a => appIc(a, false)).join('')}</div>
<button class="gsearch"><span class="g"></span><span class="t">Cerca nel telefono</span><span class="ic">${sym('mic')}</span><span class="ic">${sym('center_focus_weak')}</span></button>`;
    $$('.app-ic', el).forEach(b => b.onclick = () => apriApp(b.dataset.app, {}, b));
    $('.gsearch', el).onclick = () => apriApp('cerca');
  }
  function apriCassetto() {
    const el = $('#drawer'); const lista = elencoApp().sort((a, b) => NOMI[a].localeCompare(NOMI[b]));
    el.innerHTML = `<div class="ds">${sym('search')}<input placeholder="Cerca app"></div><div class="list"><div class="grid">${lista.map(a => appIc(a)).join('')}</div></div>`;
    $$('.app-ic', el).forEach(b => b.onclick = () => apriApp(b.dataset.app, {}, b));
    $('input', el).oninput = e => { const q = norm(e.target.value); $$('.app-ic', el).forEach(b => b.style.display = norm(NOMI[b.dataset.app]).includes(q) ? '' : 'none'); };
    el.classList.add('open');
  }
  function chiudiCassetto() { $('#drawer').classList.remove('open'); }
  function apriTendina() {
    const el = $('#shade'), n = ora();
    el.innerHTML = `<div class="qhead"><div><div class="big">${F.hm(n)}</div><div>${F.data(n)}</div></div><div style="display:flex;gap:4px"><button class="ib" data-q="set">${sym('settings')}</button><button class="ib" data-q="lock">${sym('power_settings_new')}</button></div></div>
<div class="tiles"><button class="tile on">${sym('wifi', 1)}<div><div class="t1">Internet</div><div class="t2">Casa Ada 5G</div></div></button><button class="tile">${sym('bluetooth')}<div><div class="t1">Bluetooth</div><div class="t2">Off</div></div></button>
<button class="tile">${sym('flashlight_on')}<div><div class="t1">Torcia</div></div></button><button class="tile on">${sym('do_not_disturb_on', 1)}<div><div class="t1">Non disturbare</div><div class="t2">Off</div></div></button></div>
<div class="bright"><i>${sym('brightness_medium')}</i></div>
<div class="nlist">${notifiche.length ? notifiche.map(ncard).join('') : '<div class="empty" style="padding:30px">Nessuna notifica</div>'}</div>
<div class="nact"><button data-q="gest">Gestisci</button><button data-q="clr">Cancella tutto</button></div>`;
    el.classList.add('open');
    $$('.ncard', el).forEach(b => b.onclick = () => apriNotifica(b.dataset.n));
    $$('.tile', el).forEach(b => b.onclick = () => b.classList.toggle('on'));
    el.querySelector('[data-q=clr]').onclick = () => { notifiche = []; salvaNot(); apriTendina(); aggiornaTutto(); };
    el.querySelector('[data-q=set]').onclick = () => { chiudiTendina(); sblocca(() => apriApp('impostazioni')); };
    el.querySelector('[data-q=lock]').onclick = () => { chiudiTendina(); blocca(); };
    el.querySelector('[data-q=gest]').onclick = () => { chiudiTendina(); sblocca(() => apriApp('impostazioni', { sez: 'notifiche' })); };
  }
  function chiudiTendina() { $('#shade').classList.remove('open'); }
  let huT;
  function headsUp(n) {
    const el = $('#headsup'); el.innerHTML = ncard(n); el.classList.add('show');
    $('.ncard', el).onclick = () => { el.classList.remove('show'); apriNotifica(n.id); };
    clearTimeout(huT); huT = setTimeout(() => el.classList.remove('show'), 4200);
    if (navigator.vibrate) navigator.vibrate([0, 60, 80, 60]);
    suono();
  }
  let actx;
  function suono() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(880, actx.currentTime); o.frequency.setValueAtTime(1320, actx.currentTime + .09); g.gain.setValueAtTime(.0001, actx.currentTime); g.gain.exponentialRampToValueAtTime(.12, actx.currentTime + .02); g.gain.exponentialRampToValueAtTime(.0001, actx.currentTime + .35); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + .4); } catch (e) { } }

  /* ---------- gesti ---------- */
  function gesti() {
    const dev = $('#device');
    let sx, sy, st, zona;
    dev.addEventListener('pointerdown', e => {
      const r = dev.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; st = Date.now();
      const y = e.clientY - r.top, x = e.clientX - r.left;
      zona = y < 44 ? 'top' : y > r.height - 40 ? 'bot' : x < 18 ? 'left' : x > r.width - 18 ? 'right' : (!stack.length && S.sbloccato && !$('#drawer').classList.contains('open') && !$('#shade').classList.contains('open')) ? 'home' : null;
    }, true);
    dev.addEventListener('pointerup', e => {
      if (!zona) return; const dx = e.clientX - sx, dy = e.clientY - sy, z = zona; zona = null;
      if (!S.sbloccato) return;
      if (z === 'top' && dy > 40) return apriTendina();
      if (z === 'bot' && dy < -30) { if ($('#drawer').classList.contains('open')) return chiudiCassetto(); return home(); }
      if ((z === 'left' && dx > 50) || (z === 'right' && dx < -50)) return indietro();
      if (z === 'home' && dy < -70 && Math.abs(dx) < 80) return apriCassetto();
      if (z === 'home' && dy > 70 && Math.abs(dx) < 80) return apriTendina();
    }, true);
    $('#navbar').onclick = () => { if (S.sbloccato) home(); };
    $('#shade').addEventListener('pointerdown', e => { $('#shade')._y = e.clientY; });
    $('#shade').addEventListener('pointerup', e => { if ($('#shade')._y - e.clientY > 80) chiudiTendina(); });
    $('#drawer').addEventListener('pointerdown', e => { $('#drawer')._y = e.clientY; $('#drawer')._s = $('#drawer .list') && $('#drawer .list').scrollTop; });
    $('#drawer').addEventListener('pointerup', e => { if (e.clientY - $('#drawer')._y > 90 && !$('#drawer')._s) chiudiCassetto(); });
    // regia: tieni premuto l'orologio della barra di stato per 3 secondi
    let lp;
    $('#statusbar').addEventListener('pointerdown', () => { lp = setTimeout(() => REGIA.chiedi(), 3000); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => $('#statusbar').addEventListener(ev, () => clearTimeout(lp)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') indietro(); });
  }

  /* ---------- ciclo dell'orologio ---------- */
  function tick(iniziale) {
    const n = ora(), prima = S.ultimoTick ? new Date(S.ultimoTick) : P(ROUND_ORA[1]);
    if (n > prima) {
      const nuove = raccogliNotifiche(prima, n, true).filter(x => !notifiche.some(y => y.id === x.id) && !(S.viste.chiuse || []).includes(x.id));
      if (nuove.length) {
        notifiche = [...nuove.sort((a, b) => b.t - a.t), ...notifiche];
        salvaNot();
        if (!iniziale) headsUp(nuove[0]);
      }
      S.ultimoTick = n.getTime(); save();
    }
    statusBar();
    if (!S.sbloccato) { const c = $('#lock .clock'); if (c) c.innerHTML = `${p2(n.getHours())}<br>${p2(n.getMinutes())}`; }
    if (!iniziale && n.getSeconds && Math.random() < .05) aggiornaHome();
  }
  function aggiornaTutto() { statusBar(); if (!S.sbloccato) lockScreen(); aggiornaHome(); }

  function impostaRound(r) {
    const vecchio = S.round;
    S.round = r; S.inizio[r] = Date.now();
    if (r !== vecchio) { S.ultimoTick = Math.min(S.ultimoTick || 0, P(ROUND_ORA[r]).getTime() - 60000); }
    save();
    if (r > vecchio) { const extra = notificheRound(r); notifiche = [...extra, ...notifiche]; salvaNot(); }
    tick(true); aggiornaTutto();
    if (r > vecchio) { const nn = notifiche[0]; if (nn) headsUp(nn); }
  }

  /* ---------- avvio ---------- */
  function avvio() {
    document.body.insertAdjacentHTML('beforeend', `<div id="device"><div id="home" class="layer"></div><div id="drawer" class="layer"></div><div id="apps" class="layer"></div><div id="lock" class="layer"></div><div id="shade" class="layer"></div><div id="headsup"></div><div id="statusbar"></div><div id="navbar"><div class="pill"></div></div><div id="toast"></div></div>`);
    gesti();
    if (!S.tel || !TEL.dati[S.tel]) return REGIA.setup();
    D = TEL.dati[S.tel]; if (!D._prep) prepara(D);
    const t = D.tema, rs = document.documentElement.style;
    rs.setProperty('--acc', t.acc); rs.setProperty('--acc2', t.acc2); rs.setProperty('--on-acc', t.onAcc); rs.setProperty('--acc-c', t.accC);
    if (!S.inizio[S.round]) { S.inizio[S.round] = Date.now(); save(); }
    caricaNot();
    if (!S.ultimoTick) { // prima accensione: le notifiche arrivate dopo la morte del proprietario sono già sul telefono
      S.ultimoTick = (D.proprietario.morte ? P(D.proprietario.morte) : P(ROUND_ORA[1])).getTime(); save();
    }
    tick(true);
    lockScreen(); aggiornaHome(); statusBar();
    if (S.sbloccato) $('#lock').classList.add('gone');
    const boot = h(`<div class="boot"><div class="g">${esc(D.proprietario.boot || '')}</div></div>`); $('#device').appendChild(boot);
    setTimeout(() => { boot.classList.add('out'); setTimeout(() => boot.remove(), 700); }, 700);
    setInterval(() => tick(false), 5000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(false); });
  }

  /* ---------- regia (pannello nascosto) ---------- */
  const PIN_REGIA = '2512';
  const REGIA = window.REGIA = {
    setup() {
      const el = h(`<div class="setup"><h1>Murder at Christmas</h1><p>Il patto del poker · telefoni delle vittime.<br>Scegli quale telefono è questo dispositivo. Potrai cambiarlo dalla regia (tieni premuto l'orologio in alto per 3 secondi, PIN ${PIN_REGIA}).</p>
${Object.entries(TEL.dati).map(([id, d]) => `<button class="big" data-t="${id}">${sym('smartphone')}<div>Telefono di ${esc(d.proprietario.breve)}<small>Lo ricevono i ${esc(d.proprietario.famigliaIndaga)}</small></div></button>`).join('')}</div>`);
      $('#device').appendChild(el);
      $$('[data-t]', el).forEach(b => b.onclick = () => { S = { ...DEF, opz: { ...DEF.opz }, tel: b.dataset.t, inizio: { 1: Date.now() } }; save(); location.reload(); });
    },
    chiedi() {
      if ($('.regiapin')) return;
      const el = h(`<div class="pinpad regiapin" style="z-index:95"><div class="pt">Regia · PIN</div><div class="dots"></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button>${k}</button>`).join('')}<button class="act" data-a="x">Annulla</button><button>0</button><button class="act" data-a="d">${sym('backspace')}</button></div></div>`);
      let v = ''; const dots = () => $('.dots', el).innerHTML = '<i></i>'.repeat(v.length);
      $$('button', el).forEach(b => b.onclick = () => { if (b.dataset.a === 'x') return el.remove(); if (b.dataset.a === 'd') { v = v.slice(0, -1); return dots(); } v += b.textContent; dots(); if (v.length === 4) { el.remove(); if (v === PIN_REGIA) REGIA.apri(); else toast('PIN errato'); } });
      $('#device').appendChild(el);
    },
    apri() { S.sbloccato = true; save(); $('#lock').classList.add('gone'); apriApp('regia'); },
  };

  // API per le app
  window.SYS = { $, $$, h, esc, norm, sym, S, save, ora, P, F, p2, vis, contatto, nomeDi, avatar, colore, chatNome, nonLetti, cerca, ricercheUsate, apriApp, schermata, overlay, indietro, home, toast, barre, euro, NOMI, icona, aggiornaHome, aggiornaTutto, impostaRound, blocca, notifiche: () => notifiche, setNotifiche: n => { notifiche = n; salvaNot(); }, get D() { return D; }, ROUND_ORA, FOTO_REALI, reset() { localStorage.removeItem(KEY); location.reload(); } };
  SYS.usa = id => { D = TEL.dati[id]; if (!D._prep) prepara(D); return D; };
  SYS.indice = () => indice();
  if (!window.NO_AVVIO) window.addEventListener('DOMContentLoaded', () => setTimeout(avvio, 0));
})();
