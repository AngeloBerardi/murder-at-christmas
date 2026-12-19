"use strict";
let PERSONE = [];
const BUSTE = {};
const BASE = location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, '');
const sost = o => JSON.parse(JSON.stringify(o).split('{{URL}}').join(BASE));
async function leggiJson(url) { const r = await fetch(url); if (!r.ok) throw new Error(url); return r.json(); }
async function buste(id) {
  if (!BUSTE[id]) {
    let d = null;   // la scheda tradotta, se c'è (quelle di regia restano in italiano)
    if (LINGUA !== 'it') { try { d = await leggiJson('dati/' + LINGUA + '/' + id + '.json'); } catch (e) {} }
    BUSTE[id] = d || await leggiJson('dati/' + id + '.json');
  }
  return BUSTE[id];
}
async function caricaVolti(kv) {
  const v = await leggiJson('dati/volti.json');
  const chiave = await crypto.subtle.importKey('raw', b64(kv), 'AES-GCM', false, ['decrypt']);
  const foto = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(v.i) }, chiave, b64(v.c))));
  PERSONE.forEach(p => { if (foto[p.id]) p.foto = foto[p.id]; });
  if ($('#elenco').children.length) elenco();
}
async function sbloccaVolti(password) {
  let v; try { v = await leggiJson('dati/volti.json'); } catch (e) { throw new Error('rete'); }
  let o; try { o = await apri(v.p, norm(password)); } catch (e) { throw new Error('password'); }
  memoria.set('kv', o.kv);
  await caricaVolti(o.kv);
}
document.addEventListener('submit', async ev => {
  const f = ev.target.closest && ev.target.closest('.volti-form'); if (!f) return;
  ev.preventDefault();
  const err = f.querySelector('.errore'), btn = f.querySelector('button'), campo = f.querySelector('input');
  if (!norm(campo.value)) { err.textContent = T('Scrivi la password.'); return; }
  btn.disabled = true; err.textContent = ''; btn.textContent = T('Controllo…');
  try { await sbloccaVolti(campo.value); campo.value = ''; }
  catch (e) { err.textContent = e.message === 'rete' ? T('Non riesco a collegarmi: controlla la connessione e riprova.') : T('Password sbagliata: controlla di averla copiata tutta.'); }
  btn.disabled = false; btn.textContent = T('Mostra i volti');
});
const GIRI = 150000;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chi = id => PERSONE.find(p => p.id === id);
const FAM = { M: 'Montecchi', C: 'Capuleti' };
const memoria = {
  get(k) { try { return localStorage.getItem('mac.' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('mac.' + k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem('mac.' + k); } catch (e) {} }
};

/* ---------- lingua: italiano (testo di partenza), inglese, spagnolo ---------- */
const LINGUE = ['it', 'en', 'es'];
const ARRIVO = location.hash;
let LINGUA = 'it', PACCO = null, DIZ = {};
const T = (s, ...a) => (DIZ[s] || s).replace(/\{(\d)\}/g, (_, i) => a[i]);
(function () {
  const u = new URL(location.href), q = u.searchParams.get('lang');
  if (LINGUE.includes(q)) {
    LINGUA = q; memoria.set('lingua', q);
    if (memoria.get('lingua') === q) { u.searchParams.delete('lang'); try { history.replaceState(null, '', u.href); } catch (e) {} }
  } else if (LINGUE.includes(memoria.get('lingua'))) LINGUA = memoria.get('lingua');
})();
function traduciPagina() {
  const nodi = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodi.push(w.currentNode);
  nodi.forEach(n => {
    if (n.parentElement.closest('svg, script')) return;
    const t = DIZ[n.nodeValue.replace(/\s+/g, ' ').trim()];
    if (t) n.nodeValue = n.nodeValue.match(/^\s*/)[0] + t + n.nodeValue.match(/\s*$/)[0];
  });
  $$('[placeholder], [aria-label], [alt]').forEach(el => ['placeholder', 'aria-label', 'alt'].forEach(a => { const v = el.getAttribute(a); if (v && DIZ[v]) el.setAttribute(a, DIZ[v]); }));
  $('.biglietto').insertAdjacentHTML('afterend', `<details class="trad-biglietto"><summary>${esc(PACCO.biglietto_titolo)}</summary><p>${esc(PACCO.biglietto)}</p></details>`);
  $('#v-home .azioni').insertAdjacentHTML('beforebegin', `<p class="nota-lingua">${esc(PACCO.nota)}</p>`);
  document.documentElement.lang = LINGUA;
  document.title = PACCO.titolo;
}
async function caricaLingua() {
  if (LINGUA !== 'it') {
    try { PACCO = await leggiJson('lingue/' + LINGUA + '.json'); DIZ = PACCO.testi; traduciPagina(); }
    catch (e) { LINGUA = 'it'; PACCO = null; DIZ = {}; }
  }
  document.documentElement.classList.remove('traduco');
  $$('.lingue [data-lingua]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lingua === LINGUA));
}
// Se il telefono non è in italiano e nessuno ha ancora scelto, si propone la lingua senza imporla.
function suggerisciLingua() {
  if (memoria.get('lingua')) return;
  const tel = String((navigator.languages || [])[0] || navigator.language || 'it').slice(0, 2).toLowerCase();
  if (tel === 'it') return;
  const l = tel === 'es' ? 'es' : 'en', box = $('#suggerisci');
  box.innerHTML = `<button type="button" data-lingua="${l}" lang="${l}">${l === 'es' ? 'Léelo en español' : 'Read it in English'}</button><button type="button" data-chiudi lang="${l}" aria-label="${l === 'es' ? 'Seguir en italiano' : 'Keep Italian'}">×</button>`;
  box.hidden = false;
}
function cambiaLingua(l) {
  if (l === LINGUA) { memoria.set('lingua', l); $('#suggerisci').hidden = true; return; }
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  // chi è arrivato con il link dell'invito non deve perdere il codice cambiando lingua
  if (u.hash && ARRIVO.startsWith(u.hash + '-') && !memoria.get('codice.' + u.hash.slice(1))) u.hash = ARRIVO;
  location.replace(u.href);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lingua]');
  if (b) { cambiaLingua(b.dataset.lingua); return; }
  if (e.target.closest('[data-chiudi]')) { memoria.set('lingua', 'it'); $('#suggerisci').hidden = true; }
});

const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function apri(pacco, frase) {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(frase), 'PBKDF2', false, ['deriveKey']);
  const chiave = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(pacco.s), iterations: GIRI, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const chiaro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(pacco.i) }, chiave, b64(pacco.c));
  return JSON.parse(new TextDecoder().decode(chiaro));
}

async function copia(testo, bottone) {
  const prima = bottone.textContent;
  try { await navigator.clipboard.writeText(testo); bottone.textContent = T('Copiato ✓'); }
  catch (e) {
    const t = document.createElement('textarea'); t.value = testo; t.rows = 6; t.readOnly = true;
    bottone.insertAdjacentElement('afterend', t); t.select(); bottone.textContent = T('Selezionato: copia a mano');
  }
  setTimeout(() => bottone.textContent = prima, 2500);
}

const sigillo = (p, extra = '') => p.foto ? `<img class="sigillo ${p.fam} ${extra}" src="${p.foto}" alt="">` : `<span class="sigillo ${p.fam} ${extra}" aria-hidden="true">${esc(p.nome[0])}</span>`;
const testo = a => a.map(x => `<p>${esc(x)}</p>`).join('');
const racconto = a => a.map(x => x.startsWith('## ') ? `<h4 class="capo">${esc(x.slice(3))}</h4>` : `<p>${esc(x)}</p>`).join('');
const lista = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

/* ---------- elenco ---------- */
const EREDI = ['angelo', 'giordano', 'silvia', 'benjamin', 'romina', 'ilaria', 'chiara', 'danilo'];
const CAPI = ['anna', 'daniela'];
const CASATI = { M: 'La famiglia di Marco.', C: 'La famiglia dell\'enoteca.' };
function elenco() {
  document.querySelectorAll('.volti-form').forEach(f => { f.hidden = PERSONE.some(p => p.foto); });
  const riga = p => `<a class="voce" href="#${p.id}">${sigillo(p)}<div><strong>${esc(p.nome)} ${esc(p.cognome)}</strong><span>${esc(p.legame)}</span></div></a>`;
  $('#elenco').innerHTML = ['M', 'C'].map(f => {
    const suoi = PERSONE.filter(p => p.fam === f);
    const gruppi = [[T('Chi tiene le fila'), suoi.filter(p => CAPI.includes(p.id))],
      [T('Gli eredi'), suoi.filter(p => EREDI.includes(p.id))],
      [T('Intorno a loro'), suoi.filter(p => !CAPI.includes(p.id) && !EREDI.includes(p.id))]];
    return `<div class="famiglia ${f}"><h3>${FAM[f]}</h3><span>${T('indagano sui {0}', FAM[f === 'M' ? 'C' : 'M'])}</span></div><p class="casato">${T(CASATI[f])}</p>` +
      gruppi.map(([t, v]) => `<h4 class="gruppo">${t}</h4>${v.map(riga).join('')}`).join('');
  }).join('');
}

/* ---------- lettere ---------- */
const LETTERE = [
  [1, "5 settembre", "Capuleti", "Cari Capuleti,\n\nnon mi presento. Non ancora. Vi basti sapere che conosco la vostra casa meglio di chi ci abita, e che quest'anno ho deciso di fare dei regali.\n\nIl primo è per voi, e non ha fiocco: chiedete a Juan Herrera perché tiene ancora le chiavi di una casa che non è più sua. Chiedetegli perché, la sera, aspetta sotto un portone che non lo vuole.\n\nNon chiamatelo amore. È un'ombra: sta ferma sulla soglia, dove la luce non arriva, e aspetta.\n\nNatale è lontano. Io ho tempo."],
  [2, "16 settembre", "Montecchi", "Cari Montecchi,\n\nIn farmacia il campanello della porta suona per tutti allo stesso modo: uno entra, uno esce. Ma nel retro c'è un'altra porta, e quella non ha campanello.\n\nDanilo Capuleti vende da sotto il banco proprio ciò per cui, davanti a tutti, chiede la ricetta. Il camice è bianco. Il banco, meno.\n\nPensateci la prossima volta che vi dirà «senza ricetta non posso». A voi non può. Ad altri, evidentemente, sì: chiedetevi chi sono, e che uso ne fanno."],
  [3, "27 settembre", "Capuleti", "Cari Capuleti,\n\nA Natale, in famiglia, si gioca a tombola: due euro la cartella e un mandarino di consolazione per chi perde. Giordano Montecchi gioca un'altra partita, e a un altro prezzo.\n\nHa perso a carte sessantamila euro. Non li ha. Non li ha mai avuti.\n\nChi deve una cifra così non ha più amici: ha creditori che gli sorridono. Quest'anno, a Natale, guardate bene chi gli sorride."],
  [4, "6 ottobre", "entrambe le famiglie", "A Montecchi e Capuleti,\n\nStavolta scrivo a tutti e due, perché una cosa scritta in due case non si ritira più.\n\nFortunato Montecchi e Valeria Vitale hanno una stanza che non è di nessuno dei due. Ci entrano con la chiave giusta e ne escono con la faccia sbagliata.\n\nA dicembre il vischio si appende sopra le porte, e chi ci passa sotto deve baciarsi. Qualcuno non ha aspettato dicembre.\n\nSarà un piacere vedere chi, a tavola, fingerà di non sapere."],
  [5, "17 ottobre", "Capuleti", "Cari Capuleti,\n\nNel presepe le casette stanno in piedi con un po' di sughero, un po' di muschio e molta buona volontà. La casa di Silvia Montecchi sta in piedi con meno.\n\nSta per perderla, e a dicembre ci si vergogna di più.\n\nChiedete a Silvia perché ha tanta fretta di vendere. Poi guardatele le mani mentre risponde: parlano meglio della bocca."],
  [6, "28 ottobre", "Montecchi", "Cari Montecchi,\n\nUna candela serve a vedere. Questa vi serve a vedere i conti, che alla luce sono meno belli.\n\nL'Enoteca Capuleti era fallita prima di bruciare. I debiti c'erano già; il fuoco è arrivato dopo, puntuale come un regalo atteso, e ha risolto molti problemi insieme.\n\nI Capuleti vi hanno apparecchiato una bella tavola di sfortuna. Prima di sedervi a commuovervi, chiedetevi a chi convenisse."],
  [7, "7 novembre", "Montecchi", "Cari Montecchi,\n\nLa cassetta della colletta di Natale ha un pregio: non protesta. Contate quello che c'è dentro, poi chiedete a Maria Capuleti quanto manca.\n\nLei lo saprà al centesimo. In parrocchia la chiamano la santa. Le sante, si sa, non rubano: si servono, e poi pregano per essere perdonate.\n\nA Natale si fanno tanti regali ai poveri. Qualcuno, quest'anno, ha pensato di cominciare da sé."],
  [8, "18 novembre", "Capuleti", "Cari Capuleti,\n\nUna mano di vernice fresca è come la carta da regalo: ammorbidisce gli spigoli, nasconde le ammaccature e fa sembrare nuovo ciò che è stato rotto.\n\nBenjamin Montecchi ripara in nero anche auto che non dovrebbe riparare. Niente fattura, niente domande. È bravissimo a non farne.\n\nQuali auto? Non ve lo dico. Per ora."],
  [9, "28 novembre", "Montecchi", "Cari Montecchi,\n\nChiara Capuleti scrive lettere d'amore. Le scrive ad Angelo, e Angelo le conserva tutte: non una buttata, non una restituita.\n\nSi tengono così i regali che non si ha il coraggio di aprire e nemmeno quello di rifiutare.\n\nUn amore non ricambiato è un albero di Natale acceso in una casa vuota: tutti lo ammirano da fuori e nessuno chiede chi l'abbia addobbato.\n\nChiedetevi quanto sia comodo, per un uomo, essere amato senza dover rispondere."]
];
const SEGUITO = [
  'Romina lo aveva lasciato in estate. Da allora i Capuleti sanno che lui continuava a seguirla.',
  'Da quel giorno il farmacista è sotto indagine.',
  'È così che i Capuleti hanno saputo dei debiti del cugino in moto, e della cifra.',
  'Arrivò a tutte e due le famiglie. Diana mise il marito alla porta e a Valeria saltò il matrimonio.',
  'Per i debiti Silvia rischia davvero di perdere la casa in cui abita.',
  'È la lettera che ha riaperto il discorso sull\'incendio.',
  'Da allora Maria va ripetendo a chiunque che il Corvo è Angelo.',
  'Di quali auto si tratti, per ora nessuno lo sa.',
  'Le lettere che Chiara aveva scritto ad Angelo, senza essere ricambiata, passarono di mano in mano.'
];
/*LETTERE-JS*/
const LETT_META = [["Prima", "house-keys"], ["Seconda", "medicines"], ["Terza", "poker-hand"], ["Quarta", "vischio"], ["Quinta", "house"], ["Sesta", "candles"], ["Settima", "coins"], ["Ottava", "paint-bucket"], ["Nona", "love-letter"]];
const ANGOLI = [-9, 7, -4, 11, -6, 5, -12, 8, -3];
function lettere() {
  $('#fascicolo').innerHTML = LETTERE.map(([n, q, a, t]) => {
    const L = PACCO && PACCO.lettere[n - 1], [ordIt, ic] = LETT_META[n - 1], k = (n - 1) / 12, ord = L ? L.ordine : ordIt;
    const carta = `rgb(${Math.round(241 - 20 * k)},${Math.round(229 - 26 * k)},${Math.round(203 - 38 * k)})`;
    const stile = `--carta:${carta};--fa:${ANGOLI[n - 1]}deg;--r:${n % 2 ? -.5 : .45}deg;--m1x:${14 + (n * 17) % 26}%;--m1y:${14 + (n * 29) % 30}%;--m2x:${60 + (n * 13) % 32}%;--m2y:${58 + (n * 23) % 30}%`;
    const a2 = PACCO ? PACCO.destinatari[a] : a.startsWith('entrambe') ? 'A ' + a : 'Alla famiglia ' + a;
    return `<article class="perg lettera" style="${stile}"><svg class="ic filigrana" viewBox="0 0 512 512" aria-hidden="true"><use href="#i-${ic}"/></svg>`
      + `<div class="intesta"><svg class="ic" viewBox="0 0 512 512" aria-hidden="true"><use href="#i-${ic}"/></svg><h4 class="ord">${ord}</h4></div>`
      + `<div class="meta"><span>N. ${n} · ${esc(L ? L.quando : q)}</span><span>${esc(a2)}</span></div>`
      + (L ? L.testo : t).split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')
      + `<div class="firma"><svg class="ic" viewBox="0 0 512 512" aria-hidden="true"><use href="#i-raven"/></svg><span>${esc(PACCO ? PACCO.firma : 'IL CORVO')}</span></div></article>`
      + `<p class="seguito">${esc(L ? L.seguito : SEGUITO[n - 1])}</p>`;
  }).join('');
}
/*FINE-LETTERE-JS*/

/* ---------- taccuino ---------- */
const VOCI = ['Movente', 'Mezzo', 'Occasione', 'Sapeva'];
function leggiTac() { try { return JSON.parse(memoria.get('tac')) || {}; } catch (e) { return {}; } }
const tac = leggiTac();
function salvaTac() { memoria.set('tac', JSON.stringify(tac)); }
const sospettabili = () => PERSONE;
function taccuino() {
  $('#teoria').value = tac.teoria || '';
  $('#sospetti').innerHTML = sospettabili().map(p => { const s = tac[p.id] || {}; return `
    <div class="sosp" data-id="${p.id}"><header><b>${esc(p.nome)}${p.nome === 'Valeria' ? ' ' + esc(p.cognome) : ''}</b><small>${FAM[p.fam]}</small></header>
    <div class="toggle">${VOCI.map(v => `<button type="button" data-v="${v}" aria-pressed="${!!(s.v && s.v[v])}">${T(v)}</button>`).join('')}</div>
    <textarea rows="1" placeholder="${T('Appunti')}" aria-label="${T('Appunti su {0}', esc(p.nome))}">${esc(s.n || '')}</textarea></div>`; }).join('');
}
$('#sospetti').addEventListener('click', e => {
  const b = e.target.closest('button[data-v]'); if (!b) return;
  const id = b.closest('.sosp').dataset.id; const s = tac[id] || (tac[id] = {}); s.v = s.v || {};
  s.v[b.dataset.v] = !s.v[b.dataset.v]; b.setAttribute('aria-pressed', !!s.v[b.dataset.v]); salvaTac();
});
$('#sospetti').addEventListener('input', e => { const id = e.target.closest('.sosp').dataset.id; (tac[id] || (tac[id] = {})).n = e.target.value; salvaTac(); });
$('#teoria').addEventListener('input', e => { tac.teoria = e.target.value; salvaTac(); });
$('#copia-tac').addEventListener('click', e => {
  const righe = sospettabili().map(p => { const s = tac[p.id]; if (!s) return ''; const v = VOCI.filter(x => s.v && s.v[x]); if (!v.length && !s.n) return ''; return `• ${p.nome}${p.nome === 'Valeria' ? ' ' + p.cognome : ''}: ${v.map(x => T(x)).join(', ')}${s.n ? ' — ' + s.n : ''}`; }).filter(Boolean);
  copia(T('I miei sospetti') + '\n' + (tac.teoria ? tac.teoria + '\n' : '') + righe.join('\n'), e.target);
});
let confermaSvuota = 0;
$('#svuota-tac').addEventListener('click', e => {
  if (!confermaSvuota) { e.target.textContent = T('Sicuro? Tocca ancora'); confermaSvuota = setTimeout(() => { confermaSvuota = 0; e.target.textContent = T('Svuota'); }, 3000); return; }
  clearTimeout(confermaSvuota); confermaSvuota = 0; e.target.textContent = T('Svuota');
  Object.keys(tac).forEach(k => delete tac[k]); salvaTac(); taccuino();
});

/* ---------- scheda ---------- */
let codiceRegia = {};   // codici passati dalla scheda di regia, solo in memoria
let daLink = {};        // codice arrivato dentro il link dell'invito
let giro = 0;           // evita che una decifratura lenta scriva sulla pagina sbagliata

function pagina(p) {
  const mio = ++giro;
  const el = $('#v-persona');
  const nome = p.nome + ' ' + p.cognome;
  el.innerHTML = `<a class="indietro" href="#famiglie">${T('← Tutti i personaggi')}</a>
    <div class="testa">${sigillo(p, 'grande')}<h2>${esc(nome)}</h2><div class="ruolo">${esc(p.ruolo)}</div>
    <span class="chip ${p.fam}">${FAM[p.fam]} · ${T('indaga sui {0}', FAM[p.fam === 'M' ? 'C' : 'M'])}</span><div class="motto">«${esc(p.motto)}»</div></div>
    <div class="card"><h3 style="margin-top:0">${T('Quello che sanno tutti')}</h3>${p.pubblico.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    <div id="privata">
      <form class="serratura" autocomplete="off">
        <div class="cera"></div><h3 style="margin:0 0 4px">${T('La scheda segreta di {0}', esc(p.nome))}</h3>
        <p>${T('Sei tu? Scrivi il tuo codice personale.')}</p>
        <input name="codice" aria-label="${T('Codice personale')}" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="${T('CODICE')}">
        <button class="btn" type="submit">${T('Apri la mia scheda')}</button>
        <div class="errore" role="alert"></div>
      </form>
    </div>`;
  const form = $('form', el);
  const prova = async (codice, silenzioso) => {
    const err = $('.errore', form), btn = $('button', form);
    if (!window.crypto || !crypto.subtle) { err.textContent = T('Questo browser non riesce ad aprire la scheda: prova con Chrome o Safari aggiornati.'); return; }
    btn.disabled = true; btn.textContent = T('Rompo il sigillo…');
    try {
      let pacchi;
      try { pacchi = await buste(p.id); }
      catch (e) { if (mio === giro) { err.textContent = silenzioso ? '' : T('Non riesco a scaricare la scheda: controlla la connessione e riprova.'); btn.disabled = false; btn.textContent = T('Apri la mia scheda'); } return; }
      const s = sost(await apri(pacchi.s, norm(codice)));
      if (mio !== giro) return;
      if (s.kv) {
        memoria.set('kv', s.kv);
        try { await caricaVolti(s.kv); const h = $('#v-persona .testa .sigillo'); if (h) h.outerHTML = sigillo(p, 'grande'); } catch (e) {}
        if (mio !== giro) return;
      }
      if (!codiceRegia[p.id]) { memoria.set('codice.' + p.id, norm(codice)); memoria.set('io', p.id); }
      s.regia ? schedaRegia(p, s, norm(codice)) : scheda(p, s, norm(codice), mio);
    } catch (e) {
      if (mio !== giro) return;
      if (silenzioso) memoria.del('codice.' + p.id); else err.textContent = T('Il sigillo non si rompe: codice sbagliato.');
      btn.disabled = false; btn.textContent = T('Apri la mia scheda');
    }
  };
  form.addEventListener('submit', e => { e.preventDefault(); const v = form.codice.value; if (norm(v)) prova(v); });
  const link = daLink[p.id]; delete daLink[p.id];
  const salvato = codiceRegia[p.id] || link || memoria.get('codice.' + p.id);
  if (salvato) prova(salvato, !link);
}

function vaiA(el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
function indice(voci) { return `<div class="indice">${voci.map(([id, t]) => `<button type="button" data-vai="${id}">${t}</button>`).join('')}</div>`; }
function carteHtml(c) {
  const una = (tipo, a) => `<div class="carte">${a.map(([n, d]) => `<div class="carta"><i>${tipo}</i><b>${esc(n)}</b><span>«${esc(d)}»</span></div>`).join('')}</div>`;
  return una(T('Mezzo'), c.mezzo) + una(T('Traccia'), c.traccia);
}
function chiudiScheda(p) { return `<div class="azioni"><button class="btn alt piccolo" type="button" data-esci="${p.id}">${T('Chiudi e dimentica il codice su questo telefono')}</button></div>`; }

const NOMI_BUSTE = [
  ['sera', 'La busta del gioco', 'Si apre il giorno prima, con la parola della regia'],
  ['r1', 'Busta del primo round', 'Dopo la prima lettera sotto l\'albero'],
  ['r2', 'Busta del secondo round', 'Dopo la seconda lettera'],
  ['r3', 'Busta delle sette', 'Dopo la dodicesima lettera'],
  ['fine', 'L\'ultima busta: la verità', 'Solo a gioco finito']
];

function scheda(p, s, codice, mio) {
  const el = $('#privata');
  el.innerHTML = indice([['p-breve', 'In breve'], ['p-sei', 'Chi sei'], ['p-segreto', 'Segreto'], ['p-sai', 'Cosa sai'], ['p-persone', 'Persone'], ['p-recita', 'Recitare'], ['p-vesti', 'Vestirsi'], ['p-domande', 'Interrogatorio'], ['p-carte', 'Carte'], ['p-buste', 'Buste']].map(([id, t]) => [id, T(t)])) + `
    <div class="card parte segreto" id="p-breve"><h3 style="margin-top:0">${T('In poche parole')}</h3><div class="velo"><dl class="breve">${s.breve.map(([q, t]) => `<dt>${esc(q)}</dt><dd>${esc(t)}</dd>`).join('')}</dl></div><button type="button" class="scopri"><span>${T('Sono solo: mostra')}</span></button></div>
    <div class="card parte" id="p-sei"><h3 style="margin-top:0">${T('Chi sei')}</h3>${s.sei.map(x => `<p>${esc(x)}</p>`).join('')}</div>
    <div class="card parte segreto" id="p-segreto"><h3 style="margin-top:0">${T('Il tuo segreto')}</h3><div class="velo">${s.segreto.map(x => `<p>${esc(x)}</p>`).join('')}</div><button type="button" class="scopri"><span>${T('Sono solo: mostra il segreto')}</span></button></div>
    <div class="card parte" id="p-sai"><h3 style="margin-top:0">${T('Che cosa sai')}</h3>${testo(s.sai)}<h3>${T('Che cosa non sai')}</h3>${testo(s.nonsai)}<h3>${T('Che cosa vuoi oggi')}</h3>${testo(s.vuoi)}</div>
    <div class="card parte" id="p-persone"><h3 style="margin-top:0">${T('Le persone che contano per te')}</h3>${s.persone.map(([id, t]) => { const q = chi(id); return `<div class="persona">${sigillo(q)}<div><b>${esc(q.nome)} ${esc(q.cognome)}</b>${esc(t)}</div></div>`; }).join('')}</div>
    <div class="card parte" id="p-recita"><h3 style="margin-top:0">${T('Come recitarlo')}</h3>${testo(s.recita)}<h3>${T('Frasi da usare')}</h3><ul class="frasi">${s.frasi.map(x => `<li>«${esc(x)}»</li>`).join('')}</ul></div>
    <div class="card parte" id="p-vesti"><h3 style="margin-top:0">${T('Cosa indossare e portare')}</h3>${lista(s.indossa)}</div>
    <div class="card parte" id="p-domande"><h3 style="margin-top:0">${T('Se ti chiedono…')}</h3>${s.domande.map(([q, a]) => `<div class="qa"><b>${esc(q)}</b>${esc(a)}</div>`).join('')}</div>
    <div class="card parte" id="p-carte"><h3 style="margin-top:0">${T('Le tue quattro carte')}</h3><p>${T("Le terrai scoperte davanti a te, e chiunque potrà leggerle e chiedertene conto. Se in un telefono o nel video compare qualcosa che somiglia a una carta, guarda chi ce l'ha davanti. Sotto ogni carta trovi come spiegarla.")}</p>${carteHtml(s.carte)}</div>
    <div class="parte" id="p-buste"><h2 style="margin-top:22px">${T('Le buste sigillate')}</h2><p>${T('Si aprono una alla volta, con la parola che dirà la regia.')}</p>
    ${NOMI_BUSTE.map(([k, t, q]) => `<div class="busta" data-busta="${k}"><div class="cera"></div><h3>${T(t)}</h3><div class="quando">${T(q)}</div>
      <form autocomplete="off"><input name="parola" aria-label="${T('Parola della regia per: {0}', T(t))}" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="${T('PAROLA')}"><button class="btn piccolo" type="submit">${T('Rompi il sigillo')}</button><div class="errore" role="alert"></div></form></div>`).join('')}</div>
    ${chiudiScheda(p)}`;
  $('#copri').classList.add('on');
  $$('.scopri', el).forEach(b => b.addEventListener('click', () => b.closest('.segreto').classList.add('aperto')));
  $$('.busta', el).forEach(div => {
    const k = div.dataset.busta, form = $('form', div);
    const prova = async (parola, silenzioso) => {
      const err = $('.errore', form), btn = $('button', form); btn.disabled = true;
      try {
        const b = await apri((await buste(p.id))[k], codice + '|' + norm(parola));
        if (mio !== giro) return;
        memoria.set('parola.' + p.id + '.' + k, norm(parola));
        form.remove(); $('.cera', div).remove();
        div.insertAdjacentHTML('beforeend', `<div class="dentro">${contenutoBusta(k, b)}</div>`);
      } catch (e) {
        btn.disabled = false;
        if (!silenzioso) err.textContent = T('Non è la parola giusta. Aspetta la regia.');
      }
    };
    form.addEventListener('submit', e => { e.preventDefault(); const v = form.parola.value; if (norm(v)) prova(v); });
    const salvata = memoria.get('parola.' + p.id + '.' + k);
    if (salvata && !codiceRegia[p.id]) prova(salvata, true);
  });
}

function contenutoBusta(k, b) {
  const comune = `<div class="comune">${b.comune.map(x => `<p>${esc(x)}</p>`).join('')}</div>`;
  if (k === 'fine') return comune + `${racconto(b.verita)}<h3>${T('La tua fine')}</h3><p><em>${esc(b.epilogo)}</em></p>
    <details><summary>${T('Il pomeriggio, minuto per minuto')}</summary>${b.cronologia.map(([q, t]) => `<p><b>${esc(q)}</b> · ${esc(t)}</p>`).join('')}</details>
    <details><summary>${T('Chi nascondeva che cosa')}</summary>${b.segreti.map(([n, t]) => `<p><b>${esc(n)}</b>: ${esc(t)}</p>`).join('')}</details>`;
  const teste = b.teste && b.teste.length ? `<div class="teste"><h3>${esc(b.teste[0])}</h3><p>${esc(b.teste[1])}</p><small>${esc(b.teste[2])}</small></div>` : '';
  if (k !== 'sera') return comune + teste + `<h3 style="margin-top:0">${T('Per te')}</h3>${testo(b.punti)}`;
  return comune + `<h3 style="margin-top:0">${T('Il tuo pomeriggio')}</h3><ul class="orari">${b.passi.map(([q, t]) => `<li${/^(LA VERITÀ|TODAY'S TRUTH|LA VERDAD)/.test(t) ? ' class="verita"' : ''}><b>${esc(q)}</b>${esc(t)}</li>`).join('')}</ul>
    ${b.messaggi.length ? `<details><summary>${T('Ripassa quello che hai scritto ({0} messaggi)', b.messaggi.length)}</summary><p>${T('Oggi qualcuno potrebbe chiederti conto di ogni parola.')}</p>${b.messaggi.map(([d, dove, testo, mio, originale]) => `<div class="msg${mio ? ' mio' : ''}"><small>${esc(d)} · ${esc(dove)}</small>${esc(testo)}${originale ? `<em class="orig" lang="it">${esc(originale)}</em>` : ''}</div>`).join('')}</details>` : ''}`;
}

/* ---------- scheda di regia ---------- */
function schedaRegia(p, s, codice) {
  const R = s.regia, el = $('#privata');
  const tabella = (testa, righe) => `<div class="scorri"><table><tr>${testa.map(t => `<th>${t}</th>`).join('')}</tr>${righe.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  let fatte = {}; try { fatte = JSON.parse(memoria.get('lista')) || {}; } catch (e) {}
  el.innerHTML = indice([['g-console', 'Console'], ['g-tu', 'Il tuo copione'], ['g-parole', 'Parole e PIN'], ['g-inviti', 'Inviti'], ['g-oggetti', 'Oggetti'], ['g-video', 'Video'], ['g-verita', 'La verità'], ['g-carte', 'Carte']]) + `
    <div class="card parte console" id="g-console"></div>
    <div class="card parte" id="g-tu"><h3 style="margin-top:0">Chi sei oggi</h3>${s.sei.map(x => `<p>${esc(x)}</p>`).join('')}
      <h3>Da vivo</h3><ul class="orari">${s.copione.map(([q, t]) => `<li><b>${esc(q)}</b>${esc(t)}</li>`).join('')}</ul>
      <h3>Da spirito e da regia</h3><ul class="orari">${s.spirito.map(([q, t]) => `<li><b>${esc(q)}</b>${esc(t)}</li>`).join('')}</ul>
      <p>Tre regole per i morti: mai nomi, nemmeno a gesti. Una parola sussurrata vale una ricerca, senza spiegazioni. Se una famiglia è molto indietro, al round 3 puoi sussurrarle una seconda parola.</p></div>
    <div class="card parte" id="g-parole"><h3 style="margin-top:0">Le parole delle buste</h3>${tabella(['Quando', 'Parola da annunciare'], R.parole)}<h3>PIN e lucchetti</h3>${tabella(['Cosa', 'Codice'], R.pin)}
      <h3>L'app e la TV</h3>${R.link.map(([t, u]) => `<p><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a><br><small style="word-break:break-all;color:var(--muted)">${esc(u)}</small></p>`).join('')}${lista(R.app)}</div>
    <div class="card parte" id="g-inviti"><h3 style="margin-top:0">Inviti da mandare</h3><p>Un messaggio privato per ciascuno: il link apre da solo la sua scheda. Incollalo su WhatsApp.</p>
      <div class="codice-riga"><span><b>La vigilia</b><br><small>un messaggio al gruppo</small></span><span><button type="button" class="btn alt piccolo" data-vigilia>Copia messaggio</button></span></div>
      ${R.inviti.map((v, i) => `<div class="codice-riga"><span><b>${esc(v.nome)}</b><br><code>${esc(v.codice)}</code></span><span><button type="button" class="btn piccolo" data-invito="${i}">Copia messaggio</button> <a class="btn alt piccolo" href="#${v.id}" data-guarda="${i}">Guarda</a></span></div>`).join('')}</div>
    <div class="card parte" id="g-oggetti"><h3 style="margin-top:0">Oggetti di scena e preparativi</h3>${R.lista.map(([gruppo, voci]) => `<h3>${esc(gruppo)}</h3>${voci.map(v => `<label class="spunta"><input type="checkbox" data-voce="${esc(v)}" ${fatte[v] ? 'checked' : ''}><span>${esc(v)}</span></label>`).join('')}`).join('')}
      <h3>Da decidere prima del gioco</h3>${lista(R.decidere)}<h3>Cose aggiunte rispetto al documento: controllatele</h3>${lista(R.aggiunte)}</div>
    <div class="card parte" id="g-video"><h3 style="margin-top:0">Come girare il video dei calici</h3>${lista(R.video)}</div>
    <div class="card parte segreto" id="g-verita"><h3 style="margin-top:0">La verità</h3><div class="velo">${racconto(R.verita)}<h3>Cronologia del pomeriggio</h3>${tabella(['Ora', 'Fatto'], R.cronologia)}<h3>Il verbale giusto</h3>${tabella(['Voce', 'Romina', 'Angelo'], R.verbale)}<h3>Come si decide chi vince</h3>${lista(R.vince)}<h3>Lettere 10, 11, 12</h3>${R.lettere.map(([n, t]) => `<details><summary>${esc(n)}</summary><p style="white-space:pre-line">${esc(t)}</p></details>`).join('')}</div><button type="button" class="scopri"><span>Mostra la soluzione</span></button></div>
    <div class="card parte" id="g-carte"><h3 style="margin-top:0">Le carte di tutti</h3>${R.carte.map(c => `<details><summary>${esc(c[0])}</summary><p><b>Mezzo:</b> ${esc(c[1])}<br><b>Traccia:</b> ${esc(c[2])}</p></details>`).join('')}</div>
    ${chiudiScheda(p)}`;
  $('#copri').classList.add('on');
  $('.scopri', el).addEventListener('click', () => $('#g-verita').classList.add('aperto'));
  $('[data-vigilia]', el).addEventListener('click', e => copia(R.vigilia, e.target));
  console_(p.id, R.console);
  el.onchange = e => { const v = e.target.dataset.voce; if (v) { fatte[v] = e.target.checked; memoria.set('lista', JSON.stringify(fatte)); } };
  $$('[data-invito]', el).forEach(b => b.addEventListener('click', () => copia(R.inviti[b.dataset.invito].testo, b)));
  $$('[data-guarda]', el).forEach(a => a.addEventListener('click', () => { const v = R.inviti[a.dataset.guarda]; codiceRegia[v.id] = norm(v.codice); }));
}

/* ---------- console del gioco ---------- */
let battito = 0;
function console_(io, fasi) {
  clearInterval(battito);
  const box = $('#g-console');
  let st = {}; try { st = JSON.parse(memoria.get('console')) || {}; } catch (e) {}
  st.n = Math.min(Math.max(st.n || 0, 0), fasi.length - 1);
  const salva = () => memoria.set('console', JSON.stringify(st));
  let suonati = null;
  const disegna = () => {
    const f = fasi[st.n]; suonati = null;
    const mio = f[io], altro = io === 'romina' ? 'angelo' : 'romina';
    box.innerHTML = `<div class="fase"><button type="button" data-passo="-1" aria-label="Fase precedente" ${st.n ? '' : 'disabled'}>‹</button>
      <h3>${esc(f.t)}<small>${st.n + 1} di ${fasi.length}${f.ora ? ' · nella storia ' + esc(f.ora) : ''}</small></h3>
      <button type="button" data-passo="1" aria-label="Fase successiva" ${st.n < fasi.length - 1 ? '' : 'disabled'}>›</button></div>
      ${f.min ? `<div class="orologio" id="tempo"></div><div class="azioni"><button type="button" class="btn piccolo" data-timer></button></div>` : ''}
      <div id="avvisi">${(f.avvisi || []).map(([m, t]) => `<div class="avviso" data-min="${m}">Minuto ${m} · ${esc(t)}</div>`).join('')}</div>
      ${f.parola ? `<div class="parolona"><small>parola da annunciare</small>${esc(f.parola)}</div>` : ''}
      ${f.fare.map((v, i) => `<label class="spunta"><input type="checkbox" data-fare="${st.n}.${i}" ${st.f && st.f[st.n + '.' + i] ? 'checked' : ''}><span>${esc(v)}</span></label>`).join('')}
      ${mio ? `<h3 style="text-align:left;font-size:1.25rem;margin-top:12px">Tu</h3><p>${esc(mio)}</p>` : ''}
      ${f[altro] ? `<p style="color:var(--muted)"><b>${altro === 'romina' ? 'Romina' : 'Angelo'}:</b> ${esc(f[altro])}</p>` : ''}`;
    tic();
  };
  const tic = () => {
    if (!box.isConnected) return clearInterval(battito);
    const f = fasi[st.n]; if (!f.min) return;
    const passati = st.t ? Math.floor((Date.now() - st.t) / 1000) : 0;
    const resta = f.min * 60 - passati, a = Math.abs(resta);
    const o = $('#tempo', box);
    o.textContent = (resta < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0');
    o.classList.toggle('scaduto', resta <= 0);
    $('[data-timer]', box).textContent = st.t ? 'Azzera il timer' : 'Avvia il timer';
    let n = resta <= 0 && st.t ? 1 : 0;
    $$('.avviso', box).forEach(el => { const on = !!st.t && passati >= el.dataset.min * 60; el.classList.toggle('ora', on); if (on) n++; });
    if (suonati !== null && n > suonati && navigator.vibrate) navigator.vibrate([300, 120, 300]);
    suonati = n;
  };
  box.onclick = e => {
    const passo = e.target.closest('[data-passo]');
    if (passo) { st.n += Number(passo.dataset.passo); delete st.t; salva(); disegna(); return; }
    if (e.target.closest('[data-timer]')) { if (st.t) delete st.t; else st.t = Date.now(); salva(); suonati = null; tic(); }
  };
  box.onchange = e => { const k = e.target.dataset.fare; if (k) { st.f = st.f || {}; st.f[k] = e.target.checked; salva(); } };
  disegna();
  battito = setInterval(tic, 1000);
}

/* ---------- eventi comuni ---------- */
document.addEventListener('click', e => {
  const v = e.target.closest('[data-vai]');
  if (v) { const t = document.getElementById(v.dataset.vai); if (t) vaiA(t); return; }
  const x = e.target.closest('[data-esci]');
  if (x) {
    const id = x.dataset.esci;
    memoria.del('codice.' + id); memoria.del('kv'); PERSONE.forEach(q => { delete q.foto; }); elenco(); NOMI_BUSTE.forEach(([k]) => memoria.del('parola.' + id + '.' + k));
    if (memoria.get('io') === id) memoria.del('io');
    delete codiceRegia[id]; $('#copri').classList.remove('on'); pagina(chi(id)); scrollTo(0, 0);
  }
});
$('#copri').addEventListener('click', () => $('#coperta').classList.add('on'));
$('#scopri').addEventListener('click', () => $('#coperta').classList.remove('on'));

/* ---------- percorso ---------- */
function mostra() {
  let h = location.hash.slice(1) || 'home';
  const invito = h.match(/^([a-z]+)-([a-z0-9]{6,})$/i);
  if (invito && chi(invito[1])) {
    h = invito[1]; daLink[h] = invito[2];
    try { history.replaceState(null, '', '#' + h); } catch (e) {}
  }
  const p = chi(h);
  const nome = p ? 'persona' : (document.getElementById('v-' + h) && h !== 'persona' ? h : 'home');
  $('#copri').classList.remove('on'); $('#coperta').classList.remove('on');
  $$('.vista').forEach(v => v.classList.toggle('on', v.id === 'v-' + nome));
  $$('nav.barra a').forEach(a => a.classList.toggle('on', a.dataset.v === (p ? 'famiglie' : nome)));
  if (p) pagina(p); else { giro++; $('#v-persona').innerHTML = ''; }
  const io = chi(memoria.get('io'));
  const m = $('#mia'); m.href = io ? '#' + io.id : '#famiglie'; m.textContent = io ? T('La scheda di {0}', io.nome) : T('Apri la mia scheda');
  scrollTo(0, 0);
}
addEventListener('hashchange', mostra);

/* ---------- calici e neve ---------- */
function calici() {
  let s = '<line x1="6" y1="108" x2="514" y2="108" stroke="#6b4a2a" stroke-width="6" stroke-linecap="round"/>';
  for (let i = 0; i < 18; i++) {
    const x = 20 + i * 28.2, y = i % 2 ? 4 : 0;
    s += `<g stroke="#cfd9d4" stroke-width="1.3" fill="none" opacity="${i % 2 ? .65 : .9}" transform="translate(${x},${y})">
      <path d="M-8 40C-9 62-5 70 0 72C5 70 9 62 8 40Z"/><path d="M-7.6 54C-5 66-2 69 0 69C2 69 5 66 7.6 54Z" fill="#d3ab58" stroke="none" opacity=".5"/>
      <path d="M0 72V${104 - y}M-8 ${104 - y}H8"/><circle cx="4" cy="82" r="2.2" fill="#c9ced6" stroke="none"/></g>`;
  }
  $('#calici').innerHTML = s;
}
function neve() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('#neve'), g = c.getContext('2d'); let w, h;
  const misura = () => { w = c.width = innerWidth; h = c.height = innerHeight; }; misura(); addEventListener('resize', misura);
  const f = Array.from({ length: 55 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.8, v: .15 + Math.random() * .45, o: Math.random() * 6 }));
  (function passo(t) {
    g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(238,231,216,.55)';
    for (const p of f) { p.y += p.v; p.x += Math.sin((t || 0) / 1400 + p.o) * .18; if (p.y > h) { p.y = -4; p.x = Math.random() * w; } g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
    requestAnimationFrame(passo);
  })();
}


function consiglioTelefono() {
  const ua = navigator.userAgent || '';
  const come = /iPhone|iPad|iPod/.test(ua) ? T('Tocca il tasto Condividi e poi «Aggiungi alla schermata Home»: si apre come un\'app a schermo intero.')
    : /Android/.test(ua) ? T('Tocca i tre puntini del browser e poi «Installa app» (o «Aggiungi a schermata Home»): si apre come un\'app.')
    : T('Su telefono puoi aggiungerlo alla schermata Home dal menu del browser, così si apre come un\'app.');
  $('#tienilo-t').textContent = T('{0} Apri la tua scheda una volta con la rete: poi resta sul telefono e si legge anche senza.', come);
}
async function avvia() {
  await caricaLingua();
  suggerisciLingua();
  try { PERSONE = await leggiJson('dati/persone.json'); }
  catch (e) { $('main').insertAdjacentHTML('afterbegin', '<p class="errore" role="alert" style="text-align:center;padding:24px 0">' + T('Non riesco a caricare i personaggi. Controlla la connessione e riprova.') + '</p>'); return; }
  if (PACCO) PERSONE.forEach(p => { ['ruolo', 'motto', 'legame'].forEach(k => p[k] = T(p[k])); p.pubblico = p.pubblico.map(x => T(x)); });
  const kv = memoria.get('kv');
  if (kv) { try { await caricaVolti(kv); } catch (e) {} }
  elenco(); lettere(); taccuino(); calici(); consiglioTelefono(); mostra(); neve();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
avvia();
