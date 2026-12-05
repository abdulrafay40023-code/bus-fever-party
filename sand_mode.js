/**
 * BUS RUSH PARTY 3D — HD ILLUSTRATED SAND MASTERPIECE ENGINE (v122)
 * - Dynamic Level Schedule: Alternates every 1–2 Bus levels with 1, 2, or 3 consecutive Sand Bus levels!
 * - 36 Studio-Illustrated HD Sand Masterpieces (210x147 grains = 630x441 tactile sand canvas):
 *   Animals, Nature, Food, Masterpieces, Famous Anime Heroes & Famous Cartoon Network Classics!
 * - Real 60-FPS 45° Cellular-Automata Falling Sand Physics preserving true illustrated grain RGB
 * - Clean Milestone Sand Surprises (+25 Bonus Coins & Color Sand Surge) with ZERO stickers blocking the art!
 * - 100% Exact Grain-to-Vehicle Capacity Conservation (Every level 100% solvable!)
 */
(function () {
  'use strict';

  const GRID_W = 210;
  const GRID_H = 147;
  const PIXEL_SCALE = 3; // 630 x 441 crisp granular sand canvas texture (30,870 tactile grains!)
  const CELL_EMPTY = 0;
  const CELL_BARRIER = 255;

  const ATLAS_COLS = 6;
  const ATLAS_ROWS = 6;
  const ATLAS_SRC = 'sand_masterpieces_atlas.jpg?v=122';

  // Exact 23-level repeating rhythm (for levels 2..4999):
  // Bus gaps are strictly 1 or 2 levels; Sand runs are 1, 2, or 3 consecutive levels!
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
    blue:   { idx: 2, key: 'blue',   r: 24,  g: 68,  b: 196 },
    red:    { idx: 3, key: 'red',    r: 220, g: 38,  b: 38 },
    green:  { idx: 4, key: 'green',  r: 26,  g: 176, b: 52 },
    purple: { idx: 5, key: 'purple', r: 132, g: 44,  b: 214 },
    brown:  { idx: 6, key: 'brown',  r: 122, g: 58,  b: 22 },
    cyan:   { idx: 7, key: 'cyan',   r: 56,  g: 208, b: 250 },
    orange: { idx: 8, key: 'orange', r: 240, g: 102, b: 24 },
    pink:   { idx: 9, key: 'pink',   r: 236, g: 72,  b: 153 },
    white:  { idx: 10, key: 'white', r: 244, g: 238, b: 226 }
  };

  const IDX_TO_KEY = [
    null,
    'yellow', 'blue', 'red', 'green', 'purple',
    'brown', 'cyan', 'orange', 'pink', 'white'
  ];

  // =========================================================================
  // 36 STUDIO-ILLUSTRATED HD SAND MASTERPIECES (6x6 Atlas, 210x147 each)
  // Interleaved: Nature/Food/Masterpieces + Famous Anime + Cartoon Network!
  // =========================================================================
  const SAND_ARTWORKS = [
    { id: 'toucan_tropics',    atlasIdx: 0,  title: 'Tropical Toucan',       category: 'Nature' },
    { id: 'anime_pikachu',     atlasIdx: 15, title: 'Electric Thunder Chibi', category: 'Anime' },
    { id: 'cn_powerpuff',      atlasIdx: 24, title: 'Powerpuff Trio',        category: 'Cartoon' },
    { id: 'starry_night',      atlasIdx: 2,  title: 'Starry Night Sky',      category: 'Masterpiece' },
    { id: 'anime_goku',        atlasIdx: 12, title: 'Golden Saiyan Hero',    category: 'Anime' },
    { id: 'cn_ben10',          atlasIdx: 25, title: 'Omnitrix Alien Hero',   category: 'Cartoon' },
    { id: 'burger_combo',      atlasIdx: 6,  title: 'Diner Burger & Fries',  category: 'Food' },
    { id: 'anime_naruto',      atlasIdx: 13, title: 'Hidden Leaf Ninja',     category: 'Anime' },
    { id: 'cn_finn_jake',      atlasIdx: 26, title: 'Adventure Duo',         category: 'Cartoon' },
    { id: 'panda_bamboo',      atlasIdx: 1,  title: 'Cute Bamboo Panda',     category: 'Animal' },
    { id: 'anime_doraemon',    atlasIdx: 16, title: 'Cosmic Robot Cat',      category: 'Anime' },
    { id: 'cn_gumball_darwin', atlasIdx: 27, title: 'Cat & Fish Buddies',    category: 'Cartoon' },
    { id: 'astronaut_cat',     atlasIdx: 7,  title: 'Space Astro Kitten',    category: 'Cute' },
    { id: 'anime_gojo',        atlasIdx: 17, title: 'Infinity Sorcerer',     category: 'Anime' },
    { id: 'cn_dexter',         atlasIdx: 28, title: 'Boy Genius Lab',        category: 'Cartoon' },
    { id: 'festive_snowman',   atlasIdx: 11, title: 'Festive Snowman',       category: 'Festive' },
    { id: 'anime_sailor',      atlasIdx: 19, title: 'Moonlight Guardian',    category: 'Anime' },
    { id: 'cn_johnny_bravo',   atlasIdx: 29, title: 'Cool Retro Hero',       category: 'Cartoon' },
    { id: 'sunset_boat',       atlasIdx: 5,  title: 'Sunset Lake Rowboat',   category: 'Masterpiece' },
    { id: 'anime_anya',        atlasIdx: 20, title: 'Starlight Chibi Girl',  category: 'Anime' },
    { id: 'cn_courage',        atlasIdx: 30, title: 'Starry Windmill Pup',   category: 'Cartoon' },
    { id: 'ramen_bowl',        atlasIdx: 8,  title: 'Steaming Ramen Bowl',   category: 'Food' },
    { id: 'anime_natsu',       atlasIdx: 21, title: 'Fire Dragon Mage',      category: 'Anime' },
    { id: 'anime_luffy',       atlasIdx: 14, title: 'Straw Hat Captain',     category: 'Anime' },
    { id: 'cn_bare_bears',     atlasIdx: 31, title: 'Bear Brothers Stack',   category: 'Cartoon' },
    { id: 'anime_tanjiro',     atlasIdx: 18, title: 'Flame Blade Hero',      category: 'Anime' },
    { id: 'sleeping_dragon',   atlasIdx: 4,  title: 'Dragon Gold Hoard',     category: 'Fantasy' },
    { id: 'cn_scooby',         atlasIdx: 32, title: 'Mystery Hound',         category: 'Cartoon' },
    { id: 'egypt_pyramids',    atlasIdx: 10, title: 'Desert Pyramid Oasis',  category: 'Landmark' },
    { id: 'cn_tom_jerry',      atlasIdx: 34, title: 'Cat & Mouse Chase',     category: 'Cartoon' },
    { id: 'anime_deku',        atlasIdx: 22, title: 'Emerald Spark Hero',    category: 'Anime' },
    { id: 'bunny_carrot',      atlasIdx: 3,  title: 'Garden Carrot Bunny',   category: 'Animal' },
    { id: 'cn_samurai_jack',   atlasIdx: 33, title: 'Crimson Sunset Samurai',category: 'Cartoon' },
    { id: 'teddy_gift',        atlasIdx: 9,  title: 'Plush Teddy & Gift',    category: 'Cute' },
    { id: 'anime_gundam',      atlasIdx: 23, title: 'Star Mecha Knight',     category: 'Anime' },
    { id: 'flamingo_cake',     atlasIdx: 35, title: 'Lotus Lagoon Flamingo', category: 'Nature' }
  ];

  // =========================================================================
  // ATLAS PRELOADER & READY HOOKS
  // =========================================================================
  let _atlasImg = null;
  let _atlasReady = false;
  const _atlasWaiters = [];

  function ensureAtlasLoaded() {
    if (typeof document === 'undefined') return null;
    if (_atlasReady && _atlasImg && _atlasImg.naturalWidth > 0) return _atlasImg;

    const domEl = document.getElementById('bfp-sand-atlas-img');
    if (domEl && domEl.complete && domEl.naturalWidth >= GRID_W * ATLAS_COLS) {
      _atlasImg = domEl;
      _atlasReady = true;
      return _atlasImg;
    }

    if (!_atlasImg) {
      _atlasImg = domEl || new Image();
      if (!domEl) {
        _atlasImg.decoding = 'async';
        _atlasImg.src = ATLAS_SRC;
      }
      const markReady = () => {
        if (_atlasImg && _atlasImg.naturalWidth > 0) {
          _atlasReady = true;
          while (_atlasWaiters.length > 0) {
            const cb = _atlasWaiters.shift();
            try { cb(); } catch (_) {}
          }
        }
      };
      if (_atlasImg.complete && _atlasImg.naturalWidth > 0) {
        markReady();
      } else {
        _atlasImg.addEventListener('load', markReady, { once: true });
      }
    }
    return _atlasReady ? _atlasImg : null;
  }

  function whenAtlasReady(cb) {
    if (_atlasReady && _atlasImg && _atlasImg.naturalWidth > 0) {
      cb();
      return;
    }
    _atlasWaiters.push(cb);
    ensureAtlasLoaded();
  }

  if (typeof window !== 'undefined') {
    ensureAtlasLoaded();
  }

  function getArtworkSpecForLevel(levelNum) {
    const ord = getSandOrdinal(levelNum);
    const art = SAND_ARTWORKS[ord % SAND_ARTWORKS.length];
    const cycle = Math.floor(ord / SAND_ARTWORKS.length);
    return { art, ord, cycle };
  }

  // Fallback gradient silhouette only during initial ~40ms cold load before atlas finishes
  function paintColdLoadPlaceholder(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, GRID_H);
    g.addColorStop(0, '#38bdf8');
    g.addColorStop(0.55, '#fde047');
    g.addColorStop(1, '#22c55e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, GRID_W, GRID_H);
  }

  // =========================================================================
  // BUILD HD 210x147 SAND GRID + TRUE ILLUSTRATED RGB PACKED BUFFER
  // =========================================================================
  function buildQuantizedSandGrid(levelNum) {
    if (typeof document === 'undefined') return null;
    const { art, ord, cycle } = getArtworkSpecForLevel(levelNum);
    const cvs = document.createElement('canvas');
    cvs.width = GRID_W;
    cvs.height = GRID_H;
    const ctx = cvs.getContext('2d', { willReadFrequently: true });

    const atlas = ensureAtlasLoaded();
    let usedFallbackBeforeAtlas = false;

    ctx.save();
    if (cycle % 2 === 1) {
      ctx.translate(GRID_W, 0);
      ctx.scale(-1, 1);
    }
    if (atlas) {
      const col = art.atlasIdx % ATLAS_COLS;
      const row = Math.floor(art.atlasIdx / ATLAS_COLS);
      const cellW = Math.floor(atlas.naturalWidth / ATLAS_COLS);
      const cellH = Math.floor(atlas.naturalHeight / ATLAS_ROWS);
      ctx.drawImage(atlas, col * cellW, row * cellH, cellW, cellH, 0, 0, GRID_W, GRID_H);
    } else {
      usedFallbackBeforeAtlas = true;
      paintColdLoadPlaceholder(ctx);
    }
    ctx.restore();

    const img = ctx.getImageData(0, 0, GRID_W, GRID_H).data;
    const palList = Object.values(PALETTE_DEFS);
    const totalCells = GRID_W * GRID_H;
    const grid = new Uint8Array(totalCells);
    const rgbPacked = new Uint32Array(totalCells);
    const counts = new Int32Array(12);

    // 1. Classify each grain into nearest bus palette color while preserving crisp true illustrated RGB!
    for (let i = 0; i < totalCells; i++) {
      const r0 = img[i * 4];
      const g0 = img[i * 4 + 1];
      const b0 = img[i * 4 + 2];

      let bestIdx = 1;
      let bestDist = 1e9;
      for (let p = 0; p < palList.length; p++) {
        const pd = palList[p];
        const dr = r0 - pd.r;
        const dg = g0 - pd.g;
        const db = b0 - pd.b;
        const d = dr * dr * 2 + dg * dg * 3 + db * db * 2;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = pd.idx;
        }
      }
      grid[i] = bestIdx;
      counts[bestIdx]++;
    }

    // 2. Keep the top 6–7 dominant bus colors for clean, strategic parking-lot matching
    //    and merge minor accent colors (< 450 grains or > 7th rank) into their nearest major color!
    const MAX_ACTIVE_COLORS = levelNum <= 6 ? 5 : 6;
    const MIN_GRAINS = 420;
    const ranked = [];
    for (let cIdx = 1; cIdx <= 10; cIdx++) {
      if (counts[cIdx] > 0) ranked.push({ cIdx, count: counts[cIdx] });
    }
    ranked.sort((a, b) => b.count - a.count);

    const keepSet = new Set();
    for (let i = 0; i < ranked.length; i++) {
      if (i < MAX_ACTIVE_COLORS && (ranked[i].count >= MIN_GRAINS || keepSet.size < 3)) {
        keepSet.add(ranked[i].cIdx);
      }
    }

    const remap = new Uint8Array(12);
    for (let cIdx = 1; cIdx <= 10; cIdx++) {
      if (keepSet.has(cIdx)) {
        remap[cIdx] = cIdx;
      } else if (counts[cIdx] > 0) {
        const src = PALETTE_DEFS[IDX_TO_KEY[cIdx]];
        let bestTarget = ranked[0] ? ranked[0].cIdx : 1;
        let bestD = 1e9;
        keepSet.forEach((kIdx) => {
          const dst = PALETTE_DEFS[IDX_TO_KEY[kIdx]];
          const d = (src.r - dst.r) ** 2 + (src.g - dst.g) ** 2 + (src.b - dst.b) ** 2;
          if (d < bestD) {
            bestD = d;
            bestTarget = kIdx;
          }
        });
        remap[cIdx] = bestTarget;
      }
    }

    counts.fill(0);
    for (let i = 0; i < totalCells; i++) {
      const cIdx = remap[grid[i]] || grid[i];
      grid[i] = cIdx;
      counts[cIdx]++;

      // True illustrated RGB + subtle 10% palette cohesion + deterministic crystal sand-grain sparkle!
      const pd = PALETTE_DEFS[IDX_TO_KEY[cIdx]];
      const r0 = img[i * 4];
      const g0 = img[i * 4 + 1];
      const b0 = img[i * 4 + 2];
      const sparkle = (((i * 2654435761 + levelNum * 40503) >>> 0) % 19) - 9;
      const rr = Math.max(0, Math.min(255, Math.round(r0 * 0.90 + pd.r * 0.10) + sparkle));
      const gg = Math.max(0, Math.min(255, Math.round(g0 * 0.90 + pd.g * 0.10) + sparkle));
      const bb = Math.max(0, Math.min(255, Math.round(b0 * 0.90 + pd.b * 0.10) + sparkle));
      rgbPacked[i] = rr | (gg << 8) | (bb << 16);
    }

    // 3. Clean Milestone Sand Rewards (NO ugly floating stickers blocking the illustration!)
    const surprises = [
      { id: 'vein_gold', type: 'milestone_coins', thresholdRatio: 0.65, coins: 25, triggered: false },
      { id: 'vein_surge', type: 'milestone_surge', thresholdRatio: 0.30, coins: 30, triggered: false }
    ];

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
      shade: rgbPacked, // Named `shade` for drop-in compatibility with game.js sandState!
      rgbPacked,
      colorGrains,
      totalSandGrains,
      surprises,
      usedFallbackBeforeAtlas
    };
  }

  /**
   * Assigns exact colors & exact integer sand-grain capacities (`sandCap`) to `vehicles`
   * in physical peel order, matching bottom-to-top sand exposure so every level is 100% solvable!
   */
  function assignVehiclesForSandLevel(levelNum, vehicles, LevelGenerator) {
    const sandData = buildQuantizedSandGrid(levelNum);
    if (!sandData) return null;

    const activeColors = Object.keys(sandData.colorGrains);
    const V = vehicles.length;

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

    while (Object.values(vehCountByColor).reduce((s, n) => s + n, 0) > V) {
      const richest = activeColors.reduce((a, b) => (vehCountByColor[a] >= vehCountByColor[b] ? a : b));
      if (vehCountByColor[richest] > 1) vehCountByColor[richest]--;
      else break;
    }

    // Scan sand grid from bottom (y = GRID_H - 1) to top (y = 0) for bottom-up color tickets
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

    const simRem = vehicles.map((v) => ({ ...v }));
    const peelOrder = [];
    while (simRem.length > 0) {
      let free = simRem.filter((v) => !LevelGenerator.findBlockingVehicle(v, simRem));
      if (free.length === 0) free = [simRem[0]];
      free.sort((a, b) => (a.z - b.z) || (Math.abs(b.x) - Math.abs(a.x)));
      const pick = free[0];
      peelOrder.push(pick.id);
      const idx = simRem.findIndex((v) => v.id === pick.id);
      simRem.splice(idx, 1);
    }

    const vehById = {};
    vehicles.forEach((v) => { vehById[v.id] = v; });

    if (levelNum >= 6 && tickets.length >= 8) {
      const tmp = tickets[2];
      tickets[2] = tickets[Math.min(tickets.length - 1, 6)];
      tickets[Math.min(tickets.length - 1, 6)] = tmp;
    }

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
          const share = Math.max(50, Math.round((weights[i] / wSum) * totalG));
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
  // REAL-TIME 60-FPS 45° CELLULAR AUTOMATA GRAVITY & FAST UINT32 RENDERER
  // =========================================================================
  function stepSandGravity(grid, rgbPacked, passes, frameParity) {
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
            rgbPacked[downIdx] = rgbPacked[idx];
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
            rgbPacked[tIdx] = rgbPacked[idx];
            grid[idx] = CELL_EMPTY;
            moved = true;
            continue;
          }
          const x2 = x + d2;
          if (x2 >= 0 && x2 < GRID_W && grid[belowOff + x2] === CELL_EMPTY && grid[rowOff + x2] !== CELL_BARRIER) {
            const tIdx = belowOff + x2;
            grid[tIdx] = cell;
            rgbPacked[tIdx] = rgbPacked[idx];
            grid[idx] = CELL_EMPTY;
            moved = true;
          }
        }
      }
    }
    return moved;
  }

  function renderSandCanvas(ctx, imgData, grid, rgbPacked) {
    const buf32 = new Uint32Array(imgData.data.buffer);
    const cw = GRID_W * PIXEL_SCALE;

    for (let gy = 0; gy < GRID_H; gy++) {
      const rowOff = gy * GRID_W;
      const basePy = gy * PIXEL_SCALE;
      const line0 = basePy * cw;
      const line1 = line0 + cw;
      const line2 = line1 + cw;

      for (let gx = 0; gx < GRID_W; gx++) {
        const idx = rowOff + gx;
        const cIdx = grid[idx];
        const basePx = gx * PIXEL_SCALE;

        if (cIdx === CELL_EMPTY) {
          const checker = ((gx + gy) & 1) * 4;
          const er = 40 + checker;
          const eg = 46 + checker;
          const eb = 58 + checker;
          const emptyCol = 0xFF000000 | (eb << 16) | (eg << 8) | er;
          buf32[line0 + basePx] = emptyCol;
          buf32[line0 + basePx + 1] = emptyCol;
          buf32[line0 + basePx + 2] = emptyCol;
          buf32[line1 + basePx] = emptyCol;
          buf32[line1 + basePx + 1] = emptyCol;
          buf32[line1 + basePx + 2] = emptyCol;
          buf32[line2 + basePx] = emptyCol;
          buf32[line2 + basePx + 1] = emptyCol;
          buf32[line2 + basePx + 2] = emptyCol;
          continue;
        }

        const packed = rgbPacked[idx];
        const rBase = packed & 255;
        const gBase = (packed >>> 8) & 255;
        const bBase = (packed >>> 16) & 255;

        // Exposed ridge crest highlight + tactile 3x3 crystal sand grain micro-bevel!
        const crest = (gy > 0 && grid[idx - GRID_W] === CELL_EMPTY) ? 18 : 0;

        const rHi = Math.min(255, rBase + crest + 9);
        const gHi = Math.min(255, gBase + crest + 9);
        const bHi = Math.min(255, bBase + crest + 9);
        const colHi = 0xFF000000 | (bHi << 16) | (gHi << 8) | rHi;

        const rMid = Math.min(255, rBase + crest);
        const gMid = Math.min(255, gBase + crest);
        const bMid = Math.min(255, bBase + crest);
        const colMid = 0xFF000000 | (bMid << 16) | (gMid << 8) | rMid;

        const rLo = Math.max(0, rBase - 14);
        const gLo = Math.max(0, gBase - 14);
        const bLo = Math.max(0, bBase - 14);
        const colLo = 0xFF000000 | (bLo << 16) | (gLo << 8) | rLo;

        buf32[line0 + basePx] = colHi;
        buf32[line0 + basePx + 1] = colHi;
        buf32[line0 + basePx + 2] = colMid;

        buf32[line1 + basePx] = colHi;
        buf32[line1 + basePx + 1] = colMid;
        buf32[line1 + basePx + 2] = colLo;

        buf32[line2 + basePx] = colMid;
        buf32[line2 + basePx + 1] = colLo;
        buf32[line2 + basePx + 2] = colLo;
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
    whenAtlasReady,
    buildQuantizedSandGrid,
    assignVehiclesForSandLevel,
    stepSandGravity,
    renderSandCanvas
  };
})();
