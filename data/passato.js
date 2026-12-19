/* La vita di prima: messaggi, foto, chiamate, spese e appuntamenti da gennaio 2026 che non servono alla trama.
   Ogni elemento è marcato «rumore»: nella ricerca viene sempre dopo gli indizi e non entra nelle schede stampabili.
   I contenuti veri e propri sono in passato-romina.js e passato-angelo.js. */
window.PASSATO = function (id, alias) {
  const d = window.TEL.dati[id];
  const p2 = n => String(n).padStart(2, '0');
  d.file = d.file || []; d.registratore = d.registratore || []; d.insta.dm = d.insta.dm || []; d.insta.feed = d.insta.feed || [];
  const T = s => s.length < 12 ? '2026-' + s : s; // «03-14 18:20» → 2026
  const dt = s => { const [g, o] = s.split(' '); const [y, m, gg] = g.split('-').map(Number); const [h, mi] = (o || '12:00').split(':').map(Number); return new Date(y, m - 1, gg, h, mi); };
  const str = x => `${x.getFullYear()}-${p2(x.getMonth() + 1)}-${p2(x.getDate())} ${p2(x.getHours())}:${p2(x.getMinutes())}`;
  const dopo = (t, min) => str(new Date(+dt(t) + min * 60000));
  let seme = id.length * 977 + 13;
  const caso = () => (seme = (seme * 1103515245 + 12345) % 2147483648) / 2147483648;
  const uno = l => l[Math.floor(caso() * l.length)];
  const R = { rumore: 1 };
  const con = o => Object.assign({}, R, o);
  const chi = n => n === 'io' ? 'me' : (alias[n] || n);
  const COL = ['#8d6e63', '#5c6bc0', '#26a69a', '#ec407a', '#7e57c2', '#66bb6a', '#ffa726', '#42a5f5'];

  // giorni già usati dai contenuti della storia, per non mettere nulla in contraddizione
  const giorni = lista => new Set((lista || []).map(x => String(Array.isArray(x) ? x[0] : x.t).slice(0, 10)));
  const storia = { mappe: giorni(d.mappe && d.mappe.cronologia), salute: giorni(d.salute && d.salute.giorni), mov: (d.banca ? d.banca.mov : []).map(m => String(m[1]).toLowerCase() + '|' + String(m[0]).slice(0, 7)) };

  const api = {
    caso, uno, dopo, T,
    contatto(cid, nome, cognome = '', extra = {}) {
      const n = d.contatti.length;
      d.contatti.push(Object.assign({ id: cid, nome, cognome, num: `+39 3${(20 + n * 7) % 60 + 20} ${100 + (n * 137) % 899} ${1000 + (n * 3571) % 8999}`, col: COL[n % COL.length] }, extra));
    },
    gruppo(gid, nome, col, membri, desc, extra = {}) {
      d.chat.push(Object.assign({ id: gid, gruppo: { nome, col, membri: membri.map(chi), admin: [chi(membri[0])], desc }, msg: [] }, extra));
    },
    // conversazione: una riga per messaggio, «chi: testo»; [voce 0:23] o [foto id] davanti al testo
    conv(cid, quando, testo) {
      let c = d.chat.find(x => x.id === chi(cid));
      if (!c) { c = { id: chi(cid), msg: [] }; d.chat.push(c); }
      let t = T(quando);
      testo.trim().split('\n').forEach(riga => {
        const m = riga.trim().match(/^(~\d\d:\d\d )?([a-z0-9_]+): (.*)$/);
        if (!m) return;
        if (m[1]) t = t.slice(0, 11) + m[1].slice(1, 6);
        let txt = m[3]; const o = con();
        const v = txt.match(/^\[voce ([\d:]+)\] (.*)$/); if (v) { o.voce = { dur: v[1], tr: v[2] }; txt = ''; }
        const f = txt.match(/^\[foto ([a-z0-9-]+)\] ?(.*)$/); if (f) { o.foto = f[1]; txt = f[2]; }
        c.msg.push([t, chi(m[2]), txt, o]);
        t = dopo(t, 1 + Math.floor(caso() * 3));
      });
    },
    sms(cid, quando, testo, daMe) {
      let c = d.sms.find(x => x.id === chi(cid));
      if (!c) { c = { id: chi(cid), msg: [] }; d.sms.push(c); }
      c.msg.push([T(quando), daMe ? 'me' : chi(cid), testo, con()]);
    },
    // «MM-DD HH:MM|chi|in/out/persa|durata»
    chiamate(righe) { righe.trim().split('\n').forEach(r => { const [t, c, tipo, dur] = r.trim().split('|'); d.chiamate.push(con({ t: T(t), con: chi(c), tipo, dur: dur || '' })); }); },
    chiamateACaso(chiList, n) {
      for (let i = 0; i < n; i++) {
        const g = new Date(2026, 0, 2 + Math.floor(caso() * 345), 8 + Math.floor(caso() * 13), Math.floor(caso() * 60));
        const tipo = uno(['in', 'in', 'out', 'out', 'out', 'persa']);
        d.chiamate.push(con({ t: str(g), con: chi(uno(chiList)), tipo, dur: tipo === 'persa' ? '' : `${Math.floor(caso() * caso() * 18)}:${p2(5 + Math.floor(caso() * 54))}` }));
      }
    },
    mail(quando, nome, indirizzo, ogg, testo, extra = {}) {
      d.mail.push(con(Object.assign({ id: 'z' + d.mail.length, t: T(quando), cartella: 'inbox', da: { nome, mail: indirizzo }, ogg, testo, letta: 1 }, extra)));
    },
    // mail scritta dal proprietario
    inviata(quando, a, ogg, testo) { d.mail.push(con({ id: 'z' + d.mail.length, t: T(quando), cartella: 'inviata', a, ogg, testo, letta: 1 })); },
    // «MM-DD HH:MM|titolo|luogo|colore»; senza ora = tutto il giorno
    eventi(righe) { righe.trim().split('\n').forEach(r => { const [t, titolo, luogo, col] = r.trim().split('|'); const tutto = !t.includes(':'); d.eventi.push(con({ t: T(tutto ? t + ' 00:00' : t), titolo, luogo: luogo || undefined, col: col || undefined, tutto: tutto ? 1 : undefined })); }); },
    // appuntamento ripetuto ogni «passo» giorni, da «MM-DD HH:MM» fino a «MM-DD»
    ogni(passo, da, fino, titolo, luogo, col, salta = []) {
      for (let g = dt(T(da)); str(g).slice(0, 10) <= T(fino); g = new Date(g.getFullYear(), g.getMonth(), g.getDate() + passo, g.getHours(), g.getMinutes()))
        if (!salta.includes(str(g).slice(5, 10))) d.eventi.push(con({ t: str(g), titolo, luogo, col }));
    },
    nota(quando, titolo, testo, extra = {}) { d.note.push(con(Object.assign({ id: 'z' + d.note.length, t: T(quando), titolo, testo }, extra))); },
    foto(fid, quando, tipo, luogo, didascalia, p = {}, extra = {}) { d.foto.push(con(Object.assign({ id: fid, t: T(quando), tipo, luogo: luogo || undefined, didascalia: didascalia || '', p }, extra))); },
    // foto da fornire: sul riquadro compare cosa dovrebbe mostrare
    scatto(fid, quando, tipo, luogo, cosa, didascalia, extra) { api.foto(fid, quando, tipo, luogo, didascalia, { testo: cosa }, extra); },
    mov(quando, desc, imp, cat, extra = {}) { d.banca.mov.push(con(Object.assign({ t: T(quando), desc, imp, cat }, extra))); },
    // spesa ricorrente ogni mese, saltando quella già presente nella storia
    mensile(giorno, ora, desc, imp, cat, extra = {}, chiave) {
      for (let m = 1; m <= 12; m++) {
        const mese = `2026-${p2(m)}`; if (m === 12 && giorno > 18) continue;
        const nome = typeof desc === 'function' ? desc(m - 1) : desc;
        if (storia.mov.some(x => x.endsWith('|' + mese) && x.startsWith((chiave || nome).toLowerCase()))) continue;
        api.mov(`${mese}-${p2(giorno)} ${ora}`, nome, typeof imp === 'function' ? imp(m - 1) : imp, cat, extra);
      }
    },
    spese(n, voci) {
      for (let i = 0; i < n; i++) {
        const [desc, da, a, cat, ic] = uno(voci);
        const g = new Date(2026, 0, 2 + Math.floor(caso() * 348), 8 + Math.floor(caso() * 14), Math.floor(caso() * 60));
        api.mov(str(g), desc, -Math.round((da + caso() * (a - da)) * 100) / 100, cat, ic ? { ic } : {});
      }
    },
    web(quando, titolo, url) { d.web.cronologia.push(con({ t: T(quando), titolo, url: 'https://' + url })); },
    cercato(quando, q) { d.web.ricerche.push(con({ t: T(quando), q })); },
    // giornate-tipo negli spostamenti: ogni voce è [ora, luogo, indirizzo, durata, icona]
    giornate(tipi, ogni, fuori = [], da = '2026-01-05', a = '2026-12-12') {
      for (let g = dt(da + ' 12:00'); g <= dt(a + ' 12:00'); g = new Date(g.getFullYear(), g.getMonth(), g.getDate() + ogni + Math.floor(caso() * 3), 12)) {
        const giorno = str(g).slice(0, 10); if (storia.mappe.has(giorno) || fuori.some(([x, y]) => giorno >= T(x) && giorno <= T(y))) continue;
        const wk = g.getDay() === 0 || g.getDay() === 6;
        const buoni = tipi.filter(x => x.festa === wk); if (!buoni.length) continue;
        uno(buoni).tappe.forEach(([o, luogo, ind, dur, ic]) => {
          const mezzo = /^directions_/.test(ic);
          d.mappe.cronologia.push(con(Object.assign({ t: `${giorno} ${dopo(giorno + ' ' + o, Math.floor(caso() * 14)).slice(11)}`, luogo, ind, dur }, mezzo ? { mezzo: ic } : { icona: ic })));
        });
      }
    },
    musica(brani, n) {
      for (let i = 0; i < n; i++) {
        const [titolo, artista, col] = uno(brani);
        const g = new Date(2026, 0, 2 + Math.floor(caso() * 348), 7 + Math.floor(caso() * 16), Math.floor(caso() * 60));
        d.musica.recenti.push(con({ t: str(g), titolo, artista, col }));
      }
    },
    passi(min, max, da = '2026-01-01', a = '2026-12-12') {
      for (let g = dt(da + ' 22:00'); g <= dt(a + ' 22:00'); g.setDate(g.getDate() + 1)) {
        if (storia.salute.has(str(g).slice(0, 10))) continue;
        const passi = Math.round(min + caso() * (max - min));
        d.salute.giorni.push(con({ t: str(g), passi, km: Math.round(passi * .072) / 100 }));
      }
    },
    ordine(quando, articolo, prezzo, ic, col, extra = {}) { d.shop.ordini.push(con(Object.assign({ t: T(quando), articolo, prezzo, ic, col, stato: 'Consegnato' }, extra))); },
    post(quando, foto, testo, piace, commenti) { d.insta.post.push(con({ t: T(quando), foto, testo, piace, commenti: commenti || [] })); },
    storiaIg(quando, foto, testo, viste) { d.insta.storie.push(con({ t: T(quando), foto, testo, viste: viste || d.insta.amici.map(a => a[1]) })); },
    // post degli altri nel feed: le loro foto non finiscono nel rullino
    feed(quando, da, fid, tipo, cosa, testo, piace) {
      const a = d.insta.amici.find(x => x[0] === chi(da));
      (d.insta.immagini = d.insta.immagini || []).push({ id: fid, tipo, p: { testo: cosa } });
      (d.insta.feed = d.insta.feed || []).push(con({ t: T(quando), foto: fid, da: chi(da), utente: a ? a[1] : da, testo, piace }));
    },
    dm(did, nome, chiE, handle, quando, testo) {
      let c = d.insta.dm.find(x => x.id === did);
      if (!c) { c = { id: did, nome, con: chi(chiE), handle, msg: [] }; d.insta.dm.push(c); }
      let t = T(quando);
      testo.trim().split('\n').forEach(r => { const m = r.trim().match(/^([a-z0-9_]+): (.*)$/); if (!m) return; c.msg.push([t, chi(m[1]), m[2], con()]); t = dopo(t, 2); });
    },
    registrazione(quando, titolo, dur, luogo, tr) { d.registratore.push(con({ t: T(quando), titolo, dur, luogo, tr })); },
    file(quando, nome, tipo, dim, testo) { d.file.push(con({ t: T(quando), nome, tipo, dim, testo })); },
    // rimette tutto in ordine di tempo
    fine() {
      const tm = x => String(Array.isArray(x) ? x[0] : x.t);
      const crono = (a, b) => tm(a) < tm(b) ? -1 : tm(a) > tm(b) ? 1 : 0;
      const inverso = (a, b) => crono(b, a);
      d.chat.forEach(c => c.msg.sort(crono)); d.sms.forEach(c => c.msg.sort(crono));
      d.insta.dm.forEach(c => c.msg.sort(crono)); d.insta.feed && d.insta.feed.sort(inverso);
      [d.chiamate, d.mail, d.note, d.foto, d.musica.recenti, d.banca.mov, d.web.cronologia, d.web.ricerche, d.mappe.cronologia, d.insta.post, d.insta.storie, d.shop.ordini, d.registratore, d.file, d.salute && d.salute.giorni].forEach(l => l && l.sort(inverso));
    },
  };
  return api;
};
