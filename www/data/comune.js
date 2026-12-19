/* Dati condivisi dai due telefoni: persone, gruppi comuni, foto comuni e la chat segreta Romina–Angelo (app Segnale).
   Storia (documento «Il patto del poker», versione definitiva): sabato 19 dicembre 2026, il brindisi di Nonna Ada,
   Viale Libia 138. Alle 15:45 Romina beve e cade; Angelo muore alle 15:57 (versione pomeridiana). */
window.COMUNE = (function () {
  const persone = {
    // Montecchi
    angelo: { nome: 'Angelo', cognome: 'Montecchi', num: '+39 339 640 1187', mail: 'angelo.montecchi@gmeil.it', col: '#3949ab' },
    giordano: { nome: 'Giordano', cognome: 'Montecchi', num: '+39 333 902 4476', col: '#6d4c41', info: 'Chi va piano va sano e va lontano 🏍' },
    dario: { nome: 'Dario', cognome: 'Montecchi', num: '+39 347 556 0912', ind: 'Via dei Durantini 62, Roma', col: '#00838f', info: 'Disponibile' },
    fortunato: { nome: 'Fortunato', cognome: 'Montecchi', num: '+39 335 118 7730', col: '#ef6c00', info: 'Forza Roma sempre' },
    anna: { nome: 'Anna', cognome: 'Montecchi', num: '+39 06 4423 1809', col: '#5e35b1', info: '🕊 Marco' },
    silvia: { nome: 'Silvia', cognome: 'Montecchi', num: '+39 349 870 2265', col: '#d81b60' },
    benjamin: { nome: 'Benjamin', cognome: 'Montecchi', num: '+39 328 471 9902', col: '#455a64', info: 'Carrozzeria Montecchi · Via Tiburtina 1140' },
    diana: { nome: 'Diana', cognome: 'Ricci', num: '+39 340 228 5517', col: '#8e24aa' },
    juan: { nome: 'Juan', cognome: 'Herrera', num: '+39 351 774 0263', col: '#2e7d32' },
    // Capuleti
    romina: { nome: 'Romina', cognome: 'Capuleti', num: '+39 347 218 6604', mail: 'romina.capuleti@gmeil.it', col: '#c2185b' },
    ilaria: { nome: 'Ilaria', cognome: 'Capuleti', num: '+39 340 771 2093', col: '#f9a825', info: 'Fatto a mano, con amore ✂️🎀' },
    daniela: { nome: 'Daniela', cognome: 'Capuleti', num: '+39 335 640 0021', col: '#4e342e', info: 'Enoteca Capuleti dal 1958' },
    sara: { nome: 'Sara', cognome: 'Rinaldi', num: '+39 342 905 6618', col: '#00695c', info: 'Papà 🍷 per sempre' },
    maria: { nome: 'Maria', cognome: 'Capuleti', num: '+39 06 4470 2231', col: '#6a1b9a', info: 'Parrocchia San Giuseppe al Trionfale' },
    chiara: { nome: 'Chiara', cognome: 'Capuleti', num: '+39 393 115 8847', col: '#ad1457' },
    danilo: { nome: 'Danilo', cognome: 'Capuleti', num: '+39 338 260 4471', col: '#0277bd', info: 'Farmacia Capuleti · Via Nomentana 412' },
    valeriav: { nome: 'Valeria', cognome: 'Vitale', num: '+39 347 090 3352', col: '#c62828' },
    valeriam: { nome: 'Valeria', cognome: 'Moretti', num: '+39 338 455 1290', col: '#d84315' },
    // altri
    notaio: { nome: 'Notaio', cognome: 'Ferri', num: '+39 06 8530 4410', mail: 'segreteria@notaioferri.it', col: '#37474f' },
  };

  // Gruppo dei 18 per la serata (creato da Anna dopo il biglietto del Corvo)
  const serata = {
    id: 'g-serata', gruppo: { nome: '19 dicembre 🎄', col: '#1b5e20', admin: ['anna'], desc: 'Casa di Nonna Ada, Viale Libia 138. Ore 15.\nSolo organizzazione, per favore. Niente polemiche qui dentro.',
      membri: ['anna', 'daniela', 'giordano', 'dario', 'fortunato', 'silvia', 'benjamin', 'diana', 'juan', 'ilaria', 'sara', 'maria', 'chiara', 'danilo', 'valeriav', 'valeriam', 'romina', 'angelo'] },
    msg: [
      ['2026-12-12 13:10', 'anna', '', { sys: 1, testo: 'Anna Montecchi ha creato il gruppo "19 dicembre 🎄"' }],
      ['2026-12-12 13:12', 'anna', 'Il biglietto è arrivato a tutti, no? «Alle tre, il caffè, il panettone, i calici della nonna, alle sette. Chi manca sarà il primo nome». Io ci vado. E domenica siamo comunque tutti dal notaio. Venite tutti, per favore.'],
      ['2026-12-12 13:20', 'daniela', 'Va bene. Il caffè lo portiamo noi, come una volta.'],
      ['2026-12-12 13:25', 'diana', 'Il panettone lo porto io. E vi prego: parlatemi il meno possibile.'],
      ['2026-12-12 13:31', 'dario', 'Il brindisi quest\'anno lo chiamo io, se nessuno si offende. Colpo di cucchiaino e su i calici, come faceva Nonna 🥂', { kw: 'brindisi dario cucchiaino calici' }],
      ['2026-12-12 13:33', 'giordano', 'Daje Dario. Io porto il rosso e il sigaro di Natale per il dopo', { kw: 'sigaro giordano' }],
      ['2026-12-12 13:36', 'fortunato', 'Sigari ne porto pure io. E la fiaschetta, per la digestione 😎', { kw: 'sigaro fiaschetta fortunato' }],
      ['2026-12-12 13:40', 'romina', 'I calici di Nonna li tiro fuori io. Ognuno ha il suo col nome sotto, come una volta: cercate il vostro quando arrivate.', { kw: 'calici nomi segnabicchiere' }],
      ['2026-12-12 13:41', 'angelo', 'Confermo. Sono diciotto, li ho contati due volte.'],
      ['2026-12-12 14:02', 'maria', 'Le candele benedette le porto io, ma arrivo tardi: la cassa non si chiude da sola. E prego che chi scrive quelle lettere trovi il coraggio di guardarci in faccia.'],
      ['2026-12-12 14:05', 'juan', 'Ci sarò.'],
      ['2026-12-12 14:30', 'valeriav', 'Vengo solo perché se manco mi nomina. Non ho altro da dire.'],
      ['2026-12-12 15:02', 'chiara', 'Il prosecco per il brindisi lo porto io 🍾 Romina vengo alle 11 ad aiutarti', { kw: 'prosecco chiara' }],
      ['2026-12-12 15:04', 'romina', 'Grazie Chiara ❤️'],
      ['2026-12-14 09:12', 'danilo', 'Domenica alle 10 dal notaio servono i documenti in originale. Lo scrivo qui, così nessuno potrà dire che non lo sapeva.'],
      ['2026-12-16 21:40', 'ilaria', 'Ho incartato i pacchetti per tutti, uno a testa, con la carta coi glitter dorati ✨🎁', { kw: 'glitter pacchetti ilaria carta' }],
      ['2026-12-16 21:44', 'anna', 'Brava Ilaria.'],
      ['2026-12-18 22:15', 'benjamin', 'Ma il parcheggio? Viale Libia di sabato è un inferno'],
      ['2026-12-18 22:17', 'silvia', 'Cortile interno, il codice del cancello è 1962'],
      ['2026-12-19 14:47', 'valeriam', 'Sono sotto, mi aprite?'],
      ['2026-12-19 14:49', 'romina', 'Arrivo 🎄'],
      ['2026-12-19 15:03', 'diana', 'Siamo su.'],
      ['2026-12-19 15:12', 'romina', 'Tutti insieme. Dopo cinque anni.', { foto: 'x-gruppo', kw: 'foto di gruppo tutti' }],
    ],
  };

  // Gruppo degli otto eredi
  const eredi = {
    id: 'g-eredi', gruppo: { nome: 'Eredi · Viale Libia 138 🏠', col: '#4e342e', admin: ['danilo'], desc: 'Gruppo per le questioni dell\'appartamento di Nonna Ada. Notaio Ferri. Offerta Edilnova 1.200.000 €.',
      membri: ['danilo', 'romina', 'ilaria', 'chiara', 'angelo', 'giordano', 'silvia', 'benjamin'] },
    msg: [
      ['2026-05-04 18:20', 'danilo', '', { sys: 1, testo: 'Danilo Capuleti ha creato il gruppo "Eredi · Viale Libia 138 🏠"' }],
      ['2026-05-04 18:22', 'danilo', 'Il notaio dice che per vendere serve il sì di tutti e otto. Facciamo le cose con calma e civilmente, per Nonna.'],
      ['2026-05-04 18:40', 'giordano', 'Io sono per vendere subito. Senza offesa per nessuno.'],
      ['2026-05-04 18:42', 'silvia', 'Anch\'io. Ho bisogno di quei soldi, non ve lo nascondo.'],
      ['2026-05-04 19:01', 'angelo', 'Io no. Non adesso.'],
      ['2026-05-04 19:03', 'romina', 'Neanche io.'],
      ['2026-05-04 19:04', 'ilaria', 'Ma perché? È una casa vuota.'],
      ['2026-05-04 19:10', 'angelo', 'Perché lì dentro c\'è ancora una cosa da finire.'],
      ['2026-11-10 11:30', 'danilo', 'Edilnova ha fatto l\'offerta: 1.200.000, cioè 150 mila a testa. L\'ingegner Paris aspetta una risposta entro il 20 dicembre, poi ritira tutto.', { doc: 'Proposta_Edilnova_VialeLibia138.pdf', docInfo: '2 pagine · PDF' }],
      ['2026-11-10 11:42', 'benjamin', 'Firmiamo e chiudiamola. Basta.'],
      ['2026-11-10 11:50', 'chiara', 'Sì. Io voglio vendere.'],
      ['2026-11-10 12:15', 'giordano', 'Ragazzi io devo vendere. Non avete idea. Non è un capriccio.'],
      ['2026-11-10 12:31', 'romina', 'Sabato 19 vi spiego perché no. Dopo, se volete, firmo.'],
      ['2026-11-10 12:33', 'angelo', 'Uguale.'],
      ['2026-11-10 12:40', 'ilaria', 'Siete due egoisti. Scusate ma è così.'],
      ['2026-12-01 09:05', 'danilo', 'Il notaio ha fissato domenica 20 dicembre alle 10, Via Po 22. Tutti e otto, con documento e codice fiscale.'],
      ['2026-12-16 22:48', 'giordano', 'Sabato a che ora si brinda? E i calici li preparate voi?', { kw: 'brindisi calici ora giordano' }],
      ['2026-12-16 22:50', 'romina', 'Li riempiamo io e Chiara alle tre e mezza, restano sulla credenza, brindisi alle quattro meno un quarto. Come faceva Nonna.', { kw: 'brindisi calici credenza' }],
      ['2026-12-16 22:51', 'giordano', 'Perfetto 👌'],
      ['2026-12-19 09:30', 'silvia', 'Ci vediamo oggi pomeriggio. Vi prego, niente scenate.'],
    ],
  };

  // Chat segreta su Segnale: messaggi effimeri (1 settimana) → restano solo quelli dal 12 dicembre
  const segnale = [
    ['2026-12-12 10:02', 'angelo', 'Biglietti arrivati a tutti. Mia madre l\'ha letto a pranzo ad alta voce, sembrava un testamento.'],
    ['2026-12-12 10:05', 'romina', 'Bene. Una settimana. Ce la facciamo?'],
    ['2026-12-12 10:06', 'angelo', 'Dobbiamo. Con l\'ultima non resta più nessun segreto. Nemmeno i nostri.'],
    ['2026-12-12 10:09', 'romina', 'Lo so. Ogni volta che la rileggo mi si chiude lo stomaco.'],
    ['2026-12-12 10:12', 'romina', 'Ti ho salvato su Segnale come da piccoli: io Stella e tu Campana, le palline dell\'albero di Nonna 😂', { kw: 'stella campana soprannomi' }],
    ['2026-12-12 10:13', 'angelo', 'Allora tu sei Stella, e te lo meriti 🎄', { kw: 'stella campana soprannomi' }],
    ['2026-12-13 23:40', 'angelo', 'Dario mi ha chiesto di nuovo della posta. "Che spedisci tu, le cartoline?" Ride, ma non ride.'],
    ['2026-12-13 23:44', 'romina', 'Che sa?'],
    ['2026-12-13 23:47', 'angelo', 'Non lo so. So che da ottobre mi sta addosso. E da anni c\'è qualcuno dei Capuleti che sa le cose di casa nostra prima di noi. Non mi torna.'],
    ['2026-12-14 18:20', 'romina', 'Le ultime tre sono pronte. L\'ultima la chiudi tu.'],
    ['2026-12-14 18:22', 'angelo', 'Con un codice che sa solo chi c\'era ai brindisi di Nonna.'],
    ['2026-12-15 22:11', 'angelo', 'Fatto. La scatola di Dario ce l\'ho io.'],
    ['2026-12-15 22:12', 'romina', 'Come??'],
    ['2026-12-15 22:15', 'angelo', 'Domenica, alla sua festa. Era nello sgabuzzino dietro i cappotti. Dentro c\'è un quaderno: date, cifre, iniziali. Ora capisco perché sa sempre tutto. E chi lo paga.'],
    ['2026-12-15 22:16', 'romina', 'Dimmi chi.'],
    ['2026-12-15 22:17', 'angelo', 'Alle sette. La incarto e la metto sotto l\'albero: "A Dario, da aprire davanti a tutti alle sette".'],
    ['2026-12-15 22:18', 'romina', 'Lucchetto?'],
    ['2026-12-15 22:19', 'angelo', 'Tre cifre. Un numero lo scegli tu, uno io, e si apre con la somma. Così nessuno dei due la apre da solo. E non scriviamoceli qui.'],
    ['2026-12-15 22:20', 'romina', 'Ok. Il mio me lo segno per conto mio.'],
    ['2026-12-16 23:02', 'romina', 'Tirati fuori dalla vetrina. Diciotto, nemmeno uno scheggiato.', { foto: 'x-calici' }],
    ['2026-12-16 23:03', 'angelo', 'Li riempi tu?'],
    ['2026-12-16 23:05', 'romina', 'Io e Chiara alle tre e mezza. Poi restano sulla credenza fino al brindisi. Il mio è a un capo della fila, il tuo all\'altro, col nome sopra.', { foto: 'x-nomi' }],
    ['2026-12-16 23:07', 'angelo', 'Alle tre e mezza li filmo. Per Nonna. Appoggio il telefono sulla libreria e lo lascio andare: voglio un quarto d\'ora di casa piena.'],
    ['2026-12-16 23:08', 'romina', 'Bello. E tieni d\'occhio Dario. Il brindisi lo vuole chiamare lui.'],
    ['2026-12-18 11:15', 'angelo', 'Ho fatto testamento, il primo del mese. La mia parte va a Silvia. Se va male, almeno lei non perde casa.'],
    ['2026-12-18 11:20', 'romina', 'Non dire così.'],
    ['2026-12-18 11:21', 'angelo', 'Noi qualcosa da perdere ce l\'abbiamo.'],
    ['2026-12-18 11:30', 'romina', 'Anch\'io l\'ho fatto, a ottobre. A Vale. Lei non sa perché.'],
    ['2026-12-19 12:02', 'romina', 'Sono da Nonna. Ho acceso i termosifoni. Le luci nuove le ho collegate al telefono.'],
    ['2026-12-19 12:04', 'angelo', 'Arrivo alle 2 con le lettere. L\'ultima resta chiusa finché non lo dico io.'],
    ['2026-12-19 14:58', 'angelo', 'Sotto l\'albero: le tre lettere e la scatola. Tutto a posto.'],
    ['2026-12-19 15:22', 'romina', 'Qualcuno mi ha aperto la borsa. La bozza della decima non è dove l\'avevo lasciata. Fortunato era vicino alla mia sedia.'],
    ['2026-12-19 15:23', 'angelo', 'Sicura?'],
    ['2026-12-19 15:23', 'romina', 'Sicura. Ha la faccia di uno che ha visto un fantasma.'],
    ['2026-12-19 15:24', 'angelo', 'Resisti. Venti minuti e c\'è il brindisi.'],
    ['2026-12-19 15:27', 'romina', 'Se mi succede qualcosa, alle sette apri tu. Tutto.'],
    ['2026-12-19 15:28', 'angelo', 'Non succede niente. Ci sono io. Adesso metto il telefono sulla libreria e filmo i calici.'],
    ['2026-12-19 15:50', 'angelo', 'Qualcuno ha toccato i calici. Il telefono li stava riprendendo. Appena ti riprendi lo guardiamo.', { nonletto: 1 }],
    ['2026-12-19 15:54', 'angelo', 'Mi gira la testa. Del mio ne ho bevuto solo metà.', { nonletto: 1 }],
    ['2026-12-19 15:55', 'angelo', 'Alle sette parlo. Lo giuro su Marco.', { nonletto: 1 }],
  ];

  // trasforma messaggi "neutri" (con i nomi dei due) nel punto di vista del proprietario
  function vista(msgs, io) { return msgs.map(m => { const c = m.slice(); if (c[1] === io) c[1] = 'me'; return c; }); }
  function gruppo(g, io) { return Object.assign({}, g, { gruppo: Object.assign({}, g.gruppo, { membri: g.gruppo.membri.map(x => x === io ? 'me' : x), admin: g.gruppo.admin }), msg: vista(g.msg, io) }); }
  function contatti(io, sopra) {
    return Object.entries(persone).filter(([id]) => id !== io).map(([id, p]) => Object.assign({ id }, p, (sopra || {})[id] || {}));
  }

  // foto presenti su tutti e due i telefoni
  const foto = [
    { id: 'x-gruppo', t: '2026-12-19 15:09', tipo: 'gruppo', luogo: 'Casa di Nonna Ada', didascalia: 'Tutti insieme. Dopo cinque anni.', kw: 'foto di gruppo maglioni orologio braccialetto', p: { n: 9, testo: '' } },
    { id: 'x-calici', t: '2026-12-16 23:01', tipo: 'calici', cartella: 'Segnale', didascalia: 'I calici di Nonna', kw: 'calici cristallo vetrina nonna', p: {} },
    { id: 'x-nomi', t: '2026-12-16 23:04', tipo: 'calici', cartella: 'Segnale', didascalia: 'I calici col nome', kw: 'calici nomi segnabicchiere cartoncini credenza', p: {} },
  ];

  // il video dei calici: tre versioni, una per round
  const video = { id: 'a-video', t: '2026-12-19 15:30', tipo: 'video', luogo: 'Casa di Nonna Ada', didascalia: 'Per Nonna Ada', kw: 'video filmato calici credenza brindisi ripresa',
    kwR: { 2: 'mani sigaro glitter unghie calici nomi', 3: 'orologio braccialetto rosso polso' }, p: {},
    video: { durata: '0:05', versioni: [
      { round: 1, nome: 'Originale', nota: 'poca luce, mosso', file: 'video/calici-1.mp4' },
      { round: 2, nome: 'Migliorato', nota: 'stabilizzato e schiarito', file: 'video/calici-2.mp4' },
      { round: 3, nome: 'Dettaglio', nota: 'ingrandito sulle mani', file: 'video/calici-3.mp4' },
    ] } };

  return { persone, serata, eredi, segnale, foto, video, vista, gruppo, contatti };
})();
