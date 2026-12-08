/* Angelo, da gennaio a dicembre 2026: cantieri, calcetto, mamma, i cugini, gli amici. */
(function () {
  const P = window.PASSATO('angelo', { mamma: 'anna', gio: 'giordano', benji: 'benjamin' });

  P.contatto('stefano', 'Stefano', 'calcetto');
  P.contatto('mirko', 'Mirko', 'calcetto');
  P.contatto('pippo', 'Pippo', 'calcetto');
  P.contatto('claudia', 'Claudia', 'Studio Rinaldi');
  P.contatto('mario', 'Mario', 'muratore');
  P.contatto('sandro', 'Sandro', 'elettricista');
  P.contatto('ferri', 'Sig.ra Conti', 'cliente Via Catania 41');
  P.contatto('ammc', 'Condominio', 'amministratore');
  P.contatto('kebab', 'Kebab Istanbul', '');
  P.contatto('officina', 'Gommista', 'Tiburtina');
  P.contatto('teleuno', 'TeleUno', '', { nascosto: 1, noReply: 1 });
  P.contatto('corriere', 'Corriere', '', { nascosto: 1, noReply: 1 });
  P.contatto('campo', 'Centro Sportivo', 'Tor Sapienza');

  P.gruppo('g-calcetto', 'Calcetto domenica ⚽', '#2e7d32', ['luca', 'stefano', 'mirko', 'pippo', 'io'], 'Ore 11, Tor Sapienza. Chi paga in ritardo porta le casacche a casa');
  P.gruppo('g-rinaldi', 'Studio Rinaldi 📐', '#1565c0', ['rinaldi', 'claudia', 'io'], 'Cantieri e consegne');
  P.gruppo('g-fanta', 'Fantacalcio 🏆', '#6a1b9a', ['stefano', 'luca', 'mirko', 'pippo', 'giordano', 'benji', 'io'], 'Quota 50 €. Niente piagnistei');

  /* ---------------- Mamma ---------------- */
  P.conv('mamma', '01-01 11:40', `
mamma: Auguri figlio mio. Vieni a pranzo?
io: Auguri mà. Alle 13:30
mamma: Alle 13
io: Allora alle 13:30`);
  P.conv('mamma', '01-21 19:05', `
mamma: Hai fatto le analisi che ti ha detto il medico?
io: Settimana prossima
mamma: Lo dici da ottobre
io: È sempre una settimana prossima`);
  P.conv('mamma', '02-15 12:50', `
mamma: [foto z-a-lasagna] Questa è la tua, passa a prenderla
io: Arrivo stasera
mamma: Riportami le altre teglie. Sono quattro
io: Tre
mamma: QUATTRO`);
  P.conv('mamma', '03-19 09:00', `
mamma: Mi porti le zeppole di San Giuseppe? Quelle fritte
io: Ci sono anche al forno
mamma: Ho detto zeppole, non ginnastica`);
  P.conv('mamma', '05-10 08:30', `
io: Auguri mamma
mamma: Grazie amore. Le rose sono arrivate
mamma: Sei l'unico che si ricorda`);
  P.conv('mamma', '06-14 07:45', `
mamma: Oggi ne avrebbe fatti venticinque
io: Lo so mamma
mamma: Vado al cimitero alle 10. Se vuoi
io: Ci sono`);
  P.conv('mamma', '07-23 20:10', `
mamma: Il condizionatore perde acqua
io: È normale
mamma: Nel salotto?
io: No, quello no. Passo domani`);
  P.conv('mamma', '08-24 13:00', `
mamma: Sei tornato? Mangi abbastanza?
io: Tornato. Mangio troppo
mamma: Bene`);
  P.conv('mamma', '09-21 18:35', `
mamma: Mi serve che mi cambi la lampadina in corridoio
io: Sali sulla sedia
mamma: Alla mia età? Vuoi un funerale?
io: Passo mercoledì`);
  P.conv('mamma', '10-19 21:12', `
mamma: Sei dimagrito
io: Mi hai visto da lontano
mamma: Si vede anche da lontano`);
  P.conv('mamma', '12-08 12:30', `
mamma: Oggi l'albero lo fai?
io: Mamma, no
mamma: Allora lo faccio io a casa tua
io: Non hai le chiavi
mamma: Le ho dal 2019`);

  /* ---------------- Marco non riceve altro: restano solo le sue vecchie chat ---------------- */

  /* ---------------- cugini ---------------- */
  P.conv('gio', '01-03 16:20', `
gio: Ange mi presti il trapano
io: Quello che ti ho prestato a ottobre?
gio: Quello è da un'altra parte
io: Dove
gio: In una dimensione parallela`);
  P.conv('gio', '03-14 19:40', `
gio: Hai visto il derby?
io: Ho visto i primi dieci minuti e mi è bastato
gio: Gufo`);
  P.conv('gio', '04-27 18:00', `
gio: [foto z-a-moto] Tagliando fatto, suona che è una meraviglia
io: La sentiranno a Frosinone
gio: È il suo compito`);
  P.conv('gio', '06-21 23:30', `
gio: Mi servono due braccia sabato, trasloco un armadio
io: Quanto paghi
gio: In pizza
io: Affare fatto`);
  P.conv('gio', '08-30 14:15', `
gio: Bentornato. Ti sei abbronzato o è la luce dello studio?
io: È la luce dello studio
gio: Immaginavo`);
  P.conv('benji', '01-17 10:05', `
io: Benji la macchina fa un rumore davanti a destra
benji: Che rumore
io: Tipo toc
benji: Il toc è il mio preferito, 300 euro
io: Fai 80
benji: Portala e vediamo`);
  P.conv('benji', '01-20 17:30', `
benji: Era un sasso nel copricerchio
io: Quindi
benji: Quindi 20 euro di scienza`);
  P.conv('benji', '05-15 12:40', `
benji: Revisione ti scade a fine mese, non fare il genio
io: Prenotami tu
benji: 28 alle 8. Puntuale`);
  P.conv('benji', '09-08 08:10', `
io: Hai ancora quel compressore? Mi serve per un sopralluogo
benji: Il geometra col compressore. Passa
io: Alle 18`);
  P.conv('silvia', '02-09 21:00', `
silvia: Mi guardi il contratto d'affitto? Ci sono scritte cose strane
io: Mandalo
silvia: [foto z-a-contratto] Pagina 3
io: La clausola sulle pareti è nulla. Il resto è normale`);
  P.conv('silvia', '05-30 00:00', `
io: Auguri cugina
silvia: Preciso come un geometra 😂 grazie
io: Cena?
silvia: La prossima settimana, sono a pezzi`);
  P.conv('silvia', '07-27 19:15', `
silvia: Hai ancora le foto di quando eravamo piccoli al mare?
io: In una scatola da mamma
silvia: Voglio quella con il secchiello in testa
io: La tua o la mia
silvia: Nostra`);
  P.conv('dario', '04-03 18:30', `
dario: Auguri in ritardo di un giorno, il portiere ha un anno in più 🧤
io: Grazie Dario
dario: Offri tu la prossima`);
  P.conv('diana', '01-30 15:20', `
diana: Mi serve un geometra per una crepa in bagno
io: Quanto è larga
diana: Quanto la mia pazienza
io: Allora è urgente`);
  P.conv('fortunato', '03-06 20:00', `
fortunato: Mi fai la planimetria del garage che devo venderlo
io: Mandami la visura
fortunato: La che
io: Lascia, faccio io`);
  P.conv('romina', '04-02 12:00', `
romina: Auguri Angelo
~12:08 io: Grazie. Non pensavo ti ricordassi
~12:11 romina: Ada lo scriveva sul calendario in cucina`);
  P.conv('romina', '04-12 22:40', `
io: Ho saputo adesso che sta male. Se serve qualcosa per la notte, io sono sveglio
~22:46 romina: Grazie. C'è mia zia con lei`);
  P.conv('chiara', '03-22 17:05', `
chiara: Ho ritrovato il tuo ombrello in macchina mia
io: Di quale anno
chiara: Meglio non saperlo`);

  /* ---------------- Luca ---------------- */
  P.conv('luca', '01-04 09:30', `
luca: Sveglia portiere, alle 11 si gioca
io: Fa due gradi
luca: Il pallone non lo sa`);
  P.conv('luca', '02-01 14:20', `
luca: Mano a posto?
io: Gonfia ma si muove
luca: Ghiaccio e birra
io: In quest'ordine?`);
  P.conv('luca', '04-14 09:15', `
luca: Fratè ho saputo. Mi dispiace tanto
io: Grazie Lu
luca: Domenica non venire se non te la senti. In porta ci metto Mirko e perdiamo con dignità`);
  P.conv('luca', '05-08 22:40', `
luca: Birra?
io: Domattina alle 7 sono in cantiere
luca: Una piccola
io: Dove`);
  P.conv('luca', '08-06 19:00', `
luca: Quando parti
io: Il 10, una settimana in Abruzzo
luca: Montagna ad agosto, che vecchio
io: Che fresco`);
  P.conv('luca', '10-18 13:40', `
luca: Quella parata oggi me la sogno
io: Pure io, mi ha rotto un dito
luca: Eroe`);
  P.conv('luca', '12-04 18:10', `
luca: Regalo di Natale della squadra: ti abbiamo preso una cosa
io: Se è la maglia rosa non la metto
luca: …
io: È la maglia rosa`);

  /* ---------------- Rinaldi e lavoro ---------------- */
  P.conv('rinaldi', '01-08 08:05', `
rinaldi: Angelo buon anno. Alle 9 in Via Tuscolana, il cliente è già agitato
io: Arrivo
rinaldi: Porti il metro laser, quello che funziona`);
  P.conv('rinaldi', '07-31 18:20', `
rinaldi: Chiudiamo dal 10 al 23. Buone ferie
io: Anche a lei geometra
rinaldi: Non spenga il telefono
io: Lo spengo geometra
rinaldi: Almeno lo dica con meno gioia`);
  P.conv('g-rinaldi', '01-14 12:30', `
claudia: Il Comune ha rimandato indietro la CILA di Tuscolana
rinaldi: Motivo
claudia: Manca una firma
rinaldi: Di chi
claudia: Sua
rinaldi: Procediamo a risolvere con discrezione.`);
  P.conv('g-rinaldi', '02-23 08:47', `
io: Sono in cantiere, Mario ha demolito il muro sbagliato
claudia: Quanto sbagliato
io: [foto z-a-muro] Così sbagliato
rinaldi: Arrivo. Nessuno tocchi niente`);
  P.conv('g-rinaldi', '03-31 17:10', `
claudia: Torta in sala riunioni, compio gli anni
rinaldi: Auguri. La CILA di Via Ostiense?
claudia: Domani
io: Auguri Clà, arrivo per la torta e basta`);
  P.conv('g-rinaldi', '06-04 07:55', `
rinaldi: Oggi sopralluogo alle 10 e alle 15. Il casco, Montecchi
io: Il casco ce l'ho
rinaldi: In testa, non in macchina`);
  P.conv('g-rinaldi', '09-02 09:12', `
claudia: Bentornati. La stampante è morta durante le ferie
io: Di caldo
rinaldi: Di vecchiaia. Come tutti noi`);
  P.conv('g-rinaldi', '10-22 16:30', `
io: Sandro dice che il quadro elettrico di Via Catania va rifatto tutto
rinaldi: Preventivo
io: 2.300 più iva
rinaldi: La cliente sverrà. Glielo dica lei che ha un viso gentile`);
  P.conv('g-rinaldi', '12-03 18:45', `
claudia: Cena di Natale il 23, trattoria da Cesare. Confermate
io: Ci sono
rinaldi: Ci sono. Pago io il primo
claudia: Solo il primo?
rinaldi: È un segnale di fiducia nel secondo`);

  P.conv('mario', '02-23 09:30', `
mario: Geometra il muro non era segnato bene
io: Aveva una X rossa grande quanto lei
mario: Ce n'erano due
io: No Mario`);
  P.conv('mario', '06-17 06:50', `
mario: Faccio tardi, raccordo bloccato
io: Quanto
mario: Quanto vuole Dio`);
  P.conv('sandro', '10-22 11:00', `
sandro: Quadro da buttare. Fili degli anni 70
io: Foto
sandro: [foto z-a-quadro] Eccoli, belli eh
io: Manda il preventivo`);
  P.conv('ferri', '09-30 19:20', `
ferri: Geometra le piastrelle arrivate non sono bianco ghiaccio, sono bianco latte
io: Domani porto il campione e controlliamo
ferri: Io il latte lo bevo, non lo calpesto`);
  P.conv('ferri', '11-26 10:15', `
ferri: Quando finiamo? Vorrei fare Natale in casa mia
io: Salvo sorprese il 18
ferri: Di che anno`);

  /* ---------------- gruppi ---------------- */
  P.conv('g-calcetto', '01-09 21:00', `
luca: Domenica chi c'è
stefano: Io
mirko: Io ma zoppo
pippo: Io se mi viene a prendere qualcuno
io: Io. Pippo l'autobus esiste
pippo: Non per me`);
  P.conv('g-calcetto', '02-08 13:30', `
stefano: [foto z-a-squadra] Vittoria 7 a 6, mettetelo agli atti
mirko: Gol decisivo mio
luca: Autogol decisivo tuo, nel primo tempo
io: Ho parato un rigore e nessuno lo dice
pippo: Non l'ho visto`);
  P.conv('g-calcetto', '03-20 19:10', `
luca: Il campo è aumentato: 8 a testa
mirko: Scandalo
stefano: Giochiamo al parco
luca: Con le porte fatte con le felpe, a trent'anni
mirko: Ok pago 8`);
  P.conv('g-calcetto', '05-17 20:00', `
pippo: Chi ha le casacche
io: Chi ha pagato in ritardo
pippo: Ah. Sono io
stefano: E lavale`);
  P.conv('g-calcetto', '06-26 12:00', `
luca: Torneo estivo, 4 squadre, sabato e domenica
io: Con 35 gradi
luca: Premio: un prosciutto
io: Ci sono`);
  P.conv('g-calcetto', '06-28 21:30', `
mirko: Ultimi. Niente prosciutto
stefano: Il prosciutto non meritava noi`);
  P.conv('g-calcetto', '09-11 18:00', `
luca: Si ricomincia domenica. Certificati medici, tutti
pippo: Il mio è del 2023
luca: Pippo`);
  P.conv('g-calcetto', '11-13 20:20', `
stefano: Domenica piove
luca: Si gioca
mirko: Piove forte
luca: Si gioca forte`);
  P.conv('g-fanta', '01-12 08:20', `
mirko: Il mio attaccante si è rotto scendendo dal pullman
gio: Condoglianze alla tua classifica
benji: Io primo, per la cronaca
stefano: Nessuno ha chiesto la cronaca`);
  P.conv('g-fanta', '05-25 22:00', `
benji: CAMPIONE 🏆
gio: Arbitraggio vergognoso
benji: È il fantacalcio, non c'è l'arbitro
gio: E allora chi è stato`);
  P.conv('g-fanta', '08-28 21:00', `
stefano: Asta domenica sera a casa mia. Portate da bere e i 50
pippo: I 50 dell'anno scorso valgono
stefano: No`);
  P.conv('g-fanta', '12-07 08:30', `
luca: Gio sei ultimo
gio: Sto accumulando sfortuna per gennaio`);

  P.conv('stefano', '07-09 13:00', `
stefano: Hai un amico idraulico?
io: Ho un amico che si crede idraulico
stefano: Dammelo lo stesso`);

  /* ---------------- altre chiacchiere ---------------- */
  P.conv('mamma', '02-04 18:00', `
mamma: Il telefono non mi fa più le foto
io: Hai il dito sull'obiettivo
mamma: ...
mamma: Ora le fa`);
  P.conv('mamma', '04-22 20:15', `
mamma: Hai mangiato?
io: Sì
mamma: Cosa
io: Cibo
mamma: Domani vieni a cena`);
  P.conv('mamma', '08-12 19:30', `
mamma: Com'è lì
io: Fresco. Dormo con la coperta
mamma: Mandami una foto
io: [foto z-a-majella] Ecco
mamma: Bello. Non andare sui precipizi`);
  P.conv('mamma', '10-31 11:20', `
mamma: Domani andiamo a trovare tuo fratello?
io: Sì. Passo alle 9
mamma: Porta i crisantemi, quelli bianchi`);
  P.conv('mamma', '11-22 12:40', `
mamma: Ho trovato le tue pagelle delle medie
io: Buttale
mamma: "Intelligente ma parla poco". Non sei cambiato`);
  P.conv('luca', '01-23 22:15', `
luca: Ho conosciuto una
io: Dove
luca: Alle poste
io: Romantico
luca: Aveva il numero prima del mio. Me l'ha dato`);
  P.conv('luca', '02-20 13:00', `
io: Come va con quella del numero
luca: Mi ha chiesto se ho un lavoro serio
io: E tu
luca: Ho risposto che gioco a calcetto
io: Geniale`);
  P.conv('luca', '03-28 18:40', `
luca: Mi aiuti a prendere un mobile all'Ikea domani
io: Di che misura
luca: Grande
io: In macchina mia non ci sta il grande
luca: Ci sta se guidi con la testa fuori`);
  P.conv('luca', '05-31 22:30', `
luca: Finale di coppa da me
io: Porto le birre
luca: E la pizza
io: Quella la paghi tu
luca: Dividiamo e non discutere`);
  P.conv('luca', '07-18 11:00', `
luca: Mare?
io: Con questo traffico arriviamo a settembre
luca: Piscina di mia zia
io: Tua zia lo sa?
luca: Lo saprà`);
  P.conv('luca', '09-14 09:10', `
luca: Ginocchio?
io: Gonfio
luca: Hai 33 anni, benvenuto`);
  P.conv('luca', '11-09 21:50', `
luca: Ti vedo poco ultimamente
io: Lavoro
luca: Il sabato sera?
io: Straordinari
luca: Mh. Quando vuoi parlare sto qua`);
  P.conv('rinaldi', '03-03 07:45', `
rinaldi: Montecchi il cliente di Tuscolana vuole il parquet in bagno
io: Gliel'ho sconsigliato
rinaldi: Glielo risconsigli. Per iscritto`);
  P.conv('rinaldi', '05-26 19:10', `
rinaldi: Domani mi sostituisce lei in Comune. Sportello 4
io: Che devo dire
rinaldi: Il meno possibile`);
  P.conv('rinaldi', '11-18 08:00', `
rinaldi: Via Catania: la signora ha chiamato alle 7. Alle sette.
io: Ha chiamato anche me alle 6:50
rinaldi: Allora siamo pari. Passi lei`);
  P.conv('g-rinaldi', '04-08 11:30', `
claudia: Ho finito la carta del plotter
rinaldi: Se ne ordina
claudia: L'avevo detto a marzo
rinaldi: A marzo non ero pronto ad ascoltare`);
  P.conv('g-rinaldi', '07-08 14:00', `
io: In cantiere ci sono 41 gradi
claudia: In studio 26, ti pensiamo
io: Pensatemi con l'acqua`);
  P.conv('g-rinaldi', '11-10 09:00', `
claudia: Il cliente di Ostiense ha pagato il saldo!
rinaldi: Verificate
claudia: Verificato
rinaldi: Allora offro il caffè. Uno da dividere`);
  P.conv('g-calcetto', '01-30 19:45', `
mirko: Ho comprato scarpette nuove
stefano: Segnano da sole?
mirko: Si spera
luca: Domenica le sporchiamo bene`);
  P.conv('g-calcetto', '04-17 18:30', `
luca: Domenica salta, campo occupato da un compleanno
pippo: Di chi
luca: Di un bambino di sei anni
io: Possiamo sfidarlo
stefano: Perdiamo`);
  P.conv('g-calcetto', '07-24 21:00', `
stefano: Ultima prima delle ferie, poi pizza
mirko: Pizza sì, partita vediamo
io: Con 36 gradi in porta svengo con eleganza`);
  P.conv('g-calcetto', '10-16 17:20', `
luca: Mancano due per domenica
io: Chiedo a Benji
pippo: Benji non corre
io: Non ho detto che corre`);
  P.conv('g-calcetto', '12-11 20:00', `
luca: Domenica ultima del girone, poi si riprende a gennaio
mirko: Cena di squadra?
stefano: 21 dicembre
io: Ci sono se sopravvivo alle feste in famiglia`);
  P.conv('g-fanta', '02-16 09:00', `
pippo: Ho schierato un infortunato
benji: Di nuovo
pippo: Era in forma nel mio cuore`);
  P.conv('g-fanta', '10-05 08:15', `
stefano: Mirko 41 punti. Un record al contrario
mirko: Il campionato è lungo
gio: Pure l'agonia`);
  P.conv('gio', '02-11 20:00', `
gio: Pizza da me venerdì, porta il vino
io: Rosso o bianco
gio: Tanto`);
  P.conv('gio', '05-20 13:30', `
gio: Mi misuri il box? Voglio farci stare la moto e il banco da lavoro
io: Passo sabato col metro
gio: E il trapano?
io: Il trapano ce l'HAI TU`);
  P.conv('gio', '07-12 18:00', `
gio: Pizza stasera? Offro io
io: Tu offri. Stai bene?
gio: Era un modo di dire`);
  P.conv('benji', '03-21 16:00', `
benji: Domenica grigliata in officina, porta le sedie
io: Quante
benji: Tutte quelle che hai
io: Due`);
  P.conv('benji', '06-23 08:30', `
io: L'aria condizionata soffia caldo
benji: Gas finito. 60 euro
io: E la scienza?
benji: La scienza è compresa`);
  P.conv('benji', '11-02 19:00', `
benji: Ti lascio da parte le gomme buone per l'inverno
io: Grazie Benji
benji: Non dirlo a nessuno che sono gentile`);
  P.conv('silvia', '04-19 17:40', `
silvia: Vado a vedere un appartamento, vieni a fare il geometra cattivo?
io: A che ora
silvia: Alle 18:30
io: Arrivo col muso lungo`);
  P.conv('silvia', '04-19 21:00', `
io: Non prenderlo. Muffa dietro l'armadio
silvia: Come hai fatto a guardare dietro l'armadio
io: Mestiere`);
  P.conv('silvia', '09-25 20:20', `
silvia: Il rubinetto della cucina perde
io: Chiudi sotto il lavello e domani passo
silvia: Sotto dove
io: Passo stasera`);
  P.conv('claudia', '01-29 18:10', `
claudia: Hai lasciato il casco sulla mia sedia
io: Lo stavo custodendo
claudia: Lo custodisci altrove`);
  P.conv('claudia', '06-12 13:00', `
claudia: Panino?
io: Mortadella
claudia: Il solito. Che uomo prevedibile`);
  P.conv('claudia', '10-06 09:00', `
claudia: Sei in ritardo e Rinaldi guarda la tua scrivania
io: Digli che sono in Comune
claudia: Gli ho detto che sei al bar. Gli dico sempre la verità`);
  P.conv('mario', '04-21 07:10', `
mario: Geometra oggi porto il mio nipote ad aiutare
io: Ha il patentino sicurezza?
mario: Ha tanta voglia
io: Resta a casa`);
  P.conv('sandro', '05-05 15:00', `
sandro: Le tracce in Via Ostiense sono fatte
io: Prima di chiudere voglio le foto
sandro: Sempre con ste foto`);
  P.conv('stefano', '03-02 21:00', `
stefano: Mi serve la planimetria del bagno, lo rifaccio
io: Passa in studio
stefano: Quanto mi costa
io: Una birra media`);
  P.conv('stefano', '10-24 18:45', `
stefano: Concerto il mese prossimo, ho un biglietto in più
io: Chi suona
stefano: Una cover band di Vasco
io: Quasi Vasco. Ci sto`);
  P.conv('pippo', '02-06 19:00', `
pippo: Mi passi a prendere domenica
io: Prendi la metro
pippo: La metro non mi vuole bene`);
  P.conv('pippo', '09-18 12:00', `
pippo: Certificato fatto
io: Miracolo
pippo: Sono sano, sono quasi offeso`);
  P.conv('mirko', '07-02 22:00', `
mirko: Mi presti 20 euro, domani te li ridò
io: Come quelli di aprile
mirko: Quelli erano un altro domani`);
  P.conv('ferri', '10-14 17:00', `
ferri: Ho cambiato idea sul colore del corridoio
io: È già tinteggiato
ferri: Ho cambiato idea comunque`);
  P.conv('ferri', '12-10 12:30', `
ferri: Geometra le porto un panettone se finite in tempo
io: Questa è corruzione, signora
ferri: Funziona?
io: Molto`);
  P.conv('diana', '08-04 19:30', `
diana: La crepa è tornata
io: La crepa o la pazienza
diana: Tutte e due`);

  /* ---------------- SMS ---------------- */
  [['teleuno', '01-02 09:00', 'TeleUno: la tua offerta Giga 150 si è rinnovata. Costo 11,99 EUR.'],
    ['banca', '01-10 09:02', 'BancaSmart: accredito di 1.720,00 EUR da STUDIO RINALDI.'],
    ['corriere', '02-17 08:05', 'Il tuo pacco è in consegna oggi.'],
    ['campo', '03-18 10:00', 'Centro Sportivo Tor Sapienza: dal 1° aprile il campo costa 80 EUR l\'ora.'],
    ['officina', '04-04 09:30', 'Gommista Tiburtina: è ora del cambio gomme estive. Prenoti al banco.'],
    ['banca', '05-21 18:44', 'BancaSmart: la carta *5520 è stata usata per 94,00 EUR presso CARBURANTI AURELIA.'],
    ['teleuno', '07-01 09:00', 'TeleUno: hai attivato il roaming UE incluso.'],
    ['corriere', '09-12 12:40', 'Consegna non riuscita. Nuovo tentativo lunedì.'],
    ['officina', '11-10 09:30', 'Gommista Tiburtina: obbligo gomme invernali dal 15/11.'],
  ].forEach(([c, t, x]) => P.sms(c, t, x));
  P.sms('kebab', '03-27 21:10', 'Uno completo senza cipolla, passo tra 10 min', true);
  P.sms('kebab', '03-27 21:11', 'ok capo');

  /* ---------------- chiamate ---------------- */
  P.chiamateACaso(['anna', 'anna', 'anna', 'luca', 'luca', 'rinaldi', 'rinaldi', 'claudia', 'giordano', 'benjamin', 'silvia', 'mario', 'sandro', 'ferri', 'stefano'], 190);
  P.chiamate(`
04-13 08:02|anna|in|6:40
04-13 08:15|rinaldi|out|1:12
06-14 08:00|anna|in|4:05
02-23 08:50|rinaldi|in|3:30
02-23 08:58|mario|out|0:55`);

  /* ---------------- mail ---------------- */
  const M = (t, n, a, o, x) => P.mail(t, n, a, o, x);
  const R = ['Geom. Rinaldi', 'rinaldi@studiorinaldi.it'];
  M('01-07 08:00', ...R, 'Pratiche in corso al 7 gennaio', 'Montecchi,\nle allego l\'elenco. Tuscolana e Ostiense sono sue. Catania 41 la seguiamo insieme da settembre.\n\nR.');
  M('01-19 10:10', 'Spotifai', 'no-reply@spotifai.com', 'Il tuo anno in musica', 'Nel 2025 hai ascoltato 14.220 minuti. La tua canzone: Anima fragile.');
  M('02-03 09:20', 'Collegio dei Geometri di Roma', 'segreteria@geometri.example.it', 'Quota annuale 2026', 'La quota di iscrizione di 320,00 EUR è in scadenza il 28 febbraio.');
  M('02-12 07:00', 'Luce & Gas Roma', 'bollette@lucegasroma.it', 'Bolletta di gennaio disponibile', 'Importo: 71,60 EUR. Addebito automatico il 27/02.');
  M('03-02 16:30', 'Centro Sportivo Tor Sapienza', 'info@cstorsapienza.it', 'Certificato medico agonistico in scadenza', 'Il suo certificato scade il 31/03. Senza rinnovo non sarà possibile accedere al campo.');
  M('03-25 11:45', 'Assicurazioni Tevere', 'polizze@tevereass.it', 'Rinnovo RC auto', 'La sua polizza scade il 15/04. Premio proposto: 486,00 EUR.');
  M('04-15 18:00', ...R, 'Condoglianze', 'Angelo,\nle sono vicino. Torni quando se la sente, i cantieri aspettano.\nR.');
  M('05-06 09:00', 'Amazzonia.it', 'offerte@amazzonia.it', 'Offerte attrezzi e fai da te', 'Fino al 30% su trapani, avvitatori e livelle.');
  M('06-09 14:20', 'Collegio dei Geometri di Roma', 'formazione@geometri.example.it', 'Corso sicurezza cantieri – crediti formativi', 'Il 18 e 19 giugno, 8 ore, 4 crediti. Posti limitati.');
  M('07-02 15:10', 'Agriturismo La Majella', 'info@lamajella.it', 'Prenotazione confermata 10–17 agosto', 'Camera singola, mezza pensione. Caparra ricevuta: 100,00 EUR. Vi aspettiamo a Caramanico.');
  M('09-04 08:15', 'Centro Sportivo Tor Sapienza', 'info@cstorsapienza.it', 'Calendario del campionato amatori', 'Si gioca la domenica alle 11. Prima giornata il 13 settembre.');
  M('10-09 07:00', 'Luce & Gas Roma', 'bollette@lucegasroma.it', 'Bolletta di settembre disponibile', 'Importo: 58,30 EUR.');
  M('11-04 10:00', 'Assicurazioni Tevere', 'polizze@tevereass.it', 'Attestato di rischio', 'Disponibile nella sua area personale. Classe di merito: 4.');
  M('12-02 17:40', 'Claudia – Studio Rinaldi', 'claudia@studiorinaldi.it', 'Cena di Natale: menu', 'Antipasto misto, un primo a scelta, abbacchio o verdure, dolce. Rispondi con eventuali allergie (la paura di Rinaldi non vale).');
  ['01-26', '03-09', '04-27', '06-22', '07-27', '09-28', '11-16'].forEach((g, i) => M(g + ' 06:45', 'Edilizia Oggi', 'news@ediliziaoggi.example.it', ['Bonus ristrutturazioni: le regole 2026', 'Catasto: cosa cambia', 'Cappotto termico, gli errori più comuni', 'Sicurezza in cantiere d\'estate', 'Salva casa: chiarimenti', 'CILA e SCIA senza confusione', 'Infissi e detrazioni'][i], 'La newsletter per tecnici dell\'edilizia: norme, casi pratici e materiali.'));
  P.inviata('01-15 18:20', 'ufficio.tecnico@comune.example.it', 'Integrazione CILA Via Tuscolana', 'Buonasera, allego la CILA firmata. Cordiali saluti,\nGeom. A. Montecchi');
  P.inviata('06-30 17:00', 'info@lamajella.it', 'Disponibilità agosto', 'Buonasera, avete una singola dal 10 al 17 agosto con mezza pensione? Grazie');
  P.inviata('10-23 09:30', 'sig.ra.conti@posta.example.it', 'Preventivo quadro elettrico', 'Gentile signora, allego il preventivo per il rifacimento del quadro. Mi dica quando possiamo parlarne.\nAngelo');

  /* ---------------- calendario ---------------- */
  P.ogni(7, '01-04 11:00', '08-02', 'Calcetto', 'Tor Sapienza', '#2e7d32', ['04-05', '04-19', '06-14']);
  P.ogni(7, '09-13 11:00', '12-13', 'Calcetto', 'Tor Sapienza', '#2e7d32');
  P.eventi(`
01-01 13:00|Pranzo da mamma|
01-08 09:00|Sopralluogo Via Tuscolana|Via Tuscolana 812|#1565c0
01-27 08:00|Analisi del sangue (stavolta davvero)|Poliambulatorio
02-02 20:30|Compleanno Gio (35)|
02-23 08:30|Demolizione tramezzi|Via Ostiense 150|#1565c0
02-28|Quota Collegio Geometri — scadenza||#6d4c41
03-19|Zeppole per mamma|
03-31 17:00|Torta di Claudia|Studio Rinaldi
04-02|Il mio compleanno 🎂||#ec407a
04-14|Scadenza RC auto||#6d4c41
04-15 11:00|Funerale|Parrocchia di Santa Maria
05-10|Festa della mamma|
05-28 08:00|Revisione auto|Carrozzeria di Benji
05-30|Compleanno Silvia 🎂||#d81b60
06-14 10:00|Cimitero con mamma|Campo Verano|#5e35b1
06-18 09:00|Corso sicurezza cantieri|Collegio Geometri
06-19 09:00|Corso sicurezza cantieri|Collegio Geometri
06-27 15:00|Torneo estivo|Tor Sapienza|#2e7d32
08-10|Ferie — Abruzzo|Caramanico|#00838f
08-17|Rientro|
08-30 20:30|Asta fantacalcio|Da Stefano
09-02 09:00|Si riapre lo studio|Via Catania 12|#1565c0
09-30 08:30|Consegna piastrelle|Via Catania 41|#1565c0
10-22 11:00|Sandro — quadro elettrico|Via Catania 41|#1565c0
11-14 09:00|Cambio gomme|Gommista Tiburtina
12-18 09:00|Fine lavori (speriamo)|Via Catania 41|#1565c0`);

  /* ---------------- note ---------------- */
  P.nota('01-11 22:00', 'Cose per casa', '· guarnizione doccia\n· due lampadine E27\n· riprendere il trapano (da Gio, buona fortuna)\n· rispondere al condominio');
  P.nota('02-08 23:10', 'Formazione calcetto', 'Porta: io\nDietro: Stefano, Mirko (se cammina)\nDavanti: Luca, Pippo\nCambi: nessuno, mai, per principio');
  P.nota('02-23 19:00', 'Via Ostiense — verbale', 'Demolito tramezzo non previsto (cucina/ingresso).\nRipristino a carico impresa.\nCliente informato alle 11:20. Ha preso bene: no.');
  P.nota('04-02 23:30', '33', 'Regali ricevuti: una maglia da portiere, una cravatta (mamma), una pianta grassa (Silvia: "così non la ammazzi").');
  P.nota('05-12 08:20', 'Misure Via Catania 41', 'Soggiorno 5,20 × 4,10\nCamera 3,80 × 3,60\nCorridoio 1,15 × 6,40\nAltezza 3,02\nFinestre: 4, tutte da cambiare', {});
  P.nota('07-03 21:30', 'Zaino Abruzzo', '☐ scarponi\n☐ k-way\n☐ carica batterie\n☑ prenotazione\n☐ un libro');
  P.nota('09-16 07:40', 'Fanta — asta', 'Speso 480 su 500.\nPortiere: preso quello sbagliato, ironia della sorte.');
  P.nota('10-23 10:00', 'Preventivo quadro', 'Materiali 980\nManodopera 1.320\nTotale 2.300 + iva\nSconto massimo: 100 (Rinaldi dice 0)');
  P.nota('11-20 19:10', 'Regali di Natale', 'Mamma: coperta elettrica\nSilvia: la foto col secchiello, incorniciata\nLuca: calzettoni orrendi\nClaudia: tazza');
  P.nota('12-06 13:00', 'Spesa', 'pasta\nuova\ncaffè\ncarta igienica\nbirre x domenica');

  /* ---------------- foto ---------------- */
  const S = P.scatto;
  S('z-a-capodanno', '01-01 00:06', 'luci', 'Roma', 'Fuochi d\'artificio dal balcone', '');
  S('z-a-campo', '01-04 10:50', 'citta', 'Tor Sapienza', 'Campo da calcetto con la brina', '');
  S('z-a-tuscolana', '01-08 09:20', 'citta', 'Via Tuscolana', 'Stanza in ristrutturazione, pareti scrostate', '');
  S('z-a-squadra', '02-08 12:55', 'gruppo', 'Tor Sapienza', 'Cinque amici sudati sul campo da calcetto (persone: da fornire)', '7 a 6', { cartella: 'WazzApp' });
  S('z-a-lasagna', '02-15 12:50', 'cibo', '', 'Teglia di lasagne', '', { cartella: 'WazzApp' });
  S('z-a-muro', '02-23 08:46', 'citta', 'Via Ostiense', 'Muro demolito a metà, macerie per terra', '');
  S('z-a-neve', '03-01 11:30', 'citta', 'Terminillo', 'Montagna innevata', '');
  S('z-a-garage', '03-07 15:00', 'auto', 'Casal Bertone', 'Garage vuoto con la saracinesca alzata', '');
  S('z-a-torta', '04-02 21:20', 'cibo', 'Casa', 'Torta con candeline: 33', '');
  S('z-a-moto', '04-27 18:00', 'auto', '', 'Moto appena lavata davanti a un\'officina', '', { cartella: 'WazzApp' });
  S('z-a-tramonto', '05-19 19:50', 'citta', 'Ponte Lanciani', 'Tramonto sulla ferrovia', '');
  S('z-a-carbonara', '06-05 21:15', 'cibo', 'Casa', 'Padella di carbonara', 'Fatta bene, finalmente');
  S('z-a-torneo', '06-27 17:40', 'citta', 'Tor Sapienza', 'Porta da calcio vista da dietro la rete', '');
  S('z-a-cantiere-estate', '07-15 13:10', 'citta', 'Via Catania', 'Impalcatura sotto il sole', '');
  S('z-a-majella', '08-11 09:30', 'citta', 'Majella', 'Sentiero di montagna', '');
  S('z-a-lago', '08-12 15:00', 'mare', 'Lago di Scanno', 'Lago di montagna con riflessi', '');
  S('z-a-gregge', '08-13 11:20', 'citta', 'Abruzzo', 'Pecore che attraversano la strada', 'Traffico');
  S('z-a-arrosticini', '08-14 20:40', 'cibo', 'Caramanico', 'Vassoio di arrosticini', '');
  S('z-a-gatto', '09-17 18:30', 'ritratto', 'Casal Bertone', 'Gatto rosso su un muretto', '');
  S('z-a-piastrelle', '09-30 09:10', 'regali', 'Via Catania 41', 'Due piastrelle bianche a confronto', '');
  S('z-a-quadro', '10-22 11:02', 'citta', 'Via Catania 41', 'Vecchio quadro elettrico con fili aggrovigliati', '', { cartella: 'WazzApp' });
  S('z-a-pioggia', '11-15 11:20', 'citta', 'Tor Sapienza', 'Campo allagato', 'Si gioca forte');
  S('z-a-intonaco', '12-09 16:00', 'citta', 'Via Catania 41', 'Parete appena intonacata', '');
  P.foto('z-a-contratto', '02-09 21:02', 'documento', '', '', { testata: 'Contratto di locazione ad uso abitativo', titolo: 'Pagina 3 di 6', colore: '#455a64', testo: 'Art. 7 – Il conduttore si impegna a non tinteggiare le pareti di colore diverso dal bianco.\n\nArt. 8 – Le piccole manutenzioni sono a carico del conduttore.\n\nArt. 9 – È consentita la detenzione di animali domestici.' }, { cartella: 'WazzApp' });
  P.foto('z-a-sc-ferramenta', '05-12 12:30', 'scontrino', 'Ferramenta', '', { negozio: 'FERRAMENTA CASAL BERTONE', sotto: 'Roma', righe: ['12/05/2026  12:28', '', 'METRO 5 m ....... 7,90', 'TASSELLI x100 ... 6,50', 'NASTRO CARTA .... 3,20', '', 'TOTALE EUR ..... 17,60'] });
  P.foto('z-a-sc-bar', '07-15 08:05', 'scontrino', '', '', { negozio: 'BAR CATANIA', sotto: 'Via Catania · Roma', righe: ['15/07/2026  08:03', '', '4 x CAFFE ....... 4,80', '3 x CORNETTO .... 3,90', '', 'TOTALE EUR ...... 8,70'] });
  P.foto('z-a-sch-fanta', '05-25 22:05', 'schermata', '', 'Screenshot', { titolo: 'Fantacalcio · classifica finale', testo: '1. Benji FC ........ 71\n2. Real Stefano .... 68\n3. Atletico Ange ... 64\n4. Mirko United .... 59\n5. Pippo 1927 ...... 51\n6. Gio Racing ...... 44' }, { disp: 'Screenshot' });
  P.foto('z-a-misure', '05-12 08:25', 'carta', 'Via Catania 41', '', { testo: 'sogg. 5,20 x 4,10\ncamera 3,80 x 3,60\ncorr. 1,15 x 6,40\nh 3,02' });

  /* ---------------- Instaframe ---------------- */
  P.post('02-08 14:00', 'z-a-squadra', '7 a 6 e un rigore parato (nessuno lo dice)', 'luca.portiere e altri 28', [['luca.portiere', 'non l\'ho visto'], ['silvia.mntc', 'bravo cugino']]);
  P.post('04-03 10:00', 'z-a-torta', '33. Grazie a tutti', 'silvia.mntc e altri 61', [['gio.montecchi', 'vecchio']]);
  P.post('08-13 12:00', 'z-a-gregge', 'Ora di punta in Abruzzo', 'luca.portiere e altri 39');
  P.storiaIg('01-04 10:52', 'z-a-campo', 'due gradi');
  P.storiaIg('02-23 09:00', 'z-a-muro', 'lunedì');
  P.storiaIg('06-05 21:17', 'z-a-carbonara', '');
  P.storiaIg('08-11 09:35', 'z-a-majella', 'zero campo, bellissimo');
  P.storiaIg('11-15 11:22', 'z-a-pioggia', '⚽🌧');
  P.feed('01-02 13:00', 'silvia', 'z-f-a1', 'cibo', 'Tavola apparecchiata dopo il pranzo', 'Superstiti', 'angelo.mntc e altri 33');
  P.feed('02-03 10:00', 'giordano', 'z-f-a2', 'auto', 'Una moto con un fiocco sul manubrio', '35 e non sentirli', 'angelo.mntc e altri 74');
  P.feed('03-15 18:00', 'luca', 'z-f-a3', 'citta', 'Pallone al centro del campo', 'Domenica', 'angelo.mntc e altri 19');
  P.feed('05-01 16:00', 'giordano', 'z-f-a4', 'auto', 'Una moto parcheggiata su una strada di campagna', 'Primo giro dell\'anno 🏍', 'dario_mntc e altri 62');
  P.feed('05-31 12:00', 'silvia', 'z-f-a5', 'ritratto', 'Mazzo di peonie', 'Compleanno riuscito', 'angelo.mntc e altri 47');
  P.feed('04-06 18:30', 'romina', 'z-f-a6', 'citta', 'Ulivi e muretto a secco al tramonto', 'Casa.', 'vale.mor e altri 57');
  P.feed('10-11 12:00', 'romina', 'z-f-a7', 'citta', 'Viale pieno di foglie gialle', 'ottobre 🍂', 'chiaracap e altri 29');
  P.feed('09-20 13:00', 'luca', 'z-f-a8', 'cibo', 'Panino enorme', 'Recupero post partita', 'angelo.mntc e altri 22');
  P.feed('11-02 10:00', 'giordano', 'z-f-a9', 'citta', 'Strada di montagna con nebbia', 'Ultimo giro', 'angelo.mntc e altri 40');
  P.feed('12-08 15:00', 'silvia', 'z-f-a10', 'luci', 'Albero di Natale piccolo', 'Fatto (con il gatto contrario)', 'angelo.mntc e altri 30');
  P.dm('dm-luca', 'luca.portiere', 'luca', 'Luca', '03-11 23:20', `
luca: Guarda questa papera in Serie A, mi ha ricordato te
io: Blocco il profilo`);
  P.dm('dm-silvia', 'silvia.mntc', 'silvia', 'Silvia Montecchi', '07-28 21:00', `
silvia: Trovata la foto del secchiello?
io: Trovata. Ci vuole un riscatto
silvia: Quanto
io: Una cena`);

  /* ---------------- banca ---------------- */
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  P.mensile(10, '09:00', 'Stipendio Studio Rinaldi', 1720, 'Entrate', { ic: 'work' }, 'stipendio');
  P.mensile(1, '08:00', i => 'Affitto ' + MESI[i], -540, 'Casa', { ic: 'home' }, 'affitto');
  P.mensile(2, '06:30', 'TeleUno ricarica', -11.99, 'Utenze', { ic: 'smartphone' });
  P.mensile(5, '07:00', 'Spotifai Premium', -10.99, 'Svago', { ic: 'music_note' });
  P.mensile(27, '07:10', 'Luce & Gas Roma', i => -[68.2, 71.6, 63.4, 55, 47.9, 52.3, 66.1, 61, 58.3, 57.2, 69.4, 82.5][i], 'Utenze', { ic: 'bolt' });
  P.mov('02-26 12:00', 'Collegio dei Geometri – quota', -320, 'Servizi');
  P.mov('04-10 10:00', 'Assicurazioni Tevere – RC auto', -486, 'Trasporti', { ic: 'directions_car' });
  P.mov('06-30 17:05', 'Agriturismo La Majella – caparra', -100, 'Svago');
  P.mov('08-17 10:00', 'Agriturismo La Majella – saldo', -392, 'Svago');
  P.mov('08-30 22:00', 'Quota fantacalcio a Stefano', -50, 'Svago');
  P.mov('11-14 10:30', 'Gommista Tiburtina', -88, 'Trasporti', { ic: 'directions_car' });
  P.spese(250, [['Carburanti Aurelia', 30, 70, 'Trasporti', 'local_gas_station'], ['Carburanti Aurelia', 30, 70, 'Trasporti', 'local_gas_station'], ['Bar Catania', 1.2, 9, 'Ristoranti'], ['Bar Catania', 1.2, 9, 'Ristoranti'], ['Supermercato Pewex', 9, 44, 'Cibo e spesa'], ['Supermercato Pewex', 9, 44, 'Cibo e spesa'], ['Kebab Istanbul', 5, 9, 'Ristoranti'], ['Centro Sportivo – campo', 8, 8.01, 'Svago', 'sports_soccer'], ['Ferramenta Casal Bertone', 4, 38, 'Casa'], ['Pub Il Barone', 8, 24, 'Ristoranti'], ['Pasticceria Mazzoni', 4, 16, 'Cibo e spesa']]);

  /* ---------------- acquisti ---------------- */
  [['01-13', 'Metro laser, portata 40 m', '34,90 €', 'straighten', '#1565c0'], ['02-01', 'Ginocchiere da portiere', '16,50 €', 'sports_soccer', '#2e7d32'], ['03-12', 'Scarpe antinfortunistiche n. 43', '58,00 €', 'hiking', '#6d4c41'], ['05-08', 'Casco da cantiere bianco', '19,90 €', 'construction', '#f9a825'], ['07-04', 'Zaino da trekking 30 l', '42,00 €', 'backpack', '#2e7d32'], ['09-09', 'Guarnizione doccia universale', '8,40 €', 'shower', '#546e7a'], ['10-05', 'Powerbank 10.000 mAh', '21,90 €', 'battery_charging_full', '#37474f'], ['11-27', 'Coperta elettrica matrimoniale', '39,90 €', 'bed', '#8d6e63']]
    .forEach(([g, a, pr, ic, col]) => P.ordine(g + ' 22:10', a, pr, ic, col));

  /* ---------------- navigazione ---------------- */
  [['01-03 17:00', 'come recuperare un trapano prestato'], ['01-14 13:00', 'CILA firma mancante integrazione'], ['02-01 15:00', 'dito gonfio dopo parata ghiaccio quanto'], ['02-24 07:30', 'ripristino tramezzo costo al mq'], ['03-06 20:30', 'visura catastale garage online'], ['03-26 21:00', 'rc auto preventivo online'], ['05-12 09:00', 'altezza minima abitabile roma'], ['06-06 22:00', 'carbonara senza frittata'], ['07-01 21:00', 'sentieri majella facili'], ['08-09 23:00', 'meteo caramanico terme'], ['09-09 20:00', 'guarnizione doccia come si cambia'], ['10-22 14:00', 'rifacimento quadro elettrico prezzo'], ['11-13 20:30', 'meteo domenica roma est'], ['11-26 21:00', 'coperta elettrica consumi']]
    .forEach(([t, q]) => P.cercato(t, q));
  [['01-14 13:02', 'CILA: integrazione documentale', 'www.ediliziaoggi.it/cila-integrazione'], ['02-24 07:32', 'Quanto costa rifare un tramezzo', 'www.prezziedilizia.it/tramezzo'], ['03-06 20:32', 'Visura catastale telematica', 'www.agenziaentrate.gov.it/visure'], ['04-18 11:00', 'Serie A: risultati e classifica', 'www.gazzetta.it/calcio'], ['06-06 22:01', 'La carbonara perfetta', 'www.cucinaitaliana.it/carbonara'], ['07-01 21:02', '10 sentieri sulla Majella per tutti', 'www.parcomajella.it/sentieri'], ['07-01 21:30', 'Agriturismo La Majella – Caramanico', 'www.lamajella.it'], ['08-29 18:00', 'Quotazioni fantacalcio 2026/27', 'www.fantacalcio.it/quotazioni'], ['10-22 14:03', 'Quadro elettrico: norme e costi', 'www.elettricofacile.it/quadro'], ['11-26 21:04', 'Coperte elettriche: guida alla scelta', 'www.casaepulito.it/coperte'], ['12-07 08:35', 'Serie A: risultati e classifica', 'www.gazzetta.it/calcio']]
    .forEach(([t, ti, u]) => P.web(t, ti, u));

  /* ---------------- spostamenti ---------------- */
  const casa = ['Casa', 'Casal Bertone, Roma'], studio = ['Studio Rinaldi', 'Via Catania 12'];
  P.giornate([
    { festa: false, tappe: [['07:30', 'In auto', '', '18 min', 'directions_car'], ['07:55', ...studio, '9 h 20 min', 'work'], ['17:30', 'In auto', '', '24 min', 'directions_car'], ['18:00', ...casa, '', 'home']] },
    { festa: false, tappe: [['07:50', 'Bar Catania', 'Via Catania 20', '12 min', 'local_cafe'], ['08:10', 'Cantiere Via Tuscolana', 'Via Tuscolana 812', '4 h 30 min', 'construction'], ['13:10', ...studio, '4 h 40 min', 'work'], ['18:20', ...casa, '', 'home']] },
    { festa: false, tappe: [['08:00', ...studio, '1 h', 'work'], ['09:20', 'Cantiere Via Ostiense', 'Via Ostiense 150', '6 h', 'construction'], ['15:50', 'Ferramenta', 'Via di Casal Bertone', '20 min', 'hardware'], ['16:30', ...casa, '', 'home']] },
    { festa: false, tappe: [['08:00', ...studio, '9 h', 'work'], ['17:40', 'Pub Il Barone', 'Via Tiburtina 300', '1 h 20 min', 'sports_bar'], ['19:20', ...casa, '', 'home']] },
    { festa: true, tappe: [['10:35', 'Centro Sportivo Tor Sapienza', 'Via di Tor Sapienza', '1 h 40 min', 'sports_soccer'], ['13:10', 'Mamma', 'Via Lanciani, Roma', '2 h 30 min', 'favorite']] },
    { festa: true, tappe: [['11:30', 'Mercato di Casal Bertone', 'Casal Bertone', '30 min', 'storefront'], ['12:15', ...casa, '', 'home']] },
  ], 2, [['04-12', '04-16'], ['06-14', '06-14'], ['08-09', '08-23']]);

  /* ---------------- Fit ---------------- */
  P.passi(3800, 13200);

  /* ---------------- musica ---------------- */
  P.musica([['Anima fragile', 'Vasco Rossi', '#37474f'], ['Sally', 'Vasco Rossi', '#6d4c41'], ['Seven Nation Army', 'The White Stripes', '#c62828'], ['Don\'t Look Back in Anger', 'Oasis', '#1565c0'], ['Mr. Brightside', 'The Killers', '#6a1b9a'], ['Eye of the Tiger', 'Survivor', '#ef6c00'], ['Notte prima degli esami', 'Antonello Venditti', '#283593'], ['Roma Capoccia', 'Antonello Venditti', '#8d6e63'], ['Sultans of Swing', 'Dire Straits', '#00897b'], ['Cosa mi manchi a fare', 'Calcutta', '#2e7d32'], ['Paracetamolo', 'Calcutta', '#546e7a']], 220);

  /* ---------------- registrazioni e file ---------------- */
  P.registrazione('01-08 09:25', 'Via Tuscolana — misure', '0:52', 'Via Tuscolana 812', 'Salone quattro e ottanta per cinque. Umidità sulla parete nord, da controllare il pluviale. Il cliente vuole aprire la cucina: portante, non si può, glielo dico io o glielo dice Rinaldi.');
  P.registrazione('02-23 11:20', 'Verbale Ostiense', '1:07', 'Via Ostiense 150', 'Ore undici e venti. Il tramezzo tra cucina e ingresso è stato demolito in difformità. L\'impresa riconosce l\'errore. Mario no.');
  P.registrazione('09-30 09:15', 'Promemoria piastrelle', '0:19', 'Via Catania 41', 'Ordinare di nuovo quattordici metri quadri, codice giusto, bianco ghiaccio. Ghiaccio.');
  P.file('01-07 08:05', 'Pratiche_in_corso.xlsx', 'XLSX', '38 KB', 'Via Tuscolana 812 · Via Ostiense 150 · Via Catania 41');
  P.file('03-07 16:00', 'Planimetria_garage.pdf', 'PDF', '512 KB', 'Autorimessa, scala 1:50.');
  P.file('07-02 15:11', 'Conferma_LaMajella.pdf', 'PDF', '74 KB', 'Caramanico, 10–17 agosto, camera singola.');
  P.file('10-23 09:29', 'Preventivo_quadro_Via_Catania41.pdf', 'PDF', '121 KB', 'Totale 2.300,00 + IVA.');

  P.fine();
})();
