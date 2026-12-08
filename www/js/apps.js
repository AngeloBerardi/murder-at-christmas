/* Le app del telefono. Ogni app: APPS.id = { apri(win, opz) }. */
(function () {
  const { $, $$, h, esc, norm, sym, vis, F, P, ora, avatar, nomeDi, contatto, chatNome, schermata, overlay, indietro, toast, euro } = SYS;
  const S = () => SYS.S, D = () => SYS.D;
  const tb = (t, azioni = '', back = true, cls = '') => `<div class="tb">${back ? `<button class="ib" data-back>${sym('arrow_back')}</button>` : ''}<div class="t ${cls}">${t}</div>${azioni}</div>`;
  const linkify = s => esc(s).replace(/(https?:\/\/[^\s]+)/g, '<u>$1</u>');
  const evid = (txt, q) => { let s = esc(txt); if (!q) return s; for (const w of norm(q).split(/\s+/).filter(x => x.length > 1)) { const re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'); s = s.replace(re, '<span class="hl">$1</span>'); } return s; };
  const foto = id => D().foto.find(f => f.id === id);
  const visF = id => { const f = foto(id); return f && (f.round || 1) <= S().round; };
  const ordT = (a, b) => b._t - a._t;
  const vuoto = (t) => `<div class="empty">${t}</div>`;
  const giornoKey = d => d.toDateString();

  function lettore(dur, src, onTick) { // riproduce un audio vero se esiste, altrimenti simula l'avanzamento
    const sec = (() => { const [m, s] = dur.split(':').map(Number); return m * 60 + s; })();
    let a = null, t0, raf, on = false;
    return {
      toggle(el) {
        if (on) { on = false; a && a.pause(); cancelAnimationFrame(raf); el && (el.innerHTML = sym('play_arrow', 1)); return; }
        on = true; el && (el.innerHTML = sym('pause', 1)); t0 = performance.now();
        if (src) { a = new Audio(src); a.play().catch(() => { a = null; }); }
        const step = () => { if (!on) return; const p = a && !isNaN(a.duration) ? a.currentTime / a.duration : (performance.now() - t0) / 1000 / sec; onTick(Math.min(1, p)); if (p >= 1) { on = false; el && (el.innerHTML = sym('play_arrow', 1)); onTick(0); return; } raf = requestAnimationFrame(step); };
        step();
      }
    };
  }
  function onde(n, seed) { let s = 0; for (const c of String(seed)) s += c.charCodeAt(0); let o = ''; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; o += `<i style="height:${20 + (s / 233280) * 80}%"></i>`; } return o; }

  /* =============== CERCA (ricerca globale) =============== */
  APPS.cerca = {
    apri(win, opz) {
      const ric = S().modo === 'ricerca', lim = S().limite;
      const el = schermata(win, `<div class="tb"><button class="ib" data-back>${sym('arrow_back')}</button><div class="searchpill" style="flex:1;margin:0 8px 0 0">${sym('search')}<input placeholder="Cerca nel telefono" enterkeyhint="search"><button class="ib" data-x style="display:none">${sym('close')}</button></div></div>
${ric ? `<div class="limit">${sym('manage_search')}<span>Modalità indagine: <b class="cnt"></b> ricerche rimaste in questo round · max 5 risultati</span></div>` : ''}
<div class="body res"></div>`);
      const inp = $('input', el), res = $('.res', el);
      const aggiornaCnt = () => { const c = $('.cnt', el); if (c) c.textContent = Math.max(0, lim - SYS.ricercheUsate()); };
      aggiornaCnt();
      const recenti = () => { const r = S().viste.ricerche || []; res.innerHTML = r.length ? `<div class="sec">Ricerche recenti</div>` + r.map(q => `<button class="row" data-q="${esc(q)}">${sym('history')}<div class="m"><div class="a">${esc(q)}</div></div></button>`).join('') : `<div class="empty">${ric ? 'Ogni parola cercata consuma una ricerca.<br>Cerca nomi, luoghi, date, oggetti.' : 'Cerca in messaggi, foto, email, note, calendario e app.'}</div>`; $$('[data-q]', res).forEach(b => b.onclick = () => { inp.value = b.dataset.q; esegui(true); }); };
      const esegui = (invio) => {
        const q = inp.value.trim(); $('[data-x]', el).style.display = q ? '' : 'none';
        if (!q) return recenti();
        if (ric && !invio) { res.innerHTML = `<div class="empty">Premi invio per cercare «${esc(q)}»</div>`; return; }
        if (ric) {
          if (SYS.ricercheUsate() >= lim) { res.innerHTML = `<div class="empty">${sym('lock')}<br><br>Ricerche finite per questo round.<br>Al prossimo round ne avrete altre ${lim}.</div>`; return; }
          S().ricerche[S().round] = SYS.ricercheUsate() + 1;
        }
        const r = SYS.cerca(q, ric ? 5 : 60);
        if (invio) { const v = S().viste; v.ricerche = [q, ...(v.ricerche || []).filter(x => x !== q)].slice(0, 12); }
        if (ric) { const set = new Set(S().rivelati); r.forEach(x => { set.add(x.k); if (x.apri.app === 'wazzapp') set.add('chat:' + x.apri.chat); }); S().rivelati = [...set]; }
        SYS.save(); aggiornaCnt();
        if (!r.length) { res.innerHTML = vuoto(`Nessun risultato per «${esc(q)}»`); return; }
        const per = {}; r.forEach(x => (per[x.app] = per[x.app] || []).push(x));
        res.innerHTML = Object.entries(per).map(([app, l]) => `<div class="sec">${SYS.NOMI[app] || app}</div>` + l.map((x, i) => `<button class="row" data-i="${r.indexOf(x)}"><div style="transform:scale(.7);margin:-8px">${SYS.icona(app)}</div><div class="m"><div class="a">${evid(x.titolo, q)}</div><div class="b w">${evid(x.sotto, q)}</div></div><div class="r">${x.it._t ? F.breve(x.it._t) : ''}</div></button>`).join('')).join('');
        $$('[data-i]', res).forEach(b => b.onclick = () => { const x = r[+b.dataset.i]; SYS.apriApp(x.apri.app, Object.assign({ q }, x.apri)); });
      };
      inp.oninput = () => esegui(false);
      inp.onkeydown = e => { if (e.key === 'Enter') { inp.blur(); esegui(true); } };
      $('[data-x]', el).onclick = () => { inp.value = ''; esegui(false); inp.focus(); };
      recenti(); setTimeout(() => inp.focus(), 350);
    }
  };

  /* =============== WAZZAPP =============== */
  const ultimo = c => [...c.msg].reverse().find(m => vis(m));
  APPS.wazzapp = {
    cls: 'wz',
    apri(win, opz) {
      win.el.classList.add('wz');
      const lista = () => {
        const chats = D().chat.filter(c => !c.archiviata && ultimo(c) && (S().modo !== 'ricerca' || S().rivelati.includes('chat:' + c.id))).sort((a, b) => (b.fissata ? 1 : 0) - (a.fissata ? 1 : 0) || ultimo(b)._t - ultimo(a)._t);
        const arch = D().chat.filter(c => c.archiviata && ultimo(c));
        const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:16px;font-size:24px;font-weight:600">WazzApp</div><button class="ib">${sym('photo_camera')}</button><button class="ib" data-s>${sym('search')}</button><button class="ib">${sym('more_vert')}</button></div>
<div class="chips"><span class="chip on">Tutte</span><span class="chip">Da leggere</span><span class="chip">Preferiti</span><span class="chip">Gruppi</span></div>
<div class="body">${arch.length ? `<button class="row" data-arch>${sym('archive')}<div class="m"><div class="a">Archiviate</div></div><div class="r">${arch.length}</div></button>` : ''}
${chats.map(c => riga(c)).join('') || vuoto('Nessuna chat')}
<div style="text-align:center;font-size:12px;color:#8696a0;padding:18px">${sym('lock')} I tuoi messaggi personali sono crittografati end-to-end</div></div>
<div class="btabs" style="background:#0b141a"><button class="on"><span class="pi">${sym('chat', 1)}</span>Chat</button><button><span class="pi">${sym('donut_large')}</span>Aggiornamenti</button><button><span class="pi">${sym('groups')}</span>Community</button><button><span class="pi">${sym('call')}</span>Chiamate</button></div>`, false);
        bindRighe(el);
        const a = $('[data-arch]', el); if (a) a.onclick = () => { const e2 = schermata(win, tb('Archiviate') + `<div class="body">${arch.map(riga).join('')}</div>`); bindRighe(e2); };
        $('[data-s]', el).onclick = () => SYS.apriApp('cerca');
        el._onshow = () => { el.remove(); win.schermate.pop(); lista(); };
      };
      const riga = c => {
        const u = ultimo(c), n = SYS.nonLetti(c);
        const anteprima = (c.gruppo && u.da !== 'me' ? nomeDi(u.da).split(' ')[0] + ': ' : '') + (u.da === 'me' ? '✓✓ ' : '') + (u.testo || (u.voce ? '🎤 ' + u.voce.dur : '📷 Foto'));
        const av = c.gruppo ? `<div class="av" style="background:${c.gruppo.col || '#2a3942'}">${sym('group', 1)}</div>` : avatar(c.id);
        return `<button class="row${n ? ' unread' : ''}" data-c="${c.id}">${av}<div class="m"><div class="a">${esc(chatNome(c))}</div><div class="b">${c.eff ? sym('timer') + ' ' : ''}${esc(anteprima)}</div></div><div class="r ${n ? 'u' : ''}">${F.breve(u._t)}${n ? `<br><span class="cnt">${n}</span>` : c.fissata ? `<br>${sym('push_pin')}` : ''}</div></button>`;
      };
      const bindRighe = el => $$('[data-c]', el).forEach(b => b.onclick = () => apriChat(b.dataset.c));
      const apriChat = (id, msgI, q) => {
        const c = D().chat.find(x => x.id === id); if (!c) return;
        S().letti[c.id] = ora().getTime(); SYS.save();
        SYS.setNotifiche(SYS.notifiche().filter(n => !(n.apri.app === 'wazzapp' && n.apri.chat === id)));
        const msgs = c.msg.filter(m => vis(m));
        let html = '', giorno = '', prev = null;
        if (c.info) html += `<div class="sysm">${esc(c.info)}</div>`;
        msgs.forEach(m => {
          const g = giornoKey(m._t); if (g !== giorno) { html += `<div class="dayp">${F.giorno(m._t)}</div>`; giorno = g; prev = null; }
          if (m.sys) { html += `<div class="sysm">${esc(m.testo)}</div>`; prev = null; return; }
          const io = m.da === 'me', nuovo = !prev || prev.da !== m.da;
          let inner = '';
          if (c.gruppo && !io && nuovo) inner += `<div class="who" style="color:${SYS.colore(m.da)}">${esc(nomeDi(m.da))}</div>`;
          if (m.inoltrato) inner += `<div class="fwd">${sym('forward')} Inoltrato</div>`;
          if (m.foto && visF(m.foto)) inner += `<button data-f="${m.foto}">${FOTO.img(foto(m.foto))}</button>`;
          if (m.voce) inner += voceHtml(m);
          if (m.testo === 'Questo messaggio è stato eliminato') inner += `<span class="del">${sym('block')} Questo messaggio è stato eliminato</span>`; else if (m.testo) inner += `<span>${evid(m.testo, q && c.msg.indexOf(m) === msgI ? q : '')}</span>`;
          if (m.doc) inner += `<div class="att" style="margin:4px 0">${'<div class="ty">PDF</div>'}<div><div style="font-size:14px">${esc(m.doc)}</div><div style="font-size:12px;color:#8696a0">${esc(m.docInfo || 'PDF')}</div></div></div>`;
          inner += `<span class="tm">${m.stella ? sym('star', 1).replace('class="sym f"', 'class="sym f" style="color:#8696a0;font-size:13px"') : ''}${m.modificato ? 'Modificato ' : ''}${F.hm(m._t)}${io ? sym('done_all') : ''}</span>`;
          html += `<div class="bub ${io ? 'out' : 'in'}${nuovo ? ' gap' : ''}" data-i="${c.msg.indexOf(m)}">${inner}</div>`;
          prev = m;
        });
        if (c.dopo) html += `<div class="sysm">${esc(c.dopo)}</div>`;
        const av = c.gruppo ? `<div class="av s" style="background:${c.gruppo.col || '#2a3942'}">${sym('group', 1)}</div>` : avatar(c.id, 's');
        const sotto = c.gruppo ? c.gruppo.membri.map(x => x === 'me' ? 'Tu' : contatto(x).nome).join(', ') : (c.stato || 'ultimo accesso ' + (c.ultimoAccesso || 'di recente'));
        const el = schermata(win, `<div class="tb" style="background:#1f2c34"><button class="ib" data-back>${sym('arrow_back')}</button>${av}<div class="t s" style="padding-left:10px"><span style="font-size:17px">${esc(chatNome(c))}</span><small>${esc(sotto)}</small></div><button class="ib">${sym('videocam')}</button><button class="ib">${sym('call')}</button><button class="ib" data-info>${sym('more_vert')}</button></div>
<div class="msgs chatbg">${html}</div>
<div class="composer chatbg ${S().round ? 'locked' : ''}"><div class="in">${sym('mood')}<span style="flex:1">${c.gruppo && c.uscito ? 'Non puoi inviare messaggi a questo gruppo' : 'Messaggio'}</span>${sym('attach_file')}${sym('photo_camera')}</div><div class="snd">${sym('mic', 1)}</div></div>`);
        const box = $('.msgs', el);
        if (msgI != null) { const t = box.querySelector(`[data-i="${msgI}"]`); if (t) { setTimeout(() => { t.scrollIntoView({ block: 'center' }); t.classList.add('hlmsg'); }, 60); } else box.scrollTop = 1e9; } else setTimeout(() => box.scrollTop = 1e9, 0);
        $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f)));
        bindVoce(el, c.msg);
        $('[data-info]', el).onclick = () => infoChat(win, c);
        $('.snd', el).onclick = () => toast('Non stai indagando come ' + D().proprietario.breve + ': il telefono è in sola lettura');
      };
      const infoChat = (win, c) => {
        const media = c.msg.filter(m => vis(m) && m.foto && visF(m.foto));
        const ct = c.gruppo ? null : contatto(c.id);
        const el = schermata(win, tb('') + `<div class="body" style="text-align:center">${c.gruppo ? `<div class="av l" style="margin:10px auto;background:${c.gruppo.col || '#2a3942'}">${sym('group', 1)}</div>` : `<div style="display:flex;justify-content:center;margin:10px 0">${avatar(c.id, 'l')}</div>`}
<div style="font-size:24px">${esc(chatNome(c))}</div><div style="color:var(--tx2);margin-top:4px">${esc(c.gruppo ? 'Gruppo · ' + c.gruppo.membri.length + ' partecipanti' : (ct.num || ''))}</div>
${ct && ct.info ? `<div class="card" style="text-align:left;padding:14px 18px;margin-top:18px"><div style="font-size:15px">${esc(ct.info)}</div><div style="font-size:12px;color:var(--tx2);margin-top:4px">Info</div></div>` : ''}
${c.gruppo && c.gruppo.desc ? `<div class="card" style="text-align:left;padding:14px 18px;margin-top:18px;white-space:pre-wrap">${esc(c.gruppo.desc)}</div>` : ''}
${c.eff ? `<div class="card" style="text-align:left;padding:14px 18px">${sym('timer')} Messaggi effimeri: ${esc(c.eff)}</div>` : ''}
<div class="sec" style="text-align:left">Media, link e documenti · ${media.length}</div><div class="pgrid">${media.map(m => `<button data-f="${m.foto}">${FOTO.img(foto(m.foto))}</button>`).join('')}</div>
${c.gruppo ? `<div class="sec" style="text-align:left">${c.gruppo.membri.length} partecipanti</div>` + c.gruppo.membri.map(x => `<div class="row">${x === 'me' ? `<div class="av s" style="background:#555">${esc(D().proprietario.breve[0])}</div>` : avatar(x, 's')}<div class="m"><div class="a">${x === 'me' ? 'Tu' : esc(nomeDi(x))}</div><div class="b">${esc(x === 'me' ? '' : contatto(x).info || '')}</div></div>${c.gruppo.admin && c.gruppo.admin.includes(x) ? '<div class="r" style="color:#25d366">Amministratore</div>' : ''}</div>`).join('') : ''}</div>`);
        $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f)));
      };
      if (opz.chat) { lista(); apriChat(opz.chat, opz.msg, opz.q); } else lista();
    }
  };
  function voceHtml(m) {
    return `<div class="voce-w"><div class="voice">${m.da === 'me' ? '' : `<div style="position:relative">${avatar(m.da, 's')}</div>`}<button class="pb" data-v="${m._k}">${sym('play_arrow', 1)}</button><div class="wv">${onde(32, m._k)}</div></div><div class="d">${m.voce.dur}</div>${m.voce.tr ? `<div class="trans">«${esc(m.voce.tr)}»</div>` : ''}</div>`;
  }
  function bindVoce(el, msgs) {
    $$('[data-v]', el).forEach(b => {
      const m = msgs.find(x => x._k === b.dataset.v); const bars = $$('.wv i', b.parentElement);
      const pl = lettore(m.voce.dur, m.voce.audio ? 'audio/' + m.voce.audio : null, p => bars.forEach((x, i) => x.classList.toggle('on', i / bars.length < p)));
      b.onclick = e => { e.stopPropagation(); pl.toggle(b); };
    });
  }

  /* =============== SEGNALE (chat segreta, messaggi effimeri) =============== */
  APPS.segnale = {
    se: () => !!D().segnale,
    apri(win, opz) {
      const G = D().segnale;
      win.el.style.background = '#1b1b1d';
      if (S().round < (G.round || 2)) {
        const el = schermata(win, `<div class="locked-app" style="background:#1b1b1d"><span class="sym" style="color:#3a76f0">lock</span><div style="font-size:22px;color:#fff">Segnale è bloccato</div><div>Troppi tentativi di sblocco non riusciti.<br>Riprova alle 22:30.</div><div style="margin-top:20px">${sym('fingerprint')}</div></div>`, false);
        return;
      }
      const lista = () => {
        const u = [...G.msg].reverse().find(m => vis(m));
        const el = schermata(win, `<div class="tb" style="background:#1b1b1d"><div class="av s" style="background:#3a76f0;margin-left:12px">${esc(D().proprietario.breve[0])}</div><div class="t" style="font-weight:500">Segnale</div><button class="ib">${sym('search')}</button><button class="ib">${sym('more_vert')}</button></div>
<div class="body" style="background:#1b1b1d">${u ? `<button class="row" data-c><div class="av" style="background:#2c4f8f">${esc(G.nome[0])}</div><div class="m"><div class="a">${esc(G.nome)}</div><div class="b">${sym('timer')} ${esc(u.testo)}</div></div><div class="r">${F.breve(u._t)}</div></button>` : vuoto('Nessuna chat')}</div>`, false);
        const c = $('[data-c]', el); if (c) c.onclick = () => chat();
      };
      const chat = (mi, q) => {
        let html = `<div class="sysm" style="background:#2b2b2e;color:#c6c6c9">${sym('timer')} ${esc(G.info)}. I messaggi più vecchi sono scomparsi.</div>`, g = '';
        G.msg.filter(m => vis(m)).forEach(m => { const k = giornoKey(m._t); if (k !== g) { html += `<div class="dayp" style="background:#2b2b2e;color:#c6c6c9">${F.giorno(m._t)}</div>`; g = k; }
          html += `<div class="bub ${m.da === 'me' ? 'out' : 'in'}" data-i="${G.msg.indexOf(m)}" style="border-radius:18px;padding:8px 13px;background:${m.da === 'me' ? '#2c6bed' : '#3b3b3e'}">${m.foto && visF(m.foto) ? `<button data-f="${m.foto}">${FOTO.img(foto(m.foto))}</button>` : ''}${evid(m.testo, G.msg.indexOf(m) === mi ? q : '')}<span class="tm">${sym('timer').replace('class="sym"', 'class="sym" style="font-size:12px;color:#ccc"')} ${F.hm(m._t)}${m.da === 'me' ? sym('done_all') : ''}</span></div>`; });
        const el = schermata(win, `<div class="tb" style="background:#1b1b1d"><button class="ib" data-back>${sym('arrow_back')}</button><div class="av s" style="background:#2c4f8f">${esc(G.nome[0])}</div><div class="t s" style="padding-left:10px">${esc(G.nome)}<small>${sym('timer').replace('class="sym"', 'class="sym" style="font-size:13px"')} 1 settimana</small></div><button class="ib">${sym('videocam')}</button><button class="ib">${sym('call')}</button></div>
<div class="msgs" style="background:#1b1b1d">${html}</div><div class="composer" style="background:#1b1b1d"><div class="in" style="background:#2b2b2e">${sym('mood')}<span style="flex:1">Messaggio Segnale</span></div></div>`);
        const box = $('.msgs', el); setTimeout(() => { const t = mi != null && box.querySelector(`[data-i="${mi}"]`); if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('hlmsg'); } else box.scrollTop = 1e9; }, 30);
        $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f)));
      };
      lista(); if (opz.msg != null || opz.apri) chat(opz.msg, opz.q);
    }
  };

  /* =============== MESSAGGI (SMS) =============== */
  APPS.messaggi = {
    apri(win, opz) {
      const lista = () => {
        const cs = D().sms.filter(c => c.msg.some(m => vis(m))).sort((a, b) => ultimo(b)._t - ultimo(a)._t);
        const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:16px">Messaggi</div><button class="ib" data-s>${sym('search')}</button><div class="av s" style="background:${D().tema.accC};margin-right:10px">${esc(D().proprietario.breve[0])}</div></div>
<div class="body">${cs.map(c => { const u = ultimo(c), n = SYS.nonLetti(c); return `<button class="row${n ? ' unread' : ''}" data-c="${c.id}">${avatar(c.id)}<div class="m"><div class="a">${esc(nomeDi(c.id))}</div><div class="b">${u.da === 'me' ? 'Tu: ' : ''}${esc(u.testo)}</div></div><div class="r">${F.breve(u._t)}</div></button>`; }).join('') || vuoto('Nessun messaggio')}</div>
<button class="fab" style="width:auto;padding:0 20px;gap:10px;display:flex;align-items:center">${sym('chat_add_on')} Avvia chat</button>`, false);
        $$('[data-c]', el).forEach(b => b.onclick = () => apri(b.dataset.c));
        $('[data-s]', el).onclick = () => SYS.apriApp('cerca');
      };
      const apri = (id, mi, q) => {
        const c = D().sms.find(x => x.id === id); S().letti[id] = ora().getTime(); SYS.save();
        let html = '', g = '';
        c.msg.filter(m => vis(m)).forEach(m => { const k = giornoKey(m._t); if (k !== g) { html += `<div style="text-align:center;font-size:12px;color:var(--tx2);margin:14px 0 6px">${F.data(m._t)} · ${F.hm(m._t)}</div>`; g = k; }
          html += `<div class="bub ${m.da === 'me' ? 'out' : 'in'}" data-i="${c.msg.indexOf(m)}" style="border-radius:20px;padding:10px 14px">${evid(m.testo, c.msg.indexOf(m) === mi ? q : '')}</div>`; });
        const ct = contatto(id);
        const el = schermata(win, tb(esc(nomeDi(id)) + (ct.num && ct.nome !== ct.num ? `<small>${esc(ct.num)}</small>` : ''), `<button class="ib">${sym('call')}</button><button class="ib">${sym('more_vert')}</button>`) + `<div class="msgs" style="gap:4px">${html}</div>
<div class="composer"><div class="in" style="background:var(--s2);color:var(--tx3)">${sym('add_circle')}<span style="flex:1">${ct.noReply ? 'Impossibile rispondere a questo mittente' : 'Messaggio SMS'}</span></div></div>`);
        const box = $('.msgs', el); setTimeout(() => { const t = mi != null && box.querySelector(`[data-i="${mi}"]`); if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('hlmsg'); } else box.scrollTop = 1e9; }, 30);
      };
      lista(); if (opz.chat) apri(opz.chat, opz.msg, opz.q);
    }
  };

  /* =============== TELEFONO =============== */
  APPS.telefono = {
    apri(win, opz) {
      S().letti.k = 1; SYS.save();
      const cs = D().chiamate.filter(c => vis(c)).sort(ordT);
      const ic = { in: ['call_received', '#7fd1a4'], out: ['call_made', '#a8c7fa'], persa: ['call_missed', '#ffb4ab'] };
      let g = '', html = '';
      cs.forEach(c => { const k = F.giorno(c._t); if (k !== g) { html += `<div class="sec">${k}</div>`; g = k; }
        html += `<button class="row" data-k="${c._k}">${avatar(c.con)}<div class="m"><div class="a" style="${c.tipo === 'persa' ? 'color:var(--err)' : ''}">${esc(nomeDi(c.con))}${c.n > 1 ? ` (${c.n})` : ''}</div><div class="b"><span class="sym" style="font-size:15px;color:${ic[c.tipo][1]}">${ic[c.tipo][0]}</span> ${c.tipo === 'persa' ? 'Persa' : c.tipo === 'in' ? 'In arrivo' : 'In uscita'}${c.dur ? ' · ' + c.dur : ''} · ${F.hm(c._t)}</div></div><span class="ib">${sym(c.voicemail ? 'voicemail' : 'call')}</span></button>`; });
      const el = schermata(win, `<div class="searchpill" style="margin-top:10px">${sym('search')}<span style="flex:1">Cerca contatti e luoghi</span>${sym('more_vert')}</div>
<div class="body">${html || vuoto('Nessuna chiamata recente')}</div>
<div class="btabs"><button><span class="pi">${sym('star')}</span>Preferiti</button><button class="on"><span class="pi">${sym('schedule', 1)}</span>Recenti</button><button data-ct><span class="pi">${sym('person')}</span>Contatti</button><button data-vm><span class="pi">${sym('voicemail')}</span>Segreteria</button></div>
<button class="fab" style="bottom:100px">${sym('dialpad')}</button>`, false);
      $('[data-ct]', el).onclick = () => SYS.apriApp('contatti');
      $('[data-vm]', el).onclick = () => segreteria(win);
      $$('[data-k]', el).forEach(b => b.onclick = () => { const c = cs.find(x => x._k === b.dataset.k); if (c.voicemail) return segreteria(win); dettaglioContatto(win, c.con); });
      $('.fab', el).onclick = () => tastiera(win);
    }
  };
  function segreteria(win) {
    const vm = D().chiamate.filter(c => c.voicemail && vis(c)).sort(ordT);
    const el = schermata(win, tb('Segreteria') + `<div class="body">${vm.map(c => `<div class="card" style="padding:14px 0"><div class="row" style="padding-top:0">${avatar(c.con)}<div class="m"><div class="a">${esc(nomeDi(c.con))}</div><div class="b">${F.completa(c._t)} · ${c.voicemail.dur}</div></div></div><div class="vm-player"><button class="ib" data-v="${c._k}">${sym('play_arrow', 1)}</button><div class="bar"><i></i></div></div><div style="padding:0 18px;font-size:14px;color:var(--tx2);font-style:italic">Trascrizione: «${esc(c.voicemail.tr)}»</div></div>`).join('') || vuoto('Nessun messaggio in segreteria')}</div>`);
    $$('[data-v]', el).forEach(b => { const c = vm.find(x => x._k === b.dataset.v), bar = b.parentElement.querySelector('.bar i'); const pl = lettore(c.voicemail.dur, c.voicemail.audio ? 'audio/' + c.voicemail.audio : null, p => bar.style.width = p * 100 + '%'); b.onclick = () => pl.toggle(b); });
  }
  function tastiera(win) {
    const ov = overlay(win, `<div style="text-align:center;font-size:34px;min-height:50px;padding:6px" class="num"></div><div class="calc" style="padding-bottom:10px"><div class="k" style="grid-template-columns:repeat(3,1fr)">${'123456789*0#'.split('').map(k => `<button>${k}</button>`).join('')}</div></div><div style="display:flex;justify-content:center"><button class="snd" style="width:64px;height:64px;border-radius:50%;background:#1e8e3e;display:grid;place-items:center">${sym('call', 1)}</button></div>`);
    $$('.k button', ov).forEach(b => b.onclick = () => $('.num', ov).textContent += b.textContent);
    $('.snd', ov).onclick = () => { ov.chiudi(); chiama(win, $('.num', ov).textContent || 'Numero'); };
  }
  function chiama(win, nome) {
    const el = h(`<div class="call" data-overlay="1"><div class="st">Chiamata in corso…</div><div class="nm">${esc(nome)}</div><button class="end">${sym('call_end', 1)}</button></div>`);
    win.el.appendChild(el); const t = setTimeout(() => $('.st', el).textContent = 'Nessuna rete mobile · Solo Wi-Fi', 2600);
    $('.end', el).onclick = () => { clearTimeout(t); el.remove(); };
  }
  function dettaglioContatto(win, id) {
    const c = contatto(id), st = D().chiamate.filter(x => x.con === id && vis(x)).sort(ordT);
    const el = schermata(win, tb('', `<button class="ib">${sym('star')}</button><button class="ib">${sym('edit')}</button>`) + `<div class="body"><div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px 0 20px">${avatar(id, 'l')}<div style="font-size:28px">${esc(c.nomeC)}</div></div>
<div style="display:flex;justify-content:center;gap:26px;padding-bottom:16px">${['call', 'sms', 'videocam', 'mail'].map(i => `<button class="ib" style="background:var(--s2);width:56px;height:56px" data-a="${i}">${sym(i)}</button>`).join('')}</div>
<div class="card">${c.num ? `<div class="row">${sym('call')}<div class="m"><div class="a">${esc(c.num)}</div><div class="b">Cellulare</div></div></div>` : ''}${c.mail ? `<div class="row">${sym('mail')}<div class="m"><div class="a">${esc(c.mail)}</div><div class="b">Email</div></div></div>` : ''}${c.ind ? `<div class="row">${sym('home')}<div class="m"><div class="a">${esc(c.ind)}</div><div class="b">Casa</div></div></div>` : ''}${c.compleanno ? `<div class="row">${sym('cake')}<div class="m"><div class="a">${esc(c.compleanno)}</div><div class="b">Compleanno</div></div></div>` : ''}${c.note ? `<div class="row">${sym('notes')}<div class="m"><div class="a" style="white-space:normal">${esc(c.note)}</div><div class="b">Note</div></div></div>` : ''}</div>
${st.length ? `<div class="sec">Cronologia</div>` + st.map(x => `<div class="kv"><span>${F.completa(x._t)}</span><span>${x.tipo === 'persa' ? 'Persa' : x.tipo === 'in' ? 'Ricevuta' : 'Effettuata'}${x.dur ? ' · ' + x.dur : ''}</span></div>`).join('') : ''}</div>`);
    $$('[data-a]', el).forEach(b => b.onclick = () => { if (b.dataset.a === 'call') chiama(win, c.nomeC); else if (b.dataset.a === 'sms' && D().sms.find(x => x.id === id)) SYS.apriApp('messaggi', { chat: id }); else if (b.dataset.a === 'sms' && D().chat.find(x => x.id === id)) SYS.apriApp('wazzapp', { chat: id }); else toast('Nessuna conversazione'); });
  }
  APPS.contatti = {
    apri(win) {
      const cs = D().contatti.filter(c => !c.nascosto).sort((a, b) => a.nomeC.localeCompare(b.nomeC));
      let l = '', html = '';
      cs.forEach(c => { const x = c.nomeC[0].toUpperCase(); if (x !== l) { html += `<div class="sec">${/[A-Z]/.test(x) ? x : '#'}</div>`; l = x; } html += `<button class="row" data-c="${c.id}">${avatar(c.id)}<div class="m"><div class="a">${esc(c.nomeC)}</div></div></button>`; });
      const el = schermata(win, `<div class="searchpill" style="margin-top:10px">${sym('search')}<input placeholder="Cerca contatti"><div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div></div><div class="body"><div class="row" style="pointer-events:none"><div class="av" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div><div class="m"><div class="a">${esc(D().proprietario.nome)}</div><div class="b">Il mio profilo · ${esc(D().proprietario.numero)}</div></div></div>${html}</div>`, false);
      $$('[data-c]', el).forEach(b => b.onclick = () => dettaglioContatto(win, b.dataset.c));
      $('input', el).oninput = e => { const q = norm(e.target.value); $$('[data-c]', el).forEach(b => b.style.display = norm(contatto(b.dataset.c).nomeC).includes(q) ? '' : 'none'); };
    }
  };

  /* =============== MAIL =============== */
  APPS.mail = {
    apri(win, opz) {
      let cart = 'inbox';
      const NOMIC = { inbox: 'Principale', inviata: 'Inviata', bozze: 'Bozze', programmata: 'Programmata', spam: 'Spam', importante: 'Speciali' };
      const lista = () => {
        const ms = D().mail.filter(m => vis(m) && (cart === 'importante' ? m.stella : m.cartella === cart)).sort(ordT);
        const el = schermata(win, `<div class="searchpill" style="margin-top:10px"><button data-menu>${sym('menu')}</button><span style="flex:1">Cerca nella posta</span><div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div></div>
<div class="sec" style="color:var(--tx2)">${NOMIC[cart]}</div><div class="body mail">${ms.map(m => { const nl = !m.letta && !S().letti[m._k] && m.cartella === 'inbox'; return `<button class="row${nl ? ' unread' : ''}" data-m="${m.id}">${m.cartella === 'inbox' ? avatarMail(m.da) : `<div class="av" style="background:var(--s3)">${sym(cart === 'bozze' ? 'draft' : cart === 'programmata' ? 'schedule_send' : 'send')}</div>`}<div class="m"><div class="a">${esc(m.cartella === 'inbox' ? m.da.nome : (cart === 'bozze' ? 'Bozza' : 'A: ' + (m.a || '')))}</div><div class="b" style="color:var(--tx)">${esc(m.ogg)}</div><div class="b">${esc(m.testo.replace(/\n/g, ' ').slice(0, 90))}</div>${m.all && m.all.length ? `<div style="margin-top:6px"><span class="chip" style="height:28px">${sym('picture_as_pdf')} ${esc(m.all[0].nome)}</span></div>` : ''}</div><div class="r">${F.breve(m._t)}<br>${m.stella ? sym('star', 1).replace('class="sym f"', 'class="sym f" style="color:#fbbc04;font-size:20px"') : ''}</div></button>`; }).join('') || vuoto('Nessuna email')}</div>
<button class="fab" style="width:auto;padding:0 20px;gap:10px;display:flex;align-items:center">${sym('edit')} Scrivi</button>`, false);
        $$('[data-m]', el).forEach(b => b.onclick = () => leggi(b.dataset.m));
        $('[data-menu]', el).onclick = () => { const ov = overlay(win, `<div style="font-size:20px;padding:4px 24px 14px;color:#ea4335">Mail</div>${Object.entries(NOMIC).map(([k, v]) => `<button class="row" data-k="${k}">${sym({ inbox: 'inbox', inviata: 'send', bozze: 'draft', programmata: 'schedule_send', spam: 'report', importante: 'star' }[k])}<div class="m"><div class="a">${v}</div></div><div class="r">${D().mail.filter(m => vis(m) && (k === 'importante' ? m.stella : m.cartella === k)).length || ''}</div></button>`).join('')}`); $$('[data-k]', ov).forEach(b => b.onclick = () => { cart = b.dataset.k; ov.chiudi(); win.schermate.pop().remove(); lista(); }); };
        el._onshow = () => { el.remove(); win.schermate.pop(); lista(); };
      };
      const leggi = (id, q) => {
        const m = D().mail.find(x => x.id === id); S().letti[m._k] = 1; SYS.save();
        const el = schermata(win, tb('', `<button class="ib">${sym('archive')}</button><button class="ib">${sym('delete')}</button><button class="ib">${sym('mail')}</button><button class="ib">${sym('more_vert')}</button>`) + `<div class="body mailview"><h2>${evid(m.ogg, q)}<span class="lbl-tag">${{ inbox: 'Posta in arrivo', inviata: 'Inviata', bozze: 'Bozze', programmata: 'Programmata', spam: 'Spam' }[m.cartella]}</span></h2>
<div class="from">${m.cartella === 'inbox' ? avatarMail(m.da) : `<div class="av" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div>`}<div style="flex:1"><div class="n">${esc(m.cartella === 'inbox' ? m.da.nome : D().proprietario.nome)} <span style="font-weight:400;color:var(--tx2);font-size:13px">${F.breve(m._t)}</span></div><div class="e">${m.cartella === 'inbox' ? esc(m.da.mail) + ' · a me' : 'a ' + esc(m.a || '')}</div></div></div>
${m.cartella === 'programmata' ? `<div class="limit">${sym('schedule_send')} Invio programmato: ${esc(m.programmata)}</div>` : ''}
<div class="txt">${evid(m.testo, q)}</div>${(m.all || []).map(a => `<div class="att" data-a="${esc(a.foto || '')}"><div class="ty" style="${a.tipo && a.tipo !== 'PDF' ? 'background:#1a73e8' : ''}">${esc(a.tipo || 'PDF')}</div><div><div style="font-size:14px">${esc(a.nome)}</div><div style="font-size:12px;color:var(--tx2)">${esc(a.dim || '')}${a.protetto ? ' · protetto da password' : ''}</div></div></div>`).join('')}
${m.cartella === 'inbox' ? `<div style="display:flex;gap:10px;margin-top:26px"><span class="chip" style="height:40px;border-radius:20px">${sym('reply')} Rispondi</span><span class="chip" style="height:40px;border-radius:20px">${sym('forward')} Inoltra</span></div>` : ''}</div>`);
        $$('[data-a]', el).forEach(b => b.onclick = () => { const a = (m.all || []).find(x => (x.foto || '') === b.dataset.a); if (a.protetto) return pinFile(win, a); if (a.foto && foto(a.foto)) visore(win, foto(a.foto)); else toast('Anteprima non disponibile'); });
      };
      lista(); if (opz.id) leggi(opz.id, opz.q);
    }
  };
  function avatarMail(da) { const n = da.nome.replace(/[^A-Za-zÀ-ÿ]/g, ''); let s = 0; for (const c of da.mail) s += c.charCodeAt(0); return `<div class="av" style="background:${['#1a73e8', '#d93025', '#188038', '#e37400', '#9334e6', '#007b83'][s % 6]}">${esc(n[0] || '@')}</div>`; }
  function pinFile(win, a) {
    const ov = overlay(win, `<h3>${esc(a.nome)}</h3><p>Il documento è protetto da password.</p><input inputmode="numeric" maxlength="8"><div class="acts"><button data-x>Annulla</button><button data-ok>Apri</button></div>`, 'dialog');
    $('[data-x]', ov).onclick = () => ov.chiudi();
    $('[data-ok]', ov).onclick = () => { if ($('input', ov).value === a.protetto) { ov.chiudi(); if (a.foto && foto(a.foto)) visore(win, foto(a.foto)); else toast('Documento aperto'); } else { toast('Password errata'); $('input', ov).value = ''; } };
  }

  /* =============== FOTO =============== */
  function visore(win, f) {
    if (!f) return;
    const altri = D().foto.filter(x => vis(x) && x.cartella !== 'nascosta').sort(ordT); let i = altri.indexOf(f);
    const el = h(`<div class="viewer" data-overlay="1"><div class="vt"><button class="ib" data-x>${sym('arrow_back')}</button><div class="t"></div><button class="ib">${sym('cast')}</button><button class="ib" data-i>${sym('info')}</button></div><div class="ph"><img></div><div class="vb"><button class="ib">${sym('share')}</button><button class="ib">${sym('tune')}</button><button class="ib">${sym(f.preferita ? 'favorite' : 'favorite_border', f.preferita)}</button><button class="ib">${sym('delete')}</button></div></div>`);
    const show = () => { const x = i >= 0 ? altri[i] : f; const im = $('img', el); im.src = FOTO.svg(x); im.dataset.real = `foto/${x.id}.jpg`; SYS.FOTO_REALI(el); $('.vt .t', el).innerHTML = `${F.giorno(x._t)}<small>${F.hm(x._t)}${x.luogo ? ' · ' + esc(x.luogo) : ''}</small>`; z = 1; im.style.transform = ''; };
    let z = 1, sx = null;
    $('[data-x]', el).onclick = () => el.remove();
    $('[data-i]', el).onclick = () => { const x = i >= 0 ? altri[i] : f; const inf = h(`<div class="info"><div class="cap">${esc(x.didascalia || 'Aggiungi una descrizione')}</div><div class="sec">Dettagli</div><div class="kv"><span>${sym('calendar_today')}</span><span>${F.lunga(x._t)}, ${F.hm(x._t)}</span></div><div class="kv"><span>${sym('photo_camera')}</span><span>${esc(x.disp || 'Pixel 8 · ƒ/1,68 · 6,9 mm · ISO ' + (800 + (x.id.length * 97) % 2400))}</span></div>${x.luogo ? `<div class="kv"><span>${sym('location_on')}</span><span>${esc(x.luogo)}</span></div>` : ''}<div class="kv"><span>${sym('folder')}</span><span>${esc(x.cartella || 'Fotocamera')}</span></div></div>`); inf.onclick = () => inf.remove(); el.appendChild(inf); };
    const ph = $('.ph', el);
    ph.ondblclick = () => { z = z > 1 ? 1 : 2.4; $('img', el).style.transform = `scale(${z})`; };
    ph.onpointerdown = e => sx = e.clientX;
    ph.onpointerup = e => { if (sx == null || z > 1 || i < 0) return; const dx = e.clientX - sx; sx = null; if (dx < -60 && i < altri.length - 1) { i++; show(); } else if (dx > 60 && i > 0) { i--; show(); } };
    win.el.appendChild(el); show();
  }
  APPS.foto = {
    apri(win, opz) {
      let tab = 'foto';
      const render = () => {
        const fs = D().foto.filter(x => vis(x) && x.cartella !== 'nascosta').sort(ordT);
        let body = '';
        if (tab === 'foto') { let g = ''; fs.forEach(f => { const k = F.giorno(f._t) + (f._t.getFullYear() !== 2026 ? '' : ''); if (k !== g) { body += `${g ? '</div>' : ''}<div class="sec" style="color:var(--tx)">${k}${f.luogo ? ` <span style="color:var(--tx2);font-weight:400">· ${esc(f.luogo)}</span>` : ''}</div><div class="pgrid">`; g = k; } body += `<button data-f="${f.id}">${FOTO.img(f)}${f.video ? `<span class="vd">${f.video}</span>` : ''}</button>`; }); body += '</div>'; if (!fs.length) body = vuoto('Nessuna foto'); }
        else {
          const alb = {}; fs.forEach(f => { const a = f.cartella || 'Fotocamera'; (alb[a] = alb[a] || []).push(f); });
          const prot = D().foto.filter(x => x.cartella === 'nascosta' && (x.round || 1) <= S().round && vis(x));
          body = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:6px 16px">${Object.entries(alb).map(([a, l]) => `<button data-a="${esc(a)}" style="text-align:left"><div style="aspect-ratio:1;border-radius:16px;overflow:hidden">${FOTO.img(l[0]).replace('<img ', '<img style="width:100%;height:100%;object-fit:cover" ')}</div><div style="margin-top:6px;font-size:15px">${esc(a)}</div><div style="font-size:12px;color:var(--tx2)">${l.length} elementi</div></button>`).join('')}
<button data-prot style="text-align:left"><div style="aspect-ratio:1;border-radius:16px;background:var(--s2);display:grid;place-items:center">${sym('lock', 1)}</div><div style="margin-top:6px;font-size:15px">Cartella protetta</div><div style="font-size:12px;color:var(--tx2)">${prot.length ? prot.length + ' elementi' : 'Bloccata'}</div></button></div>`;
        }
        const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:16px">${tab === 'foto' ? 'Foto' : 'Raccolte'}</div><button class="ib">${sym('add')}</button><button class="ib" data-s>${sym('search')}</button><div class="av s" style="background:${D().tema.accC};margin-right:10px">${esc(D().proprietario.breve[0])}</div></div>
<div class="body">${tab === 'foto' ? `<div class="card" style="padding:12px 16px;display:flex;gap:12px;align-items:center;font-size:14px">${sym('cloud_done')} Backup completato · ${fs.length} elementi</div>` : ''}${body}</div>
<div class="btabs"><button data-t="foto" class="${tab === 'foto' ? 'on' : ''}"><span class="pi">${sym('photo', tab === 'foto')}</span>Foto</button><button data-t="alb" class="${tab !== 'foto' ? 'on' : ''}"><span class="pi">${sym('photo_library', tab !== 'foto')}</span>Raccolte</button></div>`, false);
        $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f)));
        $$('[data-t]', el).forEach(b => b.onclick = () => { tab = b.dataset.t; win.schermate.pop().remove(); render(); });
        $$('[data-a]', el).forEach(b => b.onclick = () => album(b.dataset.a));
        $('[data-s]', el).onclick = () => SYS.apriApp('cerca');
        const p = $('[data-prot]', el); if (p) p.onclick = () => protetta();
      };
      const album = (a) => { const l = D().foto.filter(x => vis(x) && (x.cartella || 'Fotocamera') === a).sort(ordT); const el = schermata(win, tb(esc(a)) + `<div class="body"><div class="pgrid">${l.map(f => `<button data-f="${f.id}">${FOTO.img(f)}</button>`).join('')}</div></div>`); $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f))); };
      const protetta = () => {
        const l = D().foto.filter(x => x.cartella === 'nascosta' && vis(x));
        if (!l.length) { const ov = overlay(win, `<h3>Cartella protetta</h3><p>Usa il blocco schermo del dispositivo per aprire la cartella. Impronta non riconosciuta.</p><div class="acts"><button data-x>OK</button></div>`, 'dialog'); $('[data-x]', ov).onclick = () => ov.chiudi(); return; }
        const el = schermata(win, tb('Cartella protetta') + `<div class="limit">${sym('lock_open')} Sbloccata</div><div class="body"><div class="pgrid">${l.map(f => `<button data-f="${f.id}">${FOTO.img(f)}</button>`).join('')}</div></div>`);
        $$('[data-f]', el).forEach(b => b.onclick = () => { const f = foto(b.dataset.f); const v = h('<div></div>'); visore(win, f); });
      };
      render();
      if (opz.id) visore(win, foto(opz.id));
    }
  };
  APPS.fotocamera = {
    apri(win) {
      const el = schermata(win, `<div class="camera"><div class="vf"><div class="noise"></div><div style="position:absolute;top:16px;left:0;right:0;display:flex;justify-content:center;gap:24px;color:#fff">${sym('flash_off')}${sym('timer_off')}${sym('aspect_ratio')}</div><div style="position:absolute;bottom:20px;left:0;right:0;text-align:center;color:#fff;font-size:13px;opacity:.7">Luce scarsa · Visione notturna</div></div><div style="display:flex;justify-content:center;gap:26px;color:var(--tx2);font-size:14px;padding:12px"><span>Video</span><span style="color:#fff;font-weight:600">Foto</span><span>Ritratto</span><span>Panorama</span></div><div class="ctl"><button class="ib" data-g style="width:52px;height:52px;border-radius:50%;overflow:hidden"></button><button class="shut"></button><button class="ib" style="background:#222;width:52px;height:52px">${sym('cameraswitch')}</button></div></div>`, false);
      const ul = D().foto.filter(x => vis(x)).sort(ordT)[0]; if (ul) $('[data-g]', el).innerHTML = FOTO.img(ul).replace('<img ', '<img style="width:100%;height:100%;object-fit:cover" ');
      $('[data-g]', el).onclick = () => SYS.apriApp('foto');
      $('.shut', el).onclick = () => { const v = $('.vf', el); v.style.background = '#fff'; setTimeout(() => v.style.background = '', 120); toast('Memoria piena: impossibile salvare la foto'); };
    }
  };

  /* =============== NOTE =============== */
  APPS.note = {
    apri(win, opz) {
      const lista = () => {
        const ns = D().note.filter(n => vis(n) && !n.archiviata).sort((a, b) => (b.fissata ? 1 : 0) - (a.fissata ? 1 : 0) || b._t - a._t);
        const card = n => `<button class="note" data-n="${n.id}" style="${n.colore ? 'background:' + n.colore + ';border-color:transparent' : ''}">${n.titolo ? `<div class="nt">${esc(n.titolo)}</div>` : ''}<div class="nb">${n.bloccata ? sym('lock') + ' Nota bloccata' : esc(n.testo)}</div>${n.etichetta ? `<span class="lab">${esc(n.etichetta)}</span>` : ''}</button>`;
        const fiss = ns.filter(n => n.fissata), alt = ns.filter(n => !n.fissata);
        const arch = D().note.filter(n => vis(n) && n.archiviata);
        const el = schermata(win, `<div class="searchpill" style="margin-top:10px">${sym('menu')}<span style="flex:1">Cerca nelle note</span>${sym('view_agenda')}<div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div></div>
<div class="body">${fiss.length ? `<div class="sec" style="color:var(--tx2)">FISSATE</div><div class="notes">${fiss.map(card).join('')}</div><div class="sec" style="color:var(--tx2)">ALTRE</div>` : ''}<div class="notes">${alt.map(card).join('')}</div>${arch.length ? `<button class="row" data-arch>${sym('archive')}<div class="m"><div class="a">Archivio</div></div><div class="r">${arch.length}</div></button>` : ''}</div>
<button class="fab">${sym('add')}</button>`, false);
        $$('[data-n]', el).forEach(b => b.onclick = () => leggi(b.dataset.n));
        const a = $('[data-arch]', el); if (a) a.onclick = () => { const e2 = schermata(win, tb('Archivio') + `<div class="body"><div class="notes">${arch.map(card).join('')}</div></div>`); $$('[data-n]', e2).forEach(b => b.onclick = () => leggi(b.dataset.n)); };
      };
      const leggi = (id, q) => {
        const n = D().note.find(x => x.id === id);
        const mostra = () => { const el = schermata(win, tb('', `<button class="ib">${sym('push_pin', n.fissata)}</button><button class="ib">${sym('notification_add')}</button><button class="ib">${sym('archive')}</button>`) + `<div class="body noteview" style="${n.colore ? 'background:' + n.colore : ''}">${n.titolo ? `<h2>${evid(n.titolo, q)}</h2>` : ''}<div class="nb">${evid(n.testo, q)}</div>${(n.foto || []).filter(visF).map(f => `<button data-f="${f}" style="margin-top:14px;display:block;width:100%">${FOTO.img(foto(f)).replace('<img ', '<img style="width:100%;border-radius:12px" ')}</button>`).join('')}<div class="ed">Modificata ${F.completa(n._t)}</div></div>`); $$('[data-f]', el).forEach(b => b.onclick = () => visore(win, foto(b.dataset.f))); };
        if (n.bloccata) { const ov = overlay(win, `<h3>Nota bloccata</h3><p>${esc(n.suggerimento || 'Inserisci la password della nota.')}</p><input maxlength="12"><div class="acts"><button data-x>Annulla</button><button data-ok>Sblocca</button></div>`, 'dialog'); $('[data-x]', ov).onclick = () => ov.chiudi(); $('[data-ok]', ov).onclick = () => { if (norm($('input', ov).value.trim()) === norm(n.bloccata)) { ov.chiudi(); mostra(); } else { toast('Password errata'); $('input', ov).value = ''; } }; return; }
        mostra();
      };
      lista(); if (opz.id) leggi(opz.id, opz.q);
    }
  };

  /* =============== CALENDARIO =============== */
  APPS.calendario = {
    apri(win, opz) {
      let m = ora().getMonth(), y = ora().getFullYear(), sel = new Date(ora());
      if (opz.id) { const e = D().eventi.find(x => x._k === opz.id); if (e) { m = e._t.getMonth(); y = e._t.getFullYear(); sel = e._t; } }
      const ev = () => D().eventi.filter(e => (e.round || 1) <= S().round && (S().modo !== 'ricerca' || S().rivelati.includes(e._k)));
      const render = () => {
        const primo = new Date(y, m, 1), off = (primo.getDay() + 6) % 7, giorni = new Date(y, m + 1, 0).getDate(), n = ora();
        let g = ''; for (let i = 0; i < off; i++) g += '<span></span>';
        for (let d = 1; d <= giorni; d++) { const dt = new Date(y, m, d), has = ev().some(e => e._t.toDateString() === dt.toDateString()); g += `<button data-d="${d}" class="${dt.toDateString() === n.toDateString() ? 'today' : ''} ${dt.toDateString() === sel.toDateString() ? 'sel' : ''}">${d}${has ? '<i></i>' : ''}</button>`; }
        const lista = ev().filter(e => e._t.getMonth() === m && e._t.getFullYear() === y).sort((a, b) => a._t - b._t);
        const el = schermata(win, `<div class="tb"><button class="ib">${sym('menu')}</button><div class="t">${['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'][m]} ${y}</div><button class="ib" data-p>${sym('chevron_left')}</button><button class="ib" data-n>${sym('chevron_right')}</button></div>
<div class="calhead">${['L', 'M', 'M', 'G', 'V', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}</div><div class="calgrid">${g}</div><div class="divider"></div>
<div class="body">${lista.map(e => `<button class="evrow" data-e="${e._k}"><div class="dd"><span>${['DOM', 'LUN', 'MAR', 'MER', 'GIO', 'VEN', 'SAB'][e._t.getDay()]}</span><b>${e._t.getDate()}</b></div><div class="ev" style="${e.col ? 'background:' + e.col + ';color:#fff' : ''}"><div class="e1">${esc(e.titolo)}</div><div class="e2">${e.tutto ? 'Tutto il giorno' : F.hm(e._t) + (e.fine ? '–' + e.fine : '')}${e.luogo ? ' · ' + esc(e.luogo) : ''}</div></div></button>`).join('') || vuoto('Nessun evento in questo mese')}</div>
<button class="fab">${sym('add')}</button>`, false);
        $('[data-p]', el).onclick = () => { m--; if (m < 0) { m = 11; y--; } win.schermate.pop().remove(); render(); };
        $('[data-n]', el).onclick = () => { m++; if (m > 11) { m = 0; y++; } win.schermate.pop().remove(); render(); };
        $$('[data-e]', el).forEach(b => b.onclick = () => dett(b.dataset.e));
        $$('[data-d]', el).forEach(b => b.onclick = () => { sel = new Date(y, m, +b.dataset.d); const t = lista.find(e => e._t.getDate() === +b.dataset.d); if (t) { const r = el.querySelector(`[data-e="${t._k}"]`); r && r.scrollIntoView({ block: 'center', behavior: 'smooth' }); } $$('.sel', el).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); });
      };
      const dett = k => { const e = D().eventi.find(x => x._k === k); schermata(win, tb('', `<button class="ib">${sym('edit')}</button><button class="ib">${sym('more_vert')}</button>`) + `<div class="body" style="padding:0 22px"><div style="display:flex;gap:16px"><div style="width:18px;height:18px;border-radius:5px;background:${e.col || 'var(--acc)'};margin-top:8px;flex:none"></div><div><div style="font-size:24px">${esc(e.titolo)}</div><div style="color:var(--tx2);margin-top:6px">${F.lunga(e._t)}${e.tutto ? '' : ' · ' + F.hm(e._t) + (e.fine ? '–' + e.fine : '')}</div>${e.ripeti ? `<div style="color:var(--tx2);font-size:14px">${esc(e.ripeti)}</div>` : ''}</div></div>
${e.luogo ? `<div class="row" style="padding:16px 0">${sym('location_on')}<div class="m"><div class="a" style="white-space:normal">${esc(e.luogo)}</div></div></div>` : ''}${e.avviso ? `<div class="row" style="padding:10px 0">${sym('notifications')}<div class="m"><div class="a">${esc(typeof e.avviso === 'string' ? e.avviso : 'All\'ora dell\'evento')}</div></div></div>` : ''}${e.note ? `<div class="row" style="padding:10px 0;align-items:flex-start">${sym('notes')}<div class="m"><div class="a" style="white-space:pre-wrap">${esc(e.note)}</div></div></div>` : ''}${e.invitati ? `<div class="row" style="padding:10px 0">${sym('group')}<div class="m"><div class="a" style="white-space:normal">${esc(e.invitati)}</div></div></div>` : ''}</div>`); };
      render(); if (opz.id) dett(opz.id);
    }
  };

  /* =============== MAPPE =============== */
  APPS.mappe = {
    apri(win, opz) {
      const M = D().mappe;
      const mappa = (pins = []) => { let s = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><rect width="400" height="300" fill="#242f3e"/><path d="M-10 90 Q120 120 200 60 T420 40" stroke="#17263c" stroke-width="22" fill="none"/>`;
        const r = (a, b, c, d, w) => `<path d="M${a} ${b} L${c} ${d}" stroke="#38414e" stroke-width="${w}"/>`;
        s += r(0, 200, 400, 150, 9) + r(80, 0, 140, 300, 7) + r(260, 0, 220, 300, 8) + r(0, 260, 400, 240, 5) + r(320, 0, 400, 120, 5) + r(0, 40, 260, 150, 6) + `<path d="M140 300 Q200 200 400 230" stroke="#746855" stroke-width="10" fill="none"/>`;
        s += `<rect x="290" y="170" width="60" height="40" fill="#263c3f"/><rect x="20" y="210" width="50" height="40" fill="#263c3f"/>`;
        pins.forEach((p, i) => { s += `<g transform="translate(${p[0]} ${p[1]})"><path d="M0 0 C-9 -12 -12 -18 -12 -24 A12 12 0 1 1 12 -24 C12 -18 9 -12 0 0Z" fill="${p[2] || '#ea4335'}"/><circle cy="-24" r="4.5" fill="#fff"/></g>`; });
        return s + '</svg>'; };
      const tl = () => {
        const cr = M.cronologia.filter(x => vis(x)).sort(ordT);
        let html = '', g = '';
        cr.forEach(x => { const k = F.giorno(x._t); if (k !== g) { html += `<div class="dayh">${k === 'Oggi' || k === 'Ieri' ? k : F.lunga(x._t)}</div>`; g = k; }
          html += x.mezzo ? `<div class="it mv"><div class="pin">${sym(x.mezzo)}</div><div class="m"><div class="b" style="color:var(--tx2);font-size:14px">${esc(x.luogo)} · ${esc(x.dur || '')}</div></div></div>` : `<button class="it" data-k="${x._k}"><div class="pin">${sym(x.icona || 'location_on', 1)}</div><div class="m"><div class="a" style="font-size:16px">${esc(x.luogo)}</div><div class="b" style="color:var(--tx2);font-size:13px">${esc(x.ind)}</div><div class="b" style="color:var(--tx2);font-size:13px">${F.hm(x._t)}${x.fino ? ' – ' + x.fino : ''}${x.dur ? ' · ' + esc(x.dur) : ''}</div>${x.nota ? `<div class="b" style="font-size:13px;margin-top:4px;color:var(--tx)">${sym('edit_note')} ${esc(x.nota)}</div>` : ''}</div></button>`; });
        schermata(win, tb('Cronologia') + `<div class="map">${mappa([[200, 150, '#4285f4'], [120, 90], [300, 200], [80, 240]])}</div><div class="body tl">${html || vuoto('Cronologia vuota')}</div>`);
      };
      const salvati = (M.salvati || []).filter(s => (s.round || 1) <= S().round);
      const el = schermata(win, `<div class="map" style="height:62%;position:absolute;inset:0 0 auto">${mappa([[220, 170, '#4285f4'], ...salvati.slice(0, 5).map((s, i) => [60 + i * 70, 80 + (i % 3) * 60])])}</div>
<div style="position:absolute;top:44px;left:14px;right:14px" class="searchpill">${sym('search')}<span style="flex:1">Cerca qui</span>${sym('mic')}<div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div></div>
<div style="position:absolute;left:0;right:0;bottom:0;top:58%;background:var(--s1);border-radius:28px 28px 0 0;display:flex;flex-direction:column"><div style="width:32px;height:4px;border-radius:2px;background:var(--tx3);margin:10px auto"></div>
<div class="chips"><span class="chip" data-tl>${sym('timeline')} Cronologia</span><span class="chip">${sym('home')} Casa</span><span class="chip">${sym('work')} Lavoro</span></div>
<div class="body"><div class="sec">Luoghi salvati</div>${salvati.map(s => `<div class="row">${sym(s.icona || 'bookmark', 1)}<div class="m"><div class="a">${esc(s.nome)}</div><div class="b w">${esc(s.ind)}${s.nota ? ' · ' + esc(s.nota) : ''}</div></div></div>`).join('')}</div></div>`, false);
      el.style.paddingTop = 0;
      $('[data-tl]', el).onclick = tl;
      if (opz.id) tl();
    }
  };

  /* =============== BROWSER =============== */
  APPS.browser = {
    apri(win, opz) {
      const W = D().web;
      const el = schermata(win, `<div class="body" style="padding-top:60px"><div style="text-align:center;font-size:44px;font-weight:500;letter-spacing:-1px;margin:30px 0 26px"><span style="color:#4285f4">C</span><span style="color:#ea4335">e</span><span style="color:#fbbc05">r</span><span style="color:#4285f4">c</span><span style="color:#34a853">a</span></div>
<div class="searchpill" style="margin:0 20px">${sym('search')}<span style="flex:1">Cerca o digita l'URL</span>${sym('mic')}</div>
<div class="sec" style="margin-top:20px">Ricerche recenti</div>${W.ricerche.filter(x => vis(x)).sort(ordT).slice(0, 12).map(x => `<div class="row">${sym('history')}<div class="m"><div class="a">${esc(x.q)}</div><div class="b">${F.completa(x._t)}</div></div></div>`).join('')}
<button class="row" data-cr style="margin-top:10px">${sym('history')}<div class="m"><div class="a">Cronologia completa</div></div>${sym('chevron_right')}</button></div>
<div class="btabs" style="height:62px">${['home', 'arrow_forward', 'tab', 'more_vert'].map(i => `<button>${sym(i)}</button>`).join('')}</div>`, false);
      const cron = () => { const l = W.cronologia.filter(x => vis(x)).sort(ordT); let g = '', html = ''; l.forEach(x => { const k = F.giorno(x._t); if (k !== g) { html += `<div class="sec">${k === 'Oggi' || k === 'Ieri' ? k : F.lunga(x._t)}</div>`; g = k; } html += `<button class="row" data-w="${x._k}"><div class="av s" style="background:var(--s3)">${sym('public')}</div><div class="m"><div class="a">${esc(x.titolo)}</div><div class="b">${esc(x.url.replace(/^https?:\/\//, '').split('/')[0])} · ${F.hm(x._t)}</div></div></button>`; });
        const e2 = schermata(win, tb('Cronologia', `<button class="ib">${sym('search')}</button>`) + `<div class="body">${html}</div>`); $$('[data-w]', e2).forEach(b => b.onclick = () => pagina(l.find(x => x._k === b.dataset.w))); };
      const pagina = x => schermata(win, `<div class="tb" style="background:var(--s1)"><button class="ib" data-back>${sym('arrow_back')}</button><div class="searchpill" style="flex:1;margin:0;height:42px;font-size:14px">${sym('lock')}<span style="overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(x.url.replace(/^https?:\/\//, ''))}</span></div><button class="ib">${sym('more_vert')}</button></div><div class="body" style="padding:20px 22px;background:#fff;color:#222"><h2 style="font-weight:500;margin-top:0">${esc(x.titolo)}</h2><div style="white-space:pre-wrap;line-height:1.55;font-size:15px">${esc(x.testo || 'Pagina non disponibile offline.\n\nNessuna connessione a Internet: il dispositivo è collegato solo alla rete Wi-Fi di casa e la pagina non è stata salvata.')}</div></div>`);
      $('[data-cr]', el).onclick = cron;
      if (opz.id) { cron(); const x = W.cronologia.find(w => w._k === opz.id); if (x) pagina(x); }
    }
  };

  /* =============== INSTAFRAME =============== */
  APPS.insta = {
    cls: 'ig', se: () => !!D().insta,
    apri(win, opz) {
      const I = D().insta; win.el.classList.add('ig');
      const post = I.post.filter(x => vis(x)).sort(ordT), storie = I.storie.filter(x => vis(x)).sort(ordT), feed = (I.feed || []).filter(x => (x.round || 1) <= S().round);
      const card = (p, mio) => `<div class="post" data-p="${p._k || ''}"><div class="ph">${mio ? `<div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div>` : avatar(p.da, 's')}<span>${esc(mio ? I.utente : p.utente)}</span>${p.luogo ? `<span style="font-weight:400;font-size:12px;color:var(--tx2)">${esc(p.luogo)}</span>` : ''}</div>${FOTO.img(foto(p.foto) || { id: p.foto, tipo: 'luci', p: {} })}<div class="acts">${sym('favorite')}${sym('chat_bubble')}${sym('send')}<span style="flex:1"></span>${sym('bookmark')}</div><div class="cap"><b>Piace a ${esc(p.piace || '12 persone')}</b></div><div class="cap"><b>${esc(mio ? I.utente : p.utente)}</b> ${esc(p.testo)}</div>${(p.commenti || []).map(c => `<div class="cm"><b style="color:var(--tx)">${esc(c[0])}</b> ${esc(c[1])}</div>`).join('')}<div class="tm">${F.giorno(p._t || P(p.t))}</div></div>`;
      const home = () => {
        const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:14px;font-family:Mano;font-size:32px">Instaframe</div><button class="ib">${sym('favorite')}</button><button class="ib" data-dm>${sym('send')}</button></div>
<div class="body"><div class="stories"><button class="story" data-sto><div class="ring ${storie.length ? '' : 'seen'}"><div class="av" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div></div>La tua storia</button>${(I.amici || []).map(a => `<div class="story"><div class="ring seen">${avatar(a[0])}</div>${esc(a[1])}</div>`).join('')}</div>
${[...feed.map(f => card(Object.assign({ _t: P(f.t) }, f), false))].join('')}${post.slice(0, 3).map(p => card(p, true)).join('')}</div>
<div class="btabs" style="background:#000;height:64px">${['home', 'search', 'add_box', 'movie', 'account_circle'].map((i, k) => `<button data-tab="${k}">${sym(i, k === 0)}</button>`).join('')}</div>`, false);
        $('[data-dm]', el).onclick = dm;
        $('[data-sto]', el).onclick = () => storia(0);
        $('[data-tab="4"]', el).onclick = profilo;
      };
      const profilo = () => {
        const el = schermata(win, tb(esc(I.utente) + ' ' + sym('expand_more'), `<button class="ib">${sym('add_box')}</button><button class="ib">${sym('menu')}</button>`) + `<div class="body"><div class="prof"><div class="av l" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div><div class="st"><div><b>${post.length}</b>post</div><div><b>${I.follower}</b>follower</div><div><b>${I.seguiti}</b>seguiti</div></div></div><div class="bio"><b>${esc(I.nome)}</b>\n${esc(I.bio)}</div>
<div style="display:flex;gap:6px;padding:0 14px 14px"><span class="chip" style="flex:1;justify-content:center;background:var(--s2);border:0">Modifica</span><span class="chip" style="flex:1;justify-content:center;background:var(--s2);border:0" data-arch>Archivio storie</span></div>
<div class="pgrid">${post.map(p => `<button data-p="${p._k}">${FOTO.img(foto(p.foto))}</button>`).join('')}</div></div>`);
        $$('[data-p]', el).forEach(b => b.onclick = () => { const p = post.find(x => x._k === b.dataset.p); schermata(win, tb('Post') + `<div class="body">${card(p, true)}</div>`); });
        $('[data-arch]', el).onclick = archivio;
      };
      const archivio = () => { const el = schermata(win, tb('Archivio') + `<div class="body"><div class="pgrid" style="grid-template-columns:repeat(3,1fr)">${storie.map((s, i) => `<button data-s="${i}" style="aspect-ratio:9/16">${FOTO.img(foto(s.foto))}<span class="vd" style="top:6px;left:6px;bottom:auto;right:auto;background:rgba(0,0,0,.6);padding:2px 6px;border-radius:6px">${s._t.getDate()} ${['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'][s._t.getMonth()]}</span></button>`).join('')}</div></div>`); $$('[data-s]', el).forEach(b => b.onclick = () => storia(+b.dataset.s)); };
      const storia = (i) => {
        if (!storie.length) return toast('Nessuna storia');
        const s = storie[i];
        const el = h(`<div class="storyview" data-overlay="1"><div class="bars">${storie.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div><div class="sh"><div class="av s" style="background:${D().tema.accC}">${esc(D().proprietario.breve[0])}</div><b>${esc(I.utente)}</b><span style="color:var(--tx2)">${F.breve(s._t)}</span><span style="flex:1"></span><button class="ib" data-x>${sym('close')}</button></div><div style="position:relative;flex:1;min-height:0;display:flex">${FOTO.img(foto(s.foto))}${s.testo ? `<div class="stxt">${esc(s.testo)}</div>` : ''}</div><button class="viewers" data-v>${sym('visibility')} Visualizzata da ${(s.viste || []).length}${s.mipiace ? ` · ${sym('favorite', 1)} ${s.mipiace.length}` : ''}</button></div>`);
        $('[data-x]', el).onclick = () => el.remove();
        el.querySelector('img').onclick = () => { el.remove(); if (i < storie.length - 1) storia(i + 1); };
        $('[data-v]', el).onclick = () => { const ov = h(`<div class="sheet" style="z-index:6"><div style="padding:0 20px 10px;font-weight:600">Visualizzazioni · ${(s.viste || []).length}</div>${(s.viste || []).map(v => `<div class="row"><div class="av s" style="background:#444">${esc(v[0].toUpperCase())}</div><div class="m"><div class="a">${esc(v)}</div></div>${(s.mipiace || []).includes(v) ? sym('favorite', 1).replace('class="sym f"', 'class="sym f" style="color:#ff3040"') : ''}</div>`).join('')}</div>`); ov.onclick = () => ov.remove(); el.appendChild(ov); };
        win.el.appendChild(el); SYS.FOTO_REALI(el);
      };
      const dm = () => {
        const cs = (I.dm || []).filter(c => c.msg.some(m => vis(m)));
        const el = schermata(win, tb(esc(I.utente), `<button class="ib">${sym('edit_square')}</button>`) + `<div class="searchpill">${sym('search')}<span>Cerca</span></div><div class="sec" style="color:var(--tx)">Messaggi</div><div class="body">${cs.map(c => { const u = ultimo(c); return `<button class="row" data-d="${c.id}">${avatar(c.con || c.id)}<div class="m"><div class="a">${esc(c.nome)}</div><div class="b">${esc((u.da === 'me' ? 'Tu: ' : '') + u.testo)} · ${F.breve(u._t)}</div></div></button>`; }).join('') || vuoto('Nessun messaggio')}</div>`);
        $$('[data-d]', el).forEach(b => b.onclick = () => dmChat(b.dataset.d));
      };
      const dmChat = id => { const c = I.dm.find(x => x.id === id); schermata(win, tb(esc(c.nome) + `<small>${esc(c.handle || '')}</small>`) + `<div class="msgs">${c.msg.filter(m => vis(m)).map(m => `<div class="bub ${m.da === 'me' ? 'out' : 'in'}" style="border-radius:20px;padding:9px 14px;${m.da === 'me' ? 'background:#3a4ad9' : 'background:#262626'}">${esc(m.testo)}</div>`).join('')}</div>`); };
      home();
      if (opz.dm) { dm(); dmChat(opz.dm); } else if (opz.storia) { const i = storie.findIndex(s => s._k === opz.storia); profilo(); storia(Math.max(0, i)); } else if (opz.post) { profilo(); }
    }
  };

  /* =============== SPOTIFAI =============== */
  APPS.musica = {
    cls: 'sp', se: () => !!D().musica,
    apri(win) {
      win.el.classList.add('sp'); const M = D().musica;
      const cv = (t, c) => `<div class="cv" style="background:${c}">${esc(t)}</div>`;
      const rec = M.recenti.filter(x => vis(x)).sort(ordT);
      const el = schermata(win, `<div class="tb"><div class="av s" style="background:${D().tema.accC};margin-left:12px">${esc(D().proprietario.breve[0])}</div><div class="chips" style="padding:0 0 0 10px"><span class="chip on" style="background:#1ed760;color:#000;border-radius:16px">Tutto</span><span class="chip" style="border-radius:16px">Musica</span><span class="chip" style="border-radius:16px">Podcast</span></div></div>
<div class="body"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:6px 14px">${M.playlist.slice(0, 6).map(p => `<div class="tile2"><div class="cv" style="background:${p.col};width:56px;height:56px;border-radius:0">${sym(p.ic || 'queue_music')}</div>${esc(p.nome)}</div>`).join('')}</div>
<div class="sec" style="color:#fff;font-size:22px;font-weight:700;padding-top:24px">Ascoltati di recente</div>${rec.map(r => `<div class="row"><div style="width:52px;height:52px;flex:none">${cv('', r.col || '#444')}</div><div class="m"><div class="a">${esc(r.titolo)}</div><div class="b">${esc(r.artista)} · ${F.breve(r._t)}${r.dove ? ' · ' + esc(r.dove) : ''}</div></div>${sym('more_vert')}</div>`).join('')}
${M.playlist.length ? `<div class="sec" style="color:#fff;font-size:22px;font-weight:700;padding-top:24px">Le tue playlist</div>` + M.playlist.map(p => `<div class="row"><div class="cv" style="background:${p.col};width:52px;height:52px">${sym(p.ic || 'queue_music')}</div><div class="m"><div class="a">${esc(p.nome)}</div><div class="b">Playlist · ${esc(p.desc || D().proprietario.breve)}</div></div></div>`).join('') : ''}</div>
${rec[0] ? `<div class="miniplayer"><div class="cv" style="background:${rec[0].col || '#444'};width:42px;height:42px"></div><div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:600">${esc(rec[0].titolo)}</div><div style="font-size:12px;opacity:.75">${esc(rec[0].artista)}</div></div>${sym('devices')}${sym('play_arrow', 1)}</div>` : ''}`, false);
    }
  };

  /* =============== AMAZZONIA =============== */
  APPS.shop = {
    se: () => !!D().shop,
    apri(win) {
      const os = D().shop.ordini.filter(x => vis(x)).sort(ordT);
      schermata(win, `<div style="background:linear-gradient(#84d8e3,#a6e7ce);padding:8px 12px 12px;color:#111"><div style="background:#fff;border-radius:10px;height:46px;display:flex;align-items:center;gap:10px;padding:0 12px;color:#555">${sym('search')}Cerca su Amazzonia</div></div>
<div class="tb"><div class="t">I miei ordini</div></div><div class="body">${os.map(o => `<div class="card" style="padding:14px"><div style="font-size:13px;color:var(--tx2)">${esc(o.stato || 'Consegnato')} · ${F.completa(o._t)}</div><div style="display:flex;gap:12px;margin-top:10px"><div style="width:70px;height:70px;border-radius:10px;background:${o.col || '#333'};display:grid;place-items:center;flex:none">${sym(o.ic || 'package_2')}</div><div><div style="font-size:15px">${esc(o.articolo)}</div><div style="font-size:14px;color:var(--tx2);margin-top:4px">${esc(o.prezzo || '')}</div>${o.nota ? `<div style="font-size:13px;color:var(--tx2);margin-top:4px">${esc(o.nota)}</div>` : ''}</div></div></div>`).join('') || vuoto('Nessun ordine')}</div>`, false);
    }
  };

  /* =============== BANCA =============== */
  APPS.banca = {
    se: () => !!D().banca,
    apri(win, opz) {
      const B = D().banca, mv = B.mov.filter(x => vis(x)).sort(ordT);
      const blocco = h('<div></div>');
      const mostra = () => {
        let g = '', html = ''; mv.forEach(m => { const k = F.giorno(m._t); if (k !== g) { html += `<div class="sec" style="color:var(--tx2)">${k === 'Oggi' || k === 'Ieri' ? k : F.lunga(m._t)}</div>`; g = k; } html += `<button class="row" data-b="${m._k}"><div class="av s" style="background:var(--s3)">${sym(m.ic || (m.imp > 0 ? 'south_west' : 'shopping_bag'))}</div><div class="m"><div class="a">${esc(m.desc)}</div><div class="b">${esc(m.cat || '')}</div></div><div class="amt ${m.imp > 0 ? 'p' : ''}">${euro(m.imp)}</div></button>`; });
        const el = schermata(win, tb('Banca Smart', `<button class="ib">${sym('notifications')}</button>`, false) + `<div class="body"><div class="bal"><div class="l1">Conto ${esc(B.tipo || 'Smart')} · ${esc(D().proprietario.nome)}</div><div class="l2">${B.saldo}</div><div class="l3">${esc(B.iban)}</div></div>
<div style="display:flex;justify-content:space-around;padding:10px 0 6px">${[['send', 'Bonifico'], ['qr_code', 'Paga'], ['credit_card', 'Carte'], ['savings', 'Risparmi']].map(x => `<div style="text-align:center;font-size:12px;color:var(--tx2)"><div class="av" style="background:var(--s2);color:var(--tx);margin:0 auto 6px">${sym(x[0])}</div>${x[1]}</div>`).join('')}</div>
<div class="sec">Movimenti</div>${html}</div>`, false);
        $$('[data-b]', el).forEach(b => b.onclick = () => { const m = mv.find(x => x._k === b.dataset.b); const ov = overlay(win, `<div style="text-align:center;padding:10px 20px"><div class="av l" style="margin:0 auto 12px;background:var(--s3)">${sym(m.ic || 'payments')}</div><div style="font-size:18px">${esc(m.desc)}</div><div class="amt ${m.imp > 0 ? 'p' : ''}" style="font-size:30px;margin:10px 0">${euro(m.imp)}</div></div><div class="kv"><span>Data</span><span>${F.completa(m._t)}</span></div><div class="kv"><span>Categoria</span><span>${esc(m.cat || '—')}</span></div>${m.nota ? `<div class="kv"><span>Causale</span><span style="text-align:right;max-width:60%">${esc(m.nota)}</span></div>` : ''}${m.iban ? `<div class="kv"><span>IBAN</span><span style="font-family:Mono;font-size:12px">${esc(m.iban)}</span></div>` : ''}`); });
      };
      if (B.pin) { const ov = h(`<div class="pinpad" style="position:absolute"><div class="pt">${sym('account_balance')}<br>Banca Smart · Codice di accesso</div><div class="dots"></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => `<button>${k}</button>`).join('')}<button class="act" data-a="x">Esci</button><button>0</button><button class="act" data-a="d">${sym('backspace')}</button></div></div>`); let v = ''; const dots = () => $('.dots', ov).innerHTML = '<i></i>'.repeat(v.length); $$('button', ov).forEach(b => b.onclick = () => { if (b.dataset.a === 'x') return SYS.home(); if (b.dataset.a === 'd') { v = v.slice(0, -1); return dots(); } v += b.textContent; dots(); if (v.length === B.pin.length) { if (v === B.pin) { ov.remove(); mostra(); } else { v = ''; $('.pt', ov).innerHTML = 'Codice errato'; setTimeout(dots, 200); } } }); const el = schermata(win, '', false); el.appendChild(ov); return; }
      mostra();
    }
  };

  /* =============== CASA (domotica) =============== */
  APPS.casa = {
    se: () => !!D().casa, chiara: false,
    apri(win) {
      const C = D().casa, reg = C.registro.filter(x => vis(x)).sort(ordT);
      const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:16px">${esc(C.nome)} ${sym('expand_more')}</div><button class="ib">${sym('add')}</button><button class="ib">${sym('settings')}</button></div>
<div class="body"><div class="chips"><span class="chip on">Preferiti</span><span class="chip">Dispositivi</span><span class="chip" data-reg>Cronologia</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:6px 14px">${C.dispositivi.map(d => `<button class="tile" style="height:72px;border-radius:20px;background:${d.on ? 'var(--acc2)' : 'var(--s2)'};color:${d.on ? 'var(--on-acc)' : 'var(--tx)'};display:flex;align-items:center;gap:10px;padding:0 14px;text-align:left">${sym(d.ic || 'lightbulb', d.on)}<div><div style="font-size:14px;font-weight:600">${esc(d.nome)}</div><div style="font-size:12px;opacity:.75">${esc(d.stato || (d.on ? 'Accesa' : 'Spenta'))}</div></div></button>`).join('')}</div>
${C.automazioni ? `<div class="sec">Automazioni</div>` + C.automazioni.map(a => `<div class="row">${sym('auto_mode')}<div class="m"><div class="a">${esc(a.nome)}</div><div class="b w">${esc(a.desc)}</div></div></div>`).join('') : ''}
<div class="sec">Cronologia di oggi</div>${reg.map(r => `<div class="row">${sym(r.ic || 'history')}<div class="m"><div class="a" style="white-space:normal;font-size:15px">${esc(r.testo)}</div><div class="b">${F.completa(r._t)}${r.sec ? ':' + r.sec : ''}</div></div></div>`).join('') || vuoto('Nessun evento')}</div>`, false);
      $$('.tile', el).forEach(b => b.onclick = () => toast('Dispositivo non raggiungibile'));
    }
  };

  /* =============== FIT =============== */
  APPS.salute = {
    se: () => !!D().salute,
    apri(win) {
      const Sa = D().salute, g = Sa.giorni.filter(x => vis(x)).sort(ordT);
      const oggi = g[0];
      const grafico = (pts) => { if (!pts) return ''; const w = 360, hh = 120, max = Math.max(...pts.map(p => p[1])) * 1.1, min = Math.min(...pts.filter(p => p[1] > 0).map(p => p[1])) * .8; const x = i => 10 + i * (w - 20) / (pts.length - 1), y = v => v ? hh - ((v - min) / (max - min)) * (hh - 20) : hh; return `<svg viewBox="0 0 ${w} ${hh + 20}" style="width:100%"><polyline points="${pts.map((p, i) => p[1] ? `${x(i)},${y(p[1])}` : '').filter(Boolean).join(' ')}" fill="none" stroke="#ea4335" stroke-width="2.5"/>${pts.map((p, i) => i % Math.ceil(pts.length / 6) === 0 ? `<text x="${x(i)}" y="${hh + 16}" font-size="10" fill="#aaa" text-anchor="middle">${p[0]}</text>` : '').join('')}</svg>`; };
      schermata(win, `<div class="tb"><div class="t" style="padding-left:16px">Fit</div><div class="av s" style="background:${D().tema.accC};margin-right:10px">${esc(D().proprietario.breve[0])}</div></div>
<div class="body">${oggi ? `<div style="display:flex;justify-content:center;padding:14px"><svg viewBox="0 0 200 200" width="190"><circle cx="100" cy="100" r="80" stroke="#1d4a7a" stroke-width="14" fill="none"/><circle cx="100" cy="100" r="80" stroke="#4fc3f7" stroke-width="14" fill="none" stroke-dasharray="${Math.min(1, oggi.passi / 8000) * 502} 502" transform="rotate(-90 100 100)" stroke-linecap="round"/><text x="100" y="98" text-anchor="middle" font-size="34" fill="#fff">${oggi.passi.toLocaleString('it-IT')}</text><text x="100" y="124" text-anchor="middle" font-size="13" fill="#aaa">passi oggi</text></svg></div>
<div class="card" style="padding:14px 16px"><div style="font-size:15px;font-weight:600">${sym('favorite', 1).replace('class="sym f"', 'class="sym f" style="color:#ea4335;font-size:18px"')} Battito cardiaco · oggi</div><div style="font-size:13px;color:var(--tx2);margin:4px 0 8px">${esc(oggi.notaBattito || '')}</div>${grafico(oggi.battito)}</div>` : ''}
${g.map(d => `<div class="row">${sym('directions_walk')}<div class="m"><div class="a">${F.lunga(d._t)}</div><div class="b w">${d.passi.toLocaleString('it-IT')} passi${d.km ? ' · ' + d.km + ' km' : ''}${d.nota ? ' · ' + esc(d.nota) : ''}</div></div></div>`).join('')}</div>`, false);
    }
  };

  /* =============== REGISTRATORE =============== */
  APPS.registratore = {
    se: () => D().registratore.length > 0,
    apri(win, opz) {
      const rs = D().registratore.filter(x => vis(x)).sort(ordT);
      const el = schermata(win, `<div class="tb"><div class="t" style="padding-left:16px">Registratore</div><button class="ib">${sym('search')}</button></div><div class="body">${rs.map(r => `<div class="card" style="padding:12px 0" data-k="${r._k}"><div class="row" style="padding-top:0"><div class="av" style="background:#5c1f1b;color:#ffdad6">${sym('graphic_eq')}</div><div class="m"><div class="a">${esc(r.titolo)}</div><div class="b">${F.completa(r._t)} · ${r.dur}${r.luogo ? ' · ' + esc(r.luogo) : ''}</div></div></div><div class="vm-player"><button class="ib" data-v>${sym('play_arrow', 1)}</button><div class="bar"><i></i></div><span style="font-size:12px;color:var(--tx2)">${r.dur}</span></div><div style="padding:4px 18px 0;font-size:14px;color:var(--tx2);white-space:pre-wrap;line-height:1.45">${sym('subject')} Trascrizione\n${esc(r.tr)}</div></div>`).join('') || vuoto('Nessuna registrazione')}</div><div style="display:flex;justify-content:center;padding:14px 0 40px"><button style="width:76px;height:76px;border-radius:50%;background:#b3261e;display:grid;place-items:center">${sym('mic', 1)}</button></div>`, false);
      $$('[data-k]', el).forEach(c => { const r = rs.find(x => x._k === c.dataset.k), b = $('[data-v]', c), bar = $('.bar i', c); const pl = lettore(r.dur, r.audio ? 'audio/' + r.audio : null, p => bar.style.width = p * 100 + '%'); b.onclick = () => pl.toggle(b); });
      if (opz.id) { const c = el.querySelector(`[data-k="${opz.id}"]`); c && setTimeout(() => { c.scrollIntoView({ block: 'center' }); c.classList.add('hlmsg'); }, 50); }
    }
  };

  /* =============== FILE =============== */
  APPS.file = {
    se: () => D().file.length > 0,
    apri(win, opz) {
      const fs = D().file.filter(x => vis(x)).sort(ordT);
      const el = schermata(win, `<div class="searchpill" style="margin-top:10px">${sym('menu')}<span style="flex:1">Cerca su File</span></div><div class="chips"><span class="chip on">Download</span><span class="chip">Documenti</span><span class="chip">Immagini</span></div><div class="body">${fs.map(f => `<button class="row" data-f="${f._k}"><div class="att" style="border:0;padding:0;margin:0"><div class="ty" style="${f.tipo !== 'PDF' ? 'background:' + (f.tipo === 'XLSX' ? '#188038' : '#1a73e8') : ''}">${esc(f.tipo || 'PDF')}</div></div><div class="m"><div class="a">${esc(f.nome)}</div><div class="b">${esc(f.dim || '')} · ${F.breve(f._t)}${f.protetto ? ' · ' + sym('lock') : ''}</div></div></button>`).join('') || vuoto('Nessun file')}</div>`, false);
      const apri = k => { const f = fs.find(x => x._k === k); if (!f) return; const mostra = () => { if (f.foto && foto(f.foto)) return visore(win, foto(f.foto)); schermata(win, tb(esc(f.nome)) + `<div class="body" style="padding:16px;background:#e8eaed"><div style="background:#fff;color:#222;padding:26px 22px;white-space:pre-wrap;font-size:14px;line-height:1.5;box-shadow:0 2px 8px rgba(0,0,0,.2);user-select:text">${esc(f.testo || '')}</div></div>`); };
        if (f.protetto) { const ov = overlay(win, `<h3>${esc(f.nome)}</h3><p>File protetto da password.${f.suggerimento ? '<br>Suggerimento: ' + esc(f.suggerimento) : ''}</p><input maxlength="10"><div class="acts"><button data-x>Annulla</button><button data-ok>Apri</button></div>`, 'dialog'); $('[data-x]', ov).onclick = () => ov.chiudi(); $('[data-ok]', ov).onclick = () => { if ($('input', ov).value.trim() === f.protetto) { ov.chiudi(); mostra(); } else { toast('Password errata'); } }; return; }
        mostra(); };
      $$('[data-f]', el).forEach(b => b.onclick = () => apri(b.dataset.f));
      if (opz.id) apri(opz.id);
    }
  };

  /* =============== OROLOGIO, METEO, CALCOLATRICE =============== */
  APPS.orologio = {
    apri(win) {
      const al = D().sveglie || [];
      const el = schermata(win, `<div class="body" style="padding-top:20px">${al.map(a => `<div class="card" style="padding:18px 20px"><div style="display:flex;align-items:center"><div style="flex:1"><div style="font-size:52px;font-weight:300;${a.on ? '' : 'color:var(--tx3)'}">${esc(a.ora)}</div><div style="font-size:14px;color:var(--tx2)">${esc(a.nome || '')}${a.giorni ? ' · ' + esc(a.giorni) : ''}</div></div><span class="tg ${a.on ? 'on' : ''}"></span></div></div>`).join('')}</div>
<div class="btabs">${[['alarm', 'Sveglia'], ['schedule', 'Orologio'], ['hourglass', 'Timer'], ['timer', 'Cronometro'], ['bedtime', 'Riposo']].map((x, i) => `<button class="${i === 0 ? 'on' : ''}"><span class="pi">${sym(x[0], i === 0)}</span>${x[1]}</button>`).join('')}</div>`, false);
    }
  };
  APPS.meteo = {
    apri(win) {
      const M = D().meteo || { ora: 3 };
      schermata(win, `<div class="body" style="background:linear-gradient(#152238,#24365a 60%,#121012);padding-top:30px"><div class="wx"><div style="font-size:20px">Roma ${sym('location_on', 1)}</div><div class="now">${M.ora}°</div><div style="font-size:18px">Poco nuvoloso · Max 11° Min 2°</div><div style="color:var(--tx2);margin-top:4px">Percepita 0° · Umidità 81%</div></div>
<div class="card" style="background:rgba(255,255,255,.07);display:flex;justify-content:space-between;padding:16px">${['21', '22', '23', '00', '01', '02'].map((o, i) => `<div style="text-align:center;font-size:13px">${o}<div style="margin:8px 0">${sym(i < 3 ? 'partly_cloudy_night' : 'cloud')}</div>${M.ora - i}°</div>`).join('')}</div>
<div class="card" style="background:rgba(255,255,255,.07)">${[['Dom 20', 'rainy', '9°', '4°'], ['Lun 21', 'cloud', '10°', '3°'], ['Mar 22', 'sunny', '12°', '2°'], ['Mer 23', 'partly_cloudy_day', '11°', '3°'], ['Gio 24', 'ac_unit', '7°', '-1°']].map(x => `<div class="kv"><span style="color:var(--tx);width:70px">${x[0]}</span>${sym(x[1])}<span>${x[2]} / ${x[3]}</span></div>`).join('')}</div></div>`, false);
    }
  };
  APPS.calcolatrice = {
    apri(win) {
      const el = schermata(win, `<div class="calc"><div class="disp">0</div><div class="k">${['AC', '( )', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '⌫', '='].map(k => `<button class="${'÷×−+%( )'.includes(k) && k !== '' ? 'op' : k === '=' ? 'eq' : ''}">${k}</button>`).join('')}</div></div>`, false);
      let e = ''; const d = $('.disp', el);
      $$('.k button', el).forEach(b => b.onclick = () => { const k = b.textContent; if (k === 'AC') e = ''; else if (k === '⌫') e = e.slice(0, -1); else if (k === '=') { try { const r = Function('return (' + e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.').replace(/%/g, '/100') + ')')(); e = String(+r.toFixed(8)).replace('.', ','); } catch (x) { e = 'Errore'; } } else if (k === '( )') e += (e.split('(').length > e.split(')').length) ? ')' : '('; else e += k; d.textContent = e || '0'; });
    }
  };

  /* =============== IMPOSTAZIONI =============== */
  APPS.impostazioni = {
    apri(win, opz) {
      const Pp = D().proprietario;
      const voci = [['wifi', '#a8c7fa', 'Rete e Internet', 'Wi-Fi: Casa Ada 5G · Solo Wi-Fi'], ['devices_other', '#c4eed0', 'Dispositivi connessi', Pp.connessi || 'Bluetooth'], ['apps', '#ffd8e4', 'App', 'App recenti, app predefinite'], ['notifications', '#ffdcc1', 'Notifiche', 'Cronologia delle notifiche, conversazioni'], ['battery_5_bar', '#c4eed0', 'Batteria', ''], ['storage', '#d3e3fd', 'Spazio di archiviazione', '118 GB utilizzati · 10 GB liberi'], ['volume_up', '#e6dfff', 'Suoni e vibrazione', ''], ['palette', '#ffd8e4', 'Sfondo e stile', ''], ['lock', '#c4eed0', 'Sicurezza e privacy', 'Blocco schermo, Trova il mio dispositivo'], ['location_on', '#d3e3fd', 'Posizione', 'Cronologia delle posizioni attiva'], ['account_circle', '#ffdcc1', 'Account', Pp.mail], ['info', '#c4c7c5', 'Informazioni sullo smartphone', 'Pixel 8']];
      const el = schermata(win, `<div class="bigt">Impostazioni</div><div class="searchpill">${sym('search')}<span>Cerca nelle impostazioni</span></div><div class="body">
<div class="card" style="padding:4px 0"><div class="set-row"><div class="av" style="background:${D().tema.accC}">${esc(Pp.breve[0])}</div><div><div class="a">${esc(Pp.nome)}</div><div class="b">${esc(Pp.mail)}</div></div></div></div>
${voci.map((v, i) => `<button class="set-row" data-i="${i}"><div class="ic" style="background:${v[1]}">${sym(v[0])}</div><div><div class="a">${v[2]}</div>${v[3] ? `<div class="b">${esc(v[3])}</div>` : ''}</div></button>`).join('')}</div>`, false);
      const info = () => {
        let n = 0;
        const e2 = schermata(win, tb('Informazioni sullo smartphone') + `<div class="body"><div style="text-align:center;padding:16px"><div style="font-size:22px">${esc(Pp.nome)}</div><div style="color:var(--tx2)">Pixel 8</div></div>
${[['Numero di telefono', Pp.numero], ['Modello', 'Pixel 8 (GKWS6)'], ['Versione di Android', '15'], ['Indirizzo IP', '192.168.1.' + (Pp.breve === 'Romina' ? 23 : 31)], ['Tempo di attività', '74:12:09']].map(x => `<div class="set-row" style="padding:12px 22px"><div><div class="a" style="font-size:16px">${x[0]}</div><div class="b">${esc(x[1])}</div></div></div>`).join('')}
<button class="set-row" data-b style="padding:12px 22px"><div><div class="a" style="font-size:16px">Numero build</div><div class="b">AP4A.261205.002</div></div></button></div>`);
        $('[data-b]', e2).onclick = () => { n++; if (n >= 7) { n = 0; REGIA.chiedi(); } else if (n >= 3) toast(`Ti mancano ${7 - n} passaggi per diventare sviluppatore.`); };
      };
      const notif = () => schermata(win, tb('Cronologia notifiche') + `<div class="body">${SYS.notifiche().map(n => `<div class="row">${SYS.icona(n.app).replace('class="ico"', 'class="ico" style="width:36px;height:36px"')}<div class="m"><div class="a">${esc(n.titolo)}</div><div class="b w">${esc(n.testo)}</div></div><div class="r">${F.hm(n.t)}</div></div>`).join('') || vuoto('Nessuna notifica recente')}</div>`);
      $$('[data-i]', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; if (i === 11) info(); else if (i === 3) notif(); else if (i === 9 && D().mappe) SYS.apriApp('mappe', { id: 1 }); else toast('Impostazione non disponibile'); });
      if (opz.sez === 'notifiche') notif();
    }
  };

  /* =============== REGIA =============== */
  APPS.regia = {
    apri(win) {
      const s = S();
      const tg = (k, t, d) => `<div class="sw"><div>${t}<small>${d}</small></div><button class="tg ${s.opz[k] ? 'on' : ''}" data-o="${k}"></button></div>`;
      const el = schermata(win, tb('Regia', '', true) + `<div class="body regia">
<p>Telefono di <b>${esc(D().proprietario.nome)}</b>. Ora nella storia: <b>${F.data(ora())} ${F.hm(ora())}</b>.</p>
<h3>Round</h3><div class="seg">${[1, 2, 3].map(r => `<button data-r="${r}" class="${s.round === r ? 'on' : ''}">Round ${r}<br><small>${SYS.ROUND_ORA[r].slice(11)}</small></button>`).join('')}</div>
<p>Il round sblocca i contenuti del round e porta l'orologio all'ora della storia (21:15, 22:30, 23:45). Arrivano le notifiche nuove.</p>
<h3>Modalità</h3><div class="seg"><button data-m="libero" class="${s.modo === 'libero' ? 'on' : ''}">Telefono libero</button><button data-m="ricerca" class="${s.modo === 'ricerca' ? 'on' : ''}">Solo ricerca</button></div>
<p>«Solo ricerca» è la regola del documento: le app mostrano solo ciò che è stato trovato con la ricerca, max 5 risultati, <b>${s.limite}</b> ricerche per round (usate in questo round: ${SYS.ricercheUsate()}).</p>
<div class="seg" style="margin-top:6px">${[5, 10, 15, 99].map(n => `<button data-l="${n}" class="${s.limite === n ? 'on' : ''}">${n === 99 ? '∞' : n}</button>`).join('')}</div>
<h3>Opzioni</h3>${tg('oraViva', 'Orologio che scorre', "L'ora avanza in tempo reale dentro il round")}${tg('fotoPoker', 'Foto del tavolo da poker (opzione B del round 3)', 'Al round 3 compare nella Cartella protetta di Romina')}
<div class="sw"><div>PIN di blocco schermo<small>${s.opz.pin ? 'Attivo: ' + s.opz.pin : 'Nessuno: basta scorrere'}</small></div><button class="chip" data-pin>${s.opz.pin ? 'Togli' : 'Imposta'}</button></div>
<h3>Azioni</h3><button class="btn" data-a="rivela">Rivela tutto (modalità ricerca)</button><button class="btn" data-a="azzera">Azzera ricerche del round</button><button class="btn" data-a="notifiche">Rigenera notifiche</button><button class="btn" data-a="blocca">Blocca lo schermo e consegna</button><button class="btn" data-a="tv">Apri lucchetto della lettera 12 (TV)</button><button class="btn" data-a="riserva">Apri la riserva stampabile</button><button class="btn d" data-a="cambia">Cambia telefono / reset completo</button>
<p style="margin-top:20px">Regia: tieni premuto l'orologio in alto 3 secondi, oppure Impostazioni › Informazioni › tocca 7 volte «Numero build». PIN 2512.</p></div>`);
      const rifai = () => { win.schermate.pop().remove(); APPS.regia.apri(win); };
      $$('[data-r]', el).forEach(b => b.onclick = () => { SYS.impostaRound(+b.dataset.r); toast('Round ' + b.dataset.r); rifai(); });
      $$('[data-m]', el).forEach(b => b.onclick = () => { s.modo = b.dataset.m; SYS.save(); rifai(); SYS.aggiornaHome(); });
      $$('[data-l]', el).forEach(b => b.onclick = () => { s.limite = +b.dataset.l; SYS.save(); rifai(); });
      $$('[data-o]', el).forEach(b => b.onclick = () => { s.opz[b.dataset.o] = !s.opz[b.dataset.o]; if (b.dataset.o === 'oraViva') s.inizio[s.round] = Date.now(); SYS.save(); rifai(); });
      $('[data-pin]', el).onclick = () => { if (s.opz.pin) { s.opz.pin = ''; SYS.save(); rifai(); return; } const ov = overlay(win, `<h3>PIN di blocco</h3><p>4 cifre. Per sbloccare i giocatori dovranno conoscerlo.</p><input inputmode="numeric" maxlength="6"><div class="acts"><button data-x>Annulla</button><button data-ok>Salva</button></div>`, 'dialog'); $('[data-x]', ov).onclick = () => ov.chiudi(); $('[data-ok]', ov).onclick = () => { s.opz.pin = $('input', ov).value.replace(/\D/g, ''); SYS.save(); ov.chiudi(); rifai(); }; };
      $$('[data-a]', el).forEach(b => b.onclick = () => {
        const a = b.dataset.a;
        if (a === 'rivela') { s.modo = 'libero'; SYS.save(); toast('Telefono libero'); rifai(); }
        if (a === 'azzera') { s.ricerche[s.round] = 0; SYS.save(); toast('Ricerche azzerate'); rifai(); }
        if (a === 'notifiche') { s.ultimoTick = (D().proprietario.morte ? P(D().proprietario.morte) : P(SYS.ROUND_ORA[1])).getTime(); s.viste.not = []; SYS.save(); location.reload(); }
        if (a === 'blocca') { s.sbloccato = false; SYS.save(); SYS.blocca(); }
        if (a === 'tv') location.href = 'tv.html';
        if (a === 'riserva') location.href = 'riserva.html?tel=' + s.tel;
        if (a === 'cambia') { const ov = overlay(win, `<h3>Reset completo</h3><p>Si cancellano round, ricerche e notifiche lette, e si torna alla scelta del telefono.</p><div class="acts"><button data-x>Annulla</button><button data-ok>Reset</button></div>`, 'dialog'); $('[data-x]', ov).onclick = () => ov.chiudi(); $('[data-ok]', ov).onclick = () => SYS.reset(); }
      });
    }
  };
})();
