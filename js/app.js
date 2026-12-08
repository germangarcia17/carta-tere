/* =========================================================
   The journey engine: builds every slide and moves through
   them with ← → / space / enter, buttons, clicks or swipes.
   ========================================================= */
(function () {
  'use strict';

  const BGS = ['#fde4ec', '#fff0e1', '#fdf6dc', '#e3f5ea', '#e1f0fb', '#ece6fb'];
  const deck = document.getElementById('deck');
  const btnNext = document.getElementById('next');
  const btnBack = document.getElementById('back');
  const walker = document.getElementById('walker');
  const counter = document.getElementById('count');

  const num = (v) => (typeof v === 'number' ? v : [...String(v)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) % 1000);
  const rot = (seed, max) => ((((num(seed) * 7919) % 97) / 96) * 2 - 1) * max;

  const pol = (id, cap, extra) =>
    `<figure class="pol ${extra || ''}" style="--rot:${rot(id, 4).toFixed(1)}deg">
       <img data-src="img/${id}.jpg" alt="" draggable="false">
       ${cap ? `<figcaption>${cap}</figcaption>` : ''}
     </figure>`;

  // ---------- slide builders ----------
  const build = {
    title() {
      return {
        html: `
        <div class="title-wrap">
          <div class="couple-slot" data-scale="big"></div>
          <p class="kicker anim">9 months of</p>
          <h1 class="title anim">Tereza <span class="plus">+</span> Germán</h1>
          <p class="hand big anim">This is my present for being the best girlfriend on the planet</p>
          <p class="hint anim"><kbd>→</kbd> or <kbd>space</kbd> to move · <kbd>←</kbd> to go back</p>
        </div>`,
      };
    },

    text(s) {
      const couple = s.couple ? `<div class="couple-slot" ${s.couple === 'walk' ? 'data-walk="1"' : ''}></div>` : '';
      const zzz = s.zzz ? `<div class="zzz" aria-hidden="true"><span>z</span><span>z</span><span>Z</span></div>` : '';
      return { html: `<div class="text-block">${zzz}${s.html}${couple}</div>` };
    },

    photo(s) {
      const n = s.imgs.length;
      const caps = s.caps || [];
      const photos = `<div class="photos n${n}${s.spaced ? ' spaced' : ''}">${s.imgs.map((id, i) => pol(id, caps[i], 'anim')).join('')}</div>`;
      const layout = s.layout || (n === 1 ? 'split' : 'stack');
      if (layout === 'split') {
        return { html: `<div class="split ${s.dream ? 'dream' : ''} ${s.solo ? 'long' : ''}">${photos}<div class="txt">${s.html}${s.after || ''}</div></div>` };
      }
      return { html: `<div class="stack">${s.html ? `<div class="txt">${s.html}</div>` : ''}${photos}${s.after ? `<div class="txt">${s.after}</div>` : ''}</div>` };
    },

    reveal(s) {
      const title = s.title ? `<h1 class="pile-title anim">${s.title}</h1>` : '';
      const items = s.items.map((it, i) => {
        const x = s.mode === 'pile' ? rot(it.img + 3, 9).toFixed(1) : 0;
        const y = s.mode === 'pile' ? rot(it.img + 11, 4).toFixed(1) : 0;
        return pol(it.img, it.cap, 'r').replace('class="pol r"', `class="pol r" data-r="${i}"`)
          .replace('style="', `style="--x:${x}vw;--y:${y}vh;--z:${i + 1};`);
      }).join('');
      return {
        steps: s.items.length,
        clickable: true,
        html: `<div class="reveal ${s.mode}">${title}<div class="${s.mode === 'pile' ? 'pile' : 'grid'}">${items}</div>
               <p class="tap-hint">tap or press → to see more</p></div>`,
      };
    },

    gallery(s) {
      const items = s.imgs.map((id, i) => pol(id, '', 'g').replace('class="pol g"', `class="pol g" data-r="${i}"`)).join('');
      return {
        steps: s.imgs.length,
        clickable: true,
        html: `<div class="gallery-wrap">${s.title ? `<h1 class="anim">${s.title}</h1>` : ''}
               <div class="gallery">${items}</div>
               <p class="gcount"><span class="gnum">1</span> / ${s.imgs.length}</p></div>`,
      };
    },

    scene(s) {
      return {
        html: `<div class="split dream">
                <div class="photos n1"><figure class="pol scene anim" style="--rot:${rot(s.label.length, 3).toFixed(1)}deg">
                  <div class="scene-slot" data-scene="${s.scene}"></div><figcaption>${s.label}</figcaption></figure></div>
                <div class="txt">${s.html}</div></div>`,
      };
    },

    steps(s) {
      return { steps: s.steps, clickable: true, html: `<div class="text-block">${s.html}</div>` };
    },

    beginning() {
      const words = 'THIS IS ONLY THE BEGINNING'.split(' ');
      let k = 0;
      const title = words.map((w) => `<span class="word">${[...w].map((c) => `<span class="ch" style="--i:${k++}">${c}</span>`).join('')}</span>`).join(' ');
      const burst = Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const d = 28 + (i % 4) * 9;
        return `<span class="burst" style="--tx:${(Math.cos(a) * d).toFixed(1)}vw;--ty:${(Math.sin(a) * d * 0.7).toFixed(1)}vh;--c:${['#f48fb1', '#b39ddb', '#80cbc4', '#ffcc80', '#90caf9'][i % 5]}"></span>`;
      }).join('');
      return {
        steps: 2,
        clickable: true,
        html: `<div class="beginning">${burst}<h1 class="huge-title">${title}</h1>
               <p class="r hand huge" data-r="1">what do I want?</p></div>`,
      };
    },

    countries(s) {
      const chips = s.list.map((c, i) => `<span class="chip" style="--i:${i}">${c}</span>`).join('');
      return {
        html: `<div class="text-block countries">
                 <h1 class="anim">And so much more I cannot even plan!</h1>
                 <div class="chips">${chips}<span class="chip special" style="--i:${s.list.length + 1}">maybe even Antarctica! 🐧</span></div>
                 <div class="couple-slot" data-walk="1"></div>
               </div>`,
      };
    },

    list(s) {
      const lis = s.items.map((t, i) => `<li class="r" data-r="${i}"><span class="bullet"></span>${t}</li>`).join('');
      return {
        steps: s.items.length + 1,
        clickable: true,
        html: `<div class="wants-wrap"><ul class="wants">${lis}</ul>
               <p class="r hand huge and-now" data-r="${s.items.length}">And now…</p></div>`,
      };
    },

    letter() {
      const L = window.LETTER;
      const paras = L.body.split(/\n+/).map((p) => p.trim()).filter(Boolean).map((p) => `<p>${p}</p>`).join('');
      return {
        steps: 2,
        clickable: true,
        html: `<div class="letter-wrap">
          <div class="envelope-stage">
            <p class="hand big anim">One last thing…</p>
            <button class="envelope" type="button" aria-label="Open the letter">
              <span class="env-back"></span><span class="env-flap"></span><span class="env-front"></span>
              <span class="env-seal"></span>
            </button>
            <p class="tap-hint">open it ♡</p>
          </div>
          <article class="paper" tabindex="0">
            ${L.greeting ? `<p class="greet">${L.greeting}</p>` : ''}
            ${paras}
            <p class="sign">${L.signature.replace(/\n/g, '<br>')}</p>
            <p class="the-end">The End</p>
            <div class="couple-slot" data-scale="mid"></div>
            <button class="restart" type="button">↺ start the journey again</button>
          </article>
        </div>`,
      };
    },
  };

  // ---------- build the deck ----------
  const slides = window.SLIDES.map((s, i) => {
    const out = build[s.type](s);
    const el = document.createElement('section');
    el.className = `slide t-${s.type}`;
    el.innerHTML = `<div class="inner">${out.html}</div>`;
    el.querySelectorAll('.anim').forEach((n, k) => n.style.setProperty('--d', k));
    el.querySelectorAll('.couple-slot').forEach((slot) => {
      const size = slot.dataset.scale;
      const scale = size === 'big' ? (innerWidth < 700 ? 6 : 8) : size === 'mid' ? 4 : (innerWidth < 700 ? 3 : 4);
      slot.appendChild(Pixel.coupleEl(scale, { walk: !!slot.dataset.walk }));
    });
    el.querySelectorAll('.scene-slot').forEach((slot) => slot.appendChild(Pixel.sceneCanvas(slot.dataset.scene)));
    el.querySelectorAll('.bullet').forEach((b) => b.appendChild(Pixel.heartEl(3, ['#f48fb1', '#b39ddb', '#80cbc4', '#ffb74d'][Math.floor(Math.random() * 4)])));
    deck.appendChild(el);
    return { el, steps: out.steps || 1, clickable: !!out.clickable, bg: BGS[i % BGS.length] };
  });

  // mark images as loaded for a soft fade-in
  deck.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('loaded'); }, true);

  // ---------- floating hearts in the background ----------
  const sky = document.getElementById('sky');
  const hc = ['#f8bbd0', '#d1c4e9', '#b2dfdb', '#ffe0b2', '#bbdefb'];
  for (let i = 0; i < 18; i++) {
    const img = document.createElement('img');
    img.src = Pixel.heartURL(hc[i % hc.length]);
    img.alt = '';
    const s = 2 + (i % 4);
    img.style.cssText = `left:${(i * 53) % 100}%;width:${7 * s}px;height:${6 * s}px;animation-duration:${18 + (i % 7) * 4}s;animation-delay:-${(i * 3.7) % 25}s;`;
    sky.appendChild(img);
  }

  // mini walking couple on the progress track
  walker.appendChild(Pixel.coupleEl(2, { walk: true, heart: false }));

  // ---------- state ----------
  let cur = 0;
  let step = 0;

  function loadAround(i) {
    for (let j = i - 1; j <= i + 3; j++) {
      const s = slides[j];
      if (!s) continue;
      s.el.querySelectorAll('img[data-src]').forEach((img) => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }
  }

  function applyStep(s, st) {
    s.el.querySelectorAll('[data-r]').forEach((n) => {
      const r = +n.dataset.r;
      n.classList.toggle('on', r <= st);
      n.classList.toggle('cur', r === st);
      n.classList.toggle('past', r < st);
    });
    const num = s.el.querySelector('.gnum');
    if (num) num.textContent = st + 1;
    s.el.classList.toggle('done', st >= s.steps - 1);
    s.el.classList.toggle('opened', st >= 1);
  }

  function show(i, st) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const changed = i !== cur;
    cur = i;
    step = Math.max(0, Math.min(slides[i].steps - 1, st));
    slides.forEach((s, k) => {
      s.el.classList.toggle('active', k === i);
      s.el.classList.toggle('before', k < i);
      s.el.setAttribute('aria-hidden', k === i ? 'false' : 'true');
    });
    applyStep(slides[i], step);
    if (changed) slides[i].el.scrollTop = 0;
    loadAround(i);
    document.body.style.setProperty('--bg', slides[i].bg);
    document.body.classList.toggle('first', i === 0);
    const last = i === slides.length - 1 && step === slides[i].steps - 1;
    btnBack.hidden = i === 0;
    btnNext.hidden = last;
    btnNext.textContent = i === 0 ? 'Continue ♡' : 'Continue';
    walker.style.setProperty('--p', i / (slides.length - 1));
    counter.textContent = `${i + 1} / ${slides.length}`;
    history.replaceState(null, '', `#${i + 1}`);
  }

  function next() {
    const s = slides[cur];
    if (step < s.steps - 1) show(cur, step + 1);
    else if (cur < slides.length - 1) show(cur + 1, 0);
  }
  function back() {
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, slides[cur - 1].steps - 1);
  }

  // ---------- input ----------
  btnNext.addEventListener('click', next);
  btnBack.addEventListener('click', back);

  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) {
      e.preventDefault(); next();
    } else if (['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key)) {
      e.preventDefault(); back();
    } else if (e.key === 'Home') {
      e.preventDefault(); show(0, 0);
    }
  });

  deck.addEventListener('click', (e) => {
    if (e.target.closest('.restart')) { show(0, 0); return; }
    const s = slides[cur];
    if (!s.clickable || e.target.closest('.paper')) return;
    if (!s.el.contains(e.target)) return;
    if (step < s.steps - 1) next();
  });

  let tx = null, ty = null;
  document.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) (dx < 0 ? next : back)();
    tx = ty = null;
  }, { passive: true });

  // ---------- start ----------
  const fromHash = parseInt(location.hash.slice(1), 10);
  cur = -1;
  show(Number.isFinite(fromHash) ? fromHash - 1 : 0, 0);
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
