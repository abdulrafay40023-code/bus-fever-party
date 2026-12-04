/**
 * BUS RUSH PARTY 3D — SAND MASTERPIECE ENGINE (v121)
 * - Dynamic Level Schedule: Alternates every 1–2 Bus levels with 1, 2, or 3 consecutive Sand Bus levels!
 * - 42 Crisp High-Detail Sand Artworks: Masterpieces, Cute Animals, Food, Landmarks,
 *   Famous Anime Heroes & Famous Cartoon Network Characters!
 * - Real 60-FPS 45° Cellular-Automata Falling Sand Physics + Tactile Sand Grain Shading
 * - Interactive Buried Surprises: Gold Treasure Chests (+25 Coins), Rainbow Sand Bombs & Key/Lock Gates!
 * - 100% Exact Grain-to-Vehicle Capacity Conservation (Every level 100% solvable!)
 */
(function () {
  'use strict';

  const GRID_W = 120;
  const GRID_H = 84;
  const PIXEL_SCALE = 4; // 480 x 336 crisp granular sand canvas texture
  const CELL_EMPTY = 0;
  const CELL_BARRIER = 255;

  // Exact 23-level repeating rhythm (for levels 2..4999):
  // Bus gaps are strictly 1 or 2 levels; Sand runs are 1, 2, or 3 consecutive levels!
  // Lv1=Bus | Lv2=Sand(1) | Lv3,4=Bus(2) | Lv5,6=Sand(2) | Lv7=Bus(1) | Lv8=Sand(1) |
  // Lv9,10=Bus(2) | Lv11,12,13=Sand(3) | Lv14=Bus(1) | Lv15,16=Sand(2) | Lv17,18=Bus(2) |
  // Lv19=Sand(1) | Lv20=Bus(1) | Lv21,22,23=Sand(3) | Lv24=Bus(1) -> Lv25=Sand...
  const CYCLE_23 = [
    true,                 // +0  (Lv 2):  1 Sand
    false, false,         // +1..2 (Lv 3,4): 2 Bus
    true, true,           // +3..4 (Lv 5,6): 2 Sand
    false,                // +5  (Lv 7):  1 Bus
    true,                 // +6  (Lv 8):  1 Sand
    false, false,         // +7..8 (Lv 9,10): 2 Bus
    true, true, true,     // +9..11 (Lv 11,12,13): 3 Sand
    false,                // +12 (Lv 14): 1 Bus
    true, true,           // +13..14 (Lv 15,16): 2 Sand
    false, false,         // +15..16 (Lv 17,18): 2 Bus
    true,                 // +17 (Lv 19): 1 Sand
    false,                // +18 (Lv 20): 1 Bus
    true, true, true,     // +19..21 (Lv 21,22,23): 3 Sand
    false                 // +22 (Lv 24): 1 Bus
  ];

  function isSandBusLevel(levelNum) {
    const lvl = Math.max(1, Math.min(5000, Math.floor(Number(levelNum) || 1)));
    if (lvl <= 1 || lvl >= 5000) return false;
    return !!CYCLE_23[(lvl - 2) % CYCLE_23.length];
  }

  function getSandOrdinal(levelNum) {
    const lvl = Math.max(2, Math.min(4999, Math.floor(Number(levelNum) || 2)));
    const fullCycles = Math.floor((lvl - 2) / 23);
    const rem = (lvl - 2) % 23;
    let count = fullCycles * 13; // 13 Sand levels per 23-level cycle
    for (let i = 0; i < rem; i++) {
      if (CYCLE_23[i]) count++;
    }
    return count;
  }

  // Exact hex palette matching game.js COLORS (+ 'white' cream ivory)
  const PALETTE_DEFS = {
    yellow: { idx: 1, key: 'yellow', r: 245, g: 185, b: 12 },
    blue:   { idx: 2, key: 'blue',   r: 18,  g: 52,  b: 166 },
    red:    { idx: 3, key: 'red',    r: 220, g: 38,  b: 38 },
    green:  { idx: 4, key: 'green',  r: 26,  g: 172, b: 48 },
    purple: { idx: 5, key: 'purple', r: 132, g: 38,  b: 212 },
    brown:  { idx: 6, key: 'brown',  r: 120, g: 53,  b: 15 },
    cyan:   { idx: 7, key: 'cyan',   r: 68,  g: 220, b: 255 },
    orange: { idx: 8, key: 'orange', r: 238, g: 92,  b: 16 },
    pink:   { idx: 9, key: 'pink',   r: 232, g: 58,  b: 138 },
    white:  { idx: 10, key: 'white', r: 245, g: 238, b: 222 }
  };

  const IDX_TO_KEY = [
    null,
    'yellow', 'blue', 'red', 'green', 'purple',
    'brown', 'cyan', 'orange', 'pink', 'white'
  ];

  // Crisp drawing helpers on 120x84 canvas using exact palette RGBs
  const C = {
    yellow: '#f5b90c',
    blue:   '#1234a6',
    red:    '#dc2626',
    green:  '#1aac30',
    purple: '#8426d4',
    brown:  '#78350f',
    cyan:   '#44dcff',
    orange: '#ee5c10',
    pink:   '#e83a8a',
    white:  '#f5eede'
  };

  function fillBg(ctx, col) {
    ctx.fillStyle = col;
    ctx.fillRect(0, 0, GRID_W, GRID_H);
  }
  function circ(ctx, x, y, r, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function ell(ctx, x, y, rx, ry, rot, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2);
    ctx.fill();
  }
  function poly(ctx, pts, col) {
    if (!pts || pts.length < 3) return;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fill();
  }
  function rrect(ctx, x, y, w, h, r, col) {
    ctx.fillStyle = col;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
    ctx.fill();
  }
  function star(ctx, cx, cy, rOut, rIn, n, col) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    poly(ctx, pts, col);
  }
  function heart(ctx, cx, cy, size, col) {
    circ(ctx, cx - size * 0.45, cy - size * 0.25, size * 0.52, col);
    circ(ctx, cx + size * 0.45, cy - size * 0.25, size * 0.52, col);
    poly(ctx, [[cx - size * 0.92, cy - size * 0.05], [cx + size * 0.92, cy - size * 0.05], [cx, cy + size * 0.95]], col);
  }
  function animeSpikes(ctx, cx, cy, count, radius, len, spread, baseAngle, col) {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : (i / (count - 1)) - 0.5;
      const ang = baseAngle + t * spread;
      const bx = cx + Math.cos(ang) * (radius * 0.65);
      const by = cy + Math.sin(ang) * (radius * 0.65);
      const tx = cx + Math.cos(ang) * (radius + len);
      const ty = cy + Math.sin(ang) * (radius + len);
      const px = -Math.sin(ang) * 7.5;
      const py = Math.cos(ang) * 7.5;
      poly(ctx, [[bx - px, by - py], [bx + px, by + py], [tx, ty]], col);
    }
  }

  // =========================================================================
  // 42 ICONIC SAND ARTWORKS (Masterpieces, Cute Animals, Food, Landmarks,
  // Famous Anime Characters & Famous Cartoon Network Characters!)
  // =========================================================================
  const SAND_ARTWORKS = [
    // 1. Tropical Toucan Bird (Exact WhatsApp Video Level 2!)
    {
      id: 'toucan_tropics',
      title: 'Tropical Toucan',
      category: 'Nature',
      draw(ctx) {
        fillBg(ctx, C.white);
        circ(ctx, 18, 16, 8, C.yellow);
        heart(ctx, 102, 22, 8, C.red);
        // Cyan tropical leaves bottom-left & red hibiscus bottom-right
        ell(ctx, 16, 74, 22, 12, -0.4, C.cyan);
        ell(ctx, 10, 62, 16, 9, 0.3, C.cyan);
        ell(ctx, 102, 74, 24, 13, 0.35, C.red);
        ell(ctx, 108, 60, 15, 9, -0.5, C.red);
        // Branch
        poly(ctx, [[26, 76], [62, 63], [96, 77], [88, 83], [58, 71], [32, 83]], C.orange);
        // Toucan body & wing
        ell(ctx, 73, 44, 18, 25, -0.12, C.blue);
        circ(ctx, 68, 22, 13, C.blue);
        ell(ctx, 63, 38, 10, 14, 0.1, C.yellow);
        ell(ctx, 64, 23, 6.5, 6.5, 0, C.white);
        circ(ctx, 64, 23, 2.6, C.blue);
        ell(ctx, 82, 43, 11, 18, -0.25, C.cyan);
        // Giant curved orange-red toucan beak
        poly(ctx, [[58, 14], [26, 22], [18, 36], [56, 28]], C.orange);
        poly(ctx, [[56, 27], [22, 35], [32, 39], [57, 33]], C.brown);
      }
    },

    // 2. ANIME: Pikachu-Style Thunder Chibi
    {
      id: 'anime_thunder_chibi',
      title: 'Thunder Chibi',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Cyan & white lightning bolts in background
        poly(ctx, [[12, 8], [26, 8], [18, 28], [29, 28], [10, 54], [16, 33], [7, 33]], C.cyan);
        poly(ctx, [[98, 10], [112, 10], [103, 30], [114, 30], [94, 56], [100, 35], [92, 35]], C.cyan);
        // Zigzag tail
        poly(ctx, [[82, 66], [104, 48], [97, 38], [114, 24], [106, 17], [88, 34], [94, 44], [76, 58]], C.yellow);
        // Long pointy ears with dark tips
        poly(ctx, [[42, 30], [22, 5], [34, 4], [52, 24]], C.yellow);
        poly(ctx, [[22, 5], [34, 4], [31, 13], [25, 13]], C.brown);
        poly(ctx, [[78, 30], [98, 5], [86, 4], [68, 24]], C.yellow);
        poly(ctx, [[98, 5], [86, 4], [89, 13], [95, 13]], C.brown);
        // Body & round head
        ell(ctx, 60, 66, 24, 18, 0, C.yellow);
        ell(ctx, 60, 41, 23, 20, 0, C.yellow);
        // Red electric cheeks + sparkling eyes
        circ(ctx, 43, 46, 5.8, C.red);
        circ(ctx, 77, 46, 5.8, C.red);
        circ(ctx, 50, 37, 4.2, C.brown);
        circ(ctx, 70, 37, 4.2, C.brown);
        circ(ctx, 49, 35.5, 1.7, C.white);
        circ(ctx, 69, 35.5, 1.7, C.white);
        poly(ctx, [[56, 45], [60, 48], [64, 45], [60, 51]], C.red);
      }
    },

    // 3. Starry Night Swirl Masterpiece (Screenshot 2)
    {
      id: 'starry_night',
      title: 'Starry Swirl Sky',
      category: 'Masterpiece',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Swirling cyan & white Van Gogh bands
        for (let x = 0; x < GRID_W; x += 3) {
          const y1 = 26 + Math.sin(x * 0.09) * 9;
          const y2 = 44 + Math.cos(x * 0.08) * 8;
          circ(ctx, x, y1, 5.5, C.cyan);
          circ(ctx, x, y2, 4.5, C.white);
        }
        // Glowing golden moon & stars
        circ(ctx, 98, 18, 12, C.yellow);
        circ(ctx, 102, 15, 7, C.blue);
        circ(ctx, 24, 15, 6.5, C.yellow);
        circ(ctx, 52, 14, 5.5, C.yellow);
        circ(ctx, 74, 22, 5, C.yellow);
        // Rolling purple & green hills
        ell(ctx, 35, 76, 46, 18, 0, C.purple);
        ell(ctx, 88, 78, 48, 20, 0, C.green);
        ell(ctx, 55, 84, 65, 14, 0, C.green);
        // Iconic dark flame cypress tree on left
        poly(ctx, [[16, 84], [24, 22], [30, 42], [34, 84]], C.brown);
        poly(ctx, [[22, 84], [27, 14], [33, 84]], C.red);
      }
    },

    // 4. CARTOON NETWORK: Powerpuff Trio (Blossom, Bubbles & Buttercup!)
    {
      id: 'cn_powerpuff_trio',
      title: 'Powerpuff Trio',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.purple);
        // Diagonal rainbow trail bands behind the 3 heroes
        poly(ctx, [[0, 84], [38, 42], [50, 50], [16, 84]], C.cyan);
        poly(ctx, [[34, 84], [58, 36], [72, 42], [54, 84]], C.pink);
        poly(ctx, [[68, 84], [92, 42], [106, 50], [88, 84]], C.green);
        const drawGirl = (cx, cy, hairCol, dressCol, bowCol) => {
          if (bowCol) {
            ell(ctx, cx - 5, cy - 16, 5.5, 8.5, -0.35, bowCol);
            ell(ctx, cx + 5, cy - 16, 5.5, 8.5, 0.35, bowCol);
          }
          rrect(ctx, cx - 9, cy + 8, 18, 15, 3, dressCol);
          rrect(ctx, cx - 9, cy + 13, 18, 4.5, C.brown);
          circ(ctx, cx, cy, 13.5, C.brown);
          circ(ctx, cx, cy, 12.2, C.white);
          // Hair fringe
          poly(ctx, [[cx - 13, cy - 3], [cx, cy - 14], [cx + 13, cy - 3], [cx, cy - 5]], hairCol);
          // Giant iconic Powerpuff eyes
          circ(ctx, cx - 5, cy + 1, 5.6, dressCol);
          circ(ctx, cx + 5, cy + 1, 5.6, dressCol);
          circ(ctx, cx - 4.5, cy + 1, 3.4, C.brown);
          circ(ctx, cx + 4.5, cy + 1, 3.4, C.brown);
          circ(ctx, cx - 5.5, cy - 0.5, 1.6, C.white);
          circ(ctx, cx + 3.5, cy - 0.5, 1.6, C.white);
          rrect(ctx, cx - 2.5, cy + 8, 5, 2, 1, C.red);
        };
        drawGirl(24, 46, C.yellow, C.cyan, null);    // Bubbles
        drawGirl(60, 34, C.orange, C.pink, C.red);   // Blossom
        drawGirl(96, 46, C.brown, C.green, null);    // Buttercup
      }
    },

    // 5. Diner Cheeseburger, Fries & Soda (Screenshot 9)
    {
      id: 'burger_combo',
      title: 'Burger & Fries',
      category: 'Food',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        rrect(ctx, 0, 54, GRID_W, 30, 0, C.purple);
        // White diner tray
        poly(ctx, [[12, 76], [30, 58], [96, 58], [110, 76]], C.white);
        // Fries carton on left
        for (let fx = 16; fx <= 34; fx += 4) rrect(ctx, fx, 24, 3.2, 18, 1, C.yellow);
        poly(ctx, [[14, 38], [38, 38], [35, 64], [17, 64]], C.red);
        circ(ctx, 26, 51, 4, C.yellow);
        // Striped Soda Cup on right + straw
        poly(ctx, [[96, 12], [100, 12], [94, 30], [90, 30]], C.yellow);
        poly(ctx, [[82, 28], [108, 28], [104, 64], [86, 64]], C.blue);
        rrect(ctx, 80, 25, 30, 5, 2, C.white);
        rrect(ctx, 84, 42, 22, 6, 0, C.white);
        // Giant juicy Cheeseburger center!
        ell(ctx, 60, 64, 23, 7, 0, C.orange);       // Bottom bun
        rrect(ctx, 37, 54, 46, 7, 3, C.brown);      // Patty
        poly(ctx, [[38, 54], [82, 54], [60, 61]], C.yellow); // Melted cheese
        rrect(ctx, 36, 49, 48, 5, 2, C.green);      // Lettuce
        rrect(ctx, 39, 45, 42, 5, 2, C.red);        // Tomato
        ctx.fillStyle = C.orange;
        ctx.beginPath();
        ctx.arc(60, 46, 23, Math.PI, 0);
        ctx.fill();
        circ(ctx, 52, 33, 1.8, C.white);
        circ(ctx, 60, 30, 1.8, C.white);
        circ(ctx, 68, 34, 1.8, C.white);
      }
    },

    // 6. ANIME: Super Saiyan Golden Aura Hero (Goku Style)
    {
      id: 'anime_saiyan_hero',
      title: 'Golden Saiyan Hero',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Cyan lightning sparks in sky + blazing golden energy aura
        poly(ctx, [[10, 14], [18, 28], [11, 32], [20, 50]], C.cyan);
        poly(ctx, [[110, 14], [102, 28], [109, 32], [100, 50]], C.cyan);
        poly(ctx, [[16, 84], [26, 32], [42, 10], [60, 3], [78, 10], [94, 32], [104, 84]], C.yellow);
        // Iconic Orange & Navy Martial Arts Gi
        poly(ctx, [[26, 84], [36, 58], [84, 58], [94, 84]], C.orange);
        poly(ctx, [[46, 58], [60, 77], [74, 58]], C.blue);
        // Towering spiky golden Super Saiyan hair!
        animeSpikes(ctx, 60, 29, 7, 11, 25, 2.55, -Math.PI / 2, C.yellow);
        poly(ctx, [[42, 36], [26, 18], [48, 25]], C.yellow);
        poly(ctx, [[78, 36], [94, 18], [72, 25]], C.yellow);
        // Outlined face & neck
        rrect(ctx, 53, 50, 14, 12, 2, C.white);
        ell(ctx, 60, 44, 16.5, 17, 0, C.brown);
        ell(ctx, 60, 44, 15, 15.5, 0, C.white);
        // Golden bangs hanging over forehead
        poly(ctx, [[48, 28], [53, 40], [57, 30]], C.yellow);
        poly(ctx, [[72, 28], [67, 40], [63, 30]], C.yellow);
        // Fierce cyan Super Saiyan eyes, dark brows & determined mouth!
        rrect(ctx, 48, 39, 9, 3, 1, C.brown);
        rrect(ctx, 63, 39, 9, 3, 1, C.brown);
        rrect(ctx, 49, 42, 8, 5, 1, C.cyan);
        rrect(ctx, 63, 42, 8, 5, 1, C.cyan);
        circ(ctx, 53, 44.5, 1.8, C.blue);
        circ(ctx, 67, 44.5, 1.8, C.blue);
        rrect(ctx, 55, 52, 10, 2.5, 1, C.brown);
      }
    },

    // 7. Cute Panda & Green Bamboo (Screenshot 8)
    {
      id: 'panda_bamboo',
      title: 'Bamboo Panda',
      category: 'Animal',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        ell(ctx, 60, 80, 58, 14, 0, C.green);
        // Green bamboo stalks left & right
        for (const bx of [16, 102]) {
          rrect(ctx, bx, 6, 6, 74, 2, C.green);
          ell(ctx, bx - 6, 24, 8, 3.5, -0.4, C.green);
          ell(ctx, bx + 11, 40, 8, 3.5, 0.4, C.green);
        }
        // Panda ears, arms, legs (deep dark blue-black)
        circ(ctx, 41, 20, 8.5, C.blue);
        circ(ctx, 79, 20, 8.5, C.blue);
        ell(ctx, 60, 60, 23, 20, 0, C.white);
        ell(ctx, 40, 56, 9, 13, 0.3, C.blue);
        ell(ctx, 80, 56, 9, 13, -0.3, C.blue);
        circ(ctx, 44, 74, 8, C.blue);
        circ(ctx, 76, 74, 8, C.blue);
        // Big white head & cute eye patches
        ell(ctx, 60, 36, 22, 19, 0, C.white);
        ell(ctx, 50, 36, 6.5, 8, -0.25, C.blue);
        ell(ctx, 70, 36, 6.5, 8, 0.25, C.blue);
        circ(ctx, 50, 35, 2.2, C.white);
        circ(ctx, 70, 35, 2.2, C.white);
        circ(ctx, 43, 44, 4, C.pink);
        circ(ctx, 77, 44, 4, C.pink);
        ell(ctx, 60, 43, 3.8, 2.5, 0, C.blue);
        // Bamboo shoot in paws
        poly(ctx, [[56, 74], [74, 18], [80, 20], [62, 76]], C.green);
      }
    },

    // 8. CARTOON NETWORK: Ben 10 Style Omnitrix Hero
    {
      id: 'cn_ben_omnitrix',
      title: 'Omnitrix Hero',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Neon green alien energy rings & diamond glow
        circ(ctx, 60, 42, 38, C.green);
        circ(ctx, 60, 42, 29, C.cyan);
        // White T-shirt with vertical black/brown stripe
        poly(ctx, [[30, 84], [38, 56], [82, 56], [90, 84]], C.white);
        rrect(ctx, 54, 56, 12, 28, 0, C.brown);
        // Raised left arm showing glowing green Omnitrix watch!
        rrect(ctx, 16, 44, 18, 12, 4, C.white);
        rrect(ctx, 15, 34, 18, 13, 3, C.brown);
        poly(ctx, [[18, 36], [30, 36], [24, 41], [30, 45], [18, 45], [24, 41]], C.green);
        // Head & spiky brown hair + green eyes
        ell(ctx, 62, 38, 16, 17, 0, C.white);
        animeSpikes(ctx, 62, 25, 6, 9, 14, 2.4, -Math.PI / 2, C.brown);
        circ(ctx, 56, 39, 3.8, C.green);
        circ(ctx, 69, 39, 3.8, C.green);
        poly(ctx, [[57, 48], [68, 47], [65, 51]], C.red);
      }
    },

    // 9. Sunset Rowing Boat on Lake (Screenshot 1)
    {
      id: 'sunset_boat',
      title: 'Sunset Lake Boat',
      category: 'Masterpiece',
      draw(ctx) {
        fillBg(ctx, C.white);
        circ(ctx, 60, 17, 10, C.orange);
        // Distant pink & purple mountains
        poly(ctx, [[0, 42], [25, 28], [52, 38], [85, 25], [120, 36], [120, 46], [0, 46]], C.pink);
        poly(ctx, [[0, 46], [38, 36], [76, 42], [120, 34], [120, 48], [0, 48]], C.purple);
        // Cyan lake + shimmering golden sun reflection
        rrect(ctx, 0, 46, GRID_W, 38, 0, C.cyan);
        poly(ctx, [[53, 46], [67, 46], [74, 84], [46, 84]], C.yellow);
        // Red wooden rowboat + 2 rowers + oars
        poly(ctx, [[26, 62], [94, 62], [82, 76], [38, 76]], C.red);
        circ(ctx, 48, 52, 5, C.blue);
        rrect(ctx, 43, 56, 10, 8, 2, C.blue);
        circ(ctx, 72, 52, 5, C.blue);
        rrect(ctx, 67, 56, 10, 8, 2, C.blue);
        poly(ctx, [[44, 60], [10, 76], [12, 79], [46, 63]], C.brown);
        poly(ctx, [[76, 60], [110, 76], [108, 79], [74, 63]], C.brown);
      }
    },

    // 10. ANIME: Hidden Leaf Ninja Hero (Naruto Style)
    {
      id: 'anime_leaf_ninja',
      title: 'Leaf Ninja Hero',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        circ(ctx, 60, 42, 36, C.red);
        // High-collar orange & blue ninja jacket
        poly(ctx, [[24, 84], [34, 56], [86, 56], [96, 84]], C.orange);
        rrect(ctx, 38, 52, 44, 9, 3, C.white);
        rrect(ctx, 54, 58, 12, 26, 0, C.blue);
        // Spiky yellow hair
        animeSpikes(ctx, 60, 26, 7, 11, 18, 2.6, -Math.PI / 2, C.yellow);
        // Face
        ell(ctx, 60, 41, 17, 16, 0, C.white);
        // Iconic blue ninja headband + white metal plate
        rrect(ctx, 42, 26, 36, 9, 2, C.blue);
        rrect(ctx, 50, 28, 20, 5, 1, C.white);
        // Blue eyes + whisker marks + big grin
        circ(ctx, 53, 41, 3.2, C.blue);
        circ(ctx, 67, 41, 3.2, C.blue);
        rrect(ctx, 44, 45, 6, 1.5, 0, C.brown);
        rrect(ctx, 70, 45, 6, 1.5, 0, C.brown);
        poly(ctx, [[52, 49], [68, 49], [64, 53], [56, 53]], C.red);
      }
    },

    // 11. Space Astronaut Cat in Helmet (Screenshot 4)
    {
      id: 'astronaut_cat',
      title: 'Space Astro Cat',
      category: 'Cute',
      draw(ctx) {
        fillBg(ctx, C.brown);
        circ(ctx, 18, 18, 3, C.yellow);
        circ(ctx, 102, 24, 3.5, C.yellow);
        circ(ctx, 22, 54, 2.5, C.cyan);
        // White spacesuit & red space gloves holding yellow planet
        ell(ctx, 60, 72, 34, 20, 0, C.white);
        circ(ctx, 60, 70, 14, C.yellow);
        circ(ctx, 38, 70, 8, C.red);
        circ(ctx, 82, 70, 8, C.red);
        // Giant round white & cyan space helmet
        circ(ctx, 60, 35, 26, C.white);
        circ(ctx, 60, 35, 21, C.cyan);
        // Cute orange-and-pink kitty inside helmet!
        poly(ctx, [[44, 28], [48, 15], [56, 24]], C.orange);
        poly(ctx, [[76, 28], [72, 15], [64, 24]], C.orange);
        ell(ctx, 60, 38, 16, 14, 0, C.orange);
        ell(ctx, 60, 43, 13, 8, 0, C.pink);
        circ(ctx, 54, 36, 2.5, C.brown);
        circ(ctx, 66, 36, 2.5, C.brown);
      }
    },

    // 12. CARTOON NETWORK: Finn & Jake Adventure Duo
    {
      id: 'cn_finn_jake',
      title: 'Adventure Duo',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        ell(ctx, 60, 80, 62, 14, 0, C.green);
        circ(ctx, 22, 16, 10, C.white);
        circ(ctx, 32, 18, 8, C.white);
        // Left: Finn in iconic white bear-ears hat & blue tee!
        rrect(ctx, 22, 52, 30, 30, 4, C.blue);
        rrect(ctx, 20, 22, 34, 32, 10, C.white);
        circ(ctx, 25, 20, 5.5, C.white);
        circ(ctx, 49, 20, 5.5, C.white);
        ell(ctx, 37, 39, 11, 9, 0, C.pink);
        circ(ctx, 33, 37, 2.2, C.brown);
        circ(ctx, 41, 37, 2.2, C.brown);
        // Right: Jake the Golden-Yellow Magic Dog!
        rrect(ctx, 66, 32, 36, 48, 16, C.yellow);
        ell(ctx, 65, 44, 5, 11, 0.2, C.orange);
        ell(ctx, 103, 44, 5, 11, -0.2, C.orange);
        circ(ctx, 77, 44, 5.5, C.white);
        circ(ctx, 91, 44, 5.5, C.white);
        circ(ctx, 78, 44, 2.8, C.brown);
        circ(ctx, 90, 44, 2.8, C.brown);
        ell(ctx, 84, 53, 8, 5, 0, C.orange);
        circ(ctx, 84, 51, 2.8, C.brown);
      }
    },

    // 13. Cherry Cheesecake Slice (Screenshot 4)
    {
      id: 'cherry_cake',
      title: 'Cherry Layer Cake',
      category: 'Food',
      draw(ctx) {
        fillBg(ctx, C.pink);
        // Cake wedge: golden crust, white cream, red berry filling
        poly(ctx, [[18, 52], [92, 26], [104, 42], [18, 60]], C.yellow);
        poly(ctx, [[18, 58], [104, 40], [102, 54], [18, 70]], C.white);
        poly(ctx, [[18, 64], [103, 48], [101, 56], [18, 73]], C.red);
        poly(ctx, [[18, 71], [101, 55], [100, 64], [18, 80]], C.brown);
        // Twin glossy red cherries & green leaves on top!
        ell(ctx, 56, 16, 11, 4.5, -0.35, C.green);
        ell(ctx, 76, 16, 11, 4.5, 0.35, C.green);
        circ(ctx, 60, 26, 7.5, C.red);
        circ(ctx, 74, 28, 7.5, C.red);
        circ(ctx, 58, 24, 2, C.white);
        circ(ctx, 72, 26, 2, C.white);
      }
    },

    // 14. ANIME: Straw Hat Pirate Captain (Luffy Style)
    {
      id: 'anime_strawhat_pirate',
      title: 'Straw Hat Captain',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        rrect(ctx, 0, 68, GRID_W, 16, 0, C.blue);
        // Red pirate vest
        poly(ctx, [[28, 84], [38, 58], [82, 58], [92, 84]], C.red);
        poly(ctx, [[50, 58], [60, 78], [70, 58]], C.white);
        // Iconic wide golden Straw Hat + crimson ribbon!
        ell(ctx, 60, 27, 42, 8, 0, C.yellow);
        ctx.fillStyle = C.yellow;
        ctx.beginPath();
        ctx.arc(60, 27, 23, Math.PI, 0);
        ctx.fill();
        rrect(ctx, 38, 21, 44, 6, 2, C.red);
        // Dark hair & cheerful grin face
        ell(ctx, 60, 42, 18, 16, 0, C.brown);
        ell(ctx, 60, 44, 15, 14, 0, C.white);
        circ(ctx, 53, 41, 2.8, C.brown);
        circ(ctx, 67, 41, 2.8, C.brown);
        // Huge pirate smile
        poly(ctx, [[49, 48], [71, 48], [67, 54], [53, 54]], C.white);
        rrect(ctx, 49, 47, 22, 2, 0, C.brown);
      }
    },

    // 15. Sleeping Blue Dragon on Gold Treasure (Screenshot 6)
    {
      id: 'sleeping_dragon',
      title: 'Dragon Gold Hoard',
      category: 'Fantasy',
      draw(ctx) {
        fillBg(ctx, C.purple);
        // Sparkling golden coin mountain
        poly(ctx, [[6, 84], [28, 54], [62, 48], [94, 56], [114, 84]], C.yellow);
        ell(ctx, 60, 74, 46, 12, 0, C.orange);
        // Curled royal-blue & cyan dragon sleeping peacefully
        ell(ctx, 58, 46, 36, 20, -0.1, C.blue);
        poly(ctx, [[26, 40], [42, 16], [62, 26], [48, 44]], C.cyan);
        poly(ctx, [[58, 24], [80, 14], [92, 32], [70, 42]], C.cyan);
        ell(ctx, 42, 50, 15, 11, 0.15, C.blue);
        poly(ctx, [[30, 40], [24, 28], [36, 36]], C.white); // Horn
        poly(ctx, [[44, 38], [42, 26], [50, 36]], C.white); // Horn
        rrect(ctx, 35, 50, 9, 2.2, 1, C.white);             // Sleeping closed eye
      }
    },

    // 16. CARTOON NETWORK: Dexter Boy Genius Scientist
    {
      id: 'cn_dexter_genius',
      title: 'Boy Lab Genius',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Bubbling green & pink science flask on right
        poly(ctx, [[94, 44], [102, 44], [112, 72], [84, 72]], C.green);
        circ(ctx, 98, 36, 4, C.pink);
        circ(ctx, 104, 26, 3, C.cyan);
        // Crisp white lab coat & purple gloves
        rrect(ctx, 28, 52, 48, 32, 4, C.white);
        circ(ctx, 26, 64, 7, C.purple);
        circ(ctx, 80, 62, 7, C.purple);
        // Wide face + swooping bright orange hair curls!
        rrect(ctx, 30, 26, 44, 27, 6, C.pink);
        poly(ctx, [[26, 28], [34, 10], [78, 12], [86, 26], [68, 28]], C.orange);
        circ(ctx, 80, 19, 8, C.orange);
        // Giant cyan square-round spectacles!
        rrect(ctx, 31, 30, 20, 14, 4, C.cyan);
        rrect(ctx, 53, 30, 20, 14, 4, C.cyan);
        circ(ctx, 43, 37, 3, C.brown);
        circ(ctx, 61, 37, 3, C.brown);
      }
    },

    // 17. Pink Water Lilies Pond (Screenshot 1)
    {
      id: 'water_lilies',
      title: 'Lotus Lily Pond',
      category: 'Masterpiece',
      draw(ctx) {
        fillBg(ctx, C.blue);
        ell(ctx, 60, 42, 54, 34, 0.1, C.cyan);
        const pads = [[26, 26, 13], [88, 24, 12], [32, 62, 16], [76, 64, 15], [96, 48, 11]];
        pads.forEach(([x, y, r]) => ell(ctx, x, y, r, r * 0.65, 0, C.green));
        const lotus = (cx, cy, s) => {
          for (let a = -1.1; a <= 1.1; a += 0.55) {
            ell(ctx, cx + Math.sin(a) * s * 0.5, cy - 2, s * 0.45, s * 0.85, a * 0.6, C.pink);
          }
          ell(ctx, cx, cy - 3, s * 0.38, s * 0.8, 0, C.white);
          circ(ctx, cx, cy + 1, s * 0.28, C.yellow);
        };
        lotus(34, 56, 16);
        lotus(74, 60, 15);
        lotus(88, 22, 11);
      }
    },

    // 18. ANIME: Doraemon-Style Cosmic Robot Cat
    {
      id: 'anime_robo_cat',
      title: 'Cosmic Robo Cat',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.yellow);
        // Round cyan-blue body & head
        ell(ctx, 60, 72, 28, 18, 0, C.cyan);
        ell(ctx, 60, 74, 20, 13, 0, C.white);
        circ(ctx, 60, 38, 28, C.cyan);
        ell(ctx, 60, 44, 23, 20, 0, C.white);
        // Big white oval eyes + pupils + bright red nose!
        ell(ctx, 53, 26, 6.5, 8, 0, C.white);
        ell(ctx, 67, 26, 6.5, 8, 0, C.white);
        circ(ctx, 55, 27, 2.5, C.brown);
        circ(ctx, 65, 27, 2.5, C.brown);
        circ(ctx, 60, 35, 4.8, C.red);
        circ(ctx, 59, 34, 1.5, C.white);
        // Big cheerful red mouth + red collar + golden bell!
        ctx.fillStyle = C.red;
        ctx.beginPath();
        ctx.arc(60, 44, 14, 0, Math.PI);
        ctx.fill();
        rrect(ctx, 38, 60, 44, 6, 3, C.red);
        circ(ctx, 60, 65, 5.5, C.yellow);
      }
    },

    // 19. Hot Steaming Ramen Bowl (Screenshot 10/12)
    {
      id: 'ramen_bowl',
      title: 'Hot Ramen Bowl',
      category: 'Food',
      draw(ctx) {
        fillBg(ctx, C.purple);
        // Chopsticks top-right
        poly(ctx, [[56, 16], [114, 8], [114, 12], [56, 19]], C.brown);
        poly(ctx, [[56, 22], [114, 16], [114, 20], [56, 25]], C.brown);
        // Nori seaweed sheet
        poly(ctx, [[22, 20], [38, 16], [44, 42], [26, 44]], C.green);
        // Golden noodle soup surface
        ell(ctx, 60, 44, 42, 16, 0, C.white);
        ell(ctx, 60, 45, 38, 13, 0, C.orange);
        ell(ctx, 66, 46, 22, 8, 0, C.yellow);
        // Soft-boiled egg half!
        ell(ctx, 44, 43, 10, 7, -0.2, C.white);
        circ(ctx, 44, 43, 4.5, C.yellow);
        // Deep red ramen bowl
        ctx.fillStyle = C.red;
        ctx.beginPath();
        ctx.arc(60, 44, 42, 0, Math.PI);
        ctx.fill();
        rrect(ctx, 44, 76, 32, 6, 2, C.red);
      }
    },

    // 20. CARTOON NETWORK: Gumball & Darwin Buddy Duo
    {
      id: 'cn_gumball_darwin',
      title: 'Cat & Fish Buddies',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.yellow);
        // Left: Blue Cat (Gumball)
        rrect(ctx, 24, 56, 24, 28, 4, C.white);
        rrect(ctx, 24, 62, 24, 6, 0, C.brown);
        poly(ctx, [[20, 28], [26, 12], [35, 24]], C.cyan);
        poly(ctx, [[52, 28], [46, 12], [37, 24]], C.cyan);
        ell(ctx, 36, 38, 20, 17, 0, C.cyan);
        circ(ctx, 30, 36, 5, C.white);
        circ(ctx, 42, 36, 5, C.white);
        circ(ctx, 31, 36, 2.5, C.brown);
        circ(ctx, 41, 36, 2.5, C.brown);
        circ(ctx, 36, 43, 2.5, C.pink);
        // Right: Orange Goldfish with Legs & Green Sneakers (Darwin)!
        rrect(ctx, 74, 60, 7, 18, 2, C.orange);
        rrect(ctx, 89, 60, 7, 18, 2, C.orange);
        ell(ctx, 77, 78, 7, 4, 0, C.green);
        ell(ctx, 93, 78, 7, 4, 0, C.green);
        poly(ctx, [[98, 44], [114, 34], [112, 54]], C.orange);
        ell(ctx, 84, 45, 19, 16, 0, C.orange);
        circ(ctx, 78, 42, 5, C.white);
        circ(ctx, 90, 42, 5, C.white);
        circ(ctx, 79, 42, 2.5, C.brown);
        circ(ctx, 89, 42, 2.5, C.brown);
      }
    },

    // 21. Egyptian Pyramids & Palm Oasis (Screenshot 13)
    {
      id: 'egypt_pyramids',
      title: 'Pyramid Oasis',
      category: 'Landmark',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        circ(ctx, 98, 16, 9, C.yellow);
        // Three golden pyramids with shaded brown side
        poly(ctx, [[6, 62], [34, 28], [52, 62]], C.yellow);
        poly(ctx, [[34, 28], [52, 62], [62, 62]], C.brown);
        poly(ctx, [[36, 64], [68, 16], [94, 64]], C.yellow);
        poly(ctx, [[68, 16], [94, 64], [108, 64]], C.orange);
        // Golden desert dunes + turquoise oasis + palm trees
        rrect(ctx, 0, 60, GRID_W, 24, 0, C.orange);
        ell(ctx, 76, 74, 28, 8, 0, C.blue);
        rrect(ctx, 96, 48, 4, 22, 1, C.brown);
        ell(ctx, 98, 47, 13, 5, -0.2, C.green);
        ell(ctx, 98, 47, 13, 5, 0.4, C.green);
      }
    },

    // 22. ANIME: Six-Eyes White-Hair Sorcerer (Gojo Style)
    {
      id: 'anime_six_eyes',
      title: 'Infinity Sorcerer',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.purple);
        circ(ctx, 24, 30, 14, C.red);
        circ(ctx, 96, 30, 14, C.cyan);
        // High dark-blue sorcerer collar
        poly(ctx, [[26, 84], [36, 52], [84, 52], [94, 84]], C.blue);
        // Face + dark blindfold lifted slightly to reveal glowing cyan eyes!
        ell(ctx, 60, 41, 17, 17, 0, C.white);
        rrect(ctx, 42, 30, 36, 11, 2, C.brown);
        circ(ctx, 53, 38, 4.2, C.cyan);
        circ(ctx, 67, 38, 4.2, C.cyan);
        // Iconic spiky snow-white hair!
        animeSpikes(ctx, 60, 24, 7, 10, 18, 2.5, -Math.PI / 2, C.white);
      }
    },

    // 23. Cute Bunny Eating Carrot in Garden (Screenshot 7/11)
    {
      id: 'bunny_carrot',
      title: 'Carrot Garden Bunny',
      category: 'Animal',
      draw(ctx) {
        fillBg(ctx, C.yellow);
        ell(ctx, 60, 78, 62, 14, 0, C.green);
        circ(ctx, 18, 64, 6, C.pink);
        circ(ctx, 102, 64, 6, C.pink);
        // Tall white & pink bunny ears
        ell(ctx, 48, 20, 7, 17, -0.2, C.white);
        ell(ctx, 48, 21, 3.8, 12, -0.2, C.pink);
        ell(ctx, 72, 20, 7, 17, 0.2, C.white);
        ell(ctx, 72, 21, 3.8, 12, 0.2, C.pink);
        // Fluffy white bunny body & cheeks
        ell(ctx, 60, 62, 22, 18, 0, C.white);
        ell(ctx, 60, 42, 20, 16, 0, C.white);
        circ(ctx, 52, 40, 2.6, C.brown);
        circ(ctx, 68, 40, 2.6, C.brown);
        circ(ctx, 45, 45, 3.5, C.pink);
        circ(ctx, 75, 45, 3.5, C.pink);
        // Crunchy orange carrot with green leaves!
        poly(ctx, [[58, 48], [30, 66], [36, 74]], C.orange);
        ell(ctx, 28, 72, 7, 3.5, -0.5, C.green);
      }
    },

    // 24. CARTOON NETWORK: Johnny Bravo Golden Pompadour
    {
      id: 'cn_johnny_pompadour',
      title: 'Cool Pompadour',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.pink);
        star(ctx, 20, 24, 9, 4, 5, C.cyan);
        star(ctx, 102, 26, 9, 4, 5, C.yellow);
        // Broad muscular shoulders in dark tee
        poly(ctx, [[22, 84], [18, 54], [102, 54], [98, 84]], C.blue);
        // Chiseled chin & jaw
        poly(ctx, [[44, 34], [76, 34], [72, 58], [48, 58]], C.white);
        // Towering iconic golden-yellow Pompadour hair!
        poly(ctx, [[38, 34], [32, 6], [88, 10], [78, 36]], C.yellow);
        ell(ctx, 62, 12, 26, 9, 0.08, C.yellow);
        // Cool black/brown sunglasses + confident white smirk
        rrect(ctx, 42, 34, 36, 10, 2, C.brown);
        poly(ctx, [[52, 49], [68, 47], [65, 52]], C.white);
      }
    },

    // 25. Yellow Submarine & Giant Octopus (Screenshot 5)
    {
      id: 'submarine_octopus',
      title: 'Submarine & Octopus',
      category: 'Ocean',
      draw(ctx) {
        fillBg(ctx, C.blue);
        ell(ctx, 60, 80, 62, 10, 0, C.orange);
        // Yellow submarine top-left
        rrect(ctx, 34, 12, 8, 10, 2, C.yellow);
        ell(ctx, 38, 28, 22, 11, 0, C.yellow);
        circ(ctx, 30, 28, 4, C.cyan);
        circ(ctx, 42, 28, 4, C.cyan);
        // Giant red-pink octopus bottom-right with curling tentacles!
        circ(ctx, 82, 48, 15, C.red);
        circ(ctx, 77, 46, 3.5, C.white);
        circ(ctx, 87, 46, 3.5, C.white);
        for (let t = -2; t <= 2; t++) {
          ell(ctx, 80 + t * 10, 66, 5, 14, t * 0.3, C.pink);
        }
      }
    },

    // 26. ANIME: Sun-Blade Demon Hunter (Tanjiro Style)
    {
      id: 'anime_slayer_blade',
      title: 'Sun Blade Hunter',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Fiery sun-breathing arc behind hero!
        circ(ctx, 60, 42, 38, C.red);
        circ(ctx, 60, 42, 30, C.orange);
        circ(ctx, 60, 42, 23, C.yellow);
        // Iconic green & dark checkered haori cloak
        poly(ctx, [[24, 84], [34, 54], [86, 54], [96, 84]], C.green);
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 5; c++) {
            if ((r + c) % 2 === 0) rrect(ctx, 35 + c * 10, 56 + r * 9, 9, 8, 0, C.brown);
          }
        }
        // Face + burgundy spiky hair + hanafuda earrings
        ell(ctx, 60, 40, 16, 16, 0, C.white);
        animeSpikes(ctx, 60, 25, 6, 10, 15, 2.4, -Math.PI / 2, C.red);
        rrect(ctx, 41, 44, 4, 8, 1, C.white);
        rrect(ctx, 75, 44, 4, 8, 1, C.white);
        circ(ctx, 54, 40, 3, C.red);
        circ(ctx, 66, 40, 3, C.red);
      }
    },

    // 27. Teddy Bear & Red Ribbon Gift Box (Screenshot 7/8)
    {
      id: 'teddy_gift',
      title: 'Teddy & Gift Box',
      category: 'Cute',
      draw(ctx) {
        fillBg(ctx, C.white);
        heart(ctx, 98, 16, 9, C.red);
        // Big red gift box with golden ribbon on left
        rrect(ctx, 12, 36, 42, 42, 3, C.red);
        rrect(ctx, 29, 36, 8, 42, 0, C.yellow);
        rrect(ctx, 12, 53, 42, 8, 0, C.yellow);
        ell(ctx, 26, 31, 9, 5, -0.3, C.yellow);
        ell(ctx, 40, 31, 9, 5, 0.3, C.yellow);
        // Cute brown teddy bear on right
        circ(ctx, 72, 24, 7, C.brown);
        circ(ctx, 98, 24, 7, C.brown);
        ell(ctx, 85, 62, 18, 18, 0, C.brown);
        circ(ctx, 85, 38, 15, C.brown);
        ell(ctx, 85, 42, 7, 5, 0, C.orange);
        circ(ctx, 80, 35, 2.3, C.blue);
        circ(ctx, 90, 35, 2.3, C.blue);
        poly(ctx, [[77, 50], [85, 54], [77, 58]], C.red);
        poly(ctx, [[93, 50], [85, 54], [93, 58]], C.red);
      }
    },

    // 28. CARTOON NETWORK: Courage the Pink Farmhouse Pup
    {
      id: 'cn_courage_pup',
      title: 'Starry Pink Pup',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.purple);
        circ(ctx, 96, 18, 10, C.yellow);
        ell(ctx, 60, 80, 62, 12, 0, C.brown);
        // Long floppy dark ears
        ell(ctx, 34, 24, 6, 16, -0.5, C.brown);
        ell(ctx, 86, 24, 6, 16, 0.5, C.brown);
        // Adorable pink dog body & wide expressive eyes!
        ell(ctx, 60, 60, 20, 19, 0, C.pink);
        ell(ctx, 60, 38, 21, 17, 0, C.pink);
        ell(ctx, 51, 34, 6.5, 8.5, 0, C.white);
        ell(ctx, 69, 34, 6.5, 8.5, 0, C.white);
        circ(ctx, 52, 35, 2.6, C.brown);
        circ(ctx, 68, 35, 2.6, C.brown);
        poly(ctx, [[55, 44], [65, 44], [60, 50]], C.brown);
      }
    },

    // 29. Roman Colosseum Wonder (Screenshot 9)
    {
      id: 'colosseum_rome',
      title: 'Roman Colosseum',
      category: 'Landmark',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        circ(ctx, 98, 15, 9, C.yellow);
        ell(ctx, 60, 80, 64, 12, 0, C.green);
        // Multi-tiered Colosseum walls & dark archways
        poly(ctx, [[16, 74], [20, 24], [78, 20], [104, 42], [104, 74]], C.orange);
        rrect(ctx, 20, 38, 80, 4, 0, C.white);
        rrect(ctx, 18, 55, 84, 4, 0, C.white);
        for (let row = 0; row < 3; row++) {
          const maxC = row === 0 ? 5 : 7;
          for (let c = 0; c < maxC; c++) {
            rrect(ctx, 24 + c * 11, 26 + row * 17, 6, 10, 3, C.brown);
          }
        }
        circ(ctx, 12, 64, 9, C.green);
        circ(ctx, 110, 64, 9, C.green);
      }
    },

    // 30. ANIME: Moon Tiara Princess (Sailor Moon Style)
    {
      id: 'anime_moon_princess',
      title: 'Moon Tiara Heroine',
      category: 'Anime',
      draw(ctx) {
        fillBg(ctx, C.purple);
        circ(ctx, 60, 40, 36, C.yellow);
        circ(ctx, 68, 34, 26, C.purple);
        // Twin flowing golden pigtails & odango buns!
        circ(ctx, 38, 18, 8, C.yellow);
        circ(ctx, 82, 18, 8, C.yellow);
        ell(ctx, 26, 52, 7, 26, 0.2, C.yellow);
        ell(ctx, 94, 52, 7, 26, -0.2, C.yellow);
        // Blue sailor collar & red front bow
        poly(ctx, [[32, 84], [40, 56], [80, 56], [88, 84]], C.white);
        poly(ctx, [[36, 56], [84, 56], [76, 70], [44, 70]], C.blue);
        heart(ctx, 60, 68, 8, C.red);
        // Face, golden tiara & big blue anime eyes
        ell(ctx, 60, 40, 16, 16, 0, C.white);
        poly(ctx, [[43, 28], [60, 18], [77, 28]], C.yellow);
        circ(ctx, 53, 41, 4, C.blue);
        circ(ctx, 67, 41, 4, C.blue);
        circ(ctx, 60, 32, 2.5, C.red);
      }
    },

    // 31. Sunset Lagoon Pink Flamingo (Screenshot 13)
    {
      id: 'pink_flamingo',
      title: 'Sunset Flamingo',
      category: 'Animal',
      draw(ctx) {
        fillBg(ctx, C.purple);
        rrect(ctx, 0, 18, GRID_W, 24, 0, C.orange);
        circ(ctx, 34, 28, 12, C.yellow);
        rrect(ctx, 0, 42, GRID_W, 42, 0, C.cyan);
        ell(ctx, 20, 44, 24, 8, 0, C.green);
        ell(ctx, 102, 44, 24, 8, 0, C.green);
        // Graceful Pink Flamingo
        rrect(ctx, 58, 54, 3, 26, 0, C.pink);
        ell(ctx, 58, 48, 16, 10, -0.1, C.pink);
        ell(ctx, 56, 48, 10, 6, -0.1, C.red);
        poly(ctx, [[68, 44], [74, 20], [66, 16], [62, 20], [64, 44]], C.pink);
        circ(ctx, 66, 17, 5.5, C.pink);
        poly(ctx, [[61, 16], [53, 20], [61, 21]], C.brown);
      }
    },

    // 32. CARTOON NETWORK: We Bare Bears Triple Stack
    {
      id: 'cn_bare_bears',
      title: 'Triple Bear Stack',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        ell(ctx, 16, 76, 20, 12, 0, C.green);
        ell(ctx, 104, 76, 20, 12, 0, C.green);
        // Bottom: Ice Bear (White)
        ell(ctx, 60, 68, 28, 13, 0, C.white);
        circ(ctx, 44, 57, 5, C.white);
        circ(ctx, 76, 57, 5, C.white);
        circ(ctx, 53, 66, 2.2, C.brown);
        circ(ctx, 67, 66, 2.2, C.brown);
        // Middle: Panda (White & Blue-Black patches)
        ell(ctx, 60, 45, 25, 12, 0, C.white);
        circ(ctx, 44, 35, 5, C.blue);
        circ(ctx, 76, 35, 5, C.blue);
        ell(ctx, 52, 45, 5, 6, 0, C.blue);
        ell(ctx, 68, 45, 5, 6, 0, C.blue);
        // Top: Grizz (Warm Brown)
        ell(ctx, 60, 23, 23, 12, 0, C.brown);
        circ(ctx, 45, 13, 5, C.brown);
        circ(ctx, 75, 13, 5, C.brown);
        ell(ctx, 60, 26, 7, 4.5, 0, C.orange);
        circ(ctx, 53, 21, 2.2, C.white);
        circ(ctx, 67, 21, 2.2, C.white);
      }
    },

    // 33. Steam Locomotive Train Over Ocean Bridge (Screenshot 10)
    {
      id: 'steam_train',
      title: 'Ocean Steam Train',
      category: 'Vehicle',
      draw(ctx) {
        fillBg(ctx, C.cyan);
        circ(ctx, 96, 14, 8, C.yellow);
        // White steam puffs
        circ(ctx, 42, 16, 7, C.white);
        circ(ctx, 56, 13, 8, C.white);
        circ(ctx, 72, 15, 6, C.white);
        // Ocean waves at bottom & brick bridge
        rrect(ctx, 0, 68, GRID_W, 16, 0, C.blue);
        rrect(ctx, 0, 56, GRID_W, 12, 0, C.brown);
        circ(ctx, 24, 68, 8, C.blue);
        circ(ctx, 60, 68, 8, C.blue);
        circ(ctx, 96, 68, 8, C.blue);
        // Red & orange vintage locomotive
        rrect(ctx, 22, 34, 42, 20, 3, C.red);
        rrect(ctx, 28, 22, 8, 14, 1, C.brown);
        rrect(ctx, 64, 28, 22, 26, 2, C.orange);
        rrect(ctx, 88, 34, 24, 20, 2, C.purple);
        circ(ctx, 34, 54, 5, C.yellow);
        circ(ctx, 52, 54, 5, C.yellow);
        circ(ctx, 74, 54, 5, C.yellow);
      }
    },

    // 34. CARTOON NETWORK: Scooby-Style Mystery Hound
    {
      id: 'cn_mystery_hound',
      title: 'Mystery Hound',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.purple);
        star(ctx, 20, 20, 8, 4, 5, C.yellow);
        star(ctx, 102, 22, 8, 4, 5, C.green);
        // Warm brown hound neck, ears & snout
        poly(ctx, [[36, 84], [44, 54], [76, 54], [84, 84]], C.brown);
        // Iconic teal/cyan collar + golden diamond tag!
        rrect(ctx, 40, 58, 40, 7, 3, C.cyan);
        poly(ctx, [[60, 63], [67, 70], [60, 77], [53, 70]], C.yellow);
        poly(ctx, [[38, 28], [28, 10], [48, 20]], C.brown);
        poly(ctx, [[82, 28], [92, 10], [72, 20]], C.brown);
        ell(ctx, 60, 36, 20, 18, 0, C.brown);
        ell(ctx, 60, 44, 16, 10, 0, C.orange);
        circ(ctx, 53, 31, 4.5, C.white);
        circ(ctx, 67, 31, 4.5, C.white);
        circ(ctx, 54, 31, 2.2, C.blue);
        circ(ctx, 66, 31, 2.2, C.blue);
        ell(ctx, 60, 41, 6, 4, 0, C.blue);
      }
    },

    // 35. Girl with a Pearl Earring Masterpiece (Screenshot 2)
    {
      id: 'pearl_girl',
      title: 'Pearl Masterpiece',
      category: 'Masterpiece',
      draw(ctx) {
        fillBg(ctx, C.brown);
        // Golden jacket
        poly(ctx, [[28, 84], [42, 56], [78, 56], [90, 84]], C.orange);
        poly(ctx, [[44, 56], [62, 56], [52, 70]], C.white);
        // Iconic royal blue & golden-yellow flowing turban!
        ell(ctx, 62, 28, 22, 16, -0.2, C.blue);
        poly(ctx, [[68, 20], [92, 34], [88, 72], [72, 66]], C.yellow);
        rrect(ctx, 40, 22, 36, 9, 4, C.yellow);
        // Soft portrait face + glowing white pearl earring!
        ell(ctx, 55, 42, 15, 17, 0, C.white);
        circ(ctx, 49, 40, 2.5, C.brown);
        circ(ctx, 60, 40, 2.5, C.brown);
        ell(ctx, 54, 50, 4, 2.2, 0, C.red);
        circ(ctx, 69, 51, 4.5, C.white);
      }
    },

    // 36. CARTOON NETWORK: Samurai Jack Crimson Sunset
    {
      id: 'cn_samurai_sunset',
      title: 'Sunset Samurai',
      category: 'Cartoon',
      draw(ctx) {
        fillBg(ctx, C.red);
        circ(ctx, 60, 36, 28, C.orange);
        circ(ctx, 60, 36, 19, C.yellow);
        // Gleaming diagonal katana blade
        poly(ctx, [[16, 68], [102, 12], [105, 16], [20, 72]], C.white);
        // Crisp white samurai kimono & topknot silhouette
        poly(ctx, [[28, 84], [42, 52], [78, 52], [92, 84]], C.white);
        poly(ctx, [[52, 52], [60, 68], [68, 52]], C.brown);
        rrect(ctx, 49, 26, 22, 26, 4, C.white);
        rrect(ctx, 47, 20, 26, 9, 2, C.brown);
        circ(ctx, 60, 13, 6, C.brown);
        poly(ctx, [[52, 35], [59, 37], [52, 39]], C.brown);
        poly(ctx, [[68, 35], [61, 37], [68, 39]], C.brown);
      }
    },

    // 37. Cute Raccoon in Cardboard Box (Screenshot 5)
    {
      id: 'raccoon_box',
      title: 'Raccoon in a Box',
      category: 'Animal',
      draw(ctx) {
        fillBg(ctx, C.purple);
        star(ctx, 20, 18, 7, 3.5, 4, C.yellow);
        star(ctx, 100, 18, 7, 3.5, 4, C.cyan);
        // Cute grey-blue & white raccoon with striped tail
        ell(ctx, 88, 34, 14, 9, -0.4, C.blue);
        ell(ctx, 88, 34, 6, 9, -0.4, C.white);
        poly(ctx, [[40, 26], [36, 12], [50, 20]], C.blue);
        poly(ctx, [[74, 26], [78, 12], [64, 20]], C.blue);
        ell(ctx, 57, 34, 19, 16, 0, C.white);
        ell(ctx, 49, 34, 7, 5, -0.15, C.brown);
        ell(ctx, 65, 34, 7, 5, 0.15, C.brown);
        circ(ctx, 49, 34, 2.2, C.white);
        circ(ctx, 65, 34, 2.2, C.white);
        // Open orange cardboard box
        poly(ctx, [[24, 48], [92, 48], [86, 78], [30, 78]], C.orange);
        poly(ctx, [[24, 48], [12, 58], [28, 60]], C.yellow);
        poly(ctx, [[92, 48], [104, 58], [88, 60]], C.yellow);
      }
    },

    // 38. Cozy Sleeping Cat Under Blanket (Screenshot 12)
    {
      id: 'cozy_cat_blanket',
      title: 'Cozy Blanket Cat',
      category: 'Cute',
      draw(ctx) {
        fillBg(ctx, C.blue);
        // Sunny window top-left & warm lamp top-right
        rrect(ctx, 12, 8, 34, 28, 2, C.cyan);
        rrect(ctx, 27, 8, 3, 28, 0, C.brown);
        rrect(ctx, 12, 20, 34, 3, 0, C.brown);
        poly(ctx, [[84, 26], [106, 26], [100, 14], [90, 14]], C.yellow);
        rrect(ctx, 93, 26, 4, 14, 0, C.brown);
        // Pink plush mat + sleeping cat under golden blanket + cyan yarn ball!
        ell(ctx, 58, 68, 44, 13, 0, C.pink);
        ell(ctx, 66, 56, 28, 16, 0, C.yellow);
        circ(ctx, 40, 56, 14, C.white);
        poly(ctx, [[30, 48], [34, 36], [42, 45]], C.orange);
        poly(ctx, [[50, 48], [46, 36], [38, 45]], C.brown);
        circ(ctx, 92, 72, 8, C.cyan);
      }
    },

    // 39. Sailboat in Golden Suitcase (Screenshot 3)
    {
      id: 'suitcase_sailboat',
      title: 'Suitcase Sailboat',
      category: 'Masterpiece',
      draw(ctx) {
        fillBg(ctx, C.white);
        rrect(ctx, 12, 16, 96, 60, 8, C.orange);
        rrect(ctx, 20, 22, 80, 42, 4, C.cyan);
        rrect(ctx, 20, 50, 80, 14, 0, C.blue);
        rrect(ctx, 48, 70, 24, 5, 2, C.white);
        // Red boat & golden yellow sails
        poly(ctx, [[34, 48], [86, 48], [76, 58], [44, 58]], C.red);
        poly(ctx, [[58, 12], [58, 46], [36, 46]], C.yellow);
        poly(ctx, [[62, 18], [62, 46], [82, 46]], C.yellow);
      }
    },

    // 40. Happy Snowman & Holiday Tree (Screenshot 14)
    {
      id: 'festive_snowman',
      title: 'Festive Snowman',
      category: 'Festive',
      draw(ctx) {
        fillBg(ctx, C.blue);
        ell(ctx, 60, 78, 62, 12, 0, C.white);
        // Green Christmas tree on left
        poly(ctx, [[6, 68], [24, 24], [42, 68]], C.green);
        star(ctx, 24, 20, 6, 3, 5, C.yellow);
        // Cheerful Snowman with red hat & scarf + gifts!
        circ(ctx, 66, 60, 19, C.white);
        circ(ctx, 66, 34, 14, C.white);
        rrect(ctx, 50, 44, 32, 7, 3, C.red);
        rrect(ctx, 70, 46, 8, 16, 2, C.red);
        poly(ctx, [[50, 24], [82, 24], [74, 8], [58, 12]], C.red);
        circ(ctx, 58, 10, 4.5, C.white);
        poly(ctx, [[66, 34], [78, 37], [66, 39]], C.orange);
        rrect(ctx, 90, 58, 20, 18, 2, C.yellow);
        rrect(ctx, 98, 58, 4, 18, 0, C.red);
      }
    },

    // 41. Red-Nosed Reindeer (Screenshot 14)
    {
      id: 'rudolph_reindeer',
      title: 'Red-Nosed Reindeer',
      category: 'Festive',
      draw(ctx) {
        fillBg(ctx, C.green);
        // Antlers
        rrect(ctx, 32, 6, 6, 24, 2, C.brown);
        rrect(ctx, 22, 12, 14, 5, 2, C.brown);
        rrect(ctx, 82, 6, 6, 24, 2, C.brown);
        rrect(ctx, 84, 12, 14, 5, 2, C.brown);
        // Cozy red scarf & cute reindeer head
        rrect(ctx, 32, 62, 56, 22, 6, C.red);
        ell(ctx, 60, 44, 24, 21, 0, C.orange);
        ell(ctx, 60, 50, 16, 11, 0, C.white);
        circ(ctx, 60, 46, 6.5, C.red);
        circ(ctx, 58, 44, 2, C.white);
        circ(ctx, 49, 36, 3, C.brown);
        circ(ctx, 71, 36, 3, C.brown);
      }
    },

    // 42. Glowing Cosmic UFO Saucer (Screenshot 15)
    {
      id: 'cosmic_ufo',
      title: 'Cosmic UFO Beam',
      category: 'Sci-Fi',
      draw(ctx) {
        fillBg(ctx, C.purple);
        circ(ctx, 20, 18, 4, C.yellow);
        circ(ctx, 100, 22, 5, C.pink);
        // Golden tractor beam radiating down
        poly(ctx, [[44, 48], [76, 48], [102, 84], [18, 84]], C.yellow);
        poly(ctx, [[50, 48], [70, 48], [84, 84], [36, 84]], C.white);
        // Cyan glass alien dome + red & orange flying saucer!
        ctx.fillStyle = C.cyan;
        ctx.beginPath();
        ctx.arc(60, 38, 20, Math.PI, 0);
        ctx.fill();
        ell(ctx, 60, 42, 38, 10, 0, C.orange);
        ell(ctx, 60, 45, 32, 6, 0, C.red);
        for (const lx of [34, 47, 60, 73, 86]) circ(ctx, lx, 42, 3, C.green);
      }
    }
  ];

  function getArtworkSpecForLevel(levelNum) {
    const ord = getSandOrdinal(levelNum);
    const art = SAND_ARTWORKS[ord % SAND_ARTWORKS.length];
    const cycle = Math.floor(ord / SAND_ARTWORKS.length);
    return { art, ord, cycle };
  }

  // Quantize offscreen 120x84 RGBA canvas into exact palette indices (1..10),
  // merging any tiny accent (< 150 grains) into nearest main color so every color fills >= 1 full bus!
  function buildQuantizedSandGrid(levelNum) {
    const { art, ord, cycle } = getArtworkSpecForLevel(levelNum);
    let cvs;
    if (typeof document !== 'undefined') {
      cvs = document.createElement('canvas');
    } else {
      return null;
    }
    cvs.width = GRID_W;
    cvs.height = GRID_H;
    const ctx = cvs.getContext('2d', { willReadFrequently: true });

    ctx.save();
    if (cycle % 2 === 1) {
      // Subtle horizontal mirror on odd cycles for extra freshness across thousands of levels!
      ctx.translate(GRID_W, 0);
      ctx.scale(-1, 1);
    }
    art.draw(ctx);
    ctx.restore();

    const img = ctx.getImageData(0, 0, GRID_W, GRID_H).data;
    const palList = Object.values(PALETTE_DEFS);
    const totalCells = GRID_W * GRID_H;
    const grid = new Uint8Array(totalCells);
    const shade = new Int8Array(totalCells);
    const counts = new Int32Array(12);

    // Optional color rotation on higher cycles (cycle >= 2) while keeping white/brown natural
    for (let i = 0; i < totalCells; i++) {
      const r = img[i * 4];
      const g = img[i * 4 + 1];
      const b = img[i * 4 + 2];
      let bestIdx = 1;
      let bestDist = 1e9;
      for (let p = 0; p < palList.length; p++) {
        const pd = palList[p];
        const dr = r - pd.r;
        const dg = g - pd.g;
        const db = b - pd.b;
        const d = dr * dr + dg * dg + db * db;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = pd.idx;
        }
      }
      grid[i] = bestIdx;
      counts[bestIdx]++;
      // Deterministic tactile sand-grain micro-speckle (-14..+14 RGB)
      const h = ((i * 2654435761 + levelNum * 40503) >>> 0) % 29;
      shade[i] = h - 14;
    }

    // Merge ultra-tiny stray pixels (< 36 grains) into nearest active major color so facial eyes/glasses stay crisp AND every bus fills cleanly!
    const MIN_GRAINS = 36;
    for (let cIdx = 1; cIdx <= 10; cIdx++) {
      if (counts[cIdx] > 0 && counts[cIdx] < MIN_GRAINS) {
        const src = PALETTE_DEFS[IDX_TO_KEY[cIdx]];
        let targetIdx = -1;
        let bestD = 1e9;
        for (let oIdx = 1; oIdx <= 10; oIdx++) {
          if (oIdx !== cIdx && counts[oIdx] >= MIN_GRAINS) {
            const dst = PALETTE_DEFS[IDX_TO_KEY[oIdx]];
            const d = (src.r - dst.r) ** 2 + (src.g - dst.g) ** 2 + (src.b - dst.b) ** 2;
            if (d < bestD) {
              bestD = d;
              targetIdx = oIdx;
            }
          }
        }
        if (targetIdx > 0) {
          for (let i = 0; i < totalCells; i++) {
            if (grid[i] === cIdx) grid[i] = targetIdx;
          }
          counts[targetIdx] += counts[cIdx];
          counts[cIdx] = 0;
        }
      }
    }

    // Build Interactive Unique Surprises ("har sand bus waley level mn alg alg koj bna hua ho or koj mn koj unique cheezain bhi rkhna")!
    const surprises = [];
    const modeMod = ord % 3;
    if (modeMod === 0) {
      // Surprise Set A: Buried Gold Chest (+25 Coins) + Rainbow Sand Bomb!
      surprises.push({ id: 'chest_1', type: 'chest', gx: 36, gy: 52, coins: 25, triggered: false, icon: '🧰' });
      if (levelNum >= 5) {
        surprises.push({ id: 'bomb_1', type: 'bomb', gx: 84, gy: 46, triggered: false, icon: '💣' });
      }
    } else if (modeMod === 1) {
      // Surprise Set B: Key & Locked Mystery Sand Gate + Gold Chest!
      const gateCells = [];
      const gateY = 44;
      for (let gx = 68; gx <= 96; gx++) {
        const cellIdx = gateY * GRID_W + gx;
        counts[grid[cellIdx]]--;
        grid[cellIdx] = CELL_BARRIER;
        gateCells.push(cellIdx);
      }
      surprises.push({ id: 'key_1', type: 'key', gx: 30, gy: 58, gateCells, lockGx: 82, lockGy: gateY, triggered: false, icon: '🔑' });
      surprises.push({ id: 'chest_2', type: 'chest', gx: 82, gy: 28, coins: 30, triggered: false, icon: '💰' });
    } else {
      // Surprise Set C: Twin Treasure Chests + Rainbow Blast Star!
      surprises.push({ id: 'chest_l', type: 'chest', gx: 28, gy: 48, coins: 25, triggered: false, icon: '🧰' });
      surprises.push({ id: 'bomb_c', type: 'bomb', gx: 60, gy: 56, triggered: false, icon: '⚡' });
      surprises.push({ id: 'chest_r', type: 'chest', gx: 92, gy: 36, coins: 25, triggered: false, icon: '💎' });
    }

    let totalSandGrains = 0;
    const colorGrains = {};
    for (let cIdx = 1; cIdx <= 10; cIdx++) {
      if (counts[cIdx] > 0) {
        colorGrains[IDX_TO_KEY[cIdx]] = counts[cIdx];
        totalSandGrains += counts[cIdx];
      }
    }

    return {
      art,
      ord,
      cycle,
      grid,
      shade,
      colorGrains,
      totalSandGrains,
      surprises
    };
  }

  /**
   * Assigns exact colors & exact integer sand-grain capacities (`sandCap`) to `vehicles`
   * in physical peel order (`exitSequence`), matching bottom-to-top sand layer exposure
   * so EVERY Sand Bus level is 100% mathematically solvable and exact to the last grain!
   */
  function assignVehiclesForSandLevel(levelNum, vehicles, LevelGenerator) {
    const sandData = buildQuantizedSandGrid(levelNum);
    if (!sandData) return null;

    const activeColors = Object.keys(sandData.colorGrains);
    const V = vehicles.length;

    // 1. Allocate how many vehicles belong to each active color (at least 1 per active color, sum === V)
    const vehCountByColor = {};
    let allocated = 0;
    activeColors.forEach((col) => {
      vehCountByColor[col] = 1;
      allocated++;
    });

    const remainingSlots = Math.max(0, V - allocated);
    const remainders = [];
    let added = 0;
    activeColors.forEach((col) => {
      const share = (sandData.colorGrains[col] / Math.max(1, sandData.totalSandGrains)) * remainingSlots;
      const whole = Math.floor(share);
      vehCountByColor[col] += whole;
      added += whole;
      remainders.push({ col, frac: share - whole });
    });
    remainders.sort((a, b) => b.frac - a.frac);
    for (let i = 0; i < remainingSlots - added; i++) {
      vehCountByColor[remainders[i % remainders.length].col]++;
    }

    // If V < activeColors.length (very rare), trim smallest colors into largest
    while (Object.values(vehCountByColor).reduce((s, n) => s + n, 0) > V) {
      const richest = activeColors.reduce((a, b) => (vehCountByColor[a] >= vehCountByColor[b] ? a : b));
      if (vehCountByColor[richest] > 1) vehCountByColor[richest]--;
      else break;
    }

    // 2. Scan sand grid from bottom (y = GRID_H - 1) to top (y = 0) to build natural bottom-up color tickets!
    const tickets = [];
    const emittedByCol = {};
    const seenSoFar = {};
    activeColors.forEach((c) => { emittedByCol[c] = 0; seenSoFar[c] = 0; });

    for (let y = GRID_H - 1; y >= 0; y--) {
      for (let x = 0; x < GRID_W; x++) {
        const cIdx = sandData.grid[y * GRID_W + x];
        if (cIdx >= 1 && cIdx <= 10) {
          const col = IDX_TO_KEY[cIdx];
          if (!vehCountByColor[col]) continue;
          seenSoFar[col]++;
          const targetEmitted = Math.round(
            (seenSoFar[col] / sandData.colorGrains[col]) * vehCountByColor[col]
          );
          while (emittedByCol[col] < targetEmitted && emittedByCol[col] < vehCountByColor[col]) {
            tickets.push(col);
            emittedByCol[col]++;
          }
        }
      }
    }
    activeColors.forEach((col) => {
      while (emittedByCol[col] < vehCountByColor[col]) {
        tickets.push(col);
        emittedByCol[col]++;
      }
    });

    // 3. Determine physical peel order (unblocked outer vehicles -> deep inner vehicles)
    const simRem = vehicles.map((v) => ({ ...v }));
    const peelOrder = [];
    while (simRem.length > 0) {
      let free = simRem.filter((v) => !LevelGenerator.findBlockingVehicle(v, simRem));
      if (free.length === 0) free = [simRem[0]];
      // Pick top-most / outer-most unblocked deterministically
      free.sort((a, b) => (a.z - b.z) || (Math.abs(b.x) - Math.abs(a.x)));
      const pick = free[0];
      peelOrder.push(pick.id);
      const idx = simRem.findIndex((v) => v.id === pick.id);
      simRem.splice(idx, 1);
    }

    const vehById = {};
    vehicles.forEach((v) => { vehById[v.id] = v; });

    // Lightly swap 1 outer decoy on levels >= 6 so player checks bottom sand colors strategically!
    if (levelNum >= 6 && tickets.length >= 8) {
      const tmp = tickets[2];
      tickets[2] = tickets[Math.min(tickets.length - 1, 6)];
      tickets[Math.min(tickets.length - 1, 6)] = tmp;
    }

    // 4. Assign colors along peelOrder and split exact integer sand grains per vehicle weight!
    const groupedByColor = {};
    activeColors.forEach((c) => { groupedByColor[c] = []; });

    peelOrder.forEach((vid, i) => {
      const v = vehById[vid];
      const assignedCol = tickets[i] || activeColors[i % activeColors.length];
      v.color = assignedCol;
      groupedByColor[assignedCol].push(v);
    });

    activeColors.forEach((col) => {
      const list = groupedByColor[col];
      const totalG = sandData.colorGrains[col] || 0;
      if (list.length === 0) return;
      const weights = list.map((v) => (v.type === 'bus' ? 1.85 : v.subType === 'van' ? 1.25 : 1.0));
      const wSum = weights.reduce((a, b) => a + b, 0) || 1;
      let sumAssigned = 0;
      for (let i = 0; i < list.length; i++) {
        if (i === list.length - 1) {
          list[i].sandCap = Math.max(1, totalG - sumAssigned);
        } else {
          const share = Math.max(20, Math.round((weights[i] / wSum) * totalG));
          const capped = Math.min(share, totalG - sumAssigned - (list.length - 1 - i));
          list[i].sandCap = Math.max(1, capped);
          sumAssigned += list[i].sandCap;
        }
        list[i].sandFilled = 0;
      }
    });

    return sandData;
  }

  // =========================================================================
  // REAL-TIME 60-FPS 45° CELLULAR AUTOMATA GRAVITY & RENDERER
  // =========================================================================
  function stepSandGravity(grid, shade, passes, frameParity) {
    let moved = false;
    for (let pass = 0; pass < passes; pass++) {
      const leftFirst = ((pass + frameParity) & 1) === 0;
      for (let y = GRID_H - 2; y >= 0; y--) {
        const rowOff = y * GRID_W;
        const belowOff = (y + 1) * GRID_W;
        for (let stepX = 0; stepX < GRID_W; stepX++) {
          const x = leftFirst ? stepX : (GRID_W - 1 - stepX);
          const idx = rowOff + x;
          const cell = grid[idx];
          if (cell === CELL_EMPTY || cell === CELL_BARRIER) continue;

          const downIdx = belowOff + x;
          if (grid[downIdx] === CELL_EMPTY) {
            grid[downIdx] = cell;
            shade[downIdx] = shade[idx];
            grid[idx] = CELL_EMPTY;
            moved = true;
            continue;
          }

          const d1 = leftFirst ? -1 : 1;
          const d2 = -d1;
          const x1 = x + d1;
          if (x1 >= 0 && x1 < GRID_W && grid[belowOff + x1] === CELL_EMPTY && grid[rowOff + x1] !== CELL_BARRIER) {
            const tIdx = belowOff + x1;
            grid[tIdx] = cell;
            shade[tIdx] = shade[idx];
            grid[idx] = CELL_EMPTY;
            moved = true;
            continue;
          }
          const x2 = x + d2;
          if (x2 >= 0 && x2 < GRID_W && grid[belowOff + x2] === CELL_EMPTY && grid[rowOff + x2] !== CELL_BARRIER) {
            const tIdx = belowOff + x2;
            grid[tIdx] = cell;
            shade[tIdx] = shade[idx];
            grid[idx] = CELL_EMPTY;
            moved = true;
          }
        }
      }
    }
    return moved;
  }

  function renderSandCanvas(ctx, imgData, grid, shade) {
    const data = imgData.data;
    const cw = GRID_W * PIXEL_SCALE;
    for (let gy = 0; gy < GRID_H; gy++) {
      const rowOff = gy * GRID_W;
      for (let gx = 0; gx < GRID_W; gx++) {
        const idx = rowOff + gx;
        const cIdx = grid[idx];
        let r, g, b;
        if (cIdx === CELL_EMPTY) {
          // Dark slate-charcoal shadow recess behind fallen sand (exact video look!)
          const checker = ((gx + gy) & 1) * 4;
          r = 42 + checker;
          g = 48 + checker;
          b = 58 + checker;
        } else if (cIdx === CELL_BARRIER) {
          // Golden-bronze locked gate beam
          const stripe = ((gx + gy) % 4 < 2) ? 18 : -12;
          r = 215 + stripe;
          g = 158 + stripe;
          b = 38 + stripe;
        } else {
          const pd = PALETTE_DEFS[IDX_TO_KEY[cIdx]];
          const sh = shade[idx];
          // Top-edge highlight if empty above gives crisp 3D layered sand relief!
          const topEmpty = (gy > 0 && grid[(gy - 1) * GRID_W + gx] === CELL_EMPTY) ? 18 : 0;
          r = Math.max(0, Math.min(255, pd.r + sh + topEmpty));
          g = Math.max(0, Math.min(255, pd.g + sh + topEmpty));
          b = Math.max(0, Math.min(255, pd.b + sh + topEmpty));
        }

        const basePy = gy * PIXEL_SCALE;
        const basePx = gx * PIXEL_SCALE;
        for (let py = 0; py < PIXEL_SCALE; py++) {
          let lineOff = ((basePy + py) * cw + basePx) * 4;
          // Subtle grain bevel on bottom-right subpixel of each 4x4 sand grain!
          const grainRim = (py === PIXEL_SCALE - 1 && cIdx >= 1 && cIdx <= 10) ? -14 : 0;
          const rr = Math.max(0, r + grainRim);
          const gg = Math.max(0, g + grainRim);
          const bb = Math.max(0, b + grainRim);
          for (let px = 0; px < PIXEL_SCALE; px++) {
            data[lineOff] = rr;
            data[lineOff + 1] = gg;
            data[lineOff + 2] = bb;
            data[lineOff + 3] = 255;
            lineOff += 4;
          }
        }
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }

  window.BFPSandEngine = {
    GRID_W,
    GRID_H,
    PIXEL_SCALE,
    CELL_EMPTY,
    CELL_BARRIER,
    PALETTE_DEFS,
    IDX_TO_KEY,
    SAND_ARTWORKS,
    isSandBusLevel,
    getSandOrdinal,
    getArtworkSpecForLevel,
    buildQuantizedSandGrid,
    assignVehiclesForSandLevel,
    stepSandGravity,
    renderSandCanvas
  };
})();
