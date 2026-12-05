/* =========================================================
   Pixel art: the two of us, little hearts and future scenes
   ========================================================= */
(function () {
  'use strict';

  // ---------- Sprites (16 x 20) ----------
  // o outline, h hair, H hair shade, s skin, e eye, b blush,
  // c clothes, C clothes shade, p pants, k shoes
  const HEAD_MAN = [
    '.....oooooo.....',
    '...oohhhhhhoo...',
    '..ohhhhhhhhhho..',
    '.ohhhhhhhhhhhho.',
    '.ohhhhhhhhhhhho.',
    '.ohhhHhhhhHhhho.',
    '.ohssshssssssho.',
    '.ohssssssssssho.',
    '.ohssessssessho.',
    '.ohssessssessho.',
    '.osbbssssssbbso.',
    '..osssssssssso..',
  ];
  const HEAD_WOMAN = [
    '.....oooooo.....',
    '...oohhhhhhoo...',
    '..ohhhhhhhhhho..',
    '.ohhhhhhhhhhhho.',
    '.ohhhhhhhhhhhho.',
    '.ohhhHhhhhhHhho.',
    '.ohhssssshhhhho.',
    '.ohssssssssssho.',
    '.ohssessssessho.',
    '.ohssessssessho.',
    '.ohbbssssssbbho.',
    '.ohossssssssoho.',
  ];
  const BODY_MAN = [
    '...occcccccco...',
    '..occcCccCccco..',
    '..occcCccCccco..',
    '..osocccccCoso..',
  ];
  const BODY_WOMAN = [
    '.ohhoccccccohho.',
    '.ohoccCccCccoho.',
    '..occcCccCccco..',
    '..osocccccCoso..',
  ];
  const LEGS_A = [
    '...oppppppppo...',
    '...oppo..oppo...',
    '...okko..okko...',
    '...oooo..oooo...',
  ];
  const LEGS_B = [
    '...oppppppppo...',
    '....oppooppo....',
    '....okkookko....',
    '....oooooooo....',
  ];

  const BASE = { o: '#3b2f4a', s: '#fbd6bb', e: '#2b2238', b: '#f6a2b8', p: '#5d6189', k: '#3b2f4a' };
  const PAL = {
    man:   Object.assign({}, BASE, { h: '#8a5634', H: '#6a3e22', c: '#a9cbe9', C: '#86afd6' }),
    woman: Object.assign({}, BASE, { h: '#f6d77a', H: '#e2b94e', c: '#f6b3c6', C: '#e892aa' }),
  };

  function sprite(who, frame, blink) {
    let head = (who === 'man' ? HEAD_MAN : HEAD_WOMAN).slice();
    if (blink) head = head.map((r, i) => (i === 8 ? r.replace(/e/g, 's') : r));
    const body = who === 'man' ? BODY_MAN : BODY_WOMAN;
    return head.concat(body, frame === 1 ? LEGS_B : LEGS_A);
  }

  function drawRows(ctx, rows, pal, x, y, flip) {
    const w = rows[0].length;
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const ch = row[i];
        if (ch === '.' || !pal[ch]) continue;
        ctx.fillStyle = pal[ch];
        ctx.fillRect(x + (flip ? w - 1 - i : i), y + j, 1, 1);
      }
    });
  }

  function drawPerson(ctx, who, x, y, opts) {
    opts = opts || {};
    drawRows(ctx, sprite(who, opts.frame || 0), PAL[who], x, y, opts.flip);
  }

  function canvasOf(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }

  // A DOM element with an idle, blinking (and optionally walking) character
  function personEl(who, scale, opts) {
    opts = opts || {};
    const wrap = document.createElement('div');
    wrap.className = 'sprite' + (opts.walk ? ' walk' : '');
    wrap.style.width = 16 * scale + 'px';
    wrap.style.height = 20 * scale + 'px';
    const frames = [
      { frame: 0, blink: false, cls: 'fa' },
      { frame: 1, blink: false, cls: 'fb' },
      { frame: 0, blink: true, cls: 'fblink' },
    ];
    frames.forEach((f) => {
      const c = canvasOf(16, 20);
      drawRows(c.getContext('2d'), sprite(who, f.frame, f.blink), PAL[who], 0, 0, opts.flip);
      c.className = f.cls;
      wrap.appendChild(c);
    });
    wrap.style.setProperty('--delay', (Math.random() * 3).toFixed(2) + 's');
    return wrap;
  }

  // ---------- Heart (7 x 6) ----------
  const HEART = ['.xx.xx.', 'xwxxxxx', 'xxxxxxx', '.xxxxx.', '..xxx..', '...x...'];
  function heartCanvas(color) {
    const c = canvasOf(7, 6);
    drawRows(c.getContext('2d'), HEART, { x: color, w: '#ffffff' }, 0, 0);
    return c;
  }
  function heartEl(scale, color) {
    const c = heartCanvas(color || '#f48fb1');
    c.className = 'px-heart';
    c.style.width = 7 * scale + 'px';
    c.style.height = 6 * scale + 'px';
    return c;
  }
  function heartURL(color) {
    return heartCanvas(color).toDataURL();
  }

  function coupleEl(scale, opts) {
    opts = opts || {};
    const wrap = document.createElement('div');
    wrap.className = 'couple' + (opts.walk ? ' walking' : '');
    if (opts.heart !== false) {
      const h = heartEl(Math.max(2, Math.round(scale * 0.8)));
      h.classList.add('couple-heart');
      wrap.appendChild(h);
    }
    const row = document.createElement('div');
    row.className = 'couple-row';
    row.style.gap = Math.round(scale * 1) + 'px';
    row.appendChild(personEl('man', scale, { walk: opts.walk }));
    row.appendChild(personEl('woman', scale, { walk: opts.walk }));
    wrap.appendChild(row);
    return wrap;
  }

  // ---------- Scene toolkit ----------
  function kit(ctx) {
    const k = {
      r(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
      p(x, y, c) { k.r(x, y, 1, 1, c); },
      bands(y0, y1, colors) {
        const n = colors.length, hh = (y1 - y0) / n;
        colors.forEach((c, i) => k.r(0, y0 + Math.round(i * hh), ctx.canvas.width, Math.ceil(hh) + 1, c));
        // dithered seams
        for (let i = 1; i < n; i++) {
          const y = y0 + Math.round(i * hh);
          for (let x = 0; x < ctx.canvas.width; x += 2) k.p(x + (i % 2), y - 1, colors[i]);
          for (let x = 1; x < ctx.canvas.width; x += 2) k.p(x - (i % 2), y, colors[i - 1]);
        }
      },
      circle(cx, cy, rad, c, top) {
        for (let y = -rad; y <= (top ? 0 : rad); y++)
          for (let x = -rad; x <= rad; x++)
            if (x * x + y * y <= rad * rad + rad * 0.6) k.p(cx + x, cy + y, c);
      },
      mountain(cx, base, h, hw, col, opts) {
        opts = opts || {};
        for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) {
          const t = 1 - Math.abs(x - cx) / hw;
          if (t <= 0) continue;
          const jit = t < 0.92 ? (((x * 7919 + (opts.seed || 3)) % 5) - 2) * 0.5 : 0;
          const top = Math.round(base - h * t + jit);
          k.r(x, top, 1, base - top, x > cx && opts.shade ? opts.shade : col);
          if (opts.snow && t > (opts.snowFrom || 0.55)) {
            const depth = 2 + ((x * 31) % 4) + Math.round((t - (opts.snowFrom || 0.55)) * h * 0.6);
            k.r(x, top, 1, depth, x > cx && opts.snowShade ? opts.snowShade : opts.snow);
          }
        }
      },
      dots(x0, y0, w, h, colors, every, seed) {
        let s = seed || 1;
        for (let y = y0; y < y0 + h; y++)
          for (let x = x0; x < x0 + w; x++) {
            s = (s * 1103515245 + 12345) & 0x7fffffff;
            if (s % every === 0) k.p(x, y, colors[s % colors.length]);
          }
      },
      text(str, x, y, c) { // tiny 3x5 font
        const F = {
          G: ['111', '100', '101', '101', '111'], Y: ['101', '101', '111', '010', '010'], M: ['10001', '11011', '10101', '10001', '10001'],
          T: ['111', '010', '010', '010', '010'], B: ['110', '101', '110', '101', '110'], C: ['111', '100', '100', '100', '111'],
        };
        let cx = x;
        for (const ch of str) {
          const g = F[ch]; if (!g) { cx += 3; continue; }
          g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '1') k.p(cx + i, y + j, c); });
          cx += g[0].length + 1;
        }
      },
      person: (who, x, y, o) => drawPerson(ctx, who, x, y, o),
      heart(x, y, c) { drawRows(ctx, HEART, { x: c || '#f48fb1', w: '#fff' }, x, y); },
    };
    return k;
  }

  const W = 128, H = 80;
  const SCENES = {
    kathmandu(k) {
      k.bands(0, 50, ['#cfe0ff', '#dcdcff', '#ecdaf6', '#fbdde8', '#ffe6dc']);
      k.mountain(22, 50, 26, 26, '#c8c4e8', { snow: '#ffffff', shade: '#b9b4df', snowShade: '#e9e8f7', seed: 2 });
      k.mountain(58, 50, 34, 30, '#c8c4e8', { snow: '#ffffff', shade: '#b9b4df', snowShade: '#e9e8f7', seed: 5 });
      k.mountain(104, 50, 28, 28, '#c8c4e8', { snow: '#ffffff', shade: '#b9b4df', snowShade: '#e9e8f7', seed: 9 });
      k.r(0, 50, W, 30, '#eadcc8');
      k.r(0, 62, W, 18, '#e2d0b8');
      for (let x = 0; x < W; x += 8) k.r(x, 62, 1, 18, '#d8c4aa');
      // stupa
      const cx = 64;
      k.r(cx - 34, 56, 68, 6, '#fbf8f1'); k.r(cx - 34, 61, 68, 1, '#e3dccd');
      k.r(cx - 28, 52, 56, 4, '#fbf8f1'); k.r(cx - 28, 55, 56, 1, '#e3dccd');
      k.circle(cx, 52, 18, '#fdfbf6', true);
      for (let y = -18; y <= 0; y++) for (let x = 6; x <= 18; x++) if (x * x + y * y <= 330 && x * x + y * y > 140) k.p(cx + x, 52 + y, '#ebe5d8');
      k.r(cx - 6, 28, 13, 7, '#f3c85e'); k.r(cx - 6, 34, 13, 1, '#d9a83d');
      // eyes
      k.r(cx - 4, 30, 3, 1, '#3b2f4a'); k.r(cx + 2, 30, 3, 1, '#3b2f4a');
      k.p(cx - 3, 31, '#5b8bd0'); k.p(cx + 3, 31, '#5b8bd0');
      k.p(cx, 32, '#3b2f4a'); k.p(cx, 33, '#3b2f4a');
      for (let i = 0; i < 9; i++) k.r(cx - 5 + Math.floor(i / 2), 27 - i * 1.5, 11 - Math.floor(i / 2) * 2, 1.5, i % 2 ? '#e8b54a' : '#f3c85e');
      k.r(cx - 3, 12, 7, 2, '#f3c85e'); k.r(cx, 8, 1, 4, '#d9a83d');
      // prayer flags
      const flagCols = ['#8fb8ee', '#ffffff', '#f49a9a', '#9fd8a6', '#f6dc7a'];
      [[cx, 10, 4, 48], [cx, 10, 124, 48]].forEach(([x0, y0, x1, y1]) => {
        const n = 26;
        for (let i = 1; i < n; i++) {
          const x = x0 + ((x1 - x0) * i) / n, y = y0 + ((y1 - y0) * i) / n + Math.sin((i / n) * Math.PI) * 4;
          k.p(x, y, '#9b8fb0');
          if (i % 2 === 0) k.r(x, y + 1, 2, 2, flagCols[(i / 2) % 5]);
        }
      });
      k.person('man', 12, 58); k.person('woman', 26, 58);
      k.heart(23, 51);
      [[98, 66], [104, 70], [92, 72]].forEach(([x, y]) => { k.r(x, y, 3, 2, '#9c95b3'); k.p(x + 3, y, '#9c95b3'); });
    },

    goldcoast(k) {
      k.bands(0, 40, ['#a9dcff', '#bfe6ff', '#d4eeff', '#e6f6ff']);
      k.circle(108, 12, 6, '#fff1a8'); k.circle(108, 12, 4, '#ffe680');
      const blds = [[4, 22, 10], [15, 14, 9], [25, 26, 11], [37, 6, 8], [46, 18, 10], [57, 24, 9], [67, 10, 12], [80, 20, 9], [90, 28, 10], [101, 16, 9], [111, 24, 12]];
      const bc = ['#d9dff2', '#c9d2ec', '#e6def3', '#d5e6ef'];
      blds.forEach(([x, top, w], i) => {
        k.r(x, top, w, 40 - top, bc[i % 4]);
        k.r(x + w - 2, top, 2, 40 - top, '#b9c3e0');
        for (let y = top + 2; y < 38; y += 3) for (let xx = x + 2; xx < x + w - 3; xx += 3) k.p(xx, y, '#f4f8ff');
      });
      k.r(40, 0, 1, 6, '#b9c3e0');
      k.bands(40, 58, ['#7fd3e6', '#8edbe9', '#a6e5ee']);
      for (let x = 0; x < W; x += 10) { k.r(x + 2, 46, 5, 1, '#e9fbff'); k.r(x + 7, 52, 4, 1, '#e9fbff'); }
      k.r(0, 56, W, 2, '#ffffff');
      k.r(0, 58, W, 22, '#f8e5b9');
      k.dots(0, 58, W, 22, ['#efd59e', '#fff2d2'], 9, 4);
      // umbrella
      k.r(96, 52, 1, 22, '#b48c6a');
      for (let i = 0; i < 9; i++) k.r(88 + i * 2 - 0, 52 - Math.round(Math.sin(((i + 0.5) / 9) * Math.PI) * 4), 2, 1 + Math.round(Math.sin(((i + 0.5) / 9) * Math.PI) * 4), i % 2 ? '#ffffff' : '#f6a8bf');
      // surfboard
      k.r(112, 58, 4, 16, '#b8e0c8'); k.r(113, 56, 2, 2, '#b8e0c8'); k.r(113, 58, 2, 16, '#cbead6'); k.r(113, 64, 2, 1, '#f6a8bf');
      k.person('man', 30, 58); k.person('woman', 46, 58);
      k.heart(41, 51, '#f48fb1');
      k.r(70, 74, 8, 3, '#f6a8bf'); k.r(71, 73, 6, 1, '#f9c5d4');
    },

    lombok(k) {
      k.bands(0, 34, ['#bfe9ff', '#d1f0ff', '#e4f7ff']);
      k.mountain(38, 34, 20, 40, '#b7d9c3', { shade: '#a8cfb7', seed: 1 });
      k.mountain(38, 34, 18, 6, '#a8cfb7', { seed: 4 });
      k.bands(34, 64, ['#69c9cf', '#79d3d3', '#8ddcd6', '#a6e6d9']);
      for (let x = 0; x < W; x += 9) { k.r(x + 3, 40, 4, 1, '#d9fbf6'); k.r(x, 48, 3, 1, '#d9fbf6'); k.r(x + 5, 56, 4, 1, '#d9fbf6'); }
      // islet with palms
      k.r(88, 34, 30, 4, '#f6e3b8'); k.r(92, 32, 22, 2, '#f6e3b8');
      [[96, 18], [108, 14]].forEach(([x, top]) => {
        for (let y = top; y < 32; y++) k.p(x + Math.round((y - top) * 0.15), y, '#b0855e');
        [[-6, 1], [-4, 0], [-2, -1], [2, -1], [4, 0], [6, 1], [-5, 2], [5, 2]].forEach(([dx, dy]) => k.r(x + Math.min(0, dx), top + dy, Math.abs(dx) || 1, 1, '#7fc28d'));
        k.r(x - 1, top - 1, 3, 2, '#7fc28d');
      });
      // boat
      k.r(56, 44, 18, 2, '#f7a9a8'); k.r(58, 46, 14, 1, '#e88d8f'); k.r(52, 47, 26, 1, '#9b8fb0');
      k.r(64, 36, 1, 8, '#9b8fb0');
      k.r(65, 36, 6, 4, '#f07b7b'); for (let i = 0; i < 4; i++) k.r(65 + i * 1.5, 36 + i, 1.5, 1, '#ffffff');
      // bubbles
      [[80, 52], [82, 49], [79, 46], [24, 54], [26, 51]].forEach(([x, y], i) => { k.r(x, y, 2, 2, '#ffffff'); if (i % 2) k.p(x, y, '#c8f2ee'); });
      k.r(0, 64, W, 16, '#f8e6bf');
      k.r(0, 63, W, 1, '#ffffff');
      k.dots(0, 64, W, 16, ['#efd59e', '#fff4d8'], 8, 7);
      k.person('man', 52, 58); k.person('woman', 68, 58);
      k.heart(63, 51);
      // starfish
      k.r(20, 72, 3, 1, '#f6a8bf'); k.r(21, 71, 1, 3, '#f6a8bf');
      k.r(108, 70, 3, 1, '#f6c88f'); k.r(109, 69, 1, 3, '#f6c88f');
    },

    china(k) {
      k.bands(0, 56, ['#d8cff5', '#e6d2f2', '#f5d6ea', '#fde0e3', '#ffe9df']);
      // skyline (Shanghai)
      const sk = '#c9c0e6', sk2 = '#b8aedb';
      [[2, 34, 8], [11, 40, 7], [64, 38, 9], [75, 42, 8], [84, 46, 10]].forEach(([x, t, w]) => { k.r(x, t, w, 56 - t, sk); k.r(x + w - 2, t, 2, 56 - t, sk2); });
      // Pearl tower
      k.r(24, 14, 1, 42, '#a99dd2'); k.r(28, 14, 1, 42, '#a99dd2'); k.r(20, 46, 1, 10, '#a99dd2'); k.r(32, 46, 1, 10, '#a99dd2');
      k.circle(26, 44, 5, '#f49ac1'); k.circle(25, 43, 2, '#fbc6dc');
      k.circle(26, 26, 3, '#f49ac1'); k.p(25, 25, '#fbc6dc');
      k.r(26, 4, 1, 20, '#a99dd2'); k.circle(26, 14, 1, '#f49ac1');
      // Shanghai tower
      for (let y = 6; y < 56; y++) { const w = 4 + Math.round((y - 6) / 9); k.r(44 - w / 2, y, w, 1, y % 4 ? '#bcd0ee' : '#a9c0e6'); }
      // bottle opener
      k.r(52, 12, 7, 44, '#cbd6f0'); k.r(54, 14, 3, 4, '#f5d6ea'); k.r(57, 12, 2, 44, '#b3c3e6');
      // Jin Mao
      for (let i = 0; i < 8; i++) k.r(35 - i * 0.3, 20 + i * 4, 4 + i * 0.6, 4, i % 2 ? '#c7bde4' : '#d4cbec');
      k.r(36, 14, 1, 6, '#a99dd2');
      for (let x = 0; x < 96; x += 3) for (let y = 36; y < 54; y += 3) if ((x * 13 + y * 7) % 5 === 0) k.p(x, y, '#fff6c9');
      // rural hills + terraces
      k.mountain(110, 56, 34, 34, '#a9d8a6', { shade: '#98cd97', seed: 6 });
      for (let y = 26; y < 56; y += 3) for (let x = 76; x < W; x++) if ((x + y) % 2 === 0 && Math.abs(x - 110) < (56 - y) * 1.0) k.p(x, y, '#c8ecc0');
      // pagoda
      const px = 110;
      for (let i = 0; i < 4; i++) {
        const y = 18 + i * 4, w = 7 + i * 2;
        k.r(px - w / 2 - 1, y + 2, w + 2, 1, '#e07f8a');
        k.r(px - w / 2 + 1, y - 1, w - 2, 3, '#f8e9d6');
      }
      k.r(px, 13, 1, 4, '#e07f8a');
      k.r(0, 56, W, 24, '#9fd39a');
      for (let y = 58; y < 80; y += 4) k.r(0, y, W, 1, '#b7e2b0');
      for (let y = 60; y < 80; y += 4) for (let x = (y % 8); x < W; x += 6) k.r(x, y, 1, 2, '#7fbf7b');
      k.person('man', 48, 58); k.person('woman', 64, 58);
      k.heart(59, 51);
    },

    montblanc(k) {
      k.bands(0, 52, ['#b9dcff', '#c8e4ff', '#d8ecff', '#e8f4ff']);
      [[18, 8], [92, 14]].forEach(([x, y]) => { k.r(x, y, 14, 3, '#ffffff'); k.r(x + 3, y - 2, 8, 2, '#ffffff'); });
      k.mountain(22, 52, 26, 30, '#b9b6d6', { snow: '#ffffff', shade: '#a8a4cc', snowShade: '#e6e8f6', seed: 3, snowFrom: 0.5 });
      k.mountain(110, 52, 24, 28, '#b9b6d6', { snow: '#ffffff', shade: '#a8a4cc', snowShade: '#e6e8f6', seed: 8, snowFrom: 0.5 });
      k.mountain(66, 52, 44, 42, '#b3b0d2', { snow: '#ffffff', shade: '#a19dc8', snowShade: '#e3e6f5', seed: 5, snowFrom: 0.35 });
      k.r(0, 50, W, 30, '#bfe3b0');
      k.mountain(30, 56, 10, 40, '#b2dca3', { seed: 2 }); k.mountain(100, 58, 12, 44, '#a9d699', { seed: 7 });
      k.r(0, 58, W, 22, '#b2dca3');
      // trail
      const pts = [[0, 78], [40, 72], [20, 66], [70, 62], [58, 58], [90, 54]];
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let t = 0; t <= n; t++) k.r(x0 + ((x1 - x0) * t) / n, y0 + ((y1 - y0) * t) / n, 3, 1, '#ecdcbc');
      }
      k.dots(0, 58, W, 22, ['#ffffff', '#f6a8bf', '#f6dc7a', '#c7b8f0'], 23, 11);
      // sign
      k.r(108, 62, 1, 12, '#9c7656'); k.r(102, 62, 13, 6, '#c69b72'); k.text('TMB', 103, 62.5, '#fff7e8');
      // backpacks
      k.r(80, 66, 4, 7, '#7fb3a0'); k.r(96, 66, 4, 7, '#f0a37f');
      k.person('man', 66, 58, { flip: true }); k.person('woman', 82, 58, { flip: true });
      k.heart(78, 51);
    },

    gym(k) {
      k.r(0, 0, W, 56, '#f2e9ff');
      for (let x = 0; x < W; x += 16) k.r(x, 0, 1, 56, '#e8dcfa');
      k.r(0, 52, W, 4, '#e2d4f6');
      // mirror
      k.r(40, 8, 48, 36, '#dff0ff'); k.r(40, 8, 48, 1, '#c8b8e8'); k.r(40, 43, 48, 1, '#c8b8e8'); k.r(40, 8, 1, 36, '#c8b8e8'); k.r(87, 8, 1, 36, '#c8b8e8');
      k.r(46, 12, 6, 1, '#ffffff'); k.r(46, 14, 3, 1, '#ffffff');
      // sign
      k.r(8, 8, 22, 11, '#f6b3c6'); k.text('GYM', 10, 11, '#ffffff');
      // rack with dumbbells
      k.r(96, 32, 28, 2, '#a59cc0'); k.r(98, 34, 1, 22, '#a59cc0'); k.r(121, 34, 1, 22, '#a59cc0'); k.r(96, 44, 28, 2, '#a59cc0');
      [100, 107, 114].forEach((x, i) => {
        const c = ['#f6b3c6', '#a9cbe9', '#b7e2b0'][i];
        k.r(x, 28, 2, 4, c); k.r(x + 2, 29, 3, 2, '#6f678a'); k.r(x + 5, 28, 2, 4, c);
        k.r(x, 40, 2, 4, c); k.r(x + 2, 41, 3, 2, '#6f678a'); k.r(x + 5, 40, 2, 4, c);
      });
      // barbell on floor
      k.r(4, 70, 30, 1, '#6f678a'); k.r(4, 64, 3, 12, '#f6b3c6'); k.r(31, 64, 3, 12, '#f6b3c6'); k.r(7, 66, 2, 8, '#f9c9d7'); k.r(29, 66, 2, 8, '#f9c9d7');
      // kettlebell
      k.r(110, 70, 8, 6, '#c7b8f0'); k.r(111, 66, 6, 1, '#c7b8f0'); k.r(111, 66, 1, 4, '#c7b8f0'); k.r(116, 66, 1, 4, '#c7b8f0');
      // floor
      k.r(0, 56, W, 24, '#ecdcc8');
      for (let y = 60; y < 80; y += 5) k.r(0, y, W, 1, '#e2cfb8');
      // mat
      k.r(42, 74, 44, 4, '#b7e2b0');
      k.person('man', 48, 56); k.person('woman', 64, 56);
      // dumbbells in hands
      k.r(48, 70, 2, 4, '#6f678a'); k.r(47, 71, 4, 2, '#a59cc0');
      k.r(78, 70, 2, 4, '#6f678a'); k.r(77, 71, 4, 2, '#a59cc0');
      k.heart(61, 49);
    },
  };

  function sceneCanvas(name) {
    const c = canvasOf(W, H);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    SCENES[name](kit(ctx));
    c.className = 'scene-canvas';
    return c;
  }

  window.Pixel = { personEl, coupleEl, heartEl, heartURL, sceneCanvas };
})();
