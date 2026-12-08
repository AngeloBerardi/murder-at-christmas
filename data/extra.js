/* Contenuti di contorno delle app (nessun indizio): stati di WazzApp, brani delle playlist, consigli del negozio. */
(function () {
  const R = TEL.dati.romina, A = TEL.dati.angelo;
  const stato = (da, ora, testo, col) => ({ da, ora, testo, col });
  R.stati = [
    stato('chiara', '18:40', 'Stasera si brinda 🥂', '#7b1f3a'),
    stato('ilaria', '17:55', 'Carta, nastro e colla a caldo. Di nuovo. 🎀', '#1d3b5a'),
    stato('fortunato', '16:10', 'Il Natale è una scusa per aprire quella buona.', '#4a2f1b'),
    stato('gioia', '12:00', 'Salone chiuso dal 24 al 27. Auguri a tutte! ✂️', '#5a2a6e'),
  ];
  A.stati = [
    stato('silvia', '16:30', 'Per una sera, tutti buoni. 🕊', '#2c3e66'),
    stato('luca', '14:12', 'Calcetto di Natale: 7 a 6. Il portiere ringrazia nessuno. ⚽', '#1b5e20'),
    stato('fortunato', '16:10', 'Il Natale è una scusa per aprire quella buona.', '#4a2f1b'),
    stato('rinaldi', '09:05', 'Studio chiuso fino al 7 gennaio.', '#37474f'),
  ];
  const brani = {
    'Il brindisi di Nonna 🎄': [['Last Christmas', 'Wham!'], ['Happy Xmas (War Is Over)', 'John Lennon'], ['A natale puoi', 'Alicia'], ['White Christmas', 'Bing Crosby'], ['Tu scendi dalle stelle', 'Coro'], ['Jingle Bell Rock', 'Bobby Helms']],
    'Piangere in macchina': [['La cura', 'Franco Battiato'], ['Fix You', 'Coldplay'], ['Almeno tu nell\'universo', 'Mia Martini'], ['Skinny Love', 'Bon Iver']],
    'Corsa': [['Titanium', 'David Guetta'], ['Don\'t Stop Me Now', 'Queen'], ['Levitating', 'Dua Lipa'], ['Zitti e buoni', 'Måneskin']],
    'Sanremo 2026': [['Brani in classifica', 'Artisti vari'], ['Serata finale', 'Artisti vari'], ['Serata cover', 'Artisti vari']],
    'Daily Mix 1': [['Sere nere', 'Tiziano Ferro'], ['Centro di gravità permanente', 'Franco Battiato'], ['Dog Days Are Over', 'Florence + The Machine']],
    'Marco 🕊': [['Wish You Were Here', 'Pink Floyd'], ['Certe notti', 'Ligabue'], ['Knockin\' on Heaven\'s Door', 'Bob Dylan'], ['La leva calcistica della classe \'68', 'Francesco De Gregori']],
    'Calcetto pre-partita': [['Eye of the Tiger', 'Survivor'], ['Seven Nation Army', 'The White Stripes'], ['Un\'estate italiana', 'Nannini e Bennato']],
    'Cantiere': [['Albachiara', 'Vasco Rossi'], ['Sultans of Swing', 'Dire Straits'], ['Gloria', 'Umberto Tozzi'], ['Roma capoccia', 'Antonello Venditti']],
  };
  for (const D of [R, A]) {
    const tutti = [];
    (D.musica.playlist || []).forEach(p => { p.brani = brani[p.nome] || null; if (p.brani) tutti.push(...p.brani); });
    (D.musica.playlist || []).forEach(p => { if (!p.brani) p.brani = tutti.slice(0, 8); });
  }
  R.consigli = [['Nastro di raso rosso 25 m', '6,49 €', 'redeem', '#b3202a'], ['Candele LED a pile, 12 pezzi', '14,99 €', 'candle', '#9e7a2e'], ['Agenda 2027 settimanale', '11,90 €', 'menu_book', '#455a64']];
  A.consigli = [['Guanti da portiere', '24,90 €', 'sports_soccer', '#1b5e20'], ['Metro laser 50 m', '39,99 €', 'straighten', '#f9a825'], ['Luci per albero 300 LED', '17,50 €', 'park', '#2e7d32']];
})();
