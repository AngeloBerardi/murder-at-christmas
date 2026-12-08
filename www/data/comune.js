/* Dati condivisi dai due telefoni: persone, gruppi comuni e la chat segreta Romina–Angelo (app Segnale).
   Storia: sabato 19 dicembre 2026, casa di Nonna Ada, Viale Libia 138. Romina muore alle 20:45, Angelo alle 21:05. */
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
  const tombola = {
    id: 'g-tombola', gruppo: { nome: '19 dicembre 🎄', col: '#1b5e20', admin: ['anna'], desc: 'Casa di Nonna Ada, Viale Libia 138. Ore 20.\nSolo organizzazione, per favore. Niente polemiche qui dentro.',
      membri: ['anna', 'daniela', 'giordano', 'dario', 'fortunato', 'silvia', 'benjamin', 'diana', 'juan', 'ilaria', 'sara', 'maria', 'chiara', 'danilo', 'valeriav', 'valeriam', 'romina', 'angelo'] },
    msg: [
      ['2026-12-12 13:10', 'anna', '', { sys: 1, testo: 'Anna Montecchi ha creato il gruppo "19 dicembre 🎄"' }],
      ['2026-12-12 13:12', 'anna', 'Visto che quel biglietto è arrivato a tutti e che domenica dobbiamo comunque stare tutti dal notaio, sabato andiamo. Tutti. Almeno organizziamoci.'],
      ['2026-12-12 13:20', 'daniela', 'D\'accordo. Noi portiamo il vin brulé, come una volta.'],
      ['2026-12-12 13:24', 'fortunato', 'Io porto i cioccolatini, quelli buoni 🍫'],
      ['2026-12-12 13:25', 'diana', 'Il panettone lo porto io. E per favore nessuno mi rivolga la parola più del necessario.'],
      ['2026-12-12 13:31', 'dario', 'I numeri della tombola li chiamo io, come faceva Nonno Peppe. Con la smorfia, come si deve 😄'],
      ['2026-12-12 13:33', 'giordano', 'Daje Dario. Io porto il vino rosso e il sigaro di Natale per il dopo'],
      ['2026-12-12 13:40', 'romina', 'La tavola e i cracker li preparo io, coi nomi, come faceva Nonna. Angelo ha trovato le cartelle vecchie, sono 18.'],
      ['2026-12-12 13:41', 'angelo', 'Confermo. Tabellone originale del \'62.'],
      ['2026-12-12 13:55', 'sara', 'Io controllo l\'impianto prima che arrivate. Quella casa ha i fili dell\'anteguerra, al rosario di Nonna è saltato tutto due volte.'],
      ['2026-12-12 14:02', 'maria', 'Porto io le candele benedette. E prego perché chi scrive quelle lettere abbia il coraggio di guardarci in faccia.'],
      ['2026-12-12 14:05', 'juan', 'Ci sarò.'],
      ['2026-12-12 14:30', 'valeriav', 'Io vengo solo perché se manco mi nomina. Non ho altro da dire.'],
      ['2026-12-12 15:02', 'chiara', 'Romina vengo alle 18 ad aiutarti ad apparecchiare'],
      ['2026-12-12 15:04', 'romina', 'Grazie Chiara ❤️'],
      ['2026-12-14 09:12', 'danilo', 'Domenica alle 10 dal notaio servono i documenti in originale. Ve lo ricordo qui così nessuno può dire che non lo sapeva.'],
      ['2026-12-16 21:40', 'ilaria', 'Ho incartato i pacchetti per l\'estrazione, uno a testa 🎁'],
      ['2026-12-16 21:44', 'anna', 'Brava Ilaria.'],
      ['2026-12-18 22:15', 'benjamin', 'Parcheggio? Viale Libia sabato sera è un inferno'],
      ['2026-12-18 22:17', 'silvia', 'Cortile interno, il codice del cancello è 1962'],
      ['2026-12-19 18:02', 'sara', 'Sono qui. Ho controllato il quadro: regge. Se salta qualcosa sta in cucina, dietro la porta della dispensa.'],
      ['2026-12-19 19:47', 'valeriam', 'Sotto casa, chi mi apre?'],
      ['2026-12-19 19:49', 'romina', 'Arrivo 🎄'],
      ['2026-12-19 20:03', 'diana', 'Siamo su.'],
    ],
  };

  // Gruppo degli otto eredi
  const eredi = {
    id: 'g-eredi', gruppo: { nome: 'Eredi · Viale Libia 138 🏠', col: '#4e342e', admin: ['danilo'], desc: 'Gruppo per le questioni dell\'appartamento di Nonna Ada. Notaio Ferri. Offerta Edilnova 1.200.000 €.',
      membri: ['danilo', 'romina', 'ilaria', 'chiara', 'angelo', 'giordano', 'silvia', 'benjamin'] },
    msg: [
      ['2026-05-04 18:20', 'danilo', '', { sys: 1, testo: 'Danilo Capuleti ha creato il gruppo "Eredi · Viale Libia 138 🏠"' }],
      ['2026-05-04 18:22', 'danilo', 'Il notaio dice che per vendere serve l\'accordo di tutti e otto. Facciamo le cose con calma e in modo civile, per Nonna.'],
      ['2026-05-04 18:40', 'giordano', 'Io sono per vendere subito. Senza offesa per nessuno.'],
      ['2026-05-04 18:42', 'silvia', 'Anch\'io. Ho bisogno di quei soldi, non ve lo nascondo.'],
      ['2026-05-04 19:01', 'angelo', 'Io no. Non adesso.'],
      ['2026-05-04 19:03', 'romina', 'Neanche io.'],
      ['2026-05-04 19:04', 'ilaria', 'Ma perché? È una casa vuota.'],
      ['2026-05-04 19:10', 'angelo', 'Perché lì dentro c\'è ancora una cosa da finire.'],
      ['2026-11-10 11:30', 'danilo', 'Edilnova ha fatto l\'offerta: 1.200.000. 150 mila a testa. Ingegner Paris aspetta risposta entro il 20 dicembre, poi si ritira.', { doc: 'Proposta_Edilnova_VialeLibia138.pdf', docInfo: '2 pagine · PDF' }],
      ['2026-11-10 11:42', 'benjamin', 'Firmiamo e chiudiamola. Basta.'],
      ['2026-11-10 11:50', 'chiara', 'Sì. Io voglio vendere.'],
      ['2026-11-10 12:15', 'giordano', 'Ragazzi io devo vendere. Non avete idea. Non è un capriccio.'],
      ['2026-11-10 12:31', 'romina', 'Sabato 19 vi spiego perché no. Dopo, se volete, firmo.'],
      ['2026-11-10 12:33', 'angelo', 'Uguale.'],
      ['2026-11-10 12:40', 'ilaria', 'Siete due egoisti. Scusate ma è così.'],
      ['2026-12-01 09:05', 'danilo', 'Il notaio ha fissato: domenica 20 dicembre ore 10, Via Po 22. Tutti e otto, documento e codice fiscale.'],
      ['2026-12-16 22:48', 'giordano', 'Sabato chi si siede dove? Romina fai tu i posti?'],
      ['2026-12-16 22:50', 'romina', 'Sì, li ho già fatti. Nessun capotavola, come voleva Nonna.'],
      ['2026-12-16 22:51', 'giordano', 'Mettimi vicino al vin brulé 😂 e fai i cracker come Nonna? Quelli con dentro il cioccolatino?'],
      ['2026-12-16 22:53', 'romina', 'Sì, 18, uno a testa col nome sopra 🎄'],
      ['2026-12-16 22:53', 'giordano', '👌'],
      ['2026-12-19 09:30', 'silvia', 'Ci vediamo stasera. Vi prego, stasera niente scenate.'],
    ],
  };

  // Chat segreta su Segnale: messaggi effimeri (1 settimana) → restano solo quelli dal 12 dicembre
  const segnale = [
    ['2026-12-12 10:02', 'angelo', 'Biglietti arrivati a tutti. Mia madre l\'ha letto a pranzo ad alta voce, sembrava un testamento.'],
    ['2026-12-12 10:05', 'romina', 'Bene. Una settimana. Ce la facciamo?'],
    ['2026-12-12 10:06', 'angelo', 'Dobbiamo. Dopo l\'ultima non ci sono più segreti. Nemmeno i nostri.'],
    ['2026-12-12 10:09', 'romina', 'Lo so. Ogni volta che la rileggo mi viene da vomitare.'],
    ['2026-12-13 23:40', 'angelo', 'Dario mi ha chiesto di nuovo della posta. "Che spedisci tu, le cartoline?" Ride, ma non ride.'],
    ['2026-12-13 23:44', 'romina', 'Che sa?'],
    ['2026-12-13 23:47', 'angelo', 'Non lo so. So che da ottobre mi sta addosso. E da anni c\'è qualcuno dei Capuleti che sa le cose di casa nostra prima di noi. Non mi torna.'],
    ['2026-12-14 18:20', 'romina', 'Le ultime tre sono pronte. L\'ultima la chiudi tu.'],
    ['2026-12-14 18:22', 'angelo', 'Con un codice che sa solo chi c\'era alle tombole di Nonna.'],
    ['2026-12-15 22:11', 'angelo', 'Fatto. La scatola di Dario ce l\'ho io.'],
    ['2026-12-15 22:12', 'romina', 'Come??'],
    ['2026-12-15 22:15', 'angelo', 'Domenica, alla sua festa. Era nello sgabuzzino dietro i cappotti. Dentro c\'è un quaderno: date, cifre, iniziali. Ora capisco perché sa sempre tutto. E chi lo paga.'],
    ['2026-12-15 22:16', 'romina', 'Dimmi chi.'],
    ['2026-12-15 22:17', 'angelo', 'A mezzanotte. La incarto e la metto sotto l\'albero: "A Dario, da aprire davanti a tutti a mezzanotte".'],
    ['2026-12-15 22:18', 'romina', 'Lucchetto?'],
    ['2026-12-15 22:19', 'angelo', 'Quattro cifre. Le prime due le scegli tu, le ultime due io. Così nessuno dei due la apre da solo. E non scriviamocele qui.'],
    ['2026-12-15 22:20', 'romina', 'Ok. Me le segno per conto mio.'],
    ['2026-12-16 23:02', 'romina', 'Ti mando la tavola. Nessun capotavola, come voleva lei.', { foto: 'x-piantina' }],
    ['2026-12-16 23:03', 'angelo', 'Giordano davanti a te?'],
    ['2026-12-16 23:05', 'romina', 'L\'ha chiesto lui, vicino al vin brulé. Il vin brulé sta lì. Perché?'],
    ['2026-12-16 23:07', 'angelo', 'Niente. Tienilo d\'occhio.'],
    ['2026-12-16 23:08', 'romina', 'E tu tieni d\'occhio Dario. Ha voluto chiamare lui i numeri.'],
    ['2026-12-17 19:30', 'romina', '18 cracker, ognuno col suo nome, come li faceva lei. Il mio ha la stella.', { foto: 'x-cracker' }],
    ['2026-12-17 19:31', 'angelo', 'Perché la stella?'],
    ['2026-12-17 19:32', 'romina', 'Perché sabato voglio essere io a dire la verità. La stella è mia.'],
    ['2026-12-18 11:15', 'angelo', 'Ho fatto testamento. La mia parte va a Silvia. Se va male, almeno lei non perde casa.'],
    ['2026-12-18 11:20', 'romina', 'Non dire così.'],
    ['2026-12-18 11:21', 'angelo', 'Noi qualcosa da perdere ce l\'abbiamo.'],
    ['2026-12-18 11:30', 'romina', 'Anch\'io l\'ho fatto, a ottobre. A Vale. Lei non sa perché.'],
    ['2026-12-19 17:02', 'romina', 'Sono da Nonna. Ho acceso i termosifoni. Le luci nuove le ho collegate al telefono.'],
    ['2026-12-19 17:04', 'angelo', 'Arrivo alle 7 con le lettere. L\'ultima resta chiusa finché non lo dico io.'],
    ['2026-12-19 19:58', 'angelo', 'Sotto l\'albero: le tre lettere e la scatola. Tutto a posto.'],
    ['2026-12-19 20:22', 'romina', 'Qualcuno mi ha aperto la borsa. La bozza della decima non è dove l\'avevo lasciata. Fortunato era vicino alla mia sedia.'],
    ['2026-12-19 20:23', 'angelo', 'Sicura?'],
    ['2026-12-19 20:23', 'romina', 'Sicura. Ha la faccia di uno che ha visto un fantasma.'],
    ['2026-12-19 20:24', 'angelo', 'Resisti. Venti minuti e c\'è il brindisi.'],
    ['2026-12-19 20:40', 'romina', 'Se mi succede qualcosa, a mezzanotte apri tu. Tutto.'],
    ['2026-12-19 20:41', 'angelo', 'Non succede niente. Ci sono io.'],
    ['2026-12-19 20:58', 'angelo', 'Chi ti stava di fronte non ha guardato te per tutto il brindisi. Guardava il cracker.', { nonletto: 1, round: 2 }],
    ['2026-12-19 21:01', 'angelo', 'Ti giuro che a mezzanotte parlo. Lo giuro su Marco.', { nonletto: 1 }],
  ];

  // trasforma messaggi "neutri" (con i nomi dei due) nel punto di vista del proprietario
  function vista(msgs, io, altro) { return msgs.map(m => { const c = m.slice(); if (c[1] === io) c[1] = 'me'; else if (altro && c[1] !== 'me' && c[1] === altro) c[1] = altro; return c; }); }
  function gruppo(g, io) { return Object.assign({}, g, { gruppo: Object.assign({}, g.gruppo, { membri: g.gruppo.membri.map(x => x === io ? 'me' : x), admin: g.gruppo.admin }), msg: vista(g.msg, io) }); }
  function contatti(io, sopra) {
    return Object.entries(persone).filter(([id]) => id !== io).map(([id, p]) => Object.assign({ id }, p, (sopra || {})[id] || {}));
  }

  // foto condivise (mandate su Segnale)
  const foto = [
    { id: 'x-piantina', t: '2026-12-16 23:01', tipo: 'piantina', cartella: 'Segnale', didascalia: 'Tavola del 19', kw: 'posti tavola piantina di fronte',
      p: { titolo: 'Tavola 19 dicembre', nota1: '— lato finestra —                 — lato albero —', lato1: ['Anna', 'Silvia', 'Juan', 'Romina', 'Vale M.', 'Chiara', 'Danilo', 'Sara', 'Daniela'], lato2: ['Benjamin', 'Diana', 'Fortunato', 'Giordano', 'Angelo', 'Maria', 'Ilaria', 'Dario', 'Vale V.'], stella: [1, 3], nota2: 'nessun capotavola · come voleva Nonna' } },
    { id: 'x-cracker', t: '2026-12-17 19:28', tipo: 'cracker', cartella: 'Segnale', didascalia: 'I cracker', kw: 'cracker stella nomi cioccolatino',
      p: { nomi: ['Anna', 'Benjamin', 'Romina', 'Giordano', 'Ilaria', 'Dario', 'Maria', 'Chiara', 'Juan'], stella: 2 } },
  ];

  return { persone, tombola, eredi, segnale, foto, vista, gruppo, contatti };
})();
