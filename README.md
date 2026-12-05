# 9 months of Tereza + Germán ♡

An interactive, pastel, pixel-art journey (a present + a letter).

## How to open it
Just open `index.html` in a browser (double-click works), or publish it with GitHub Pages
(Settings → Pages → Deploy from branch → `main` / root).

## How to move
- **→**, **space** or **enter**: continue
- **←** or **backspace**: back
- On phones: swipe left / right, or use the buttons
- Slides with photo piles, galleries and lists reveal one item per click
- The URL remembers the slide (`index.html#12`)

## Where to edit things
- `js/content.js` → every text and photo of every slide, **and the final letter** (`window.LETTER`)
- `img/` → the photos (`img/<number>.jpg`)
- `js/pixel.js` → the pixel couple, hearts and the pixel gym scene (plus unused pixel scenes for Kathmandu, Gold Coast, Lombok, China and Mont Blanc)
- `css/style.css` → colours and layout

To use a real photo instead of a pixel scene, change e.g.
`{ type: 'scene', scene: 'gym', ... }` into `{ type: 'photo', imgs: ['gym'], dream: true, ... }`
and put the file at `img/gym.jpg`.
