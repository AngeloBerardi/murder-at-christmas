# Murder at Christmas · Il patto del poker — i telefoni delle vittime

App Android che trasforma un telefono nel cellulare di **Romina Capuleti** o di **Angelo Montecchi**, le due vittime della sera del 19 dicembre 2026. Sembra un Android vero (Pixel 8, Android 15, tema scuro): schermata di blocco, home, cassetto delle app, tendina delle notifiche, gesti, e una ventina di app che imitano quelle famose (WazzApp, Segnale, Instaframe, Mail, Foto, Mappe con la cronologia, Chromo, Banca Smart, Spotifai, Amazzonia, Casa, Fit, Registratore, File e le app di sistema).

- **Telefono di Romina** → lo ricevono i **Montecchi** (indagano sui Capuleti).
- **Telefono di Angelo** → lo ricevono i **Capuleti** (indagano sui Montecchi).

## Installazione

1. Dal telefono Android apri: **https://github.com/AngeloBerardi/murder-at-christmas/releases/download/android/telefono.apk**
2. Installa l'APK (consenti l'installazione da origini sconosciute). L'app si chiama «Telefono».
3. Al primo avvio scegli **Romina** o **Angelo**. Il telefono si apre sulla schermata di blocco alle 16:15 della storia.

La stessa app gira anche nel browser: **https://angeloberardi.github.io/murder-at-christmas/?tel=romina** (o `?tel=angelo`). Serve per far aprire il telefono della famiglia a tutti i suoi membri, come prevede il documento.

## Regia

Si apre in due modi, PIN **2512**:
- tieni premuto l'orologio della barra di stato per 3 secondi;
- oppure Impostazioni › Informazioni sullo smartphone › tocca 7 volte «Numero build».

Dalla regia: round 1, 2, 3 (portano l'ora a 16:15, 17:30, 18:45 e sbloccano i contenuti), modalità **Telefono libero** o **Solo ricerca** (la regola del documento: 4 ricerche per round, massimo 3 risultati; i nomi dei personaggi da soli non cercano niente, le app mostrano solo ciò che è stato trovato), appunto di Dario (opzione B del round 3), video dei calici anche sul telefono di Romina, PIN di blocco, reset.

La guida completa con la mappa degli indizi è in [docs/REGIA.md](docs/REGIA.md) (contiene la soluzione).

## Altre pagine

- `tv.html` — il lucchetto della **lettera 12** da proiettare sulla TV: codice **1912**, poi la lettera si scrive da sola.
- `riserva.html` — la riserva senza rete: schede numerate di tutti i contenuti e indice delle parole, da stampare.

## Foto, video e vocali

L'app non include foto né filmati: mostra riquadri «da inserire» finché non carichi i file in `www/foto/<id>.jpg` e `www/video/calici-1|2|3.mp4`. L'elenco di cosa serve è in [docs/IMMAGINI.md](docs/IMMAGINI.md). Per i vocali `www/audio/<nome>` e il campo `audio` nel messaggio. Ogni push su `main` ricompila l'APK.

## Struttura

```
www/            l'app (HTML, CSS, JS, font) — è anche il sito
  js/core.js    sistema: orologio della storia, round, notifiche, ricerca, gesti, regia
  js/apps.js    le app
  js/foto.js    documenti impaginati e riquadri per le foto da inserire
  data/         contenuti: comune.js (gruppi e chat condivise), romina.js, angelo.js, extra.js (contorno), passato*.js (la vita da gennaio 2026: non conta per il caso)
android/        guscio Android (WebView a tutto schermo)
.github/        compilazione dell'APK e pubblicazione del sito
```
