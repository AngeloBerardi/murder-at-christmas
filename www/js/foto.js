/* Foto procedurali: ogni foto del rullino è disegnata in SVG da pochi parametri (niente immagini da scaricare).
   Se in www/foto/ c'è un file con l'id della foto (es. foto/r-piantina.jpg), l'app usa quello: così si possono
   sostituire con foto vere scattate per la serata. */
(function () {
  const cache = new Map();
  function rng(seed) { let s = 0; for (const c of String(seed)) s = (s * 31 + c.charCodeAt(0)) | 0; return () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff); }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  function wrap(w, h, inner, o = {}) {
    const grain = o.grain ?? 0.18;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
<defs>
<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${o.seed || 3}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 ${grain} 0"/></filter>
<filter id="bl"><feGaussianBlur stdDeviation="${o.blur ?? 14}"/></filter>
<filter id="bl2"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="6" dy="14" stdDeviation="14" flood-opacity=".45"/></filter>
<radialGradient id="vg" cx="50%" cy="48%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity="${o.vig ?? .55}"/></radialGradient>
<linearGradient id="wood" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#5a3a22"/><stop offset=".5" stop-color="#6d4629"/><stop offset="1" stop-color="#4a2f1b"/></linearGradient>
<pattern id="wg" width="300" height="40" patternUnits="userSpaceOnUse"><path d="M0 20 Q75 8 150 20 T300 20" stroke="#3b2414" stroke-opacity=".35" fill="none" stroke-width="3"/><path d="M0 34 Q90 26 170 36 T300 32" stroke="#7a5233" stroke-opacity=".3" fill="none" stroke-width="2"/></pattern>
<pattern id="cloth" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#7d1d22"/><path d="M0 0H60M0 30H60M0 0V60M30 0V60" stroke="#5c1015" stroke-width="10" opacity=".5"/></pattern>
${o.defs || ''}
</defs>
${inner}
<rect width="${w}" height="${h}" fill="url(#vg)"/>
<rect width="${w}" height="${h}" filter="url(#gr)" opacity=".9"/>
${o.overlay || ''}
</svg>`;
  }

  function bokeh(r, w, h, n, cols, rmin, rmax, op = .55) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const c = cols[Math.floor(r() * cols.length)];
      s += `<circle cx="${(r() * w) | 0}" cy="${(r() * h) | 0}" r="${(rmin + r() * (rmax - rmin)) | 0}" fill="${c}" opacity="${(op * (.4 + r() * .6)).toFixed(2)}"/>`;
    }
    return `<g filter="url(#bl)">${s}</g>`;
  }

  function textLines(lines, x, y, size, lh, fam, col, rot = 0, anchor = 'start', weight = 400) {
    return `<g transform="rotate(${rot} ${x} ${y})">` + lines.map((l, i) =>
      `<text x="${x}" y="${y + i * lh}" font-family="${fam}" font-size="${size}" fill="${col}" text-anchor="${anchor}" font-weight="${weight}">${esc(l)}</text>`).join('') + `</g>`;
  }

  function wrapText(t, max) {
    const out = [];
    for (const par of String(t).split('\n')) {
      if (!par.trim()) { out.push(''); continue; }
      let line = '';
      for (const w of par.split(' ')) { if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w; }
      out.push(line.trim());
    }
    return out;
  }

  const SF = 'GSF, Roboto, Arial, sans-serif', HF = 'Mano, Caveat, cursive', MF = 'Mono, monospace', SER = 'Georgia, serif';

  const T = {
    // foglio scritto a mano su un tavolo
    carta(p, r) {
      const w = 900, h = 1200, lines = wrapText(p.testo, p.max || 30);
      const fs = p.fs || 46, lh = fs * 1.25;
      const ph = Math.min(1050, 140 + lines.length * lh + 60);
      const bg = p.sfondo === 'tovaglia' ? `<rect width="${w}" height="${h}" fill="url(#cloth)"/>` : `<rect width="${w}" height="${h}" fill="url(#wood)"/><rect width="${w}" height="${h}" fill="url(#wg)"/>`;
      const paper = p.carta || '#f3ecdc';
      const righe = p.righe ? Array.from({ length: Math.floor((ph - 60) / lh) }, (_, i) => `<line x1="20" x2="${w - 160}" y1="${100 + i * lh + 12}" y2="${100 + i * lh + 12}" stroke="#9fb6d6" stroke-width="2" opacity=".6"/>`).join('') : '';
      return wrap(w, h, `${bg}
<g transform="translate(80 ${(h - ph) / 2}) rotate(${p.ruota ?? -2} 370 ${ph / 2})" filter="url(#sh)">
<rect width="${w - 160}" height="${ph}" fill="${paper}" rx="4"/>${righe}
${p.titolo ? textLines([p.titolo], 40, 80, fs * 1.1, 0, HF, p.inchiostro || '#1d2f6b', 0, 'start', 700) : ''}
${textLines(lines, 40, p.titolo ? 80 + lh * 1.3 : 90, fs, lh, p.font === 'mono' ? MF : HF, p.inchiostro || '#1d2f6b')}
</g>
${p.oggetto === 'penna' ? `<g transform="rotate(-30 700 1050)"><rect x="560" y="1040" width="320" height="22" rx="10" fill="#222"/><rect x="560" y="1040" width="60" height="22" fill="#c8a24a"/></g>` : ''}
${p.oggetto === 'tazza' ? `<circle cx="790" cy="140" r="90" fill="#eee" filter="url(#sh)"/><circle cx="790" cy="140" r="70" fill="#3b2516"/>` : ''}`, { vig: .6 });
    },
    // piantina dei posti a tavola disegnata a mano
    piantina(p, r) {
      const w = 900, h = 1200;
      const left = p.lato1, right = p.lato2, n = left.length;
      const top = 230, bot = 1000, step = (bot - top) / (n - 1);
      let s = `<rect x="360" y="${top - 40}" width="180" height="${bot - top + 80}" fill="none" stroke="#1d2f6b" stroke-width="5" rx="10"/>`;
      left.forEach((nm, i) => { s += `<text x="340" y="${top + i * step + 14}" font-family="${HF}" font-size="40" fill="#1d2f6b" text-anchor="end">${esc(nm)}</text>`; });
      right.forEach((nm, i) => { s += `<text x="560" y="${top + i * step + 14}" font-family="${HF}" font-size="40" fill="#1d2f6b">${esc(nm)}</text>`; });
      if (p.stella != null) s += `<text x="${p.stella[0] === 1 ? 108 : 760}" y="${top + p.stella[1] * step + 16}" font-size="40" fill="#c0392b">★</text>`;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="url(#wood)"/><rect width="${w}" height="${h}" fill="url(#wg)"/>
<g transform="rotate(1.5 450 600)" filter="url(#sh)"><rect x="50" y="60" width="800" height="1080" fill="#f6f1e4"/>
<text x="450" y="140" font-family="${HF}" font-size="54" fill="#1d2f6b" text-anchor="middle" font-weight="700">${esc(p.titolo || 'Tavola')}</text>
<text x="450" y="${top - 60}" font-family="${HF}" font-size="30" fill="#555" text-anchor="middle">${esc(p.nota1 || '')}</text>
${s}
<text x="450" y="${bot + 100}" font-family="${HF}" font-size="30" fill="#555" text-anchor="middle">${esc(p.nota2 || '')}</text></g>`, { vig: .5 });
    },
    scontrino(p, r) {
      const w = 900, h = 1200, L = p.righe; const ph = 160 + L.length * 40 + 120;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="${p.sfondo || '#2f3640'}"/>
<g transform="translate(210 ${(h - ph) / 2}) rotate(${p.ruota ?? 3} 240 ${ph / 2})" filter="url(#sh)">
<path d="M0 0H480V${ph}l-20 -12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12-20-12-20 12Z" fill="#f4f2ee"/>
<text x="240" y="70" font-family="${MF}" font-size="30" text-anchor="middle" font-weight="700" fill="#222">${esc(p.negozio)}</text>
<text x="240" y="108" font-family="${MF}" font-size="18" text-anchor="middle" fill="#444">${esc(p.sotto || '')}</text>
${L.map((l, i) => `<text x="30" y="${170 + i * 40}" font-family="${MF}" font-size="22" fill="#2a2a2a" xml:space="preserve">${esc(l)}</text>`).join('')}
</g>`, { vig: .45 });
    },
    // documento stampato (polizza, lettera, testamento)
    documento(p, r) {
      const w = 900, h = 1200, lines = wrapText(p.testo, 48);
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#3a3a3c"/>
<g transform="rotate(${p.ruota ?? -1.5} 450 600)" filter="url(#sh)"><rect x="90" y="70" width="720" height="1060" fill="#fbfbf8"/>
<rect x="90" y="70" width="720" height="90" fill="${p.colore || '#18406b'}"/>
<text x="130" y="128" font-family="${SF}" font-size="30" fill="#fff" font-weight="700">${esc(p.testata)}</text>
<text x="130" y="220" font-family="${SF}" font-size="28" fill="#111" font-weight="700">${esc(p.titolo)}</text>
${lines.map((l, i) => `<text x="130" y="${275 + i * 34}" font-family="${p.serif ? SER : SF}" font-size="21" fill="#333">${esc(l)}</text>`).join('')}
${p.firma ? `<text x="560" y="1060" font-family="${HF}" font-size="46" fill="#1d2f6b">${esc(p.firma)}</text>` : ''}
${p.timbro ? `<circle cx="300" cy="1030" r="62" fill="none" stroke="#b03a2e" stroke-width="5" opacity=".7"/><text x="300" y="1038" font-family="${SF}" font-size="16" fill="#b03a2e" text-anchor="middle" opacity=".8">${esc(p.timbro)}</text>` : ''}
</g>`, { vig: .4, grain: .12 });
    },
    giornale(p, r) {
      const w = 900, h = 1200, lines = wrapText(p.testo, 40);
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="url(#wood)"/>
<g transform="rotate(${p.ruota ?? 2.5} 450 600)" filter="url(#sh)"><path d="M120 150 L780 140 L792 1060 L110 1075 Z" fill="#e9e3d3"/>
<text x="150" y="215" font-family="${SER}" font-size="22" fill="#555">${esc(p.testata)}</text>
<line x1="150" y1="232" x2="760" y2="228" stroke="#333" stroke-width="2"/>
${wrapText(p.titolo, 26).map((l, i) => `<text x="150" y="${300 + i * 56}" font-family="${SER}" font-size="50" font-weight="700" fill="#111">${esc(l)}</text>`).join('')}
${lines.map((l, i) => `<text x="150" y="${480 + i * 34}" font-family="${SER}" font-size="23" fill="#2b2b2b">${esc(l)}</text>`).join('')}
${p.foto ? `<rect x="150" y="${500 + lines.length * 34}" width="610" height="300" fill="#2c2620"/><g opacity=".9">${bokeh(r, 600, 280, 14, ['#ff8a2a', '#ffb347', '#c0392b'], 20, 60, .8).replace('<g ', `<g transform="translate(155 ${505 + lines.length * 34})" `)}</g>` : ''}
</g>`, { vig: .55 });
    },
    // luci di Natale sfocate, albero, finestra
    luci(p, r) {
      const w = p.or ? 1200 : 900, h = p.or ? 900 : 1200;
      const cols = p.colori || ['#ffcf6b', '#ffb03a', '#ff6b5a', '#fff2c4'];
      let tree = '';
      if (p.albero) tree = `<path d="M${w / 2} ${h * .12} L${w * .78} ${h * .86} L${w * .22} ${h * .86} Z" fill="#0f2a1a"/>` + bokeh(r, w * .5, h * .7, 40, cols, 6, 18, .9).replace('<g ', `<g transform="translate(${w * .25} ${h * .15})" `) + `<rect x="${w / 2 - 30}" y="${h * .86}" width="60" height="70" fill="#2b1a10"/>`;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="${p.fondo || '#120c0a'}"/>${bokeh(r, w, h, p.n || 46, cols, 30, 90, .55)}${tree}
${p.testo ? `<text x="${w / 2}" y="${h * .9}" font-family="${HF}" font-size="64" fill="#fff" text-anchor="middle" opacity=".92">${esc(p.testo)}</text>` : ''}`, { blur: 18 });
    },
    // fiori e lumino al guardrail, di notte
    fiori(p, r) {
      const w = 900, h = 1200;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#0b0f16"/>
${bokeh(r, w, 500, 18, ['#ffd27a', '#ff9e3d', '#cfd8ff'], 20, 50, .6)}
<path d="M0 760 L900 640 L900 1200 L0 1200 Z" fill="#1a1c20"/>
<path d="M0 700 L900 590" stroke="#9aa3ad" stroke-width="26"/><path d="M0 735 L900 622" stroke="#6b737c" stroke-width="8"/>
${[80, 300, 520, 740].map(x => `<rect x="${x}" y="${700 - x * .122}" width="14" height="140" fill="#5c636b"/>`).join('')}
<g transform="translate(330 600)"><path d="M60 140 L0 0 M60 140 L50 -10 M60 140 L110 10 M60 140 L150 30" stroke="#2f5d2b" stroke-width="6"/>
<circle cx="0" cy="0" r="26" fill="#f5f0e6"/><circle cx="50" cy="-10" r="28" fill="#d63c3c"/><circle cx="110" cy="10" r="26" fill="#f5f0e6"/><circle cx="150" cy="30" r="22" fill="#e8c34a"/>
<path d="M40 140 L80 140 L60 175 Z" fill="#c9a0dc"/></g>
<g transform="translate(560 760)"><rect x="-22" y="0" width="44" height="60" rx="6" fill="#b81f2b" opacity=".85"/><ellipse cx="0" cy="-10" rx="9" ry="18" fill="#ffd27a"/><circle cx="0" cy="0" r="90" fill="#ffb347" opacity=".18" filter="url(#bl)"/></g>
${p.cartello ? `<rect x="640" y="280" width="220" height="70" fill="#f2f2f2"/><text x="750" y="327" font-family="${SF}" font-size="28" fill="#222" text-anchor="middle" font-weight="700">${esc(p.cartello)}</text><rect x="745" y="350" width="10" height="260" fill="#777"/>` : ''}
${p.testo ? `<text x="380" y="1000" font-family="${HF}" font-size="44" fill="#ddd" text-anchor="middle" transform="rotate(-6 380 1000)">${esc(p.testo)}</text>` : ''}`, { vig: .7 });
    },
    // incendio notturno con una sagoma che scappa
    incendio(p, r) {
      const w = 900, h = 1200;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#07060a"/>
<rect x="120" y="360" width="660" height="520" fill="#1a1414"/>
<text x="450" y="420" font-family="${SER}" font-size="44" fill="#d9b27a" text-anchor="middle" opacity=".8">${esc(p.insegna || 'ENOTECA')}</text>
<rect x="200" y="520" width="200" height="300" fill="#ff7a1a"/><rect x="500" y="520" width="200" height="300" fill="#ffb02e"/>
${bokeh(r, 700, 600, 30, ['#ff6a00', '#ffb347', '#ff3d00', '#ffd27a'], 30, 110, .75).replace('<g ', '<g transform="translate(100 300)" ')}
<path d="M0 880 H900 V1200 H0 Z" fill="#141212"/>
<g transform="translate(${p.x || 160} 830) scale(1.1)" filter="url(#bl2)">
<circle cx="0" cy="-200" r="24" fill="#0a0a0a"/><path d="M-30 -175 Q0 -185 32 -170 L45 -90 L30 -88 L22 -120 L18 -60 L-18 -60 L-22 -110 L-40 -80 L-52 -86 Z" fill="${p.giacca || '#d4a017'}"/>
<path d="M-18 -60 L-40 30 L-24 34 L0 -30 L20 34 L36 28 L18 -60 Z" fill="#111"/></g>
${p.ora ? `<text x="870" y="1170" font-family="${MF}" font-size="24" fill="#ffb347" text-anchor="end" opacity=".8">${esc(p.ora)}</text>` : ''}`, { blur: 22, vig: .75, grain: .3 });
    },
    // auto parcheggiata sotto un lampione davanti a un portone
    auto(p, r) {
      const w = 1200, h = 900;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#0b0d12"/>
<rect x="0" y="120" width="1200" height="480" fill="#1c1b22"/>
${[[120, 200], [420, 200], [720, 200], [1020, 200]].map(([x, y]) => `<rect x="${x}" y="${y}" width="90" height="130" fill="${r() > .5 ? '#ffcf7a' : '#2a2833'}" opacity=".8"/>`).join('')}
<rect x="520" y="390" width="170" height="210" fill="#3a2a1f"/>
${p.targa_porta ? `<rect x="700" y="420" width="150" height="56" fill="#c9c2b0"/><text x="775" y="456" font-family="${SF}" font-size="22" fill="#222" text-anchor="middle" font-weight="700">${esc(p.targa_porta)}</text>` : ''}
<circle cx="980" cy="130" r="140" fill="#ffcf7a" opacity=".25" filter="url(#bl)"/><rect x="975" y="130" width="10" height="520" fill="#333"/>
<path d="M0 600 H1200 V900 H0 Z" fill="#17171a"/>
<g transform="translate(200 520)"><path d="M40 160 Q60 60 200 50 L420 50 Q520 60 560 140 L640 160 Q660 170 660 220 L20 220 Q10 170 40 160 Z" fill="${p.colore || '#b3202a'}"/>
<path d="M140 70 L390 70 Q460 80 490 140 L120 140 Q120 90 140 70 Z" fill="#283040" opacity=".9"/>
<circle cx="160" cy="225" r="52" fill="#0d0d0d"/><circle cx="520" cy="225" r="52" fill="#0d0d0d"/><circle cx="160" cy="225" r="24" fill="#555"/><circle cx="520" cy="225" r="24" fill="#555"/>
<rect x="590" y="175" width="50" height="16" fill="#ffe9a8"/></g>
${p.ora ? `<text x="1170" y="870" font-family="${MF}" font-size="26" fill="#ffcf7a" text-anchor="end" opacity=".85">${esc(p.ora)}</text>` : ''}`, { blur: 20, vig: .7, grain: .32 });
    },
    regali(p, r) {
      const w = 900, h = 1200, nastro = p.nastro || '#c0182b';
      const box = (x, y, bw, bh, col) => `<g filter="url(#sh)"><rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${col}"/>
${p.glitter ? Array.from({ length: 50 }, () => `<circle cx="${x + r() * bw}" cy="${y + r() * bh}" r="${1 + r() * 3}" fill="#f3d27a" opacity=".9"/>`).join('') : ''}
<rect x="${x + bw / 2 - 12}" y="${y}" width="24" height="${bh}" fill="${nastro}"/><rect x="${x}" y="${y + bh / 2 - 12}" width="${bw}" height="24" fill="${nastro}"/>
<path d="M${x + bw / 2} ${y} q-60 -70 -80 -10 q30 30 80 10 q60 -70 80 -10 q-30 30 -80 10" fill="${nastro}"/></g>`;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#2a1d16"/>${bokeh(r, w, 500, 22, ['#ffcf6b', '#ff9b3a', '#fff2c4'], 30, 80, .5)}
<rect y="760" width="${w}" height="440" fill="#3d2a1e"/>
${box(110, 640, 300, 260, p.carta || '#1d3b2a')}${box(470, 560, 330, 340, p.carta2 || '#14243f')}${box(300, 880, 300, 200, p.carta || '#1d3b2a')}
${p.testo ? `<text x="450" y="200" font-family="${HF}" font-size="60" fill="#fff" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .55 });
    },
    cracker(p, r) {
      const w = 1200, h = 900, nomi = p.nomi;
      let s = '';
      nomi.forEach((nm, i) => {
        const col = i % 3 === 0 ? '#b3202a' : i % 3 === 1 ? '#1d5c3a' : '#c9a227';
        const y = 120 + i * (640 / nomi.length);
        s += `<g transform="translate(${140 + (i % 2) * 40} ${y}) rotate(${(r() - .5) * 4})"><path d="M0 10 L60 0 L80 14 L760 14 L780 0 L840 10 L840 50 L780 60 L760 46 L80 46 L60 60 L0 50 Z" fill="${col}"/>
<rect x="330" y="14" width="180" height="32" fill="#f4ecd8"/><text x="420" y="39" font-family="${HF}" font-size="28" fill="#222" text-anchor="middle">${esc(nm)}</text>
${p.stella === i ? `<text x="530" y="44" font-size="34" fill="#f1c40f">★</text>` : ''}</g>`;
      });
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="url(#cloth)"/>${s}`, { vig: .55 });
    },
    // tavolo da poker: solo mani, sigaro, unghie dorate, mazzo
    poker(p, r) {
      const w = 1200, h = 900;
      const card = (x, y, rot, t, red) => `<g transform="translate(${x} ${y}) rotate(${rot})" filter="url(#sh)"><rect width="90" height="128" rx="8" fill="#fafafa"/><text x="12" y="36" font-family="${SER}" font-size="30" fill="${red ? '#c0392b' : '#111'}">${t}</text></g>`;
      const chips = (x, y, c, n) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x}" cy="${y - i * 9}" rx="40" ry="14" fill="${c}" stroke="#fff" stroke-dasharray="8 8" stroke-width="3"/>`).join('');
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#0f4d2c"/><ellipse cx="600" cy="450" rx="700" ry="520" fill="#13633a" opacity=".6"/>
${bokeh(r, w, 200, 8, ['#ffe3a1'], 40, 90, .35)}
${card(500, 330, -8, 'A♠')}${card(610, 335, 6, 'K♥', 1)}${card(260, 520, 14, '7♣')}${card(840, 260, -20, 'Q♦', 1)}
${chips(420, 300, '#b3202a', 5)}${chips(800, 600, '#1b4f9c', 4)}${chips(330, 700, '#111', 3)}
<g transform="translate(870 640) rotate(-25)"><rect width="260" height="34" rx="16" fill="#6b4226"/><rect x="200" width="18" height="34" fill="#c9a227"/><circle cx="0" cy="17" r="17" fill="#d35400"/><circle cx="-8" cy="17" r="30" fill="#aaa" opacity=".35" filter="url(#bl2)"/></g>
<path d="M880 700 q-60 20 -40 60" stroke="#aaa" stroke-width="6" fill="none" opacity=".4" filter="url(#bl2)"/>
<g transform="translate(140 160) rotate(20)"><path d="M0 0 Q60 -30 140 0 L170 90 Q100 120 30 100 Z" fill="#e0b896"/>
${[0, 1, 2, 3].map(i => `<ellipse cx="${150 + i * 6}" cy="${10 + i * 22}" rx="16" ry="10" fill="#e8c35a"/>` + Array.from({ length: 6 }, () => `<circle cx="${143 + i * 6 + r() * 14}" cy="${5 + i * 22 + r() * 10}" r="2" fill="#fff6c4"/>`).join('')).join('')}</g>
<g transform="translate(1000 120) rotate(-10)"><rect width="110" height="150" rx="8" fill="#7a1020"/><rect x="10" y="10" width="90" height="130" rx="6" fill="none" stroke="#d9b45a" stroke-width="3"/><text x="55" y="88" font-family="${SER}" font-size="40" fill="#d9b45a" text-anchor="middle">D</text></g>
<g transform="translate(600 820)"><path d="M-120 80 Q-100 0 0 -10 Q90 0 120 80 Z" fill="#d8ad8a"/></g>`, { vig: .6 });
    },
    tombola(p, r) {
      const w = 1200, h = 900, marked = new Set(p.usciti || []);
      let s = '';
      for (let n = 1; n <= 90; n++) {
        const c = (n - 1) % 10, rr = Math.floor((n - 1) / 10), x = 120 + c * 96 + (c >= 5 ? 20 : 0), y = 110 + rr * 76 + (rr >= 3 ? 14 : 0) + (rr >= 6 ? 14 : 0);
        s += `<rect x="${x}" y="${y}" width="86" height="66" rx="6" fill="${marked.has(n) ? '#b3202a' : '#f5efe0'}"/><text x="${x + 43}" y="${y + 46}" font-family="${SF}" font-size="34" font-weight="700" text-anchor="middle" fill="${marked.has(n) ? '#fff' : '#333'}">${n}</text>`;
      }
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="url(#cloth)"/><rect x="100" y="90" width="1000" height="740" rx="14" fill="#e8dcc0" filter="url(#sh)"/>${s}
${Array.from({ length: 14 }, () => `<ellipse cx="${100 + r() * 1000}" cy="${840 + r() * 50}" rx="14" ry="9" fill="#c8a37a"/>`).join('')}`, { vig: .55 });
    },
    // ritratto anonimo (sagoma sfocata in un interno), utile per indizi su abiti e oggetti
    ritratto(p, r) {
      const w = 900, h = 1200;
      const prop = p.prop === 'sigaro' ? `<g transform="translate(520 560) rotate(-12)"><rect width="140" height="18" rx="9" fill="#6b4226"/><circle cx="140" cy="9" r="9" fill="#e67e22"/></g><path d="M670 540 q30 -60 -10 -120 q-30 -50 10 -110" stroke="#ccc" stroke-width="10" fill="none" opacity=".35" filter="url(#bl2)"/>`
        : p.prop === 'bicchiere' ? `<g transform="translate(560 640)"><path d="M0 0 H70 L60 90 H10 Z" fill="#ffd27a" opacity=".6"/></g>` : '';
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="${p.fondo || '#2a1f1a'}"/>${bokeh(r, w, h, 30, p.luci || ['#ffcf6b', '#ffa85a', '#fff2c4'], 30, 90, .45)}
<g filter="url(#bl2)"><ellipse cx="450" cy="420" rx="120" ry="150" fill="${p.pelle || '#c99a7a'}"/><path d="M330 360 Q450 230 570 360 Q560 270 450 250 Q340 270 330 360 Z" fill="${p.capelli || '#2b1d14'}"/>
<path d="M190 1200 Q200 700 450 640 Q700 700 710 1200 Z" fill="${p.giacca || '#2f3b52'}"/>
${p.toppa ? `<rect x="560" y="820" width="70" height="44" rx="6" fill="${p.toppa}"/>` : ''}</g>
${prop}
${p.testo ? `<text x="450" y="1130" font-family="${HF}" font-size="52" fill="#fff" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .6 });
    },
    gruppo(p, r) {
      const w = 1200, h = 900, n = p.n || 8;
      let s = '';
      for (let i = 0; i < n; i++) {
        const x = 110 + i * (1000 / (n - 1)), y = 470 + (i % 2) * 40, c = (p.maglioni || ['#b3202a', '#1d5c3a', '#c9a227', '#14243f', '#7a1020', '#e8e1d0'])[i % 6];
        s += `<g filter="url(#bl2)"><ellipse cx="${x}" cy="${y - 140}" rx="55" ry="68" fill="#c99a7a"/><path d="M${x - 55} ${y - 180} Q${x} ${y - 250} ${x + 55} ${y - 180} Z" fill="#2b1d14"/><path d="M${x - 110} 900 Q${x - 100} ${y - 70} ${x} ${y - 70} Q${x + 100} ${y - 70} ${x + 110} 900 Z" fill="${c}"/></g>`;
      }
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#2a1d16"/>${bokeh(r, w, 400, 26, ['#ffcf6b', '#ff9b3a', '#fff2c4', '#ff6b5a'], 30, 80, .55)}${s}
${p.testo ? `<text x="600" y="860" font-family="${HF}" font-size="54" fill="#fff" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .55 });
    },
    mare(p, r) {
      const w = 1200, h = 900;
      return wrap(w, h, `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.cielo1 || '#2b3d6b'}"/><stop offset=".6" stop-color="${p.cielo2 || '#f08a5d'}"/><stop offset="1" stop-color="#f9c784"/></linearGradient></defs>
<rect width="${w}" height="520" fill="url(#sk)"/><circle cx="${p.sole || 760}" cy="470" r="70" fill="#ffe1a8"/>
<rect y="500" width="${w}" height="240" fill="#1e3a5f"/><rect y="500" width="${w}" height="240" fill="#f9c784" opacity=".15"/>
${Array.from({ length: 30 }, () => `<rect x="${r() * 1200}" y="${510 + r() * 200}" width="${40 + r() * 80}" height="3" fill="#ffd9a8" opacity=".5"/>`).join('')}
<path d="M0 740 Q600 700 1200 750 V900 H0 Z" fill="#c9a77a"/>
${p.testo ? `<text x="600" y="840" font-family="${HF}" font-size="56" fill="#3a2a1a" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .4, grain: .14 });
    },
    cibo(p, r) {
      const w = 1000, h = 1000;
      const piatto = p.cosa === 'panettone' ? `<path d="M330 560 Q330 330 500 310 Q670 330 670 560 Z" fill="#d99a3a"/><path d="M330 560 H670 V700 H330 Z" fill="#c38a2f"/>${Array.from({ length: 16 }, () => `<circle cx="${350 + r() * 300}" cy="${420 + r() * 260}" r="9" fill="#6b2a17"/>`).join('')}<path d="M320 330 Q500 250 680 330 L680 360 Q500 300 320 360 Z" fill="#f5e6c8" opacity=".6"/>`
        : p.cosa === 'cioccolatini' ? Array.from({ length: 9 }, (_, i) => `<g transform="translate(${320 + (i % 3) * 130} ${330 + Math.floor(i / 3) * 130})"><circle r="50" fill="#d9b45a"/><circle r="42" fill="#4a2414"/><path d="M-20 -8 q20 -20 40 0" stroke="#7a4a2a" stroke-width="6" fill="none"/></g>`).join('')
        : p.cosa === 'vinbrule' ? `<ellipse cx="500" cy="380" rx="230" ry="70" fill="#3a0d12"/><path d="M270 380 Q270 720 500 740 Q730 720 730 380" fill="#5a1a1e"/><circle cx="470" cy="370" r="30" fill="#e67e22"/><path d="M540 360 l40 -10 l-10 30 z" fill="#5a3a22"/>`
          : `<circle cx="500" cy="500" r="210" fill="#e9dcc0"/><circle cx="500" cy="500" r="160" fill="#c0392b" opacity=".85"/>`;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="${p.tavola === 'legno' ? 'url(#wood)' : 'url(#cloth)'}"/><circle cx="500" cy="530" r="330" fill="#f4f1ea" filter="url(#sh)"/><circle cx="500" cy="530" r="270" fill="none" stroke="#d8d2c4" stroke-width="4"/>${piatto}
${p.testo ? `<text x="500" y="950" font-family="${HF}" font-size="54" fill="#fff" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .5 });
    },
    citta(p, r) {
      const w = 1200, h = 900, notte = p.notte;
      return wrap(w, h, `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${notte ? '#0b1530' : '#7fb2e5'}"/><stop offset="1" stop-color="${notte ? '#33264a' : '#f2d6b3'}"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#sk)"/>
<path d="M0 640 L80 600 L80 560 L140 560 L160 520 L240 520 L240 580 L360 580 L380 540 L430 540 L450 600 L560 600 Q600 420 640 600 L760 600 L760 540 L820 540 L840 500 L900 500 L920 580 L1040 580 L1060 540 L1200 560 V900 H0 Z" fill="${notte ? '#120f1a' : '#6b5a4c'}"/>
<path d="M560 600 Q600 400 640 600 Z" fill="${notte ? '#1d1828' : '#8a7563'}"/><rect x="596" y="380" width="8" height="40" fill="${notte ? '#1d1828' : '#8a7563'}"/>
${notte ? Array.from({ length: 60 }, () => `<rect x="${r() * 1200}" y="${560 + r() * 300}" width="8" height="10" fill="#ffcf7a" opacity="${.4 + r() * .6}"/>`).join('') : ''}
${p.testo ? `<text x="600" y="830" font-family="${HF}" font-size="56" fill="#fff" text-anchor="middle">${esc(p.testo)}</text>` : ''}`, { vig: .45, grain: .14 });
    },
    // schermata (screenshot) di testo, es. conversazione o pagina web
    schermata(p, r) {
      const w = 900, h = 1950, lines = wrapText(p.testo, 38);
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${p.fondo || '#111b21'}"/>
<rect width="${w}" height="190" fill="${p.barra || '#1f2c34'}"/><text x="40" y="140" font-family="${SF}" font-size="46" fill="#e9edef" font-weight="600">${esc(p.titolo)}</text>
${lines.map((l, i) => `<text x="50" y="${290 + i * 52}" font-family="${SF}" font-size="38" fill="#e9edef">${esc(l)}</text>`).join('')}</svg>`;
    },
    // foglio di calcolo fotografato dallo schermo
    tabella(p, r) {
      const w = 1200, h = 900, R = p.righe;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="#1a1d22"/><g transform="rotate(-2 600 450)"><rect x="80" y="70" width="1040" height="760" fill="#f7f9fb" filter="url(#sh)"/>
<rect x="80" y="70" width="1040" height="60" fill="#1e7e45"/><text x="110" y="110" font-family="${SF}" font-size="26" fill="#fff">${esc(p.titolo)}</text>
${R.map((row, i) => row.map((c, j) => `<rect x="${110 + j * 250}" y="${160 + i * 48}" width="250" height="48" fill="${i === 0 ? '#e3e8ee' : (p.evidenzia || []).includes(i) ? '#fff3b0' : '#fff'}" stroke="#cfd6dd"/><text x="${120 + j * 250}" y="${192 + i * 48}" font-family="${SF}" font-size="21" fill="#222" font-weight="${i === 0 ? 700 : 400}">${esc(c)}</text>`).join('')).join('')}</g>`, { vig: .6, grain: .25 });
    },
    // scatola di latta con lucchetto
    scatola(p, r) {
      const w = 900, h = 1200;
      return wrap(w, h, `<rect width="${w}" height="${h}" fill="url(#wood)"/><rect width="${w}" height="${h}" fill="url(#wg)"/>
<g filter="url(#sh)"><rect x="170" y="420" width="560" height="380" rx="26" fill="#8a1d24"/><rect x="170" y="420" width="560" height="90" rx="26" fill="#a3262e"/>
${Array.from({ length: 22 }, () => `<circle cx="${190 + r() * 520}" cy="${520 + r() * 260}" r="${4 + r() * 8}" fill="#e8c35a" opacity=".7"/>`).join('')}
<text x="450" y="660" font-family="${SER}" font-size="44" fill="#f1d38a" text-anchor="middle" font-style="italic">${esc(p.scritta || 'Biscotti di Natale')}</text></g>
<g transform="translate(450 500)"><path d="M-40 0 V-60 Q-40 -110 0 -110 Q40 -110 40 -60 V0" stroke="#9aa0a6" stroke-width="16" fill="none"/><rect x="-70" y="0" width="140" height="120" rx="14" fill="#c9ced3"/>
${[0, 1, 2, 3].map(i => `<rect x="${-58 + i * 30}" y="40" width="24" height="44" rx="4" fill="#333"/><text x="${-46 + i * 30}" y="70" font-family="${MF}" font-size="20" fill="#fff" text-anchor="middle">${p.cifre ? p.cifre[i] : '0'}</text>`).join('')}</g>`, { vig: .55 });
    },
  };

  window.FOTO = {
    svg(ph) {
      const k = ph.id;
      if (cache.has(k)) return cache.get(k);
      const f = T[ph.tipo] || T.luci;
      const r = rng(ph.id);
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(f(ph.p || {}, r));
      cache.set(k, url);
      return url;
    },
    // <img> che prova prima la foto vera (foto/<id>.jpg), poi quella disegnata
    img(ph, cls = '') {
      const real = `foto/${ph.id}.jpg`;
      return `<img class="${cls}" src="${FOTO.svg(ph)}" data-real="${real}" alt="" loading="lazy" decoding="async">`;
    },
    upgrade(root) {
      if (!window.REALI) return;
      root.querySelectorAll('img[data-real]').forEach(im => { const id = im.dataset.real.slice(5, -4); if (REALI.has(id)) im.src = im.dataset.real; });
    },
  };
})();
