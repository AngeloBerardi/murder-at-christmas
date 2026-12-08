/* Romina, da gennaio a dicembre 2026: lavoro, amiche, cugina, mamma, il rapporto con Juan finché è durato. */
(function () {
  const P = window.PASSATO('romina', { vale: 'valeriam', ila: 'ilaria', zia: 'daniela', mamma: 'mamma', chiara: 'chiara' });

  P.contatto('giulia', 'Giulia', 'Studio');
  P.contatto('marta', 'Marta', 'Studio');
  P.contatto('fede', 'Federico', 'Studio');
  P.contatto('amm', 'Sig. Proietti', 'amministratore');
  P.contatto('elena', 'Signora Elena', 'interno 4');
  P.contatto('robi', 'Roberta', 'pilates');
  P.contatto('pizza', 'Pizzeria Da Remo', '');
  P.contatto('dentista', 'Studio dentistico', 'Dott.ssa Greco');
  P.contatto('tecnico', 'Tecnico caldaia', 'Fabio');
  P.contatto('corriere', 'Corriere', '', { nascosto: 1, noReply: 1 });
  P.contatto('teleuno', 'TeleUno', '', { nascosto: 1, noReply: 1 });

  P.gruppo('g-studio', 'Studio Fabbri ☕', '#1565c0', ['giulia', 'marta', 'fede', 'io'], 'Pause caffè e lamentele');
  P.gruppo('g-carini', 'Condominio Via Carini 12', '#546e7a', ['amm', 'elena', 'io'], 'Solo comunicazioni condominiali');
  P.gruppo('g-sperlonga', 'Sperlonga 2026 🏖', '#00838f', ['vale', 'robi', 'chiara', 'io'], '8–11 agosto, nessuno si tira indietro');

  /* ---------------- Vale ---------------- */
  P.conv('vale', '01-01 00:07', `
vale: AUGURIIII 🥂✨
io: Auguri amore!!! Dove sei?
vale: Sul terrazzo di uno che non conosco, c'è un cane con il papillon
io: Voglio la prova
vale: [foto z-r-cane] Eccolo. Si chiama Ettore
io: Il mio 2026 è già migliorato`);
  P.conv('vale', '01-09 18:42', `
vale: Stasera aperitivo?
io: Non esco dallo studio prima delle 8, Fabbri mi ha scaricato tre dichiarazioni
vale: Quell'uomo ti vuole morta
io: Quell'uomo mi paga
vale: Poco
io: Poco ma puntuale 😅
vale: Domani brunch allora. Non si discute`);
  P.conv('vale', '01-24 11:15', `
vale: [voce 0:34] Ro sono al mercato, ci sono i carciofi a un euro, te ne prendo? Rispondi entro tre minuti o decido io, e sai che decido male.
io: Prendine 6
vale: Ne ho presi 12
io: Ovviamente`);
  P.conv('vale', '02-07 22:10', `
io: Dimmi che non devo andare per forza al compleanno del collega di Juan
vale: Devi andare per forza?
io: Lui dice di sì
vale: Lui dice tante cose
io: Vale.
vale: Sto zitta. Mettiti il vestito verde e te ne vai a mezzanotte`);
  P.conv('vale', '02-14 13:30', `
vale: San Valentino: lui che ha organizzato?
io: Pizza
vale: Romantico
io: Da Remo, il nostro posto
vale: Ah. Allora sì, dai. Ti concedo il romantico`);
  P.conv('vale', '03-04 20:02', `
vale: Ieri Ilaria ha mandato 40 foto della torta che si è fatta da sola
io: Si è fatta anche le candeline
vale: A mano?
io: Con la cera d'api 😂
vale: Quella ragazza deve aprire un negozio
io: È il suo sogno, non scherzare`);
  P.conv('vale', '03-21 09:48', `
io: Corsa a Villa Pamphilj alle 10:30?
vale: Hai la febbre
io: È primavera
vale: Vengo ma cammino
io: [foto z-r-pamphilj] Guarda che roba oggi
vale: Va bene, trotto`);
  P.conv('vale', '04-14 08:50', `
vale: Amore ho saputo di Ada. Mi dispiace tanto
io: Grazie
vale: Vengo domani. Non devi dirmi sì o no
io: Sì
vale: ❤️`);
  P.conv('vale', '04-26 21:30', `
io: Non riesco a smettere di pensare a quella casa chiusa
vale: È normale. Ci hai passato tutti i Natali
io: Non tutti
vale: Vuoi che venga lì?
io: No, dormo. Grazie`);
  P.conv('vale', '05-16 19:05', `
vale: Concerto il 12 giugno, due biglietti, uno è tuo
io: Chi suona?
vale: Che importa, suonano
io: Importa un pochino
vale: Cremonini. Contenta?
io: Contentissima 😍`);
  P.conv('vale', '06-13 02:14', `
vale: Sei arrivata?
io: Sì. Voce persa
vale: Pure io. Grazie, mi serviva
io: Serviva a me`);
  P.conv('vale', '06-28 23:11', `
io: Posso dirti che con Juan non va
vale: Puoi dirmelo da due anni
io: Controlla il telefono quando sono in doccia
vale: Ro. Questo non è "non va", questo è grave
io: Lo so
vale: Quando lo fai, io ci sono. Anche alle 4`);
  P.conv('vale', '07-02 18:40', `
vale: Come stai
io: Meglio e peggio. Dormo poco
vale: Cena da me, pasta al forno
io: Fa 36 gradi
vale: Pasta al forno fredda`);
  P.conv('vale', '07-31 12:00', `
vale: Ferie confermate?
io: Dall'8. Fabbri ha fatto una faccia
vale: Fagliela fare
io: Prenoto io il parcheggio a Sperlonga`);
  P.conv('vale', '08-17 15:22', `
io: Rientrata in studio. Voglio morire
vale: [foto z-r-gatto-vale] Il gatto ti saluta e non gli manchi
io: Che stronzo
vale: Come il padrone di casa che mi ha aumentato l'affitto`);
  P.conv('vale', '09-12 17:03', `
vale: Pigneto stasera? C'è la birra artigianale che sa di piedi
io: Allettante
vale: Alle 9
io: Alle 9 e mezza, devo fare la lavatrice
vale: La vita spericolata`);
  P.conv('vale', '09-26 10:30', `
io: Mi si è rotta la caldaia
vale: A settembre, furba. A gennaio piangevi
io: Il tecnico viene lunedì, mi chiede 90 solo per guardarla
vale: La guardo io per 60`);
  P.conv('vale', '10-12 22:48', `
vale: Ti vedo spenta ultimamente
io: Sono i conti di fine anno
vale: A ottobre?
io: Si comincia presto
vale: Mmh. Non ti credo, ma ti voglio bene lo stesso`);
  P.conv('vale', '11-14 13:05', `
vale: Il profumo del duty free di cui parlavi, come si chiamava
io: Non te lo dico, è il tuo regalo di Natale
vale: NO. Non ti avevo chiesto niente
io: Troppo tardi per fingere`);
  P.conv('vale', '12-07 19:50', `
vale: Hai fatto l'albero?
io: È alto 60 cm, si fa da solo
vale: Domani vengo col panettone
io: L'ho già preso, porta il vino`);

  /* ---------------- Mamma ---------------- */
  P.conv('mamma', '01-01 10:12', `
mamma: Buon anno amore mio 🎉 che sia sereno
io: Auguri mammina ❤️
mamma: Hai mangiato le lenticchie?
io: Certo (no)
mamma: Lo sapevo`);
  P.conv('mamma', '01-18 20:30', `
mamma: [foto z-r-orecchiette] Domenica a casa tua si mangia così?
io: Domenica a casa mia si mangia il tonno in scatola
mamma: Gesù
mamma: Ti mando il pacco`);
  P.conv('mamma', '02-03 19:15', `
mamma: Tuo zio Rocco si è fatto male alla caviglia giocando a bocce
io: A bocce???
mamma: È scivolato esultando
io: Fagli tanti auguri e digli di esultare seduto`);
  P.conv('mamma', '02-22 12:40', `
mamma: Quando vieni giù?
io: A Pasqua se Fabbri mi dà il venerdì
mamma: Digli che te lo ordina tua madre
io: Funzionerà sicuramente`);
  P.conv('mamma', '03-08 09:05', `
mamma: Auguri bambina 🌼
io: Auguri a te! Ti hanno regalato la mimosa?
mamma: Il fruttivendolo. Più romantico di tuo padre in 30 anni`);
  P.conv('mamma', '04-02 18:20', `
io: Treno preso, arrivo alle 21:40
mamma: Papà viene alla stazione. Ho fatto le pittule
io: Mà è Pasqua non Natale
mamma: Le pittule non hanno calendario`);
  P.conv('mamma', '04-07 22:05', `
io: Arrivata a Roma. Grazie di tutto
mamma: Hai preso l'olio?
io: 5 litri in valigia, la schiena ringrazia`);
  P.conv('mamma', '04-13 07:30', `
mamma: Amore mi ha chiamato Daniela. Mi dispiace tanto per Ada
io: Stanotte. Dormiva
mamma: Vuoi che salga?
io: No mà, non ti preoccupare. Ti chiamo stasera`);
  P.conv('mamma', '05-10 08:55', `
io: Auguri alla mamma migliore del Salento 💐
mamma: Solo del Salento?
io: Non esageriamo
mamma: Disgraziata ❤️`);
  P.conv('mamma', '06-02 17:10', `
mamma: [foto z-r-lecce] Piazza Sant'Oronzo stasera
io: Che nostalgia
mamma: Torna
io: Ad agosto vado a Sperlonga con Vale, poi vediamo
mamma: Vedi vedi`);
  P.conv('mamma', '07-19 21:00', `
mamma: Fa caldo là?
io: 38. Lavoro con i piedi in una bacinella
mamma: In ufficio??
io: In smart working, tranquilla`);
  P.conv('mamma', '08-14 11:30', `
mamma: A Ferragosto cosa fai
io: Dormo. Poi mangio. Poi dormo
mamma: Chiama almeno tua zia Assunta per l'onomastico domani
io: Ok capo`);
  P.conv('mamma', '09-14 20:45', `
mamma: Com'è che non chiami mai
io: Ti ho chiamata ieri
mamma: Appunto, ieri`);
  P.conv('mamma', '10-04 13:20', `
mamma: Ho comprato le tende nuove per camera tua
io: Mà ho 31 anni, quella non è più camera mia
mamma: È camera tua con le tende nuove`);
  P.conv('mamma', '11-08 19:00', `
mamma: Hai prenotato per Natale?
io: Sì, treno del 22. Per il 24 sono tua
mamma: Finalmente una buona notizia`);
  P.conv('mamma', '12-06 21:18', `
mamma: Che regalo faccio a tuo padre
io: Non le ciabatte
mamma: Gli ho preso le ciabatte`);

  /* ---------------- Ilaria ---------------- */
  P.conv('ila', '01-06 11:00', `
ila: La Befana è arrivata? 🧹
io: Mi ha portato il carbone e una multa
ila: Io mi sono fatta la calza da sola, uncinetto rosso e bianco
ila: [foto z-r-calza] Guarda
io: Sei di un altro pianeta`);
  P.conv('ila', '02-10 19:40', `
ila: Mi aiuti con i conti? Al mercatino ho guadagnato 214 euro e ne ho spesi 230 di materiale
io: Ila quello non è guadagnare
ila: È investire
io: Portami gli scontrini, tutti
ila: Alcuni sono diventati collage`);
  P.conv('ila', '03-03 00:01', `
io: AUGURI CUGINA 🎂🎀
ila: Prima di tutti come sempre 💛
io: Cena domenica?
ila: Sì!! Porto la torta, la faccio io`);
  P.conv('ila', '03-29 16:20', `
ila: Sto facendo i segnaposto per Pasqua, vuoi il coniglio o l'uovo?
io: Io Pasqua la faccio a Lecce
ila: Allora il coniglio viaggia
io: Povero coniglio`);
  P.conv('ila', '05-23 12:15', `
ila: Mercatino a Testaccio domani, vieni?
io: A che ora
ila: Dalle 10. Ho il banco accanto a una che fa candele orribili
io: Vengo a comprare tutto da te e a ridere delle candele`);
  P.conv('ila', '06-08 20:33', `
ila: [voce 0:21] Ro, non sai, mi hanno ordinato centoventi bomboniere per un matrimonio. Centoventi. Piango. Ti richiamo.
io: GRANDE!!
ila: Mi servono due mani in più
io: Le mie sanno solo incollare storto
ila: Perfette`);
  P.conv('ila', '08-22 18:04', `
ila: Sei tornata abbronzata e non mi chiami
io: Sono tornata ustionata
ila: Ho l'aloe fatta in casa
io: Hai tutto fatto in casa
ila: Tranne il fidanzato`);
  P.conv('ila', '09-19 11:47', `
ila: Zia Dani ha detto che sei antipatica ultimamente
io: Zia Dani lo dice dal 1995
ila: 😂 vero`);

  /* ---------------- Chiara, Sara, Maria, Zia, Danilo, Angelo ---------------- */
  P.conv('chiara', '01-15 21:12', `
chiara: Che serie mi consigli
io: Quella degli avvocati
chiara: Vista
io: Quella dei cuochi
chiara: Vista
io: Allora esci di casa
chiara: Crudele`);
  P.conv('chiara', '02-14 23:00', `
chiara: Odio questa giornata
io: Gelato domani?
chiara: Sì. Pistacchio doppio`);
  P.conv('chiara', '06-19 18:30', `
chiara: Mi tingo di rosso, dimmi di no
io: No
chiara: Troppo tardi
chiara: [foto z-r-chiara-capelli] Allora?
io: …stai benissimo, maledetta`);
  P.conv('sara', '03-12 17:25', `
sara: Mi serve una mano col 730 di mamma
io: Portami la CU e le spese mediche
sara: La CU sarebbe
io: Il foglio che odia di più
sara: Capito`);
  P.conv('sara', '05-07 13:10', `
io: Il 730 di tua mamma è pronto, deve solo firmare
sara: Grazie davvero. Quanto ti devo
io: Un caffè
sara: Due`);
  P.conv('maria', '01-25 09:00', `
maria: Domenica c'è la pesca di beneficenza, mi porti qualcosa da mettere in palio?
io: Ho un frullatore mai usato
maria: Il Signore apprezza anche i frullatori`);
  P.conv('maria', '08-02 08:14', `
maria: Ho pregato per te
io: Grazie Maria. È successo qualcosa?
maria: No. Prevenzione`);
  P.conv('zia', '01-02 12:00', `
zia: Pranzo per la Befana da me. Alle 13 puntuali
io: Porto il dolce
zia: Porta quello della pasticceria, non quello tuo`);
  P.conv('zia', '06-05 15:40', `
zia: Mi controlli se ho pagato l'IMU giusta
io: Mandami l'F24
zia: Non so mandare
zia: [foto z-r-f24] Così?
io: Così, brava zia`);
  P.conv('danilo', '02-18 16:00', `
io: Dani avete lo sciroppo per la tosse di quello buono?
danilo: Ho quello che funziona, il buono è un'opinione
io: Passo domani`);
  P.conv('danilo', '07-08 10:20', `
danilo: Hai poi fatto le analisi?
io: Sì, ferro basso
danilo: Carne rossa e meno caffè
io: La seconda non l'ho sentita`);
  P.conv('angelo', '04-02 12:00', `
io: Auguri Angelo
~12:08 angelo: Grazie. Non pensavo ti ricordassi
~12:11 io: Ada lo scriveva sul calendario in cucina`);
  P.conv('angelo', '04-12 22:40', `
angelo: Ho saputo adesso che sta male. Se serve qualcosa per la notte, io sono sveglio
~22:46 io: Grazie. C'è mia zia con lei`);

  /* ---------------- Juan: finché è durata ---------------- */
  P.conv('juan', '01-01 00:02', `
juan: Feliz año mi vida
io: Auguri amore, sei a due metri da me
juan: Volevo essere il primo`);
  P.conv('juan', '01-13 19:30', `
juan: Faccio la spesa, serve qualcosa
io: Latte, uova, detersivo piatti
juan: E vino
io: E vino`);
  P.conv('juan', '02-07 18:55', `
juan: Stasera non fare tardi, ci tengo
io: Alle 9 sono pronta
juan: Metti qualcosa di carino
io: Metto quello che voglio, che di solito è carino`);
  P.conv('juan', '03-15 11:20', `
juan: [foto z-r-ostia] Mare a marzo. Vieni a vivere qui con me
io: A Ostia?
juan: Ovunque, ma con me`);
  P.conv('juan', '04-16 23:05', `
juan: Al funerale non mi hai presentato a nessuno
io: Non era il momento
juan: Hai parlato un'ora con quel cugino alto
io: Era un funerale, Juan`);
  P.conv('juan', '05-18 22:48', `
juan: Dove sei
io: In studio, te l'ho detto
juan: La luce è spenta
io: Sei andato sotto lo studio??
juan: Passavo
io: Non si passa da Prati per tornare a casa tua`);
  P.conv('juan', '06-10 20:10', `
juan: Scusa per ieri. Mi sono spaventato di perderti
io: Così mi perdi
juan: Cambio. Giuro
io: Vediamo`);

  /* ---------------- gruppi ---------------- */
  P.conv('g-studio', '01-12 10:31', `
giulia: Chi ha finito il caffè e non ha ricomprato le cialde
fede: Non guardate me, bevo il tè
marta: Il tè lo bevi dal 2 gennaio
io: Buoni propositi
fede: Durano fino a venerdì`);
  P.conv('g-studio', '02-16 18:58', `
marta: Fabbri è uscito. Ripeto: è uscito
giulia: LIBERI
io: Ha lasciato un post-it sul mio schermo
marta: Cosa dice
io: "Domattina presto"
giulia: Condoglianze`);
  P.conv('g-studio', '03-16 09:02', `
fede: Il server non va
marta: Hai provato a riaccenderlo
fede: È la prima cosa che ho fatto
giulia: Hai attaccato la spina?
fede: …
fede: Il server va`);
  P.conv('g-studio', '04-13 09:20', `
io: Oggi non vengo, lutto in famiglia
giulia: Ro mi dispiace tanto
marta: Ti copriamo noi, non pensare a niente
fede: Ti tengo da parte le cialde buone`);
  P.conv('g-studio', '05-29 13:12', `
marta: Pranzo fuori? C'è il sole
io: Se è il bar di Via Crescenzio sì
fede: Offre Giulia che è il suo onomastico
giulia: Non è il mio onomastico
fede: Peccato`);
  P.conv('g-studio', '06-29 17:45', `
giulia: Scadenze di domani: chi fa i versamenti dei Moretti?
io: Fatti stamattina
marta: Santa subito
giulia: Santa e sottopagata`);
  P.conv('g-studio', '09-07 08:40', `
fede: Bentornati, già odio tutto
marta: [foto z-r-scrivania] La mia scrivania dopo le ferie
io: Quella non è una scrivania, è un deposito fiscale`);
  P.conv('g-studio', '10-30 19:20', `
giulia: Halloween in studio oggi?
io: Ci vestiamo da accertamento dell'Agenzia
fede: Troppo spaventoso
marta: Ci sono bambini`);
  P.conv('g-studio', '11-30 11:05', `
marta: Scade l'acconto, oggi non respira nessuno
io: Ne ho 14 da mandare
fede: Io 3
giulia: Allora ne prendi 4 di Romina
fede: Come ho fatto a non stare zitto`);
  P.conv('g-studio', '12-09 16:12', `
giulia: Cena di Natale dello studio il 15 o il 22?
io: Il 22 sono già a Lecce
marta: 15 allora
fede: Paga Fabbri?
giulia: Paga Fabbri
fede: Ordino l'astice`);
  P.conv('g-studio', '12-16 09:30', `
marta: Fede come sta l'astice
fede: Meglio di me`);

  P.conv('g-carini', '01-20 18:00', `
amm: Si comunica che venerdì mancherà l'acqua dalle 9 alle 13 per lavori.
elena: Anche calda?
amm: Tutta, signora.
elena: E la lavatrice?`);
  P.conv('g-carini', '03-27 12:15', `
elena: Qualcuno ha lasciato una bicicletta nell'androne. È la terza volta.
io: Non è mia signora, giuro
elena: Non ho detto che è sua. Però l'ho pensato`);
  P.conv('g-carini', '06-11 09:40', `
amm: Convocata assemblea condominiale il 24/6 alle 18:30. Ordine del giorno: tetto, citofono, varie.
elena: Soprattutto varie.`);
  P.conv('g-carini', '09-24 19:05', `
elena: Il portone resta aperto la notte. Chiudete per favore.
amm: Richiamo tutti alla massima attenzione.
io: Il pomello è rotto, non scatta
amm: Provvederemo entro l'anno.`);
  P.conv('g-carini', '11-25 07:55', `
amm: Accensione riscaldamento: 6-9 e 17-22.
elena: Io ho freddo alle 3.
amm: Si copra, signora.`);

  P.conv('g-sperlonga', '06-21 14:00', `
vale: Ho trovato la casa!! Due camere e un balcone che affaccia su un altro balcone
robi: Sogno
chiara: Quanto
vale: 70 a testa a notte
io: Ci sto. Per il tuo compleanno questo e altro`);
  P.conv('g-sperlonga', '07-28 20:15', `
robi: Lista: ombrellone, carte, crema, moka
chiara: Phon
vale: Al mare il phon, regina
io: Porto io la moka, la vostra fa il caffè triste`);
  P.conv('g-sperlonga', '08-07 21:50', `
vale: Domani partenza alle 7:30. SETTE E TRENTA
robi: Alle 8
chiara: Alle 9
io: Ci vediamo alle 9 e mezza allora`);
  P.conv('g-sperlonga', '08-11 22:30', `
robi: [foto z-r-gruppo-mare] L'ultima sera
vale: Piango
chiara: Ho la sabbia fino al 2027
io: Lo rifacciamo. Promesso`);

  /* ---------------- contatti di servizio ---------------- */
  P.conv('robi', '01-08 17:50', `
robi: Pilates alle 19, ricordati le calze antiscivolo
io: Le ho dimenticate l'ultima volta e me ne pento ancora
robi: Anche il resto della sala`);
  P.conv('robi', '05-12 18:10', `
io: Stasera salto, ho la schiena bloccata
robi: Proprio per quello dovresti venire
io: Detto da una che non ha la schiena bloccata`);
  P.conv('elena', '07-22 10:05', `
elena: Cara le ho ritirato un pacco
io: Grazie signora Elena, passo stasera
elena: È pesante, che c'è dentro
io: Detersivi, olio, la vita vera`);
  P.conv('tecnico', '09-28 08:30', `
tecnico: Buongiorno passo tra le 14 e le 18
io: Un po' più preciso no?
tecnico: Tra le 14 e le 18 è preciso`);

  /* ---------------- altre chiacchiere ---------------- */
  P.conv('vale', '01-31 20:05', `
vale: Dammi un voto da 1 a 10 a questo taglio
vale: [foto z-r-vale-taglio]
io: 9
vale: Il punto che manca?
io: La frangia ha opinioni sue
vale: La domo`);
  P.conv('vale', '02-27 23:40', `
io: Ho mandato a Fabbri una mail con scritto "in allegato" senza allegato
vale: Classico
io: Tre volte
vale: Meno classico. Dormi`);
  P.conv('vale', '04-04 12:20', `
vale: Come va a Lecce
io: Mamma mi sta ingrassando per la vendita
vale: Porta giù le pittule
io: Sono a Lecce, sto già giù
vale: Porta SU le pittule`);
  P.conv('vale', '05-05 08:15', `
vale: Sono in motorino sotto la pioggia e ti penso
io: Se mi scrivi mentre guidi ti blocco
vale: Sono ferma al semaforo
vale: Era verde. Ciao`);
  P.conv('vale', '07-11 22:30', `
vale: Com'è andata con la casa da svuotare
io: Strana. Pesante
vale: Hai trovato qualcosa di bello?
io: I calici. E un sacco di cose che non so dove mettere
vale: Domani ti porto la colazione`);
  P.conv('vale', '08-30 19:00', `
vale: Sagra della porchetta ad Ariccia domenica prossima. Sì o sì
io: Ho scelta?
vale: Ti ho presentato le due opzioni`);
  P.conv('vale', '09-20 23:55', `
io: Hai ancora il mio maglione bordeaux?
vale: Quale maglione
io: Quello che indossi nella tua foto profilo
vale: Ah, il MIO maglione bordeaux`);
  P.conv('vale', '11-23 18:20', `
vale: Ho litigato con quella del terzo piano per il parcheggio del motorino
io: Chi ha vinto
vale: La portiera, è intervenuta lei e ci ha sgridate entrambe`);
  P.conv('vale', '12-13 12:10', `
vale: Cosa ti metti sabato
io: Il vestito nero e le scarpe comode
vale: Il nero a Natale
io: Metto il rossetto rosso e compensa`);
  P.conv('mamma', '01-30 20:50', `
mamma: [voce 0:42] Amore ti volevo raccontare che la signora Anita si risposa, a settantotto anni, con quello della ferramenta. Tutto il paese parla. Richiamami che ti dico i particolari.
io: Mà è la notizia dell'anno
mamma: E tu niente?
io: Io niente, ciao mamma ❤️`);
  P.conv('mamma', '03-25 13:15', `
mamma: Ti ho fatto un bonifico per il treno
io: Non dovevi
mamma: Tuo padre dice che non dovevo. Per questo l'ho fatto`);
  P.conv('mamma', '06-21 19:40', `
mamma: [foto z-r-lecce] Qui c'è un venticello
io: Qui c'è l'asfalto che si scioglie
mamma: Te la sei voluta tu Roma`);
  P.conv('mamma', '11-29 21:05', `
mamma: Compro il pesce per la Vigilia, quante persone siamo
io: Noi tre
mamma: E zia Assunta, zio Rocco, i cugini
io: Allora perché me lo chiedi`);
  P.conv('ila', '01-19 21:30', `
ila: Secondo te viola o verde salvia per i biglietti da visita
io: Verde
ila: Faccio viola
io: Perché chiedi`);
  P.conv('ila', '04-24 17:00', `
ila: Mi sono tagliata con la taglierina 🩹
io: Punti?
ila: No, cerotto con i gattini
io: Ok allora sopravvivi`);
  P.conv('ila', '07-05 11:20', `
ila: Piscina da un'amica, vieni?
io: Devo studiare
ila: Studi in piscina
io: L'ultima volta ho annegato il manuale`);
  P.conv('ila', '11-15 16:40', `
ila: Mi presti il cavalletto da tavolo per il mercatino?
io: Quale cavalletto
ila: Quello che hai in cantina e non sai di avere`);
  P.conv('chiara', '04-30 22:00', `
chiara: Mi sono iscritta a un corso di ceramica
io: Voglio una tazza
chiara: Per ora faccio posacenere storti
io: Non fumo
chiara: Impara`);
  P.conv('chiara', '10-08 20:30', `
chiara: Hai un tailleur da prestarmi? Colloquio lunedì
io: Quello grigio. Vieni a prenderlo
chiara: Ti adoro`);
  P.conv('g-studio', '01-28 18:30', `
giulia: Chi ha preso la mia pinzatrice
fede: Quale pinzatrice
giulia: Quella con sopra il mio nome
fede: Ah. Quella Giulia`);
  P.conv('g-studio', '03-31 20:45', `
marta: Ultimo invio fatto. Vado a casa strisciando
io: Brava. Io ho ancora due clienti che non mandano le carte
giulia: Domani le portano e dicono che è colpa nostra`);
  P.conv('g-studio', '07-15 14:10', `
fede: Il condizionatore butta aria calda
marta: Hai guardato il telecomando
fede: Sì
giulia: È su riscaldamento
fede: Lascio lo studio`);
  P.conv('g-studio', '10-13 09:15', `
giulia: Il praticante nuovo si chiama Edoardo, siate gentili
io: Io sono sempre gentile
marta: Romina gli ha già dato 14 faldoni`);
  P.conv('g-sperlonga', '07-05 12:00', `
chiara: Chi porta l'asciugamano in più
robi: Io no
vale: Io no
io: Va bene, lo porto io
chiara: Ne porti due?`);
  P.conv('robi', '09-23 21:00', `
robi: La nuova istruttrice ci vuole morte
io: Non sento più le gambe
robi: Mercoledì si replica
io: Mercoledì ho un impegno col divano`);
  P.conv('fabbri', '02-17 08:20', `
fabbri: Romina mi porta lei il fascicolo Ferrante in tribunale?
io: Sì dottore, alle 10
fabbri: Alle 9:30. Il tribunale non aspetta, io ancora meno`);
  P.conv('fabbri', '06-30 19:00', `
fabbri: Buon lavoro oggi
io: Grazie dottore
fabbri: Non si abitui`);
  P.conv('gioia', '01-30 11:00', `
gioia: Ciao! Domani alle 18 piega confermata?
io: Confermata
gioia: Facciamo anche la spuntatina
io: Solo le punte, Gioia
gioia: Dicono tutte così`);
  P.conv('gioia', '04-01 09:30', `
io: Hai un buco domani mattina? Parto per Pasqua
gioia: Alle 8:30 per te
io: Santa`);
  P.conv('gioia', '09-04 15:00', `
gioia: Riaperte! Ti aspetto
io: I miei capelli hanno visto il mare e chiedono aiuto`);

  /* ---------------- SMS ---------------- */
  const SMS = [
    ['teleuno', '01-03 09:00', 'TeleUno: la tua offerta Giga 100 si è rinnovata. Costo 9,99 EUR.'],
    ['banca', '01-16 08:01', 'BancaSmart: bonifico di 620,00 EUR eseguito. Causale: affitto gennaio.'],
    ['corriere', '01-29 07:45', 'Il tuo pacco è in consegna oggi tra le 12 e le 15. Se non sei in casa verrà lasciato al vicino.'],
    ['dentista', '02-09 10:00', 'Studio Greco: promemoria igiene dentale domani ore 18:00. Risponda SI per confermare.'],
    ['banca', '03-21 12:14', 'BancaSmart: accesso all\'app da un nuovo dispositivo. Se non sei stata tu, chiama il servizio clienti.'],
    ['poste', '04-09 11:20', 'PosteInfo: raccomandata in giacenza presso l\'ufficio di Via Fonteiana. Ritirare entro 30 giorni.'],
    ['teleuno', '05-02 18:30', 'TeleUno: hai consumato l\'80% dei Giga del mese.'],
    ['dentista', '06-15 10:00', 'Studio Greco: il richiamo per la sua otturazione è fissato il 18/06 alle 17:30.'],
    ['corriere', '07-21 08:10', 'Consegna effettuata: ritirata da Elena (interno 4).'],
    ['banca', '08-09 21:03', 'BancaSmart: pagamento di 128,00 EUR presso LA GROTTA DI TIBERIO SPERLONGA con carta *4471.'],
    ['teleuno', '10-01 09:00', 'TeleUno: dal prossimo mese la tua offerta passa a 11,99 EUR. Puoi recedere senza costi.'],
    ['corriere', '11-23 13:55', 'Non ti abbiamo trovata. Nuovo tentativo domani.'],
    ['dentista', '12-02 10:00', 'Studio Greco augura buone feste e ricorda il controllo annuale a gennaio.'],
  ];
  SMS.forEach(([c, t, x]) => P.sms(c, t, x));
  P.sms('dentista', '02-09 10:12', 'SI', true);
  P.sms('pizza', '03-07 19:40', 'Due margherite e una diavola per le 20:30, a nome Romina. Grazie', true);
  P.sms('pizza', '03-07 19:44', 'Ok tra 40 minuti');

  /* ---------------- chiamate ---------------- */
  P.chiamateACaso(['mamma', 'mamma', 'mamma', 'valeriam', 'valeriam', 'valeriam', 'studio', 'fabbri', 'ilaria', 'chiara', 'giulia', 'robi', 'pizza', 'daniela'], 170);
  P.chiamate(`
01-04 12:10|juan|in|3:12
02-07 20:50|juan|in|1:05
04-13 07:41|mamma|out|18:20
04-13 09:02|studio|out|1:48
05-18 22:52|juan|in|11:40
05-18 23:20|juan|persa
06-09 23:01|juan|persa
06-09 23:03|juan|persa
06-30 23:58|valeriam|out|52:10
09-28 14:05|tecnico|in|0:40`);

  /* ---------------- mail ---------------- */
  const STUDIO = ['Studio Fabbri & Associati', 'segreteria@studiofabbri.it'], FAB = ['Dott. Carlo Fabbri', 'c.fabbri@studiofabbri.it'];
  const M = (t, [n, a], o, x) => P.mail(t, n, a, o, x);
  M('01-05 08:30', FAB, 'Calendario scadenze primo trimestre', 'Romina,\nallego il calendario. Le dichiarazioni IVA le segue lei insieme a Federico. Le liquidazioni mensili entro il 14, senza eccezioni.\n\nBuon lavoro.\nC. F.');
  M('01-07 10:00', ['Spotifai', 'no-reply@spotifai.com'], 'Il tuo anno in musica', 'Nel 2025 hai ascoltato 21.480 minuti. Il tuo artista del cuore: Cesare Cremonini. L\'ora in cui ascolti di più: le 23.');
  M('01-12 07:00', ['Luce & Gas Roma', 'bollette@lucegasroma.it'], 'Bolletta di dicembre disponibile', 'Importo: 84,20 EUR. Addebito automatico il 28/01. Consumo in aumento del 12% rispetto allo scorso anno.');
  M('01-28 16:45', ['FrecciaItalia', 'noreply@frecciaitalia.it'], 'Offerte per la tua primavera', 'Roma – Lecce a partire da 39,90 EUR. Prenota entro domenica.');
  M('02-02 09:15', ['Ordine dei Commercialisti', 'formazione@odcec.example.it'], 'Praticantato: registro delle presenze del semestre', 'Si ricorda ai praticanti di consegnare il libretto controfirmato dal dominus entro il 28 febbraio.');
  M('02-27 18:02', FAB, 'Libretto firmato', 'Firmato. Lo trova sulla mia scrivania, sotto il fermacarte. Non sotto il panino.\nC. F.');
  M('03-06 12:00', ['PilatesLab Monteverde', 'info@pilateslab.it'], 'Rinnovo abbonamento', 'Il tuo abbonamento scade il 31/03. Rinnova ora: 10 lezioni a 120 EUR.');
  M('03-16 11:30', ['FrecciaItalia', 'noreply@frecciaitalia.it'], 'Il tuo biglietto Roma Termini → Lecce, 2 aprile', 'Treno 8325, carrozza 6, posto 14D. Partenza 16:05, arrivo 21:38. Buon viaggio.');
  M('04-14 10:20', STUDIO, 'Condoglianze', 'Cara Romina,\ntutto lo studio si stringe a lei e alla sua famiglia per la scomparsa della signora Ada. Si prenda i giorni che servono.\n\nIl Dott. Fabbri, Giulia, Marta e Federico');
  M('05-04 09:00', ['Luce & Gas Roma', 'bollette@lucegasroma.it'], 'Autolettura: è il momento', 'Comunica la lettura del contatore dal 5 al 10 maggio.');
  M('05-19 17:25', ['TicketVai', 'ordini@ticketvai.it'], 'I tuoi biglietti: Cremonini, 12 giugno', 'Ordine di Valeria Moretti, intestatario secondario Romina Capuleti. Presentare il codice all\'ingresso dello Stadio Olimpico.');
  M('06-12 08:00', ['PilatesLab Monteverde', 'info@pilateslab.it'], 'Chiusura estiva', 'Saremo chiusi dal 1° agosto al 6 settembre.');
  M('07-06 14:10', FAB, 'Ferie', 'Va bene dall\'8 al 16 agosto. Prima di partire chiuda la pratica Ferrante. E la chiuda bene.\nC. F.');
  M('07-25 10:40', ['CasaMare Sperlonga', 'prenotazioni@casamare.it'], 'Prenotazione confermata 8–11 agosto', 'Appartamento Gabbiano, 4 ospiti, 3 notti. Saldo all\'arrivo: 560 EUR. Check-in dalle 15.');
  M('08-18 07:30', ['Luce & Gas Roma', 'bollette@lucegasroma.it'], 'Bolletta di luglio disponibile', 'Importo: 51,10 EUR. Addebito automatico il 28/08.');
  M('09-07 09:00', ['PilatesLab Monteverde', 'info@pilateslab.it'], 'Si riparte! Orari autunno', 'Lunedì e mercoledì 19:00 o 20:15. Sabato 10:00.');
  M('10-02 12:12', ['BancaSmart', 'info@bancasmart.it'], 'Estratto conto del terzo trimestre', 'È disponibile nell\'area documenti.');
  M('11-02 09:44', ['FrecciaItalia', 'noreply@frecciaitalia.it'], 'Il tuo biglietto Roma Termini → Lecce, 22 dicembre', 'Treno 8325, carrozza 3, posto 7A. Partenza 16:05, arrivo 21:38. Biglietto di ritorno: 27 dicembre ore 15:20.');
  M('11-27 00:05', ['Amazzonia.it', 'offerte@amazzonia.it'], 'È il giorno delle offerte', 'Sconti fino al 40% su casa e cucina. Solo per 24 ore.');
  M('12-04 15:30', STUDIO, 'Cena di Natale dello studio – 15 dicembre', 'Ore 20:30, Trattoria Il Cortile, Via Properzio. Confermare entro il 10.');
  M('12-09 07:00', ['Luce & Gas Roma', 'bollette@lucegasroma.it'], 'Bolletta di novembre disponibile', 'Importo: 96,75 EUR. Addebito automatico il 28/12.');
  ['01-21', '02-19', '03-24', '04-28', '06-23', '07-30', '09-15', '10-14', '11-12', '12-07'].forEach((g, i) => M(g + ' 07:15', ['La Newsletter del Fisco', 'news@fiscooggi.example.it'], ['Novità sul regime forfettario', 'Le detrazioni per la casa', 'Scadenze di primavera', 'Dichiarazioni: le istruzioni aggiornate', 'Cosa cambia a luglio', 'Controlli estivi: cosa sapere', 'Bonus edilizi, il punto', 'Fattura elettronica: errori comuni', 'Acconti di novembre', 'Chiusura d\'anno senza ansia'][i], 'La rassegna settimanale per professionisti. In questo numero: circolari, risposte agli interpelli e un caso pratico.'));
  P.inviata('01-29 19:10', 'c.fabbri@studiofabbri.it', 'Re: pratica Ferrante', 'Dottore, ho ricontrollato: la differenza è di 12 euro e 40 ed era un arrotondamento. La invio domattina.\nRomina');
  P.inviata('03-30 13:05', 'info@pilateslab.it', 'Sospensione lezione', 'Buongiorno, questa settimana non ci sarò, posso recuperare la prossima? Grazie, Romina');
  P.inviata('09-08 21:30', 'amministrazione@condominiocarini.it', 'Pomello del portone', 'Gentile Sig. Proietti, il portone non si chiude da solo. Può mandare qualcuno? Grazie');

  /* ---------------- calendario ---------------- */
  P.ogni(7, '01-07 19:00', '03-25', 'Pilates', 'PilatesLab Monteverde', '#00897b');
  P.ogni(7, '04-08 19:00', '07-29', 'Pilates', 'PilatesLab Monteverde', '#00897b', ['04-15']);
  P.ogni(7, '09-09 19:00', '12-09', 'Pilates', 'PilatesLab Monteverde', '#00897b');
  for (let m = 1; m <= 12; m++) P.eventi(`${String(m).padStart(2, '0')}-14|Liquidazioni IVA — scadenza||#1565c0`);
  P.eventi(`
01-06|Pranzo da Zia Dani||#7a1020
01-24 11:00|Brunch con Vale|Pigneto|#e91e63
02-07 21:00|Compleanno Andrea (collega di Juan)|Trastevere
02-10 18:00|Igiene dentale|Studio Greco
02-14 20:30|Cena con Juan|Pizzeria Da Remo
03-03 00:00|Compleanno Ilaria 🎂||#f9a825
03-08 20:30|Cena da Ilaria: compleanno||#f9a825
03-21 10:30|Corsa con Vale|Villa Pamphilj|#2e7d32
04-02 16:05|Treno per Lecce|Roma Termini|#37474f
04-05|Pasqua|Lecce
04-07 15:20|Treno per Roma|Lecce|#37474f
04-15 11:00|Funerale|Parrocchia di Santa Maria
05-10|Festa della mamma||#e91e63
05-24 10:00|Mercatino di Ilaria|Testaccio|#f9a825
06-12 21:00|Concerto Cremonini con Vale|Stadio Olimpico|#e91e63
06-18 17:30|Dentista — otturazione|Studio Greco
06-24 18:30|Assemblea condominiale|Via Carini 12
08-08|Sperlonga 🏖|Sperlonga|#00838f
08-09|Compleanno Vale 🎂|Sperlonga|#e91e63
08-10|Sperlonga 🏖|Sperlonga|#00838f
08-11|Sperlonga 🏖|Sperlonga|#00838f
08-15|Onomastico zia Assunta
09-28 14:00|Tecnico caldaia (14–18)|Casa
10-17 10:00|Revisione scooter di Vale (accompagnarla)|Via Prenestina
11-21 16:00|Mercatino di Natale con Chiara|Piazza Navona
12-15 20:30|Cena di Natale dello studio|Trattoria Il Cortile|#1565c0
12-22 16:05|Treno per Lecce|Roma Termini|#37474f
12-27 15:20|Treno per Roma|Lecce|#37474f`);

  /* ---------------- note ---------------- */
  P.nota('01-02 23:10', 'Propositi 2026', '· Pilates davvero\n· Meno consegne alle 23\n· Chiamare mamma prima che chiami lei\n· Mettere da parte 150 € al mese\n· Esame di Stato: iscrivermi alla sessione');
  P.nota('01-26 08:40', 'Esame di Stato', 'Prima prova: ragioneria e revisione.\nRipassare: consolidato, principi contabili, perizie.\n2 ore la sera, lunedì e venerdì.');
  P.nota('02-12 13:00', 'Regali / idee sparse', 'Ilaria: set di forbici da sarta\nVale: weekend da qualche parte\nMamma: qualsiasi cosa tranne un elettrodomestico');
  P.nota('03-19 22:15', 'Parmigiana di mamma', '3 melanzane lunghe, sale grosso, 1 ora.\nFriggere (non in forno, mamma dice di no).\nSugo semplice, basilico, parmigiano.\n180° per 40 min.\nIl giorno dopo è più buona.');
  P.nota('04-14 23:50', 'Per il funerale', 'Cose che mi ricordo di Ada:\nle mani fredde anche d\'estate\nil panettone fino a gennaio\n"mangia, che pensi meglio"\nil mazzo di carte con il due di coppe strappato');
  P.nota('05-27 09:10', 'Codice cancello studio', 'Cortile: citofonare Fabbri, non il portiere.\nIl portiere dorme fino alle 9.');
  P.nota('07-27 21:00', 'Valigia Sperlonga', '☑ costume x3\n☑ crema 50\n☑ moka\n☐ libro (tanto non lo leggo)\n☑ regalo Vale, nascosto nelle scarpe');
  P.nota('09-10 07:50', 'Spese fisse', 'Affitto 620\nLuce e gas ~80\nTelefono 11,99\nPilates 40\nSpotifai 10,99\nResta per vivere: poco', { fissata: 0 });
  P.nota('10-09 19:20', 'Libri prestati', 'A Vale: il romanzo con la copertina gialla\nA Giulia: manuale di diritto tributario\nDa Chiara: ombrello (da ridare, è marzo che lo dico)');
  P.nota('11-16 13:30', 'Lista spesa', 'latte\nuova\nlimoni\ncarta forno\ncaffè\nqualcosa di verde');

  /* ---------------- foto ---------------- */
  const S = P.scatto;
  S('z-r-capodanno', '01-01 00:14', 'luci', 'Trastevere', 'Fuochi di Capodanno visti da un terrazzo', '2026 ✨');
  S('z-r-cane', '01-01 00:20', 'ritratto', 'Trastevere', 'Un cane con il papillon a una festa di Capodanno', '', { cartella: 'WazzApp' });
  S('z-r-calza', '01-06 11:02', 'regali', '', 'Calza della Befana fatta all\'uncinetto, rossa e bianca', '', { cartella: 'WazzApp' });
  S('z-r-orecchiette', '01-18 20:30', 'cibo', 'Lecce', 'Piatto di orecchiette al sugo', '', { cartella: 'WazzApp' });
  S('z-r-vale-taglio', '01-31 20:05', 'ritratto', '', 'Valeria Moretti con il taglio nuovo e la frangia (persona: da fornire)', '', { cartella: 'WazzApp' });
  S('z-r-lecce', '06-02 17:10', 'citta', 'Lecce', 'Piazza Sant\'Oronzo la sera', '', { cartella: 'WazzApp' });
  S('z-r-neve', '01-23 08:05', 'citta', 'Gianicolo', 'Roma con la brina del mattino', 'Che freddo');
  S('z-r-brunch', '01-24 12:10', 'cibo', 'Pigneto', 'Brunch: uova, toast, due cappuccini', '');
  S('z-r-coppia', '02-07 22:15', 'ritratto', 'Trastevere', 'Selfie di Romina con Juan a una festa (persone: da fornire)', '');
  S('z-r-pizza', '02-14 21:05', 'cibo', 'Pizzeria Da Remo', 'Due pizze e due birre', '');
  S('z-r-torta-ila', '03-08 21:40', 'cibo', '', 'Torta di compleanno fatta in casa con candele di cera', '27 candeline… più o meno');
  S('z-r-pamphilj', '03-21 10:48', 'citta', 'Villa Pamphilj', 'Prato di Villa Pamphilj in primavera', '', { cartella: 'WazzApp' });
  S('z-r-treno', '04-02 17:30', 'citta', 'In treno', 'Campagna dal finestrino del treno', 'Verso giù');
  S('z-r-pasqua', '04-05 13:20', 'cibo', 'Lecce', 'Tavola di Pasqua con la famiglia: piatti pieni', '');
  S('z-r-ulivi', '04-06 17:00', 'citta', 'Salento', 'Ulivi e muretto a secco al tramonto', '');
  S('z-r-fiori-balcone', '05-03 09:40', 'citta', 'Casa', 'Gerani sul balcone', 'Ancora vivi, record');
  S('z-r-concerto', '06-12 22:30', 'luci', 'Stadio Olimpico', 'Palco di un concerto visto dagli spalti, luci dei telefoni', '🎶');
  S('z-r-mercatino', '05-24 11:10', 'regali', 'Testaccio', 'Banco del mercatino con oggetti fatti a mano', 'Il banco di Ila 💛');
  S('z-r-gelato', '06-20 18:00', 'cibo', 'Monteverde', 'Due coni gelato', '');
  S('z-r-chiara-capelli', '06-19 18:31', 'ritratto', '', 'Chiara con i capelli appena tinti di rosso (persona: da fornire)', '', { cartella: 'WazzApp' });
  S('z-r-ostia', '03-15 11:20', 'mare', 'Ostia', 'Spiaggia vuota a marzo', '', { cartella: 'WazzApp' });
  S('z-r-tramonto', '07-17 20:40', 'citta', 'Monteverde', 'Tramonto sui tetti', '');
  S('z-r-anguria', '07-24 22:10', 'cibo', 'Casa', 'Mezza anguria con un cucchiaio dentro', 'Cena');
  S('z-r-ombrelloni', '08-08 16:20', 'mare', 'Sperlonga', 'Ombrelloni e mare dall\'alto', '');
  S('z-r-borgo', '08-08 19:30', 'citta', 'Sperlonga', 'Vicolo bianco del borgo di Sperlonga', '');
  S('z-r-gruppo-mare', '08-11 22:00', 'gruppo', 'Sperlonga', 'Quattro amiche in spiaggia la sera (persone: da fornire)', 'L\'ultima sera');
  S('z-r-valigia', '08-12 10:00', 'citta', 'Sperlonga', 'La strada del ritorno', '');
  S('z-r-gatto-vale', '08-17 15:22', 'ritratto', 'Pigneto', 'Gatto tigrato che dorme su un termosifone', '', { cartella: 'WazzApp' });
  S('z-r-scrivania', '09-07 08:40', 'regali', 'Studio Fabbri', 'Scrivania sommersa di faldoni', '', { cartella: 'WazzApp' });
  S('z-r-foglie', '10-11 11:15', 'citta', 'Villa Sciarra', 'Viale pieno di foglie gialle', '');
  S('z-r-zucca', '10-25 20:30', 'cibo', 'Casa', 'Vellutata di zucca', 'Autunno ufficiale');
  S('z-r-pioggia', '11-10 18:50', 'citta', 'Prati', 'Strada bagnata con le luci riflesse', '');
  S('z-r-navona', '11-21 17:30', 'luci', 'Piazza Navona', 'Bancarelle di Natale', '');
  P.foto('z-r-f24', '06-05 15:41', 'documento', '', '', { testata: 'Modello F24 — Semplificato', titolo: 'IMU 2026 · acconto', colore: '#1565c0', testo: 'Contribuente: D. C.\nCodice tributo 3918\nAnno di riferimento 2026\nImporto a debito: 214,00 EUR\nVersato il 16/06/2026' }, { cartella: 'WazzApp' });
  P.foto('z-r-sc-remo', '02-14 23:02', 'scontrino', 'Pizzeria Da Remo', '', { negozio: 'PIZZERIA DA REMO', sotto: 'Monteverde · Roma', righe: ['14/02/2026  23:00', '', '2 x PIZZA ..... 19,00', '2 x BIRRA ..... 10,00', 'TIRAMISU ....... 6,00', '', 'TOTALE EUR ... 35,00', 'Buona serata!'] });
  P.foto('z-r-sc-mercato', '05-09 11:30', 'scontrino', 'Mercato', '', { negozio: 'FRUTTA & VERDURA SORA PINA', sotto: 'Mercato S. Giovanni di Dio', righe: ['09/05/2026  11:28', '', 'FRAGOLE ........ 4,00', 'ZUCCHINE ....... 2,10', 'LIMONI ......... 1,80', 'BASILICO ....... 1,00', '', 'TOTALE EUR .... 8,90'] });
  P.foto('z-r-sch-meteo', '07-18 14:05', 'schermata', '', 'Screenshot', { titolo: 'Meteo Roma', testo: 'Sabato 18 luglio\n\nORA        38°\nPercepita  42°\n\nAllerta caldo: livello 3\nEvitare di uscire tra le 11 e le 18.' }, { disp: 'Screenshot' });
  P.foto('z-r-sch-scherzo', '03-16 09:20', 'schermata', 'Studio Fabbri', 'Screenshot', { titolo: 'Studio Fabbri ☕', testo: 'Fede  09:02\nIl server non va\n\nGiulia  09:04\nHai attaccato la spina?\n\nFede  09:11\nIl server va' }, { disp: 'Screenshot' });
  P.foto('z-r-sc-libreria', '09-19 17:40', 'scontrino', 'Libreria', '', { negozio: 'LIBRERIA MONTEVERDE', sotto: 'Roma', righe: ['19/09/2026  17:38', '', 'MANUALE PERIZIE . 34,00', 'QUADERNO ......... 3,50', '', 'TOTALE EUR ...... 37,50'] });

  /* ---------------- Instaframe ---------------- */
  P.post('01-01 11:30', 'z-r-capodanno', 'Anno nuovo, stesse occhiaie ✨', 'vale.mor e altri 41', [['vale.mor', 'le tue sono bellissime']]);
  P.post('03-08 22:10', 'z-r-torta-ila', 'Auguri alla cugina che si fa tutto da sola 🎂', 'ila.cartaeforbici e altri 33', [['ila.cartaeforbici', '💛💛']]);
  P.post('04-06 18:30', 'z-r-ulivi', 'Casa.', 'vale.mor e altri 57');
  P.post('06-13 11:00', 'z-r-concerto', 'Senza voce ma felice', 'vale.mor e altri 48', [['chiaracap', 'e io??']]);
  P.post('10-11 12:00', 'z-r-foglie', 'ottobre 🍂', 'chiaracap e altri 29');
  P.storiaIg('01-24 12:12', 'z-r-brunch', 'sopravvivere a gennaio');
  P.storiaIg('03-21 10:50', 'z-r-pamphilj', 'si corre (si cammina)');
  P.storiaIg('04-02 17:32', 'z-r-treno', 'giù 🚆');
  P.storiaIg('06-20 18:02', 'z-r-gelato', '');
  P.storiaIg('07-24 22:11', 'z-r-anguria', 'chef');
  P.storiaIg('08-08 16:25', 'z-r-ombrelloni', 'finalmente 🏖');
  P.storiaIg('11-21 17:35', 'z-r-navona', 'è già Natale?');
  P.feed('01-02 15:00', 'valeriam', 'z-f-r1', 'cibo', 'Lenticchie in una pentola enorme', 'Avanzi fino a Pasqua', 'romi.capuleti e altri 34');
  P.feed('02-15 12:00', 'ilaria', 'z-f-r2', 'regali', 'Biglietti d\'auguri fatti a mano', 'Piccola collezione di febbraio ✂️', 'romi.capuleti e altri 51');
  P.feed('03-28 19:00', 'chiara', 'z-f-r3', 'citta', 'Tramonto dal Pincio', 'Roma fa quello che vuole', 'romi.capuleti e altri 27');
  P.feed('05-01 16:00', 'giordano', 'z-f-r4', 'auto', 'Una moto parcheggiata su una strada di campagna', 'Primo giro dell\'anno 🏍', 'dario_mntc e altri 62');
  P.feed('06-09 09:30', 'ilaria', 'z-f-r5', 'regali', 'File di bomboniere confezionate', '120. Centoventi.', 'romi.capuleti e altri 88');
  P.feed('07-12 18:00', 'valeriam', 'z-f-r6', 'ritratto', 'Gatto dentro un lavandino', 'Dice che è il suo posto', 'romi.capuleti e altri 45');
  P.feed('08-20 13:00', 'chiara', 'z-f-r7', 'mare', 'Mare piatto', 'Ancora una settimana', 'vale.mor e altri 22');
  P.feed('09-27 20:00', 'valeriam', 'z-f-r8', 'cibo', 'Tagliere e due calici al bar', 'Pigneto, come sempre', 'romi.capuleti e altri 30');
  P.feed('11-02 10:00', 'giordano', 'z-f-r9', 'citta', 'Strada di montagna con nebbia', 'Ultimo giro', 'dario_mntc e altri 40');
  P.feed('12-07 17:00', 'ilaria', 'z-f-r10', 'regali', 'Palline di Natale dipinte a mano', 'Ordini aperti 🎄', 'romi.capuleti e altri 73');
  P.dm('dm-vale', 'vale.mor', 'valeriam', 'Valeria Moretti', '02-21 23:10', `
vale: 😂 questa sei tu il giorno della scadenza
io: Mi hai ripresa di nascosto`);
  P.dm('dm-vale', 'vale.mor', 'valeriam', 'Valeria Moretti', '07-16 00:40', `
vale: Questo cane è Ettore, quello di Capodanno. Ha un profilo.
io: Seguito immediatamente`);
  P.dm('dm-ila', 'ila.cartaeforbici', 'ilaria', 'Ilaria Capuleti', '04-20 15:00', `
ila: Mi condividi la pagina? Voglio arrivare a 500
io: Fatto, ti ho anche taggata
ila: 💛`);
  P.dm('dm-chiara', 'chiaracap', 'chiara', 'Chiara Capuleti', '09-03 22:15', `
chiara: Hai visto le foto di Sperlonga? Io sembro un gambero
io: Un gambero felice`);

  /* ---------------- banca ---------------- */
  const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
  P.mensile(10, '09:00', 'Stipendio Studio Fabbri', 1480, 'Entrate', { ic: 'work' }, 'stipendio');
  P.mensile(16, '08:00', i => 'Affitto ' + MESI[i], -620, 'Casa', { ic: 'home' }, 'affitto');
  P.mensile(3, '06:30', 'TeleUno ricarica', i => i < 10 ? -9.99 : -11.99, 'Utenze', { ic: 'smartphone' });
  P.mensile(5, '07:00', 'Spotifai Premium', -10.99, 'Svago', { ic: 'music_note' });
  P.mensile(28, '07:10', 'Luce & Gas Roma', i => -[84.2, 91.5, 78.3, 64, 52.4, 48.9, 51.1, 51.1, 47.6, 55.2, 79.8, 96.75][i], 'Utenze', { ic: 'bolt' });
  P.mensile(7, '12:00', 'Atac abbonamento mensile', -35, 'Trasporti', { ic: 'directions_bus' });
  P.mov('03-16 11:31', 'FrecciaItalia – Roma/Lecce', -79.8, 'Trasporti', { ic: 'train' });
  P.mov('04-01 18:00', 'Da Mamma e Papà – regalo Pasqua', 100, 'Entrate');
  P.mov('05-19 17:26', 'Bonifico a V. Moretti – concerto', -52, 'Svago');
  P.mov('08-07 19:00', 'Rifornimento', -45, 'Trasporti');
  P.mov('08-09 21:03', 'La Grotta di Tiberio – Sperlonga', -128, 'Ristoranti');
  P.mov('08-11 11:00', 'CasaMare Sperlonga – saldo quota', -210, 'Svago');
  P.mov('09-28 17:30', 'Tecnico caldaia', -135, 'Casa');
  P.mov('11-02 09:45', 'FrecciaItalia – Roma/Lecce a/r', -96, 'Trasporti', { ic: 'train' });
  P.spese(240, [['Supermercato Todis Monteverde', 12, 48, 'Cibo e spesa'], ['Supermercato Todis Monteverde', 12, 48, 'Cibo e spesa'], ['Bar Crescenzio', 1.2, 6.5, 'Ristoranti'], ['Bar Crescenzio', 1.2, 6.5, 'Ristoranti'], ['Mercato S. Giovanni di Dio', 7, 22, 'Cibo e spesa'], ['Pizzeria Da Remo', 11, 28, 'Ristoranti'], ['Gelateria La Gourmandise', 3, 8, 'Ristoranti'], ['Gioia Parrucchieri', 20, 45, 'Cura persona'], ['Profumeria', 9, 34, 'Cura persona'], ['Libreria Monteverde', 10, 28, 'Svago'], ['Cinema Greenwich', 8, 17, 'Svago'], ['Ferramenta Carini', 4, 18, 'Casa']]);

  /* ---------------- acquisti ---------------- */
  [['01-09', 'Calze antiscivolo per pilates, 2 paia', '9,99 €', 'sports_gymnastics', '#00897b'], ['02-12', 'Forbici da sarta professionali', '22,50 €', 'content_cut', '#f9a825'], ['03-11', 'Raccoglitori ad anelli, set da 10', '18,90 €', 'folder', '#1565c0'], ['04-20', 'Fioriere da balcone con sottovaso', '24,00 €', 'local_florist', '#6d4c41'], ['06-03', 'Ventilatore a torre', '49,90 €', 'mode_fan', '#546e7a'], ['07-27', 'Telo mare in cotone', '17,50 €', 'beach_access', '#00838f'], ['09-18', 'Manuale per l\'esame di Stato, ed. 2026', '38,00 €', 'menu_book', '#283593'], ['10-24', 'Borsa dell\'acqua calda', '11,40 €', 'thermostat', '#c2185b'], ['11-27', 'Moka da 3 tazze', '21,00 €', 'coffee', '#37474f']]
    .forEach(([g, a, pr, ic, col]) => P.ordine(g + ' 21:30', a, pr, ic, col));

  /* ---------------- navigazione ---------------- */
  [['01-04 22:10', 'come ammorbidire le lenticchie dure'], ['01-27 23:40', 'esame di stato commercialista 2026 date'], ['02-13 19:00', 'ristorante san valentino monteverde ultimo minuto'], ['02-20 08:15', 'dolore cervicale esercizi'], ['03-02 22:50', 'regalo per cugina che fa lavoretti'], ['03-17 21:00', 'treno roma lecce offerte pasqua'], ['03-19 21:40', 'parmigiana di melanzane fritta o al forno'], ['04-13 06:50', 'permesso per lutto praticantato'], ['04-22 23:55', 'non riesco a dormire dopo un lutto'], ['05-06 13:00', '730 spese mediche detraibili'], ['06-04 10:30', 'imu seconda casa calcolo'], ['06-27 01:20', 'fidanzato controlla il telefono cosa fare'], ['07-04 09:00', 'cambiare serratura inquilino chi paga'], ['07-26 20:00', 'meteo sperlonga agosto'], ['09-26 08:00', 'caldaia errore E10'], ['10-10 22:00', 'film da vedere stasera giallo'], ['11-13 13:20', 'profumo donna note vaniglia'], ['11-29 12:00', 'acconto irpef scadenza 30 novembre'], ['12-05 19:30', 'idee regalo papà che non siano ciabatte']]
    .forEach(([t, q]) => P.cercato(t, q));
  [['01-05 09:10', 'Agenzia delle Entrate – Scadenzario', 'www.agenziaentrate.gov.it/scadenzario'], ['01-27 23:42', 'Esame di abilitazione: calendario delle sessioni', 'www.mur.gov.it/esami-di-stato'], ['02-13 19:02', 'I migliori ristoranti a Monteverde', 'www.puntarellarossa.it/monteverde'], ['03-19 21:41', 'Parmigiana di melanzane: la ricetta originale', 'www.cucinaitaliana.it/parmigiana'], ['03-30 12:00', 'PilatesLab – Prenota la tua lezione', 'www.pilateslab.it/prenota'], ['04-22 23:57', 'Insonnia e lutto: cosa aiuta', 'www.salutementale.example.it/lutto'], ['05-06 13:02', '730 precompilato: guida', 'www.agenziaentrate.gov.it/730'], ['05-19 17:20', 'Cremonini allo Stadio Olimpico – biglietti', 'www.ticketvai.it/cremonini'], ['07-25 10:30', 'CasaMare Sperlonga – Appartamento Gabbiano', 'www.casamare.it/gabbiano'], ['08-06 22:00', 'Spiagge libere a Sperlonga', 'www.latinamare.it/sperlonga'], ['09-26 08:02', 'Codici errore caldaia: cosa significano', 'www.idraulicofacile.it/errori'], ['10-10 22:05', '20 gialli da vedere almeno una volta', 'www.cinemaniaci.it/gialli'], ['11-21 15:00', 'Mercatino di Piazza Navona: orari', 'www.comune.roma.it/navona'], ['12-05 19:33', 'Regali di Natale per lui', 'www.amazzonia.it/idee-regalo']]
    .forEach(([t, ti, u]) => P.web(t, ti, u));

  /* ---------------- spostamenti ---------------- */
  const casa = ['Casa', 'Via Carini 12, Monteverde'], studio = ['Studio Fabbri & Associati', 'Via Crescenzio 82'];
  P.giornate([
    { festa: false, tappe: [['08:20', 'In autobus', '', '34 min', 'directions_bus'], ['09:00', ...studio, '9 h 5 min', 'work'], ['18:20', 'In autobus', '', '38 min', 'directions_bus'], ['19:05', ...casa, '', 'home']] },
    { festa: false, tappe: [['08:55', ...studio, '4 h', 'work'], ['13:05', 'Bar Crescenzio', 'Via Crescenzio 60', '40 min', 'local_cafe'], ['14:00', ...studio, '5 h 10 min', 'work'], ['19:55', ...casa, '', 'home']] },
    { festa: false, tappe: [['09:05', ...studio, '9 h', 'work'], ['18:50', 'PilatesLab Monteverde', 'Via Barrili 20', '1 h', 'fitness_center'], ['20:05', 'A piedi', '', '9 min', 'directions_walk'], ['20:20', ...casa, '', 'home']] },
    { festa: false, tappe: [['09:00', ...studio, '9 h 30 min', 'work'], ['19:10', 'Supermercato Todis', 'Via Carini 60', '18 min', 'shopping_cart'], ['19:35', ...casa, '', 'home']] },
    { festa: true, tappe: [['10:10', 'Mercato S. Giovanni di Dio', 'Piazza S. Giovanni di Dio', '35 min', 'storefront'], ['11:00', ...casa, '', 'home']] },
    { festa: true, tappe: [['10:30', 'Villa Pamphilj', 'Via di San Pancrazio', '1 h 15 min', 'park'], ['12:00', ...casa, '', 'home']] },
    { festa: true, tappe: [['19:30', 'In autobus', '', '42 min', 'directions_bus'], ['20:20', 'Vale', 'Via del Pigneto 88', '3 h 40 min', 'favorite']] },
  ], 2, [['04-02', '04-16'], ['08-07', '08-17']]);

  /* ---------------- musica ---------------- */
  P.musica([['Poetica', 'Cesare Cremonini', '#c62828'], ['Marmellata #25', 'Cesare Cremonini', '#ef6c00'], ['La nuova stella di Broadway', 'Cesare Cremonini', '#283593'], ['Cinque giorni', 'Michele Zarrillo', '#6d4c41'], ['Anima fragile', 'Vasco Rossi', '#37474f'], ['Sinceramente', 'Annalisa', '#ec407a'], ['La cura', 'Franco Battiato', '#5e35b1'], ['Dreams', 'Fleetwood Mac', '#00897b'], ['Vienna', 'Billy Joel', '#546e7a'], ['Espresso', 'Sabrina Carpenter', '#8d6e63'], ['Tango', 'Tananai', '#1565c0'], ['Dog Days Are Over', 'Florence + The Machine', '#ad1457']].filter(x => !/stella/i.test(x[0])), 230);

  P.file('01-27 23:45', 'Programma_esame_di_Stato.pdf', 'PDF', '214 KB', 'Materie delle prove scritte e orali per l\'abilitazione alla professione di dottore commercialista.');
  P.file('03-16 11:31', 'Biglietto_Roma_Lecce.pdf', 'PDF', '96 KB', 'FrecciaItalia · 2 aprile · carrozza 6 posto 14D');
  P.file('05-06 15:12', '730_bozza_mamma_Sara.pdf', 'PDF', '402 KB', 'Dichiarazione precompilata — bozza di controllo.');
  P.file('07-25 10:41', 'Conferma_CasaMare.pdf', 'PDF', '88 KB', 'Appartamento Gabbiano, 8–11 agosto, 4 ospiti.');

  P.fine();
})();
