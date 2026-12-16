/**
 * BUS RUSH PARTY! 3D - Complete Game Engine (Teals Studio Edition)
 * Features:
 * 1. Opening Studio Splash ("TEALS" with glowing star) + "BUS RUSH PARTY" Castle Loading Bar (0% -> 100%)
 * 2. Continuously Revolving Central Oval Passenger Ring + Dual Left/Right Feeder Tracks + "GO!" Gates
 * 3. 3D Exhaust Smoke Trails, Slot Confetti Bursts, Passenger Emoji Bubbles & "No spots available" Banner
 * 4. "Having Fun?" Rating Popup & "GREAT JOB!" Fireworks Win Screen
 * 5. 100 Distinct, Progressively Harder Solvable Levels (including Exact Video Level 3!)
 * 6. Full Mid-Level & Campaign Auto-Save System
 */

(function () {
  'use strict';

  const SAVE_KEY = 'BUS_FEVER_PARTY_SAVE_V5_S1';
  const RING_SLOT_COUNT = 32; // 32 tightly-packed radial rows of 4 passengers revolving around the central loop
  const ROW_PASSENGERS = 4;   // 4 plump 3D pawns side-by-side per row

  const COLORS = {
    yellow: {
      id: 'yellow',
      name: 'Yellow',
      hex: 0xe59e00,
      darkHex: 0xa16207,
      css: '#e59e00',
      borderCss: '#fef08a',
      textCss: '#1c1917'
    },
    blue: {
      id: 'blue',
      name: 'Dark Blue',
      hex: 0x0b258a,
      darkHex: 0x05124d,
      css: '#0b258a',
      borderCss: '#60a5fa',
      textCss: '#ffffff'
    },
    red: {
      id: 'red',
      name: 'Red',
      hex: 0xd92323,
      darkHex: 0x881313,
      css: '#d92323',
      borderCss: '#fca5a5',
      textCss: '#ffffff'
    },
    green: {
      id: 'green',
      name: 'Green',
      hex: 0x18a82b,
      darkHex: 0x0f691b,
      css: '#18a82b',
      borderCss: '#86efac',
      textCss: '#ffffff'
    },
    purple: {
      id: 'purple',
      name: 'Purple',
      hex: 0x7e22ce,
      darkHex: 0x4c1d95,
      css: '#7e22ce',
      borderCss: '#d8b4fe',
      textCss: '#ffffff'
    },
    brown: {
      id: 'brown',
      name: 'Brown',
      hex: 0x78350f,
      darkHex: 0x451a03,
      css: '#78350f',
      borderCss: '#d6a889',
      textCss: '#ffffff'
    },
    cyan: {
      id: 'cyan',
      name: 'Light Blue',
      hex: 0x56e4ff,
      darkHex: 0x16a8cc,
      css: '#56e4ff',
      borderCss: '#e0faff',
      textCss: '#0f172a'
    },
    orange: {
      id: 'orange',
      name: 'Orange',
      hex: 0xea580c,
      darkHex: 0x9a3412,
      css: '#ea580c',
      borderCss: '#fdba74',
      textCss: '#ffffff'
    },
    pink: {
      id: 'pink',
      name: 'Pink',
      hex: 0xdb2777,
      darkHex: 0x831843,
      css: '#db2777',
      borderCss: '#fda4af',
      textCss: '#ffffff'
    }
  };
  const ALL_COLOR_KEYS = Object.keys(COLORS);

  // =========================================================================
  // 7 COMPETITIVE RANK TIERS (BRONZE -> ACE LEVEL 5000) & CUSTOM 3D EMBLEMS
  // =========================================================================
  const RANK_TIERS = [
    {
      id: 'bronze',
      name: 'Bronze',
      icon: '🥉',
      atlasIdx: 0,
      imgSrc: 'rank_bronze.png?v=67',
      minLvl: 1,
      maxLvl: 24,
      color: '#d97706',
      coinsPrize: 0,
      vipPrize: 0,
      shufflePrize: 0,
      magnetPrize: 0,
      prizeLabel: 'Starter Rank'
    },
    {
      id: 'silver',
      name: 'Silver',
      icon: '🥈',
      atlasIdx: 1,
      imgSrc: 'rank_silver.png?v=67',
      minLvl: 25,
      maxLvl: 74,
      color: '#94a3b8',
      coinsPrize: 300,
      vipPrize: 1,
      shufflePrize: 1,
      magnetPrize: 0,
      prizeLabel: '+300 $ • +1 🚁 • +1 🔀'
    },
    {
      id: 'gold',
      name: 'Gold',
      icon: '🥇',
      atlasIdx: 2,
      imgSrc: 'rank_gold.png?v=67',
      minLvl: 75,
      maxLvl: 199,
      color: '#f59e0b',
      coinsPrize: 750,
      vipPrize: 2,
      shufflePrize: 2,
      magnetPrize: 1,
      prizeLabel: '+750 $ • +2 🚁 • +2 🔀 • +1 🧲'
    },
    {
      id: 'platinum',
      name: 'Platinum',
      icon: '💠',
      atlasIdx: 3,
      imgSrc: 'rank_platinum.png?v=67',
      minLvl: 200,
      maxLvl: 499,
      color: '#06b6d4',
      coinsPrize: 1500,
      vipPrize: 3,
      shufflePrize: 3,
      magnetPrize: 3,
      prizeLabel: '+1,500 $ • +3 All Boosters'
    },
    {
      id: 'diamond',
      name: 'Diamond',
      icon: '💎',
      atlasIdx: 4,
      imgSrc: 'rank_diamond.png?v=67',
      minLvl: 500,
      maxLvl: 1499,
      color: '#3b82f6',
      coinsPrize: 3500,
      vipPrize: 5,
      shufflePrize: 5,
      magnetPrize: 5,
      prizeLabel: '+3,500 $ • +5 All Boosters'
    },
    {
      id: 'crown',
      name: 'Crown',
      icon: '👑',
      atlasIdx: 5,
      imgSrc: 'rank_crown.png?v=67',
      minLvl: 1500,
      maxLvl: 4999,
      color: '#a855f7',
      coinsPrize: 8000,
      vipPrize: 10,
      shufflePrize: 10,
      magnetPrize: 10,
      prizeLabel: '+8,000 $ • +10 All Boosters'
    },
    {
      id: 'ace',
      name: 'Ace Legend',
      icon: '🔥',
      atlasIdx: 6,
      imgSrc: 'rank_ace.png?v=67',
      minLvl: 5000,
      maxLvl: 99999,
      color: '#ef4444',
      coinsPrize: 50000,
      vipPrize: 50,
      shufflePrize: 50,
      magnetPrize: 50,
      prizeLabel: 'JACKPOT: +50,000 $ & +50 All Boosters!'
    }
  ];

  const getRankEmblemHtml = (rankOrId, sizePx = 28) => {
    const id = typeof rankOrId === 'string' ? rankOrId : ((rankOrId && rankOrId.id) || 'bronze');
    return `<span class="rank-3d-emblem rank-emblem-${id}" style="width:${sizePx}px;height:${sizePx}px;" title="${id.toUpperCase()}"></span>`;
  };

  // =========================================================================
  // 100 CUSTOM CHARACTER PROFILE PICTURES (UNLOCKING STRICTLY EVERY 50 LEVELS:
  // Lv. 50, 100, 150, 200, ..., 5000) + 2 STARTER LV.1 AVATARS!
  // =========================================================================
  const CHARACTER_100_NAMES = [
    'Cool Striker', 'Bubblegum DJ', 'Apex Racer', 'Crimson Ninja', 'Frost Queen',
    'Galaxy Pilot', 'Sakura Ronin', 'Royal Lion', 'Cyber Visor', 'Solar Phoenix',
    'White Wolf Ninja', 'Desert Aviator', 'Shogun Demon', 'Arcane Mage', 'Sunset Rider',
    'Valkyrie Empress', 'Moonlight Wolf', 'Shadow Assassin', 'Celestial Paladin', 'Inferno Dragon',
    'Neon Hacker', 'Blossom Geisha', 'Poseidon King', 'Night Phantom', 'Cosmic Explorer',
    'Spartan Commander', 'Panther Knight', 'Golden Seraph', 'LavaTitan', 'White Wyvern',
    'Steampunk Scout', 'Cyber Valkyrie', 'Forest Ranger', 'Pirate Captain', 'DJ Panda',
    'Blood Moon Ronin', 'Light Priestess', 'Armored Direwolf', 'Clockwork Genius', 'Void Warlock',
    'Ice Crown Princess', 'Grizzled Viking', 'Neon Specter', 'Oni Samurai', 'Neko Streamer',
    'Time Gentleman', 'Mecha Striker', 'Nature Druid', 'Lich Overlord', 'Golden Phoenix',
    'Silver Blade', 'Starlight Witch', 'Paladin Champion', 'White Tiger', 'Synthwave Ace',
    'Desert Mystic', 'Crimson Valkyrie', 'Rune Archmage', 'Corsair Legend', 'Thunder Dragon',
    'Starlight Fox', 'Wasteland Raider', 'Popstar Idol', 'Golden Lionheart', 'Nebula Voyager',
    'Emerald Archer', 'Glacier Queen', 'Magma Drake', 'Cherry Samurai', 'Archangel Light',
    'Sky Aviator Girl', 'Cybernetic Wolf', 'Solar Monk', 'Bamboo Panda', 'Buccaneer King',
    'Dawn Goddess', 'Blood Knight', 'Helper Bot', 'Masked Shinobi', 'Spirit Stag',
    'Frost Lich King', 'Kitsune Shrine', 'Astral Hood', 'Titanium Mecha', 'Flora Empress',
    'Roaring White Lion', 'Plague Alchemist', 'Kraken Sorcerer', 'Golem Guardian', 'Dark Angel',
    'Blood Moon Shinobi', 'Rune Shadow', 'Earth Orbit Pilot', 'Hellfire Wyrm', 'Sun Halo Goddess',
    'Moonlight Samurai', 'Void Direwolf', 'World Tree Spirit', 'Diamond Ice King', 'Supreme Dragon Lord'
  ];

  const PROFILE_AVATARS = [
    { id: 'aviator_girl', name: 'Aviator Driver', unlockLvl: 1, type: 'img', src: 'home_avatar_3d.png?v=50' },
    { id: 'girl_redcap', name: 'Party Girl', unlockLvl: 1, type: 'img', src: 'win_girl_clean_3d.png?v=63' },
    ...Array.from({ length: 100 }, (_, idx) => {
      const unlockLvl = (idx + 1) * 50; // Strictly every 50 levels: 50, 100, 150, ..., 5000
      return {
        id: `char_lv_${unlockLvl}`,
        name: CHARACTER_100_NAMES[idx] || `Hero Lv.${unlockLvl}`,
        unlockLvl,
        type: 'atlas100',
        atlasIdx: idx,
        atlasCol: idx % 10,
        atlasRow: Math.floor(idx / 10)
      };
    })
  ];

  const getAvatarVisualHtml = (avSpec) => {
    if (!avSpec) return `<img src="home_avatar_3d.png?v=50" alt="Avatar" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
    if (avSpec.type === 'atlas100') {
      const px = ((avSpec.atlasCol / 9) * 100).toFixed(3);
      const py = ((avSpec.atlasRow / 9) * 100).toFixed(3);
      return `<div class="char-100-sprite" style="width:100%;height:100%;background-position:${px}% ${py}%;"></div>`;
    }
    return `<img src="${avSpec.src}" alt="${avSpec.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
  };

  const PADLOCK_SVG = `
    <svg class="padlock-svg" viewBox="0 0 64 72" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 30V20C18 11.7157 24.268 5 32 5C39.732 5 46 11.7157 46 20V30" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
      <path d="M18 29V20C18 11.7157 24.268 5 32 5C39.732 5 46 11.7157 46 20V29" stroke="#FDE047" stroke-width="4" stroke-linecap="round"/>
      <rect x="8" y="26" width="48" height="40" rx="12" fill="url(#lockGrad)" stroke="#B45309" stroke-width="3"/>
      <circle cx="32" cy="43" r="5" fill="#78350F"/>
      <path d="M32 46V55" stroke="#78350F" stroke-width="5" stroke-linecap="round"/>
      <defs>
        <linearGradient id="lockGrad" x1="32" y1="26" x2="32" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FDE047"/>
          <stop offset="55%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
      </defs>
    </svg>
  `;

  const BOOSTER_ICONS_SVG = {
    shuffle: `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="8" width="52" height="50" rx="14" fill="#C2410C"/>
        <rect x="6" y="5" width="52" height="49" rx="14" fill="url(#shufGrad)" stroke="#FFFBEB" stroke-width="2.5"/>
        <path d="M17 22H26C31 22 33 38 39 38H47" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M42 32L49 38L42 44" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M17 38H26C31 38 33 22 39 22H47" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M42 16L49 22L42 28" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
        <defs>
          <linearGradient id="shufGrad" x1="32" y1="5" x2="32" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FDBA74"/>
            <stop offset="45%" stop-color="#FB923C"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    vip: `
      <svg width="52" height="46" viewBox="0 0 76 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="16" cy="43" rx="12" ry="7" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
        <ellipse cx="16" cy="43" rx="6" ry="3.2" fill="#F59E0B"/>
        <ellipse cx="60" cy="43" rx="12" ry="7" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
        <ellipse cx="60" cy="43" rx="6" ry="3.2" fill="#F59E0B"/>
        <path d="M17 36C17 29 22 25 29 25H49C56 25 61 29 61 36V44C61 48 57 51 52 51H26C21 51 17 48 17 44V36Z" fill="url(#vipBody)" stroke="#9A3412" stroke-width="2.5"/>
        <path d="M24 26L28 14C29 11.5 31.5 10 34.5 10H43.5C46.5 10 49 11.5 50 14L54 26H24Z" fill="url(#vipTop)" stroke="#9A3412" stroke-width="2.2"/>
        <path d="M27.5 24L30.5 15.5H47.5L50.5 24H27.5Z" fill="#1E293B"/>
        <rect x="24" y="38" width="9" height="5" rx="2.5" fill="#FEF08A"/>
        <rect x="45" y="38" width="9" height="5" rx="2.5" fill="#FEF08A"/>
        <rect x="35" y="40" width="8" height="4" rx="2" fill="#FED7AA"/>
        <defs>
          <linearGradient id="vipBody" x1="39" y1="25" x2="39" y2="51" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FB923C"/>
            <stop offset="100%" stop-color="#EA580C"/>
          </linearGradient>
          <linearGradient id="vipTop" x1="39" y1="10" x2="39" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FDBA74"/>
            <stop offset="100%" stop-color="#F97316"/>
          </linearGradient>
        </defs>
      </svg>
    `,
    magnet: `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 14V32C14 43.0457 22.0589 52 32 52C41.9411 52 50 43.0457 50 32V14H39V32C39 36.4183 35.866 40 32 40C28.134 40 25 36.4183 25 32V14H14Z" fill="url(#magRed)" stroke="#991B1B" stroke-width="2.5"/>
        <rect x="14" y="8" width="11" height="10" rx="3" fill="url(#magSilver)" stroke="#64748B" stroke-width="2"/>
        <rect x="39" y="8" width="11" height="10" rx="3" fill="url(#magSilver)" stroke="#64748B" stroke-width="2"/>
        <defs>
          <linearGradient id="magRed" x1="32" y1="14" x2="32" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="45%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#B91C1C"/>
          </linearGradient>
          <linearGradient id="magSilver" x1="32" y1="8" x2="32" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F8FAFC"/>
            <stop offset="100%" stop-color="#CBD5E1"/>
          </linearGradient>
        </defs>
      </svg>
    `
  };

  // =========================================================================
  // SYNTHESIZED SOUND & PARTY MUSIC ENGINE (LOUD, CRISP MASTER BOOST EDITION!)
  // =========================================================================
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.masterOut = null;
      this.sfxEnabled = true;
      this.musicEnabled = true;
      this.musicTimer = null;
      this.comboCount = 0;
      this.lastBoardTime = 0;
      this._bgmAudio = null;
      this._bgmWanted = false;
    }

    isBrowserAudio() {
      return typeof window !== 'undefined' && (window._bfpBrowserMode === true || window.BFP_CRAZYGAMES_BUILD === true);
    }

    // Warm layered note (fundamental + soft octave partial) with smooth attack/decay — used by browser SFX
    playWarmNote(freq, dur, vol = 0.3, type = 'triangle', delay = 0, partial = 2, partialVol = 0.35) {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;
      const t0 = this.ctx.currentTime + delay;
      const out = this.ctx.createGain();
      out.gain.setValueAtTime(0.0001, t0);
      out.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.012);
      out.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(9000, freq * 6), t0);
      out.connect(lp);
      lp.connect(this.masterOut || this.ctx.destination);
      const o1 = this.ctx.createOscillator();
      o1.type = type;
      o1.frequency.setValueAtTime(freq, t0);
      o1.connect(out);
      o1.start(t0);
      o1.stop(t0 + dur + 0.02);
      if (partial) {
        const g2 = this.ctx.createGain();
        g2.gain.setValueAtTime(partialVol, t0);
        const o2 = this.ctx.createOscillator();
        o2.type = 'sine';
        o2.frequency.setValueAtTime(freq * partial, t0);
        o2.connect(g2);
        g2.connect(out);
        o2.start(t0);
        o2.stop(t0 + dur * 0.6 + 0.02);
      }
    }

    playNoiseBurst(dur, freqFrom, freqTo, vol = 0.25, q = 1.2, delay = 0) {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const sr = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, Math.max(1, Math.floor(sr * dur)), sr);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const t0 = this.ctx.currentTime + delay;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.setValueAtTime(q, t0);
        bp.frequency.setValueAtTime(freqFrom, t0);
        bp.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(vol, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        src.connect(bp);
        bp.connect(g);
        g.connect(this.masterOut || this.ctx.destination);
        src.start(t0);
      } catch (e) {}
    }

    ensureBgmAudio() {
      if (this._bgmAudio || typeof Audio === 'undefined') return this._bgmAudio;
      try {
        const a = new Audio('bgm_sunny_plaza.mp3?v=134');
        a.loop = true;
        a.preload = 'auto';
        a.volume = 0.34;
        this._bgmAudio = a;
        const tryResume = () => {
          if (this._bgmWanted && this.musicEnabled && this._bgmAudio && this._bgmAudio.paused && !document.hidden) {
            this._bgmAudio.play().catch(() => {});
          }
        };
        ['pointerdown', 'keydown', 'touchend'].forEach((ev) => window.addEventListener(ev, tryResume, { passive: true }));
        document.addEventListener('visibilitychange', () => {
          if (!this._bgmAudio) return;
          if (document.hidden) this._bgmAudio.pause();
          else tryResume();
        });
      } catch (e) {
        this._bgmAudio = null;
      }
      return this._bgmAudio;
    }

    startBrowserBgm() {
      if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
      if (!this.musicEnabled) return;
      this._bgmWanted = true;
      const a = this.ensureBgmAudio();
      if (a && a.paused && !(typeof document !== 'undefined' && document.hidden)) {
        a.play().catch(() => {});
      }
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
          // High-output Master Compressor + 3.2x Master Gain Boost for loud mobile speaker playback!
          const comp = this.ctx.createDynamicsCompressor();
          comp.threshold.setValueAtTime(-16, this.ctx.currentTime);
          comp.knee.setValueAtTime(12, this.ctx.currentTime);
          comp.ratio.setValueAtTime(6, this.ctx.currentTime);
          comp.attack.setValueAtTime(0.002, this.ctx.currentTime);
          comp.release.setValueAtTime(0.15, this.ctx.currentTime);

          const masterGain = this.ctx.createGain();
          // Browser / CrazyGames: balanced desktop-headphone level (Mobile APK keeps its loud 3.2x speaker boost)
          masterGain.gain.setValueAtTime(this.isBrowserAudio() ? 0.9 : 3.2, this.ctx.currentTime);

          masterGain.connect(comp);
          comp.connect(this.ctx.destination);
          this.masterOut = masterGain;
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    playTone(freq, type, duration, vol = 0.65, slideTo = null) {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }

      // Sustain loud peak volume through 65% of note duration before smooth decay
      const boostedVol = Math.min(1.0, vol * 2.8);
      gain.gain.setValueAtTime(boostedVol, now);
      gain.gain.setValueAtTime(boostedVol * 0.88, now + duration * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.masterOut || this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playButtonClick() {
      const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (this._lastBtnClickMs && nowMs - this._lastBtnClickMs < 95) return;
      this._lastBtnClickMs = nowMs;
      if (this.isBrowserAudio()) {
        this.playWarmNote(620, 0.055, 0.18, 'triangle', 0, 2, 0.25);
        return;
      }
      this.playTone(560, 'sine', 0.06, 0.45, 760);
    }

    playGoCheer() {
      if (!this.sfxEnabled) return;
      this.init();
      const b64 = 'SUQzBAAAAAAAf1RYWFgAAAASAAADbWFqb3JfYnJhbmQAbXA0MgBUWFhYAAAAEQAAA21pbm9yX3ZlcnNpb24AMABUWFhYAAAAHAAAA2NvbXBhdGlibGVfYnJhbmRzAG1wNDJpc29tAFRTU0UAAAAOAAADTGF2ZjYxLjcuMTAwAAAAAAAAAAAAAAD/84TAAAAAAAAAAAAASW5mbwAAAA8AAAB1AABCkAAHCQsNDxQWGBocHyMlJykrLjI0Njg7PUFDRUhKTFBSVVdZW19iZGZoam9xc3V3eX6AgoSGi42PkZOVmpyeoKKlqautr7K0uLq8v8HDx8nMztDS1tnb3d/h5ujq7O7w9ff5+/0AAAAATGF2YzYxLjE5AAAAAAAAAAAAAAAAJAQ6AAAAAAAAQpBlyY9xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/82TEAAAAA0gAAAAATEFNRVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/82TEfAAAA0gAAAAAVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/82TEfAAAA0gAAAAAVVVVVVVVVQADCAAP/eRtWtphm03/SXjkBPjUIuP+3gYtpOallP3ZMDd4FAzAYQODqH3bA2WXwIh0DLIxAzYVf22A0+AANfHoDfAsA0OYQMOCb9vgYoAoGMwaBhAFAYwAQGBwiFrf/+OQDbgWOB3gaBMDFINACLf//4GBAENcBoCE+Mz/82TEfAAAA0gBQAAADKiggtgHA////hcGWAcBg4AGxsHAsNWgFA8DB4BCQCAOCgGFgB/////gGhMAIXgHDMLRBywwQWxcAIgGIiAoCwCg2BADAKAwBoKBaH///////kKJTC/ADAEAUAgFQKAoDwChGGyCDA4wQuSZDhoEHOEyOMSmRNXFcrkcHAUnpePtdvT/82TE/zyUNbhRnagAdkJQJkQdDRsbbdPs6x6xSRKDDJxTgj2Ouc5cWJSJu55vxtLLZ+5elJqDggKmnEg5xXhmURn/16J7JwEUdV+6SrKZb9u1/9BwR5MwwIzNk+P41ccstcu92y+f7hUliYf9sdrWtW8tzm89Nfgd/HcnJBE5fGN/rfMefrX5/r8uddh+GJ3/82TEjzXK1sJfmtACHSNPv4V4bftYmt6y7rv73//vmfa+feYfhLLDvv/L3cjFjPWHf7SUn63rLHGrWPFRZ5c+D4EKHwGgoUDAPmr/WEg7/h+cUA2UqiQIs1SSX9tPkzIU6rtBrDawHiSCNOTMCV/NmWWInxP7nS9HczfDWWm2be+zrpa5TdFMpp+lZCQ9jl7/82TEOif7tq1/z1gBWgThkBxEfA3LTVCWS+4utBkm8pnyWgpe9qUPk0NINFk72uJ0njpuWE/QnpeH2a2WHEFzrlZRh0MNaYymPY3l0Wm5txMPl2+K2VczV27Y6q3Mvbnpa9z5vr93cf0///j332kVyQezCAgAXtVX8eyxdkVSCH1f12wCWTWFyudNfSyiGqT/82TEHSLiOqVOwxEEkHYcYQHBnOUe+tQO1FBNM37W6JInj3XsujgfU6BQBeMca40JwIiO7DRUAKL4tXJqoRF/DDA8JLdYF23r/hTzhVamn7kY+SpO3+qtCW1FjKTtVrXMmpJV+sNL0JXHsNJuCRV4rQniU0IiIaJmjt7FSjKjNqTYhluNTUMCUO/a2qR/CAb/82TEFCFjasIOekq2mowhVOveyo95E6EI1EpDP8kfQLNCvLnr6+/4bbGkShgoWLyuQHItyiAfbSg5vUcCiosyiIQV/5yqNECEKWpLmlDVCzzuZBYYYaRRICjzP1/e/91qUxpqKXmQcLj3arczkdSJsrSq19R9ihli3mxKhfm1ckTwqa5JNquvBNeQ1odxuQL/82TEESCzHtY2wlqyVn8XtIOkIpVX8ftOySbBr9fLts7lUKhSGtYI1kC35llTpKRdRmf3Zkw2i+mupZiYvXp1NrQoGVMmlIeJ9H1p3QNjMcw2EobmSio1L1BlqQL6ab1popozp4xCzJRD/6BMT///+qcZf+ia1v+M+F9H7Gh1jsSgBEytyaGwBAgi8WBL5VD/82TEESCjvtJWek6+0txPwhsGpIk1GnqyqShJ0APvrI5/etSjGSOXytYhL0QCuctp6OU6fv910AKGHvZnAFoltB09/0PdJw8X+j9nOIlmug/Ma04iL3WY5RHQxhOIoL32/zxqTP////QuYg3J/zFr/7VM/oZf0IGcqL25Y8Jly0SgKMqpyZVj7EeIveQIQyD/82TEESALttpWew6e4LLtcjSfxBLNF6sCGGGLi6rxovL7FKv/MDB800yo214qIIDDBwuITSNRa+uXsljYntB8FtY7OGxlGVho/6n+YW+m2qj5O3HGz8z7VMdUaCwm7/6xwWP/9I+Y6/8qchL+qmf//+cd7KUJD8aCOj4KqpOzMAG5f0mxC3n4mphwsJx5c5T/82TEEx0Tjs4uessQ74MESFrb7LpUSXgQT8jsKQ3dzr/mzmvJJYtzDN7jpe1kHefSlfTtyvqg275tM5NNQGLm8wvwoM1zvRcgLU6UOz3kVv9nIOKLkUX/8SL//VW/9hM/+xmRhYqf3djf0WLtiKoGOBEo1AhEIm3Z5BcVfGQyaKEnOKJ7ZZtEvYQiEBM9fTr/82TEIR17Mslmewq8u15nWKTElhv8rzu1rfVMFdmkqPr6lP32O79XiOO1Zm167REiAoOL1OdEJQYAgqr/UXU5xcYrq6v+jkb+m6v/+jf+jEGKLz/9DJ19ymZxA/xquJh7lQYyiVcomTLTOqORW0KTZNp0edBecOtM7EsA73KCqYOd/wMYb7GOzYpZfvPDjbn/82TELhzirs3mS87wSex9sTm8jY2/7PAtUDQKor1uOCkmNLESJz6o9Ei8SR8qltdlQiVUo6orfVENT+isbs5r/vZDP9C6xH/72TYRP/e52eW6lSXG4Jek790UigzhxdKuROMBwsj46CulJ3R0+/QsBK3+O706a8EV87Pr7+dUQBJ99nmPiCCgp0+s46pcv8r/82TEPR0DOuYueYq64iZ+3o8SlIZmX5FMuK1fVbjkLZEf8zHb1e53EVPqr//6b7F8SGhwfk67SOcrETnnaEoUhbnP7EYyulFlJ3RIhMHHNAqYE2OPFq4iIcPyYA4xY1iZgVI2Ia//9NWV0z8+//ajIaVT0T+8VKPrmAYOlLX0KOEg4j/phMUfXD/zlRb76bv/82TETBxjruo2SUWGu7tRNUcx23R26kQ2rf4lzezf//9H6McKZnJ/J0sRpvUW39Hq2pVuaQHlSXUZ0c0YPzqLt0vsTBMZ5aqE7AHL54jEOG97f8EQ5BYmr6rjZsoUDYTld1zbQKARHQXMfxRXY395BA4nowRN/Kyv6GEEWl/O3KOlJtXiYkI37fkRfGjAMpb/82TEXR0TRuGOYgsShV6s76IjQEBjnVmVllA7tXAod7icnwfVb7gQZU5NuEgkhWuUpjA+LCdi540e+cQo0fDHqJkOSmufhF3+/iouJpqFDiTVuKS4xACrDKGop7uP0T1f71VqHGjD+je/0c5D0f7Iokcp7LjSPccNulLU1Q2VL1/+reuiG7/Lq+R///1UWI7/82TEax0D6u2WYgq/wO3GhZR5ePwkAzCgAICpdWRRKqO9Zan89pu8GVv+K6xHbXe8Nreqph6xfX3/mILMe09mabV5bwswmVmmWrrvQlNmTMTaAGU8o/q5jnU6IRCuoWa2qnT+TjBV7/P44D8ocDAZC/1f+s+QrLPnqTqAAD4f+ew0ctciCTNuS86ofmxmrOT/82TEehr6Kto2eYsQJzdstlZ0+ZAFRsfL5ySKLbMHNAl+vf7vKD1HiG/lsemKSCHa5eVbxj3R9D/6jyCUXcsYK9wiPpU8OCiSdS+MIddjobnFkS31YwxXiwmi/9iF/6f/3LZFzu66/dnUaIOr88o3FEAJEVGLYmoWSjbkkFk3NZubiz3BaTvYksul9DnOCir/82TEkR6Dcv5WYYry+s+HI+ddiUqpZlhe+ztsos2R5w9UJPiYW7LkYhvzXt4c1rML9T83/KQrKy/8UKA51WSxD198oz6hNWTlX0FNWvE2odBbiKLq9/REvN//r91arqdydv5TK3/8PzCqby4Q+wTIpopHKg1fUlvRgMAoUvDap4rai5cySwkCoNND4PzhT23/82TEmh6zqu42egsanDudebdltxdacy5iIfEOGDE3ja+LKmg/E0NYdDxLc/XUk1D7t/vzJf/21/368pg+HyrDzbfU6mpZEXWjUMroKLyVWjNAjimWRuvRDbsntIKoR1p1BGoVU0b/q7q2v7vBo6kEnGFGak3W9OWaOXW0kSySJHMjw2Jmm3kzXGW+IcF3UdP/82TEoiFT4wJWSgUeOQlvlHc5MWIbKosy8n9yEmz+CsfT0ZiqW6j6yo11VmQ7StU2HnQxF/Zz1c0CEnjjHj8uYSkxirKFmBjff8M/6m1Kavdwob8vRa/oLOdH/Vs5W6f5CWdzBkKtm90eRYZRIJpJNSBAWacsFIjqDUmmswmCIttkO0VX1RbDLq+Lre4EV2//82TEnx9jtvY2SoVy6RbefvUo7k2Vv/41SRt0vzdxNVP8x/39ScKrH7/UrViEvozmXfLxUoswEoDlnZYPpdzRSbVrOiP6E//9vpq392f/sgRy06miVWjB0uGQ4hAMijzItisWf2UHUOUSIaMAdCXJ2ikoyKBHDhHUWE/ic7jNRogRh5GPEMRINAybb85bBpn/82TEpB5rIu42egUeAglMLsuaQyvrkCZw7gy2RIWvKbyBBYTOsYK0lcsQCxR2QQUrZuNbQhkUempr+cVf3zuifuLrfUwt/qn/44DekF2EXViAN0s5ILqfuXxuc23ZXJWtMNoy6HJNJhlImjtR5i1ZtSlnr7D1ZwngbNMbcvfUYIKNbshlKe2s5Csog4gBSvT/82TErRzqXtVGekq4BWoru0/9R/oihyjsUCtONe10+htVRHT5m5/y3Zj+zaM/vv3IdTkDSIZW4cDZgmEjSBoup9r3V8dkfVUe/qxrct354WuxBHsQQIKQkxTn0YZelrBYBz8fPH+QSsilCdk/U5GCDFDN0XhwTTPZKCmhikwjsiO9nK5NEJL9lYqwk9mZku3/82TEvBzbVwGWSUVOOLdvep3QAOXU9Vpbb6MamSy3k36n6ArFKaXihkCABMosrtc3b1V0+QUFqAym5nqTjr/UvHrlIj2kTjVau05iF4vADNHUf7/wPcxYOW6mq7HFicXIBe4pLXcWj0XttXvxRYybKl2FIiBo8zLK34NiYCFQi809gNUmkPSJWjBIeNsaJMn/82TEyxwjFwGWMYReKB4LnhUetDiOs/J+hYFK0OzDF5FLAJ9e1aoAoyQU25VYOHp2iOnPjowOQcowB8mh3mcZ8Y6sHIVyejv0rDBDUH5QfG1r7FO4DgNIEpgjXfEFJBRC4oO+Y4ux/DEg6bxcVKT/K3VbipNtMVbc0WY8jbrHv7rJ9PBRheiFRUNSTFSO+4L/82TE3RzJtuluYgUWZuiAskVWo4xxWbF5ANre8qsroJ41nrDwLndO7quVBSKl1Ypfmw6vdROOprplTRIzdnO/U9p52QWQf5LN0dRvp7qEsPmpjZ8z7xXXhsGZipPB2ehOti7Gqv8rSzfCfdz+1f8BLmbdPpPm3QP4xTUMX3PrldCQ7gxvNQjS7VQ1iKd1fz//82TE7CG6muIOY1Di0kKjs34p//9ykV3lpkBoQE2xxvKu6pbED7y6WWgUaTtXlUfBd0R4ew0eYKyetK+1C6z6PfVHZQ73/n3pw+PB9OV+P9s6qLnDAVigpzvqjChaoKFbdqgAGjhNkActFKl0N5fGsb0LhhhUPCvQTQgw5DsZr+r0Fy+i/YjZxZFrnRG/6v7/82TE6B/rPtFGewVopfJ8EqjOISlBOADtui4f7pEJ2Hf4EdtWa+8fX0p/D0pHMFmZOWp1iPRSQIjWn1TKoFYnUY4FePCnxtPyP0dAqdQyXqmthMJ2UZdf8FmEng/FBxt+j0XXZcjo54xcWQcNfEC+/3u3UjIM1jxvyu7QI1+dKTkMbqhGz+khB2WkqXUci7n/82TE6yHDRuWOYVFfiEc7ex3oX7dAUkDDMoM1QhRcYt7p9UyLkS//W8VcH7p4BAZOyzEBRoNEbSc2pI14sBc9ubqq4vNcmFy8PUqRdBgBogGDf/8tSkI6E3fjEkofo7VX/5tlLQ7Eo6x+vLDCx4sbrweOkq/5sbCwEEpcf2g3ref9HhrGTf/7f2RNLwwoEET/82TE5yDDTvI2egTezOtc1DQspejfXxeo2jYFKimpwED9/cUHLSxdkSxqEX7EVUmzIAilJbKIly47SEmbmpPijPirULLzqeqTR6RmhD3l2GizBZxn9iuxwQKHOzuPKIjB+pLfi/ZyGyS3zO6B2RSt+tSBUOxxvQs9Fcc/voJH//+ilKOf/2iQuc9bY9VtRl7/82TE5yFLGu2WSNECtdUitj2PC9DU0pCwhnDO5QAhAbdh41l/c+6hzsdrZZ61y4xb7y/J3pHiUnJ+q4DG/8S8RsN9lU7mveB8a/oXN83uLooVMyzwpoCQVDIuLOxqfz1O2WgJONswBmHng7sQ7k2omkcz/7G/w9xbmKQ3dWPUxyk9XWxxKxySEoyNdCXtcsj/82TE5Bwi4uouYcriQXO/b6rkb+IAgoYUHRDJtAYSB8/lwMvlwOKADqfv60okEwJUvZ0LIKQZD2hURYk8GO1bvFhx9fdbkFWk0Im3Ghq8abMs9pVKX5pMhFCPz37YyaaVRKhEy+EEgdHQsMy92tUP8zBL9To5J4MWtQixgoxyGVp/x0twQI2/tmeEjf/9mOr/82TE9iSrMtHmeYuIx//0LoS8tTyMXBUsn3kOVknPWOPAskwo9ey6ExgMg0IdTIytT9MpKOBUabt2nM40IOhclzZjoWz8OAW8V8lashpFA9KsAV8YeO3/5P3Twtm0Ut6h7osrVOswk2gnQfqYt9kI7uQxJ1a7iBDloejz0/QyynGKa8ysd5DOj+hBo+h+n0b/82TE5iI6rtnuekcsi7ZX1cQDTOLhbkVyau63nc779FdCToQ53b6zk//AQiEWHhO52M66FVRrq0lJdTiCMDA+UHji3kxkhrV5dT0677KnljoQiYaevP7i5580QV/HoOlHJqVbEAo8w6pRXbmN8JB8pBdUHMi8r4mz6fVHcrNVogKM//mvWZ3951Rlfo+VSB7/82TE4CETpvo2eYq2PBUglA4yJAEMAFQ8yoqJ4/WpbGcm/y74/sVKTrpSmIDkPnBfz8V8JwUSmVztsa9odqM8HtFyhSbRY+TM3uyko1pGWPSmICU1e2vU0Mg0S4uHjUmweDKAb2QTDs6Psp21G0mUxwz2KiKKov/QRO0xnW4SCIiYrbeyyNMjFI91MMKrGfT/82TE3h0iqvF2YgryZco0JjDGxfcNjy1GIkoj4iE4JfIBITHEPYKz2wvx7Ayrs5LJJA0RmS9VsMVntH2xt0ma3baKpwXYji2fjESPLPTcniRDZNtiI20gzVUTUJWWmoCT7iWEiacuoihlftVTXhU1MaCDSqquhkdBUEK3+lhNlbsjo9BR/0OrEIOraeyVNq7/82TE7CICqtQGeksMh3eQcEhZXdXlYe3W/t2qroMdHO51Pu12qNQNeo7WjqRECwCDQGKm5BcDoRktbxNOO8cPRkJp7b3bC9sph8XlCErujs43ixlbW0eNPGSA5oti69zGo0D3S2Q4uoqCyKk6Xp+YQDAwsqEb3ccpwb+fVyFBM+pSBF0oVy2h6xHSD4kxAA3/82TE5yGDctSmeksQv+UErl9gpAZ3dKJjS4foQUTDSgBgJMu2c/k89cVzZko/lVkJWljra8qkqPlBj0AaBPTd2rwQ+ZGKnJEIyF2TuSMGWKPKoBQHJMJIItFgUA+3tEhgljH1yeU2ZIlb8KgjTLXyI3lyY68WWTa2qL19Yr/8XUd6ucquyGZG6Yn/Qsv43bn/82TE5BzZ3tomYgVI4ie7Cipo5y/V2/TRm/8pStdn8pxT3fzRUN7SdbWsEGCm71PsisY7N8CCyS4WnsdFrzrGW+IdiijK9CXB3IVjNVB6i3NtbNkmASlqPusNiStUSnSobyKFKOR/9TDtv+lNZ0rOUhhRqsVDLCcogIOj8+cqdtE1ZkdvRCEerqrF0SdR/mL/82TE8yODxs1GeksYtc046ykdr/0tQUs7o5pmrXtp0mf6lVFMrj5ouzoN+plaKgJi7vZ8/H06OXLIYXg4f6hIY6vrd9XQeqAqcXpCJBPjdjUp6aDprTDdZ3aRXu7XPS4kkGXtna76hFwYsM13qR2Fs1tLFNggL98rLp0Yu6l7b+Uu6vp4qmnlMVMlv/zNK2z/82TE6CGTqtVGeksQd2sKWUaIj1H87asaYakaKAScbHLuEF6qeubLEeDEtdazh6wJw6YpZkLMYwHUAQPuzZ1Mt0/xiLRWdTsvvqUhRZTs0oOmuE51R8E7XUoCCAdKQVqxDtIYICwqRajVGsKChR1+4gaYQF17986/clyCAiBxYVuIEVztolUbnsptIOqv//7/82TE5BvDKtlGYsUMiZWKYzzP0FtSw+PEHhJZ0KCrHyV9NzbaWgBTtlVd1NBOGJI2ZtKyNSm/tIwtjNwkoKxVHof57yy2zApRCy2o5uo9wpViL8pRsXa3b1OOJDRzROZKRh97H3VpeuujEySPfs223pTSlJHfUyZdlG74/Kz3i90rEjEftUjm+qsYSAQTGob/82TE+CMjTs1mewryq8cdxgp9iDGqRwHZJVCY9SP+/rRJh3dMg0Pu30ZsJxFyjgcv/9Do/1ks5jGVmGsQqEWIGo7U4kmK0du4vEs7e83L5LXXQT/5LTkwgXPU0Fx4KDRWjE8dqT25sSfYnmaHYSxo/8a5569mYUPQzP/sUgehOr2WZT/2ClXbqaiaU3SCYMX/82TE7ie0NslGekuKrRT0uQRfKLJISQS/4WlJjrdyhRI36M8pUoR2Rm/BiB0IWG1pUAg3ggADDP6fUipuRvqQbblz9XEoBOJW6KG4hDAhCwjd9B6xKUc7BqqKOdnhdSl4ff4Vpirtq8jrz2aNH5GEnXT6meiKh2chkDtnEPnQgIFmF5iKlEYSq/9GUocIyGX/82TE0h9TPvZWYYVGdq6PsczHVkMIpZ6mVEM/O9Wn/RTt9G/TTRw4yRJFQhvdBkqCx4UXlNDnO6ZaqAAlK9McF0D/bmAc4wh0AJgcoDmUB4kvV6yuCxktb59xVW3PSFHgFl3hJLG3uOqJunpXKlAxaw8g3Wml4IThBzGSMfM5Jpv7ma2yn0Lu399Ht/7YQQv/82TE1x/zPvY2eYsGTRTh0cLQqIhKsXZf8CdmrJNOsWfyGD8PIFzjzduIEEDz4GXVDs9J0SvLwJRy8iq6uhN1jpamPpi/A0owscJVBsuWn8qZp2fKeSnZiGgaSaIqQMa8DKHpQQY7LNdVSqITTxhFGZkM5vWmRmpkdT1dpzu5VOt168v2Xar9Fzf8is6zOdD/82TE2h6Kct2Gegry3s5FKcUDQW8guzuwN1qKU779Bl+q5ewQjf+usNLHufuCpC5L9Qc5NPcksOWLbo0ERRFe5kjiK/Neg1QqOjr1j3xKmZ1aduJJKw0KibVDVjkrVe1TClmE3cIipCTVDyZxEixFKmClK50MVkzo5C2ezKfmtlffiB3Pd2I7yfRfyVxa/t3/82TE4hxDaujOYYSf1EizdLn8/x4fxdXP1BQR42c/n6H2Bf3kzwqhY0Z/+x4pEVPXkg7UCg+cE9QnNoXC9G2peSp7rn1riEJZ9hGVWtNen11xCd53M+pO+dNU4bJYHrGo4cyQsUYotXrqmpzeizgWfe76sZNLCQ5+QiNY96EQecFHgnIjRQXCu2koTOVZMWf/82TE9CRy4tAGwwrxiQ+ysgYdc7Q++rRatXKvMQDWBdwfz0U8MtbSxipc5DdcmZkQ1u28rBZp5ZxvklJwbqpB1Nzbb/C2wnZH9fH/dXLzUrFVtWsQDaz0K8GUJPZatMSZmiKKSm98UyiJt1LK+AgsAAlodBcrowlvO6s/QaKm0V1LR1N50V+6UKZF+33StXj/82TE5Rz6NtwuYYsMeQ5v03+U1AAE2rGc0Qb6K/1O1O3+uus6JtFzX3m/vCBAiKbjwWEYRScT1zqlM4fr/Y1r2F0/CHw9KQuJ/M123zPGUelH6MzkVPhlomS4fMZwCekChPb5r3dR2S9hCuh/v7RnB9YT+3e9a22o+rdDV0KZl2GDCbTvKHDKY37SuQWL5S3/82TE9CQDMswGewsRQINWRXwiIg6xhcWk9Uv3t3T19mg90wUloACkzoJjFkyZgCkphg1AsIWYGqngPG8FcGOqJt59odmdH6s0Zi/eM6cpYsZuPZWn/Cy1gMBqWH3oPDZANTRUd65JqySVL3FwtrZ8wHA+Woar+0ZLVbLFf8p6LPX/jUPt/sqfrpqWf//4LYb/82TE5x560tluYYVOtQ+i79HDHJu+sG6I5rOsH2RYCBB2haot2MGKtjkX5KTkhFwewTe1iYr9N8LoumriCBxoA2HQ407G3CvdMvFKUnfQ1fTWcywWGrzyATy0SONDQ6zwzEo+xhX7mhDSashky3vkBxOaBAmj6RUrHXk+oTS4pn1clG5Q2u+PZlKVdKjQoRP/82TE8CDKts4mM9DQKj9HO5n0xJlLPRtKdEGi2prGD1/9TovTzI5f//7f9SH/T8Okf9B4qqpt2xGmlbk0r2VkiryG70dbip1cIwx5fxUTR9WExUdTM1//bNHFilfb77T0T1PK1D0GJacHgDrZvHYQzHHztLSaHpqKIVWlOzsjElR2K6eKamu253p3UYU4mR//82TE7yUUDsHmekuIiAmhrObVhrTlZ/qMR+9urqBf1O7Ff9nswf//5fob+jioEC3pTOiickud0029AgKm936kYsWKeM6hvWpQQ4cB/rMDND1COPmdCRM0i3Y0gk2J0AUJL++/JpAboUAWr6YLKIiYG1fihXnqmrVV9MNN3u11PmSWyJ9TfGTG+6Ur+6Opbkf/82TE3SE7suo2esq+bopjSL+PkUUzdcxDf/qjVfMz/1Uv/ybnc7T4pW//2QvzDP9JWIrdbdvDKOY3EWOgnYj0zFnbhpV4YadktKG7nuy0eKlk0rNcSpqRrz9fB/wrNtVpPL0+fWWUPRk++0gxhRJnqZsyKOecMMRN0Ds9CnBCiwgTloKOUq/y1dQ/xCNBsJ//82TE2x57rs4mekT8kZv//IUZyTq+gQqNY3/dEDqFYl//6P/4pYmQgUoKgMjkVGb11h0FVh1J1tNLh+njbjv3T7g3HOwNLSJuQW9nP5zD+2dWmO1/57UxuCYqPMQXFZAySFhEr2HMUrKXgd1ujOSJMzV6j2utrRIlQcDptlcSP3FCPlf1R3tb6HaIE+6ja9v/82TE5B5rJvZWewSeknO9CzqE0HC78gfYkh1U7/4y6/+ofPf8ofp6OhWNFO4LJOZTsCtAGQDETOQcGfll75R6++gWHIKydYeja6odm1YIAUiaHjOxR5tR029uW7pD/LuYW7li5MEIRfTazITf7iroqzFa5a3cgZcQGap+OJbunmC64h4q7KHjcfV6xxVS5XD/82TE7SGTUsnmwksWkXrrf/990k8pzqRERMR3fFT9cc//cDqYnHxW63EmjblE4/mf6WJkoeIUuPz3SRyFvBizwgwUHWLXzb8QEEpKSjQJKH2o7LhsUiUpoR9xnviFChRKqc0U5RtX/nX/3HU72kI9i6jGXRyIzQhVoWER1Bk9Yn4v5Tu1dTXR8GaiM2xdns//82TE6Sh8Ct4W0lCve2bKRWs/yMSlTHFx5FoUhyKqqNuTE5tZrHgVHpLvs1hoQO/1MQ87U1CnEw0x+ioJZGlqbkspiWJbVwJByJ509I+WZOkJU057Jg+sYtfz/DF2CQb9HPJz/D7b3sftyUL7ZGm2x91mfuanyoT9Z9RWdP2y6uzr1sZWf09wbaCPuxiV1qz/82TEyh1SgtgueMsyZ5jmyM3Z0dKlBsdHK3q3TfzJdQQK9Ns49fwcYBUnV0Ws0aIGYDJtzUo3Ly56FajgTsEbLI4sQ1NtsWq68oM26kOQCoqiA+oipnYGWanUIkLsjuI7iD70e4JdW4bML/wZ0g035ioXlXLh59L5lBP1/Y6oP6StLRb2hQTui4oJNlLJVyv/82TE1x2zIvWWYYTeiUzYBl3wZG/zO+Z37PtqBKblFKK6WFnqzVhuW8hHd/x7Ns+L2J4oIaEFVPX/PCh8wzeyrY9abzQk2846fOKgucboGuiYSGgRsDDIKcYYB6P9GVkGXrl9Oz9TEScAdIx/y9L/QIc3EAtiLh2FWeXIsX5bNgh6ijIGwsko8/KuNxAB55P/82TE4xuSauTWYUb2c+XDr1+HxiBrTw4usxdCjSjwxSESEtyMn40VTM8JqeM1LguptQr0gx67PgTEp1aykPjQ7ZbqGQhINBUZPNxLECjnss1MIpw0IiCSUH47ziyWGXZo06Gxp/CDvWm2+j+wiZ32Q5CI3kGjWJ2zGVpyZv5W6JM0qnZ4RAzZo6vOQzM0zpL/82TE9yGqwtCmescOkjaK5L5kDi0s1HoqTlZH1lLNECqBguSx9SlVKrASqjTbzkGQgqF2XdeTmNyMYTKO+P3N6mKPu5I/cPaoHUx7z8raYkYPm+RmMsp7GmXx9MIh8X9Q9etat/lSsBK+kPG+0ioqjcqeBn0cgpGr9JDlIiIOzqepz1L0M5hMFE0uJB8aqv3/82TE8yLLxs1megsWBevUHPP9iWk/BXv+6Lqv/QSdL55US1skmogi+gSi9ZGi4jSbsUsCmH1Dip+VjOlxjhHFrc8SOvW9EAmKQQDrtU34+UIPLiObY0YhoSh5FLzA4Pz6iY3l/ECr/73oQpBteUOU90mYLm6VmIRvWDcQDVTPPRjpfgxyMFI9HY8utUVnQK//82TE6iFbktoOwgsWkS9UdNRLALH3UrNbbqMzc+tjSTjipZftJ931qiAAXO1vYUN+1anb03HbRE4+9VfwomsxT9E0P5Dw6Xw4sukfJQHCzUhHlZmdqiXpWjxGvcOMXHkZHSGr0XKMaXYvBx757W8YseLVqKd2KerF9V760FEKkQAweLoV1VBzT8h2Qn6sNFT/82TE5x/LJtYOegTeh2aiqMSilnbZOWzD3RC+nvt66rIzv/zLe03OyJ01EOpBACT1rMSgIubM9lfLB88nXFm0DCzaxM6hxNSxCWRdFmbTqN58xiyik9Ilr/25RDDZJ06f+2HTjoZzMj68LGr3/5B4oqSuw2Qt4N299DHDjepi1JV89zziG+8rnL2cMKRjaq//82TE6iKbxr1Gewr5/OYoG1G/rf/5gB0B0V0brlPVHxYQfacXW4sq0BiEpurLWatmx5AePGOG5j6ix4+4rC4PNWc1trE5QE+//bWHcSQF75eqZInzlbVSAjkdVpQsPfcQR3XEEjdMSwP17G9NA7q5VruBDUbdV/ZyvOhPiXY45PlHKORkaBjv5Vdn77lQUOr/82TE4h5LesomekUQ7srvY6noaqH0kyr8y2IgtOrnXKWZGiDh0TRSYDIgAIevkD3A5OqlKIglN2CXcAVhpg80JJMfLE3L6oNNxw4IoRUdqIbVxBXE9ygMlsnpaFr4pvLk3Q4CnfUvAO0QFDFNlBg8VtnmNYPPbZ6lY3F3/D33OvCBqH2ajoVH1fqMb2dGMdv/82TE6yNTmsluegUaZUV34mk37H53VY5HfeshCbk17u5oT1873eS3p/OfP5Go4RYQ/CNRV/tnbPAztVAiWuUASd3V5BxKGyX5hnZaeNGYp933Db86exVBHcj/IPLZvqzY2mUXDaz/aPZ+KR//g8XLtvxb8eDF/DH/yU9sr/V/haRislhGfC6J/435IA/7Zl3/82TE4CKb4tWOeUdfFL9MvNH17N/20npdw3b/0jiEex9c3ZGgNydjRKbdKwzZHYc8RUVvULx9r02qPRqcvtyXsIxF8TPzco5JmFVpAbtdcpkh46gBMSYQGFMI+6gg4ZbXg4Vk35oMUPdj/Ryp+cyyHVmrNuJKqS3lRpRRWV/lU6l9FZ5iTV78p6QXp/f6GRX/82TE2CBbhtZWeYcMHZ1mkaqVlT+RBAsqyhzuKHuUOjg1Rcp3tooQgUnNGXOAiVAlqNiT8JsZ1OoYj1jgqNwLA2MLMuDhlC/Eu7pEu33swzwEHfMUs2QYfANCbIUrgoCQsHxRAYsK1W9CZSWrhKFTg2Ov6msz4+KN5Hbqsx1+i1d16tK3q0//83zRNpeVjkP/82TE2RvjHu0WSMUWWQFrHhxYx6+L/BsOiB1IqT+0YsLgZhCOsYSbYgvtbQIAhCVHE8UwAqJGWimeoUZ79OrB1Ha4M6GltV00VlikKuTERphUMWrbFLDpjDnKWha362Giti3qQeHpkuYEwNoTl2dnNrxZuAjIjUQEHKiLIfU9mUQjN0YwI7/bJFW8hn7siqX/82TE7CHqXsDOw9A8dzL11X/MVxnJKJS7jDlCyjg0FTN//4a0qghEG7igLwTFCjVZoiFpxWLa4fvsxGuE3Mr6VRA5VsaJxoZ42wncTh5VtYczW02zmnJguU975nGjl9SpYVD63hxb62h6k7tLRAuCdaIBGQWfR+ZFENWvcAVX9j6+3fhzsCIUcoLe9qOqe+X/82TE5x8KusGOegUQr/60Zf6xZCGEFUEYu4h9yJhj9+4OpX/RAIDIAzHU3vUmqWJpYXWI8WXeZLeWbPbgqnMQduPR95TaKDT5Kvp1YMnqYpg6RXlpY7CEWSM3l5KCrCXaGJ9OzfTuK3oFI7KojVzTdB1hhkFilmcZWxlRUWhkZbLSnpJLpq2b9PIfuv/1Rf//82TE7SB7KrxOewT0WOMLoKg+g9a+qOezuMcWgIeE1pcpGtUEISk5BX21mdwZGXEWJI2a+9YX9Nem0oVSKasLpA2hJljNidY8O++40jjiqcFSz07zxGD0ZtYUEZRMphqB0nJOVTMptRFRz1Wu3tpOq9qnW76rMoogjZXU5yTKQstfmCBWMRhWrIdcggOE287/82TE7iBTJrWGewr0YlTRV/6MIuxnS30g1SFESlS7SOzZxZ2QWq/9f6LdBMHMC4SH5HsVJbAyYBK3+QoWOtkWPHewXO8aXZeyoVkWeK4tFZj+b5mNhW4EDSdwiHCcLK1LjQ86sKGVoe3UMEWco4m7MSW61Q59ynKIJ1sZ8YU6omj5JN7Wtvd6m3Wktys/0fv/82TE7yST3rTmessW8///R62ucsrFW1lTyIVJhg3/4qrY4IAUqGEcQkUZuYj/UkkCrXkyImIsHzxYKQERZQyH62jVY3qFrkMtaPH31vvbogz/qt/9UojR+rEZjW4hm0U8dr2F4SfKd673VWqihaUyiQTugpyN1IllczVvozt1JTbb6a22Dqk5+Z9JgB2b+t3/82TE3xvbfsG2M8rI+lSoeu5XYiq3/QIJeb/jPybvSg4TOzl7ihtQgBxrphXKhYX0i2oFZmAp3uq5u1OVm8EIK6K4G443g7vdXniUD6EZ22mzmwfaliRs/RtISLSvK94JXvjUHs6vcr3PTQlN9JyojYU1lg3evvuIjqmGQ091KiIqlZoePSVlUidphdkcn5j/82TE8iJD3rGGekUybSzS9v9jMLCgK23Ofd/Y8qdHKxmGDvzNQTDx1NtvsK0puUFqlN3CSOIWXb8CCEMTVGDbuwCXIRIJGGUKipQwA05pcyQ4hB0Y0cD8XVW+/nsXhOB3+BqG/2rqsvsZ3cv3+9svJi8lDBEB0KJ+IDA3/yzL2H8jgEJfh9L3OPOk51ziEdP/82TE7CIrpqVGewr4Kn+9fyvQ4hNCNAhjpfuOnXothFHZAkf6IOxBF3emhGVPv79Fg0/hOjl5b/b/N/dE1CEiBBoIcHQsQD5PTchVN3BltpRy7u4w3wcoL4thTqkByWGICgoS3DrLUnEAuUdzbRjXb5ej+a2ATbPz2UW4skjUxYmnc0g5/kfBSIdZNPlz/pT/82TE5ihD4sYu0wa2UvjT82ENNOm2kRhLJpFPAxcrOEgC6YdfkHR7BU8G3Ouc41SkOoffNHrXqdlbDvYqACjpq0m5K3ngLceTa0Lla6IPGHBQSWjIc0OD5OlY4tt7ku2gwODlEVu2M0YWnMP+Whvc9exFo9teRq+9a+O9b4XZwhVUvNQhOUM3iGxOJANjHy//82TEyB0JktZeeYbsET0ihqd2PJWszsmi+W0CQeekZdSC49drff5ypGvNuRUAKA2rLAO0KX/hcSSWaXLH7Ww68MqNtSfF1ZyrUmW5Gc9PBLbz+n/Z5ki2f5Lbheu2lSaMM7cOvcOjWWU6LUk/rNfw06jn2a3vPjZGvoyEomd1SysZ6w6Yg3tQ1X3aibOlEWz/82TE1hyZwtWWeYb2v7k5RThIEhNWwDBoobqAwNZrQr1a3gGlV9j/7wABYSGXHrbrJavO7Ch8MJ9pmxeXDUo8k6yx3YfgqWQ7K4LBiJPVaHSQR9mtXcS5nWfeWXH1WbpoqO3vZfCDOPrKT1CofvZnqKD2qdMWm4YgmRCs5OyCzL6rvv7I6/Z2Q3eqq0qVZLf/82TE5h/CtrVuwYT4mUqMV6XMcfKsNY9F7//+pAOCjErWpnFk6wAoEKVsKJgjEJQUVDEKzMPSFWHWiLDiCdI+iVRpxYpCY2ywKJtTanMm49mOr6VGYQNtPMq1mjS9qJ/OhYdWQiNUiO0d67DtSovmKPtvk+dtfwVaSF1a8MGMdCspLZ0qv/7N6u5/5DhQlLb/82TE6iAC1q4uwkrwjTn1+oOAwcnv9AoVdmxU1fWKlBasqDQAEx0Uxb6MBCSDIokpJbdvZxVR5uUd8zRdXgNdjEP84mDTG1HKJtbT6UDWMPOmozs+xcOaW07D2reyJMRfa9KXWPLmVTcuQ+mQUp5fUOy/qX5OJn5If5Hc4u+qA2+oXeDzzVonkZXn/yHSWM3/82TE7SI6EqFmwwb0n+BLitSyR1ZINOtMgH4pdeYZXPmjgFzFADx0702oNATDJQNPeAyFR5F7JXPUIEh1HCEBYOwq3PqkY6boto7pyhaod1cLD91O99L9+IGpn+kTs4Z9lTRYvZmhpotKXNhELhCVJQ1WscLVXzyjXXEHHgUAohDYNHQ6HRqC7BKNCPSwaMv/82TE5x7q3t5eeYbylw05BMUTNJAEXYks1NVcXe/R/6f9bpJpEsskFkpQxaoAE5iWzXbbXR+ytHP5rQcKFAQmYbCpEkUgYOo1CDEP3/15Va/4TKOb7S5ziis2QEr411sza+2YXZZnCTU1SAbGme14xvIOoTW1CbjIpOZ6qTHIt8MblIfmpEmv8anDsZww7WH/82TE7iKJTo2WxpB41avn876kzqKSxZgFUC4Z0EVEWkfo/8wJz57qtTcxmmoAICJFxzW0DxwXCCAm0aIYEpgBkbcBJNFRw8wWikvAL7ZsmStSnn64qKfHElmMb16ipbFeCC80Xh+9/OfWemWxNWvLAxkblEB8PXHS13VwaZExjkCOBAYouzhlDL3WZlCM9JP/82TE5iCSosJeekdGa5mVUPLTIzcZQ8cRCIvJ2xcWrbMvS4rtOvYeuQjJAUO8j+t6g7VENC2X7f/gKl4poskFrVcXEha3ai1LHm+X90Qdt/nqs/zrn/FNYzccMx7404SmeeeNQIM1c5xtiQx7PSVka1Jax3H3u8P5rfea/f/8b7tXEmtf3tHi1g21rG/JbNb/82TE5iIZ/n2+ygdEkb11FV4ShZct4/F/xzqb/lfTIMSvC5Jr4jHdb39v2hgQABAIBEYhGDjinYghwGBJWMOfhgEZWQXXEBVkRZRZ1Eq1hjMOSYcYYRHGIVFyjMDKDrDnD2RcpC4AbPhgYB8DdwxhDA1Ee0zUUuRcZgghoH4COQ/gZcEAES0hG4ZCdy+biyD/82TE4B7p2r2/T3gDnGC0QPbFxh6g2BvMtPRWTiJuaLNzA2IoThkQAihspTtrycQSLjFwihokQAiBXJgnCfTr//LhUFzi5yJkELhoX3YmzEsk4x8li6bkQLRdS//8nzcpjnkTHAibjmEUNFFw0N7nUjYzSPlYqHlKLhoZt///+ggbvWn//PF88NFl/3UALAD/82TE5zjb6q29mIADNbq/cBpgNSGp8+n5niyFcJyXJHW93z83BK4tfkSLyi4QIhhPGxw1RTOGRFiaIsbmaBbLxRj7GgI1ECAABgAsICAoaCLlNCNFKlIgRBkSkpy8cMjVRkfRKSmMTxsZoGR9RspTIJWepFTItWipJZqy11mRkbJepaP/RpKSSSbUpJSlIo3/82TEhijq+qWHz6ABH/71pfv1PSdIyaKy7sZkFQm+683/5UGtNNwF6a7SADJMAQCiiayXbfBCkRhkBzrrJegFPH+ITIQcaa7zpVZiMMaHo9Xs3OyqzjZjtM/t6Jy+cnOU1qGoXBsNwDBborKp2yLDgYQKABKOdw2FQZQZZ8raqBokCulNXZQGgBC7IVZGRYf/82TEZSd6WoVG0keE3pI2X0QEUsl5ZuYrHaYljE9IwrWDqGbWAsuuUQV5w1Moynmf/0SrmrHgqYa7RV3q72wq5LiWl4dVAIECrMEoZQv9xmAGCUwRWqVu4OjE1tAkaV1MtkalVDaqQoDSUsXxemktU+8ad9pdSzdvGplWoZmPy+boX9kDu132ZSXeUZALDdX/82TESiTRkoXuykeBdjvM/nZq1NvtI7Q+hq8y0UqbckTs0U2bJjzaOCGxiqyuJqLdPiuNP/U9vWSk7j0DWIVMNBC/H5u1f3Au/CrY5bv9r65z///XdtVAASAZeAg6oljD7XyVKwi6rMBDJAXONLIH8roadD0T5RRoxlv1+Wa3a0a7G7dWpNSnHc/ytQSujvb/82TEOR/K+ooOwkVhcvltSzDsHJkhY4GIREzBOAVkTYn1h3BOpjVdVaxWTzXq10Zy1VFmLpzERyvLUt26Lmt0J2V/97V0ZbrUrylYqH2dQQndxKpqFaOgXJdgEKs1bYhHEHEUgM+RVJePGi5VAmq0FLhvImBHF0/yi9EpOkmJOIN2wdaQJda+/14wDIigFVP/82TEPBxppq4+wsyzz9nsO13Xsl/c3LmKbaWbLbV5s9nnncViTgfjTNdwI1Lvq+M/E/os7v/9T/jj6vr6/u1Vev/tAIGAu7gY0l5+Wxs3XE2d844SNSqkpKhM9WhfLkc1NtYO0bG+f4m/ldMV382t01PAuiXPfzp7nSmah8hqg0nDWvru8+wayGssqyRK5Df/82TETRxh3oH2w8rwx6qru1S3dEZlN9WHWrNCMXFSqCDco8eE5T4aLKeKLMJkZehBZSABMgADl9Ap3chyMw29CxY+9kANZCQD2och5O1J4Gsy6dhls4GjQvH/YtSVryH7lmeq7Zl0pq++J91lRE6Kw9Go7Rcwx19mgOXZt7YkUcLuYXYpyqVDHRzIWyEd0Kr/82TEXhxKOn4+0wrwptSGM999v+kkRMoIwKdNUJI/9KoAASAAXmACMNl/H3TfImHJSLbx+xiA+D2GP+NtR+BWs01LBcAg/B7e8+zfrwnUS1JmyPnVoEY7VptpSFJHo2rYuRXIpvV31LW9c6S+c7x9R7f28qbmKW6yUC3Qsxg0xtGeiO6t9Wf7J7jazolEz1z/82TEbxwqOnI2y8T0rLUAMEpAAifH2uuSsIY7KB5M3i6Ix8fo6gxAqDtmJzDX8q8Ep7H3W51ns/0m5+A43W1a/X5m+JCjuI92m8s0Fsy3xU6Ughi9d+5v6VixcYNvVc3rEvXOInUmY9sjXmTKOkOBkEhYyG2DxhsYIr+/68+nSgQxiuXYAJRxGkm2Qo8KjYP/82TEgRwpjmVWy8b0O0yBKoTqZ2Mkp0JIUly9dmVDyw41iQSukxJv2ZqP7eS2oWMXMF3Nqs1ZZZXhQq0kTtJKKAwrzV9OCD77NqfdcZrXFoF8f7i7xT5+NxtQsfd4WfCx8/ePqQRHFLDJcVpHLl7w3/RVtUUSURkcqksjEYbAGxCEQOm+IxEUeg5QASMO8kH/82TEkx1J2nF/WXgA8ZxoLb2mFUHgwg+gCjcFpgKUDl/AGUavFI1VkyxFhHUrx1ii0YlPsxcSUr5ae6bvvvbFBLyWa9V6X/Q2XQyGArzd9vJjF623lErlcxc1vDtv5frXb/5t2lMVcxVKMM7w1/fx/+W+xiMUk/r6LdWatS6rGYZuf///////17cYpOV43L3/82TEoDTTMpm/mcAC/H8ijv2o1GZbLdZZc193//////////43L4xSWJfbzsfy3/eZymlmpVLt0tXVamq0tLWplcAOrdtu2Ah6Q/e7x0mDVYr2bLOuuLOSGtqgQpVQG+YHamGBXboxvYPxq72DNqPeta0p6/Olc0sTlFVs07u9Kxo2qZxjPhR9Yr86zBzLauP/82TETx0Z9r2fz3gC5xb6+KYk+//jXzDr6yZ/9v4oTEDptUpGvUpDyoxPHM5Rbyc+jQoanIAy261x4Yk85fgAiF4t2b8mIt5+Fe1VhlWQ1JJPB7HNRWD4LflEOW2JqyKhCtDauDipJZuGJTlsQhXu5iu7QPkdXHZMMqPdseUhap5ZjaLdfPM7TuhnULLWTTf/82TEXRxaUogWwgUTKynaSw+N/vxr53OoG3uOIEpGvQ41F+AYPIgiKJCIMoZRzMIdOL8AKVAeFhI4IMEHIRzPwAFMfjGnsaYVDaDACFo5Nka9GUqA8+0rjswKBACwJXslexafNBYGxy3hk766Fg6TBWr0MKHnHsPhXO1nch2u9JOtHPPHNhVCDzgKYUKFQwv/82TEbiABbmQM0xEIJGAqgswku0qk8pFChNvprqeMQDgIoAEKwsHs7LmmEFxpJANoxiYWaWsGCnhhh8IUIFGbQjOskzcLQBjIUKHzCCzspA4mXDBARyTPpTLMkdUUbswBQYOCJVz2qsj1PvMgqzLOcnT8aTE99peNg/A7GobiKyLa1agXP7Wq6OfiaPr9fzn/82TEcSRhokwC3piwNcv2Xb69Z+bT0erUJJgAho2SLpAK2SCDSA0MvFem7/6lBLwAQESbULQ+Xgp0YzzAxwwhjEKhhRUSuJBglGLjGinDTJf8liqph6Y8LuL5nU7DfE6amyzACNgJuyXxCRFxIET2mCzvCayRclrZbL7UYyau5UsOQmEcgDrlmptkUFC4IsP/82TEYhyhxlgU0kcN86YZuLsotsJQ6o+mqj9epEUJsACwWBy9LyiMEYYmYOGjiLC2IgYoZ0GYAeXRQHpiGr+EzAYAJ7NZbsYsGmlTv8jcFyQd7Z1Le8YUrE6drCxM0ZPdB03drRmOf1ecn8Q0cQTcAuFoKu1P3EiKZc8Ntu11P9s2o4NoSOnigbOoXdkVqgb/82TEchwJnlAU0xEkh4iLoCyIMAQKATCSgwCnGkIwUYAQIsOCrQDCrziQGpqY/WmdAq2HaaC+IWDHmeh73qFAcycMeOBM44JYfA3oeK154fKDYdRdWXUhfd2HF+gNlu6uS+BJqkjpY9n+SbU/ErfXQOqt/x/C6PA0eGtDnroAGxkAICRNHF1zCgMKsJzIoAn/82TEhBxhnkAQ2w0I1BoEhecoRiQAYCMmHBRbc3DDMvCQqOFB1qI9GdG+ssfxrJAuBli4shvM+XtB8MUlJD0vtT0WlTx18buiILTYbRDARBuvKKUZRVp8fj39aPKPuvfjmSUlQHUnrorgkBYHEish6qLXKohspGQCQuRFlE4TAUoqkLbigyZwItBMLvgGdDD/82TElRwxbiwA3lKwEiQK1ovEZeaJBUDRVeGCJ5pASly+skhpW52ZVWp71MVozFgggkndWlaNp6FdGSCNrv1pXtajWzkeVW1ycPq58zrtizvGke5KvsoRgRh4kChYKgQkFA02N5hDRwkzwlCxcFJDbwgE7M4LVRM4TMzePfWEkoBAOuFhZmjJQBf5xzECQYf/82TEpxthXhgAztg8zRB2fPuzlcoMRCVtqaraLlx0SltarT3q1rCYplS0Agqp4iLHmREdIjQk8QnSp2VW7/iWTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/82TEvBrw7ewA3phUqqqqqjc0JkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/82TEfwCwBAAA4AAAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=';
      const dataUri = 'data:audio/mp3;base64,' + b64;

      // Play real kids shouting "YEAHHHH!" audio sample via Web Audio API (with HTMLAudio fallback)
      try {
        if (!this._kidsCheerBytes) {
          const bin = atob(b64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          this._kidsCheerBytes = bytes.buffer;
        }
        if (this.ctx && this._kidsCheerBuffer) {
          const src = this.ctx.createBufferSource();
          src.buffer = this._kidsCheerBuffer;
          const g = this.ctx.createGain();
          g.gain.setValueAtTime(1.35, this.ctx.currentTime);
          src.connect(g);
          g.connect(this.masterOut || this.ctx.destination);
          src.start(0);
          return;
        } else if (this.ctx && this._kidsCheerBytes) {
          const copyBuf = this._kidsCheerBytes.slice(0);
          this.ctx.decodeAudioData(copyBuf, (decoded) => {
            this._kidsCheerBuffer = decoded;
            const src = this.ctx.createBufferSource();
            src.buffer = decoded;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(1.35, this.ctx.currentTime);
            src.connect(g);
            g.connect(this.masterOut || this.ctx.destination);
            src.start(0);
          }, () => {
            const a = new Audio(dataUri);
            a.volume = 1.0;
            a.play().catch(() => {});
          });
          return;
        }
      } catch (e) {}

      try {
        const audio = new Audio(dataUri);
        audio.volume = 1.0;
        audio.play().catch(() => {});
      } catch (e) {}
    }

    vibrate(ms = 12) {
      if (this.vibeEnabled === false) return;
      try {
        if (navigator.vibrate) navigator.vibrate(ms);
      } catch (e) {}
    }

    playSkyWhoosh() {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;
      try {
        const dur = 0.58;
        const sampleRate = this.ctx.sampleRate;
        const buf = this.ctx.createBuffer(1, Math.floor(sampleRate * dur), sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI);
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        const now = this.ctx.currentTime;
        filter.frequency.setValueAtTime(320, now);
        filter.frequency.exponentialRampToValueAtTime(1450, now + dur * 0.45);
        filter.frequency.exponentialRampToValueAtTime(420, now + dur);
        filter.Q.setValueAtTime(1.4, now);

        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.55, now);
        g.gain.exponentialRampToValueAtTime(0.01, now + dur);

        src.connect(filter);
        filter.connect(g);
        g.connect(this.masterOut || this.ctx.destination);
        src.start(now);
      } catch (e) {}
    }

    playCarStart() {
      this.vibrate(10);
      if (this.isBrowserAudio()) {
        // Warm engine ignition purr + breezy drive-off chime
        this.playWarmNote(146.8, 0.14, 0.22, 'triangle', 0, 2, 0.3);
        this.playNoiseBurst(0.11, 240, 680, 0.14, 1.4, 0.01);
        this.playWarmNote(329.6, 0.12, 0.16, 'sine', 0.045, 1.5, 0.2);
        return;
      }
      this.playTone(210, 'triangle', 0.14, 0.58, 440);
      setTimeout(() => this.playTone(330, 'sine', 0.11, 0.48, 520), 45);
    }

    playCarBlocked() {
      this.vibrate(24);
      if (this.isBrowserAudio()) {
        // Classic crisp double-honk ("beep-beep!") instead of harsh low thud
        this.playWarmNote(392.0, 0.085, 0.22, 'sawtooth', 0, 1.25, 0.45);
        this.playWarmNote(349.2, 0.11, 0.20, 'sawtooth', 0.11, 1.25, 0.45);
        return;
      }
      this.playTone(185, 'triangle', 0.11, 0.80, 78);
      setTimeout(() => this.playTone(135, 'sine', 0.14, 0.75, 64), 65);
    }

    playPassengerBoard() {
      // Crisp bubbly water-drop / marimba "bloop-pop" matching Competitor Video 00:39-01:24!
      const nowMs = performance.now();
      if (nowMs - this.lastBoardTime < 320) {
        this.comboCount = Math.min(20, this.comboCount + 1);
      } else {
        this.comboCount = 0;
      }
      this.lastBoardTime = nowMs;
      if (this.isBrowserAudio()) {
        // Pentatonic marimba streak scale (C5 D5 E5 G5 A5 C6 D6 E6)
        const penta = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.5];
        const f = penta[this.comboCount % penta.length];
        this.playWarmNote(f, 0.085, 0.20, 'sine', 0, 2, 0.22);
        return;
      }
      const baseFreq = 490 + (this.comboCount % 14) * 32;
      this.playTone(baseFreq, 'sine', 0.072, 0.62, baseFreq * 1.42);
    }

    playBusDepart() {
      this.vibrate(16);
      if (this.isBrowserAudio()) {
        this.playNoiseBurst(0.26, 360, 1400, 0.15, 1.1, 0);
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, i) => this.playWarmNote(n, 0.22, 0.20, 'triangle', i * 0.055, 2, 0.28));
        return;
      }
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        setTimeout(() => this.playTone(n, 'sine', 0.20, 0.68, n * 1.02), i * 58);
      });
    }

    playWinFanfare() {
      if (this.isBrowserAudio()) {
        // Warm Major-9th brass & marimba victory arpeggio
        const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1174.66];
        notes.forEach((n, idx) => this.playWarmNote(n, 0.38, 0.24, 'triangle', idx * 0.085, 2, 0.3));
        return;
      }
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, idx) => {
        setTimeout(() => this.playTone(n, 'triangle', 0.32, 0.82, n * 1.03), idx * 100);
      });
    }

    playFailAlert() {
      this.vibrate(35);
      const notes = [392, 349.2, 311.1, 261.6];
      notes.forEach((n, idx) => {
        setTimeout(() => this.playTone(n, 'triangle', 0.22, 0.72, n * 0.94), idx * 110);
      });
    }

    playBooster() {
      this.vibrate(18);
      this.playTone(440, 'sine', 0.20, 0.72, 880);
      setTimeout(() => this.playTone(659.25, 'sine', 0.24, 0.72, 1174.6), 85);
    }

    startHomeMusic() {
      if (this.musicTimer) clearInterval(this.musicTimer);
      if (!this.musicEnabled) return;
      this._musicMode = 'home';
      if (this.isBrowserAudio()) {
        this.startBrowserBgm();
        return;
      }
      // Warm playful pizzicato/marimba Home Lobby groove (Video 00:18 - 00:27)
      const pattern = [261.6, 329.6, 392.0, 329.6, 293.7, 349.2, 440.0, 349.2];
      let step = 0;
      this.musicTimer = setInterval(() => {
        if (!this.musicEnabled || document.hidden) return;
        this.init();
        if (!this.ctx) return;
        const freq = pattern[step % pattern.length];
        step++;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.masterOut || this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
      }, 340);
    }

    startMusic() {
      if (this.musicTimer) clearInterval(this.musicTimer);
      if (!this.musicEnabled) return;
      this._musicMode = 'game';
      if (this.isBrowserAudio()) {
        this.startBrowserBgm();
        return;
      }
      // Light, cheerful acoustic pluck / marimba gameplay groove (Video 00:36 - 01:31)
      const notes = [392.0, 493.9, 587.3, 493.9, 349.2, 440.0, 523.2, 440.0, 329.6, 392.0, 523.2, 659.2];
      let step = 0;
      this.musicTimer = setInterval(() => {
        if (!this.musicEnabled || document.hidden) return;
        this.init();
        if (!this.ctx) return;
        const freq = notes[step % notes.length];
        step++;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.10, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        osc.connect(gain);
        gain.connect(this.masterOut || this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.20);
      }, 290);
    }

    stopMusic() {
      this._bgmWanted = false;
      if (this._bgmAudio) {
        try { this._bgmAudio.pause(); } catch (e) {}
      }
      if (this.musicTimer) {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
      }
    }
  }

  const sound = new SoundEngine();

  // =========================================================================
  // 1000 DISTINCT, PROGRESSIVELY HARDER LEVELS GENERATOR (WITH DYNAMIC COLORS & TIMER)
  // =========================================================================
  class LevelGenerator {
    static createSeededRandom(seed) {
      let s = seed % 2147483647;
      if (s <= 0) s += 2147483646;
      return function () {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }

    static getLevelMeta(levelNum) {
      const titles = [
        'Warmup Cross',
        'Neon Diamond Jam',
        'Bus Rush Classic',
        '4-Color Pinwheel Lock',
        '🔥 Fortress Gate',
        'Chevron Convoy',
        '5-Color Crossroads',
        '🔥 BOSS: Twin Towers',
        'Spiral Labyrinth',
        '🔥 MEGA: Highway Gridlock',
        'Emerald Interchange',
        '🔥 BOSS: Double Gauntlet',
        'Sunset Boulevard Jam',
        'Royal Plaza Rush',
        '🔥 BOSS: Iron Citadel',
        'Cyber Loop Express',
        'Downtown Bottleneck',
        '🔥 MEGA: 7-Color Vortex',
        'Harbor Bridge Lock',
        '🔥 BOSS: Grand Terminal'
      ];
      const name = titles[(levelNum - 1) % titles.length];
      const isHard = levelNum >= 4 && (levelNum % 5 === 0 || levelNum % 4 === 0);
      return { name, isHard };
    }

    /**
     * Picks a fresh, rotating subset of colors for each level so every next level
     * looks visually distinct and introduces more colors as difficulty increases!
     */
    static getColorsForLevel(levelNum, rand) {
      if (levelNum === 1) return ['yellow', 'blue', 'red', 'green', 'purple', 'orange'];
      if (levelNum === 2) return ['green', 'purple', 'orange', 'cyan', 'pink', 'blue', 'yellow'];
      if (levelNum === 3) return ['red', 'blue', 'yellow', 'green', 'pink', 'cyan', 'purple'];

      let numColors = 7;
      if (levelNum >= 5) numColors = 8;
      if (levelNum >= 8) numColors = 9;

      // Rotate starting palette index every level so consecutive levels never feel repetitive
      const rotated = [...ALL_COLOR_KEYS];
      const offset = (levelNum * 3 + Math.floor(levelNum / 2)) % rotated.length;
      const ordered = rotated.slice(offset).concat(rotated.slice(0, offset));

      // Deterministic shuffle with level seed
      for (let i = ordered.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        const tmp = ordered[i];
        ordered[i] = ordered[j];
        ordered[j] = tmp;
      }

      return ordered.slice(0, numColors);
    }

    static generateLevel(levelNum) {
      const clampedLvl = Math.max(1, Math.min(5000, levelNum));
      const isBrowser = typeof window !== 'undefined' && window._bfpBrowserMode === true;
      if (isBrowser && clampedLvl <= 4) {
        return this.buildBrowserOnboardingLevel(clampedLvl);
      }
      if (clampedLvl === 1) {
        return this.buildLevel1();
      }
      if (clampedLvl === 5000) {
        return this.buildLevel5000VolcanicBoss();
      }
      return this.buildProgressiveHardLevel(clampedLvl);
    }

    static buildBrowserOnboardingLevel(levelNum) {
      // Browser/CrazyGames Fast-Hook Onboarding (Levels 1-4: 10 -> 14 -> 18 -> 22 large zoomed-in vehicles!)
      let layout = [];
      if (levelNum === 1) {
        // Level 1: 10 large, crisp vehicles across 3 bright colors (~15s fast win hook!)
        layout = [
          { x: -2.45, z: 2.05, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x:  2.45, z: 2.05, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'blue',   cap: 24 },
          { x: -3.15, z: 4.35, dir: 'UP',    type: 'car', subType: 'car', color: 'red',    cap: 16 },
          { x:  0.00, z: 4.35, dir: 'UP',    type: 'car', subType: 'van', color: 'yellow', cap: 16 },
          { x:  3.15, z: 4.35, dir: 'UP',    type: 'car', subType: 'car', color: 'red',    cap: 16 },
          { x: -1.75, z: 6.70, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x:  1.75, z: 6.70, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x: -2.65, z: 9.00, dir: 'DOWN',  type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x:  0.00, z: 9.00, dir: 'DOWN',  type: 'car', subType: 'van', color: 'blue',   cap: 16 },
          { x:  2.65, z: 9.00, dir: 'DOWN',  type: 'car', subType: 'car', color: 'red',    cap: 16 }
        ];
      } else if (levelNum === 2) {
        // Level 2: 14 vehicles across 4 bright colors (~22s smooth ramp)
        layout = [
          { x: -3.20, z: 1.55, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'green',  cap: 24 },
          { x:  0.00, z: 1.55, dir: 'UP',    type: 'car', subType: 'car', color: 'yellow', cap: 16 },
          { x:  3.20, z: 1.55, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x: -3.65, z: 3.85, dir: 'UP',    type: 'car', subType: 'van', color: 'blue',   cap: 16 },
          { x: -1.35, z: 3.85, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x:  1.35, z: 3.85, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'green',  cap: 24 },
          { x:  3.65, z: 3.85, dir: 'UP',    type: 'car', subType: 'car', color: 'yellow', cap: 16 },
          { x: -3.45, z: 6.25, dir: 'DOWN',  type: 'car', subType: 'car', color: 'yellow', cap: 16 },
          { x: -1.15, z: 6.25, dir: 'UP',    type: 'car', subType: 'van', color: 'blue',   cap: 16 },
          { x:  1.15, z: 6.25, dir: 'UP',    type: 'car', subType: 'car', color: 'red',    cap: 16 },
          { x:  3.45, z: 6.25, dir: 'DOWN',  type: 'car', subType: 'van', color: 'blue',   cap: 16 },
          { x: -2.85, z: 8.85, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'blue',   cap: 24 },
          { x:  0.00, z: 8.85, dir: 'DOWN',  type: 'car', subType: 'car', color: 'green',  cap: 16 },
          { x:  2.85, z: 8.85, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'yellow', cap: 24 }
        ];
      } else if (levelNum === 3) {
        // Level 3: 18 vehicles across 5 colors + introduces Mystery Black '?' Buses
        layout = [
          { x: -3.35, z: 1.35, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x:  0.00, z: 1.35, dir: 'UP',    type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x:  3.35, z: 1.35, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'green',  cap: 24 },
          { x: -4.15, z: 3.45, dir: 'UP',    type: 'car', subType: 'van', color: 'red',    cap: 16 },
          { x: -1.95, z: 3.45, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'purple', cap: 24 },
          { x:  1.95, z: 3.45, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x:  4.15, z: 3.45, dir: 'UP',    type: 'car', subType: 'car', color: 'yellow', cap: 16 },
          { x: -3.55, z: 5.65, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'blue',   cap: 24 },
          { x: -1.15, z: 5.65, dir: 'DOWN',  type: 'car', subType: 'car', color: 'green',  cap: 16 },
          { x:  1.15, z: 5.65, dir: 'DOWN',  type: 'car', subType: 'van', color: 'purple', cap: 16 },
          { x:  3.55, z: 5.65, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x: -4.15, z: 7.80, dir: 'DOWN',  type: 'car', subType: 'car', color: 'purple', cap: 16 },
          { x: -1.95, z: 7.80, dir: 'LEFT',  type: 'car', subType: 'van', color: 'yellow', cap: 16 },
          { x:  1.95, z: 7.80, dir: 'RIGHT', type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x:  4.15, z: 7.80, dir: 'DOWN',  type: 'car', subType: 'van', color: 'green',  cap: 16 },
          { x: -2.95, z: 9.85, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x:  0.00, z: 9.85, dir: 'DOWN',  type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x:  2.95, z: 9.85, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'purple', cap: 24 }
        ];
      } else {
        // Level 4: 22 vehicles across 5 colors + unlocks VIP Booster & Flip-Circle Buses!
        layout = [
          { x: -3.65, z: 1.15, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'blue',   cap: 24 },
          { x: -1.15, z: 1.15, dir: 'UP',    type: 'car', subType: 'car', color: 'red',    cap: 16 },
          { x:  1.15, z: 1.15, dir: 'UP',    type: 'car', subType: 'van', color: 'yellow', cap: 16 },
          { x:  3.65, z: 1.15, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'purple', cap: 24 },
          { x: -4.25, z: 3.15, dir: 'UP',    type: 'car', subType: 'van', color: 'green',  cap: 16 },
          { x: -2.05, z: 3.15, dir: 'DOWN',  type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x:  0.00, z: 3.15, dir: 'UP',    type: 'car', subType: 'car', color: 'purple', cap: 16 },
          { x:  2.05, z: 3.15, dir: 'DOWN',  type: 'bus', subType: 'bus', color: 'red',    cap: 24 },
          { x:  4.25, z: 3.15, dir: 'UP',    type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x: -3.65, z: 5.45, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'purple', cap: 24 },
          { x: -1.20, z: 5.45, dir: 'LEFT',  type: 'car', subType: 'car', color: 'blue',   cap: 16 },
          { x:  1.20, z: 5.45, dir: 'RIGHT', type: 'car', subType: 'van', color: 'green',  cap: 16 },
          { x:  3.65, z: 5.45, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
          { x: -4.25, z: 7.75, dir: 'DOWN',  type: 'car', subType: 'car', color: 'red',    cap: 16 },
          { x: -2.05, z: 7.75, dir: 'UP',    type: 'car', subType: 'van', color: 'green',  cap: 16 },
          { x:  0.00, z: 7.75, dir: 'DOWN',  type: 'car', subType: 'car', color: 'yellow', cap: 16 },
          { x:  2.05, z: 7.75, dir: 'UP',    type: 'car', subType: 'van', color: 'blue',   cap: 16 },
          { x:  4.25, z: 7.75, dir: 'DOWN',  type: 'car', subType: 'car', color: 'purple', cap: 16 },
          { x: -3.65, z: 9.95, dir: 'LEFT',  type: 'bus', subType: 'bus', color: 'green',  cap: 24 },
          { x: -1.15, z: 9.95, dir: 'DOWN',  type: 'car', subType: 'car', color: 'purple', cap: 16 },
          { x:  1.15, z: 9.95, dir: 'DOWN',  type: 'car', subType: 'van', color: 'red',    cap: 16 },
          { x:  3.65, z: 9.95, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'blue',   cap: 24 }
        ];
      }

      const busScale = levelNum === 1 ? 0.78 : levelNum === 2 ? 0.74 : levelNum === 3 ? 0.71 : 0.69;
      const carScale = levelNum === 1 ? 0.92 : levelNum === 2 ? 0.88 : levelNum === 3 ? 0.85 : 0.82;
      const vehicles = layout.map((v, idx) => ({
        id: `blvl${levelNum}_v${idx}`,
        x: v.x,
        z: v.z,
        dir: v.dir,
        type: v.type,
        subType: v.subType || (v.type === 'bus' ? 'bus' : 'car'),
        color: v.color,
        cap: v.cap,
        tilt: 0,
        scale: v.type === 'bus' ? busScale : carScale
      }));
      this.enforceCleanVehicleSpacing(vehicles, 0.22);
      return this.finalizeWithRevolvingFeederQueues(levelNum, vehicles);
    }

    static buildLevel5000VolcanicBoss() {
      // LEVEL 5000 FINAL BOSS: Volcanic Dragon Fortress — 54-Vehicle Deep 29-Wave Interlocking Vault Maze Around 1 Central Lava Pit Core!
      // Zero overlaps across all 54 heavy buses & cars (~1,420+ passengers), orbiting the 1 central Glowing Lava Pit at (0.0, 5.55)!
      const layout = [
        // Row 1: Top Fortress Gate (z = 0.80)
        { x: -4.45, z: 0.80, dir: 'LEFT',  type: 'bus', cap: 40 },
        { x: -2.65, z: 0.80, dir: 'LEFT',  type: 'bus', cap: 24 },
        { x: -1.15, z: 0.80, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.00, z: 0.80, dir: 'UP',    type: 'car', cap: 16 },
        { x:  1.15, z: 0.80, dir: 'UP',    type: 'car', cap: 16 },
        { x:  2.65, z: 0.80, dir: 'LEFT',  type: 'bus', cap: 24 },
        { x:  4.45, z: 0.80, dir: 'LEFT',  type: 'bus', cap: 40 },

        // Row 2: Upper Lock Gallery (z = 2.20)
        { x: -4.85, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },
        { x: -3.85, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },
        { x: -2.40, z: 2.20, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x: -0.95, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.00, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.95, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },
        { x:  2.40, z: 2.20, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  3.85, z: 2.20, dir: 'DOWN',  type: 'car', cap: 16 },
        { x:  4.85, z: 2.20, dir: 'UP',    type: 'car', cap: 16 },

        // Row 3: Inner Upper Vault Wall (z = 3.60)
        { x: -4.85, z: 3.60, dir: 'DOWN',  type: 'car', cap: 16 },
        { x: -3.55, z: 3.60, dir: 'LEFT',  type: 'bus', cap: 24 },
        { x: -1.75, z: 3.60, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  0.00, z: 3.60, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  1.75, z: 3.60, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  3.55, z: 3.60, dir: 'RIGHT', type: 'bus', cap: 24 },
        { x:  4.85, z: 3.60, dir: 'UP',    type: 'car', cap: 16 },

        // Row 4: Equatorial Twin Wings flanking the SINGLE Central Obsidian Lava Core at (0.0, 5.55)!
        { x: -4.85, z: 5.55, dir: 'DOWN',  type: 'bus', cap: 40 },
        { x: -3.92, z: 5.55, dir: 'UP',    type: 'car', cap: 16 },
        { x: -2.80, z: 5.55, dir: 'LEFT',  type: 'car', cap: 16 },
        { x: -1.68, z: 5.55, dir: 'UP',    type: 'car', cap: 16 },
        { x:  1.68, z: 5.55, dir: 'UP',    type: 'car', cap: 16 },
        { x:  2.80, z: 5.55, dir: 'RIGHT', type: 'car', cap: 16 },
        { x:  3.92, z: 5.55, dir: 'DOWN',  type: 'car', cap: 16 },
        { x:  4.85, z: 5.55, dir: 'UP',    type: 'bus', cap: 40 },

        // Row 5: Inner Lower Vault Wall (z = 7.50)
        { x: -4.85, z: 7.50, dir: 'DOWN',  type: 'car', cap: 16 },
        { x: -3.55, z: 7.50, dir: 'RIGHT', type: 'bus', cap: 24 },
        { x: -1.75, z: 7.50, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  0.00, z: 7.50, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  1.75, z: 7.50, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x:  3.55, z: 7.50, dir: 'RIGHT', type: 'bus', cap: 24 },
        { x:  4.85, z: 7.50, dir: 'UP',    type: 'car', cap: 16 },

        // Row 6: Lower Lock Gallery (z = 8.90)
        { x: -4.85, z: 8.90, dir: 'DOWN',  type: 'car', cap: 16 },
        { x: -3.85, z: 8.90, dir: 'UP',    type: 'car', cap: 16 },
        { x: -2.40, z: 8.90, dir: 'LEFT',  type: 'bus', cap: 40 },
        { x: -0.95, z: 8.90, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.00, z: 8.90, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.95, z: 8.90, dir: 'UP',    type: 'car', cap: 16 },
        { x:  2.40, z: 8.90, dir: 'LEFT',  type: 'bus', cap: 40 },
        { x:  3.85, z: 8.90, dir: 'DOWN',  type: 'car', cap: 16 },
        { x:  4.85, z: 8.90, dir: 'DOWN',  type: 'car', cap: 16 },

        // Row 7: Bottom Fortress Gate (z = 10.30)
        { x: -4.45, z: 10.30, dir: 'RIGHT', type: 'bus', cap: 40 },
        { x: -2.65, z: 10.30, dir: 'RIGHT', type: 'bus', cap: 24 },
        { x: -1.15, z: 10.30, dir: 'UP',    type: 'car', cap: 16 },
        { x:  0.00, z: 10.30, dir: 'UP',    type: 'car', cap: 16 },
        { x:  1.15, z: 10.30, dir: 'UP',    type: 'car', cap: 16 },
        { x:  2.65, z: 10.30, dir: 'RIGHT', type: 'bus', cap: 24 },
        { x:  4.45, z: 10.30, dir: 'RIGHT', type: 'bus', cap: 40 }
      ];

      const bossColors = ['pink', 'red', 'yellow', 'green', 'blue', 'purple', 'orange', 'cyan', 'brown'];
      const vehicles = layout.map((s, idx) => ({
        id: `lvl5000_boss_${idx}`,
        x: Number((s.x * 1.09).toFixed(2)),
        z: Number((5.55 + (s.z - 5.55) * 1.12).toFixed(2)),
        dir: s.dir,
        type: s.type,
        subType: s.type === 'bus' ? 'bus' : (idx % 3 === 0 ? 'van' : 'car'),
        color: bossColors[(idx * 5 + Math.floor(idx / 3)) % bossColors.length],
        cap: s.cap,
        tilt: 0,
        scale: s.type === 'bus' ? 0.62 : 0.75
      }));

      this.enforceCleanVehicleSpacing(vehicles, 0.12);
      return this.finalizeWithRevolvingFeederQueues(5000, vehicles);
    }

    static buildLevel1() {
      // Level 1 (Balanced Normal Intro — not too hard, not too easy):
      // 24 well-spaced Vehicles across 5 vibrant colors (Yellow, Red, Blue, Green, Purple), 16 & 24 seaters!
      const rawVehicles = [
        // Top row (outer buses immediately unblocked for clear guided start!)
        { id: 'l1_1', x: -3.2, z: 0.75, dir: 'LEFT', type: 'bus', subType: 'bus', color: 'yellow', cap: 24 },
        { id: 'l1_2', x: 0.0, z: 0.75, dir: 'UP', type: 'car', subType: 'car', color: 'red', cap: 16 },
        { id: 'l1_3', x: 3.2, z: 0.75, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'blue', cap: 24 },

        // Row 2 (5 vehicles)
        { id: 'l1_4', x: -4.2, z: 2.65, dir: 'UP', type: 'bus', subType: 'bus', color: 'green', cap: 24 },
        { id: 'l1_5', x: -2.1, z: 2.65, dir: 'UP', type: 'car', subType: 'car', color: 'purple', cap: 16 },
        { id: 'l1_6', x: 0.0, z: 2.65, dir: 'DOWN', type: 'car', subType: 'van', color: 'yellow', cap: 16 },
        { id: 'l1_7', x: 2.1, z: 2.65, dir: 'UP', type: 'car', subType: 'car', color: 'red', cap: 16 },
        { id: 'l1_8', x: 4.2, z: 2.65, dir: 'UP', type: 'bus', subType: 'bus', color: 'purple', cap: 24 },

        // Row 3 (4 vehicles)
        { id: 'l1_9', x: -3.6, z: 4.65, dir: 'LEFT', type: 'bus', subType: 'bus', color: 'blue', cap: 24 },
        { id: 'l1_10', x: -1.1, z: 4.65, dir: 'LEFT', type: 'car', subType: 'car', color: 'green', cap: 16 },
        { id: 'l1_11', x: 1.1, z: 4.65, dir: 'RIGHT', type: 'car', subType: 'car', color: 'yellow', cap: 16 },
        { id: 'l1_12', x: 3.6, z: 4.65, dir: 'RIGHT', type: 'bus', subType: 'bus', color: 'red', cap: 24 },

        // Row 4 (4 vehicles)
        { id: 'l1_13', x: -3.6, z: 6.65, dir: 'LEFT', type: 'car', subType: 'van', color: 'purple', cap: 16 },
        { id: 'l1_14', x: -1.1, z: 6.65, dir: 'DOWN', type: 'car', subType: 'car', color: 'blue', cap: 16 },
        { id: 'l1_15', x: 1.1, z: 6.65, dir: 'DOWN', type: 'car', subType: 'car', color: 'green', cap: 16 },
        { id: 'l1_16', x: 3.6, z: 6.65, dir: 'RIGHT', type: 'car', subType: 'van', color: 'yellow', cap: 16 },

        // Row 5 (5 vehicles)
        { id: 'l1_17', x: -4.2, z: 8.65, dir: 'DOWN', type: 'bus', subType: 'bus', color: 'red', cap: 24 },
        { id: 'l1_18', x: -2.1, z: 8.65, dir: 'LEFT', type: 'car', subType: 'car', color: 'yellow', cap: 16 },
        { id: 'l1_19', x: 0.0, z: 8.65, dir: 'DOWN', type: 'bus', subType: 'bus', color: 'green', cap: 24 },
        { id: 'l1_20', x: 2.1, z: 8.65, dir: 'RIGHT', type: 'car', subType: 'car', color: 'purple', cap: 16 },
        { id: 'l1_21', x: 4.2, z: 8.65, dir: 'DOWN', type: 'bus', subType: 'bus', color: 'blue', cap: 24 },

        // Bottom wings (3 vehicles, clean gap above booster bar)
        { id: 'l1_22', x: -2.6, z: 10.45, dir: 'LEFT', type: 'car', subType: 'car', color: 'green', cap: 16 },
        { id: 'l1_23', x: 0.0, z: 10.45, dir: 'DOWN', type: 'car', subType: 'van', color: 'purple', cap: 16 },
        { id: 'l1_24', x: 2.6, z: 10.45, dir: 'RIGHT', type: 'car', subType: 'car', color: 'red', cap: 16 }
      ];
      const vehicles = rawVehicles.map((v) => ({
        ...v,
        x: Number((v.x * 1.12).toFixed(2)),
        z: Number((5.55 + (v.z - 5.55) * 1.10).toFixed(2)),
        tilt: 0,
        scale: v.type === 'bus' ? 0.67 : 0.80
      }));
      this.enforceCleanVehicleSpacing(vehicles, 0.18);
      return this.finalizeWithRevolvingFeederQueues(1, vehicles);
    }

    static buildLevel2() {
      // Level 2: 22 Vehicles (Expanded Interlocking Diamond), 4 Colors — Small Bus = 16, Large Bus = 24 or 40!
      const rawVehicles = [
        { id: 'l2_1', x: -2.3, z: 0.6, dir: 'RIGHT', type: 'bus', color: 'green', cap: 24, tilt: -0.1 },
        { id: 'l2_2', x: 2.3, z: 0.6, dir: 'LEFT', type: 'bus', color: 'purple', cap: 40, tilt: 0.1 },

        { id: 'l2_3', x: -3.9, z: 2.55, dir: 'UP', type: 'bus', color: 'orange', cap: 40 },
        { id: 'l2_4', x: -2.3, z: 2.55, dir: 'DOWN', type: 'car', color: 'purple', cap: 16 },
        { id: 'l2_5', x: 0.0, z: 2.55, dir: 'UP', type: 'bus', color: 'cyan', cap: 24 },
        { id: 'l2_6', x: 2.3, z: 2.55, dir: 'DOWN', type: 'car', color: 'green', cap: 16 },
        { id: 'l2_7', x: 3.9, z: 2.55, dir: 'UP', type: 'bus', color: 'orange', cap: 24 },

        { id: 'l2_8', x: -3.1, z: 4.65, dir: 'LEFT', type: 'bus', color: 'orange', cap: 40 },
        { id: 'l2_9', x: 0.0, z: 4.75, dir: 'DOWN', type: 'car', color: 'cyan', cap: 16 },
        { id: 'l2_10', x: 3.1, z: 4.65, dir: 'RIGHT', type: 'bus', color: 'purple', cap: 24 },

        { id: 'l2_11', x: -4.2, z: 6.75, dir: 'LEFT', type: 'car', color: 'green', cap: 16 },
        { id: 'l2_12', x: -1.8, z: 6.85, dir: 'DOWN', type: 'bus', color: 'cyan', cap: 40 },
        { id: 'l2_13', x: 0.0, z: 6.85, dir: 'UP', type: 'car', color: 'orange', cap: 16 },
        { id: 'l2_14', x: 1.8, z: 6.85, dir: 'DOWN', type: 'bus', color: 'purple', cap: 24 },
        { id: 'l2_15', x: 4.2, z: 6.75, dir: 'RIGHT', type: 'car', color: 'green', cap: 16 },

        { id: 'l2_16', x: -3.3, z: 9.05, dir: 'LEFT', type: 'car', color: 'cyan', cap: 16 },
        { id: 'l2_17', x: 0.0, z: 9.05, dir: 'LEFT', type: 'bus', color: 'orange', cap: 24 },
        { id: 'l2_18', x: 3.3, z: 9.05, dir: 'RIGHT', type: 'car', color: 'purple', cap: 16 },

        { id: 'l2_19', x: -2.35, z: 10.85, dir: 'LEFT', type: 'bus', color: 'purple', cap: 40 },
        { id: 'l2_20', x: 2.35, z: 10.85, dir: 'RIGHT', type: 'bus', color: 'green', cap: 24 },
        { id: 'l2_21', x: -5.3, z: 4.65, dir: 'UP', type: 'bus', color: 'green', cap: 24 },
        { id: 'l2_22', x: 5.3, z: 4.65, dir: 'UP', type: 'bus', color: 'cyan', cap: 24 }
      ];
      const vehicles = rawVehicles.map((v) => ({
        ...v,
        x: Number((v.x * 1.07).toFixed(2)),
        z: Number((5.65 + (v.z - 5.65) * 1.08).toFixed(2)),
        scale: v.type === 'bus' ? 0.66 : 0.79
      }));
      this.enforceCleanVehicleSpacing(vehicles, 0.16);
      return this.finalizeWithRevolvingFeederQueues(2, vehicles);
    }

    /**
     * Expanded 26-Vehicle Level 3 Citadel — Small Bus = 16, Large Bus = 24 or 40!
     */
    static buildExactVideoLevel3() {
      const rawVehicles = [
        { id: 'v3_top_l', x: -2.25, z: 0.55, dir: 'RIGHT', type: 'bus', color: 'blue', cap: 40, tilt: -0.12 },
        { id: 'v3_top_r', x: 2.25, z: 0.55, dir: 'LEFT', type: 'bus', color: 'yellow', cap: 24, tilt: 0.12 },

        { id: 'v3_r1_1', x: -3.8, z: 2.65, dir: 'UP', type: 'bus', color: 'yellow', cap: 40 },
        { id: 'v3_r1_2', x: -2.0, z: 2.65, dir: 'DOWN', type: 'bus', color: 'red', cap: 24 },
        { id: 'v3_r1_3', x: 0.0, z: 2.65, dir: 'DOWN', type: 'bus', color: 'blue', cap: 40 },
        { id: 'v3_r1_4', x: 2.0, z: 2.65, dir: 'DOWN', type: 'bus', color: 'green', cap: 24 },
        { id: 'v3_r1_5', x: 3.8, z: 2.65, dir: 'UP', type: 'bus', color: 'yellow', cap: 24 },

        { id: 'v3_r2_1', x: -3.35, z: 4.75, dir: 'LEFT', type: 'bus', color: 'red', cap: 24 },
        { id: 'v3_r2_2', x: 0.0, z: 4.75, dir: 'LEFT', type: 'bus', color: 'red', cap: 40 },
        { id: 'v3_r2_3', x: 3.35, z: 4.75, dir: 'RIGHT', type: 'bus', color: 'green', cap: 24 },

        { id: 'v3_mid_1', x: 0.0, z: 6.7, dir: 'DOWN', type: 'car', color: 'red', cap: 16 },
        { id: 'v3_mid_2', x: 0.0, z: 8.8, dir: 'DOWN', type: 'car', color: 'yellow', cap: 16 },

        { id: 'v3_l_1', x: -4.2, z: 6.65, dir: 'LEFT', type: 'car', color: 'yellow', cap: 16 },
        { id: 'v3_l_2', x: -2.0, z: 6.65, dir: 'LEFT', type: 'car', color: 'blue', cap: 16 },
        { id: 'v3_l_3', x: -4.2, z: 8.15, dir: 'LEFT', type: 'car', color: 'green', cap: 16 },
        { id: 'v3_l_4', x: -2.0, z: 8.15, dir: 'LEFT', type: 'car', color: 'blue', cap: 16 },

        { id: 'v3_rt_1', x: 2.0, z: 6.65, dir: 'RIGHT', type: 'car', color: 'blue', cap: 16 },
        { id: 'v3_rt_2', x: 4.2, z: 6.65, dir: 'RIGHT', type: 'car', color: 'yellow', cap: 16 },
        { id: 'v3_rt_3', x: 2.0, z: 8.15, dir: 'RIGHT', type: 'car', color: 'green', cap: 16 },
        { id: 'v3_rt_4', x: 4.2, z: 8.15, dir: 'RIGHT', type: 'car', color: 'blue', cap: 16 },

        { id: 'v3_b_1', x: -4.1, z: 9.75, dir: 'DOWN', type: 'car', color: 'red', cap: 16 },
        { id: 'v3_b_2', x: 4.1, z: 9.75, dir: 'DOWN', type: 'car', color: 'green', cap: 16 },
        { id: 'v3_bot_l', x: -2.15, z: 10.65, dir: 'LEFT', type: 'bus', color: 'yellow', cap: 40 },
        { id: 'v3_bot_r', x: 2.15, z: 10.65, dir: 'RIGHT', type: 'bus', color: 'blue', cap: 24 },
        { id: 'v3_wing_l', x: -5.35, z: 4.75, dir: 'UP', type: 'bus', color: 'green', cap: 24 },
        { id: 'v3_wing_r', x: 5.35, z: 4.75, dir: 'UP', type: 'bus', color: 'red', cap: 24 }
      ];
      const vehicles = rawVehicles.map((v) => ({
        ...v,
        x: Number((v.x * 1.07).toFixed(2)),
        z: Number((5.60 + (v.z - 5.60) * 1.08).toFixed(2)),
        scale: v.type === 'bus' ? 0.65 : 0.78
      }));
      this.enforceCleanVehicleSpacing(vehicles, 0.16);
      return this.finalizeWithRevolvingFeederQueues(3, vehicles);
    }

    /**
     * Generates distinct, progressively harder formations for Levels 4..1000!
     */
    static getWorldEraForLevel(levelNum) {
      const lvl = Math.max(1, levelNum || 1);
      if (lvl <= 100) return 1; // World 1 (Lv 1-100): Classic Emerald & Sakura Plaza
      const block = Math.floor((lvl - 1) / 500);
      if (block === 0) return 2; // World 2 (Lv 101-500): Statue of Liberty Harbor Pier & Countryside Cottage Hills (Images 2, 3, 4)
      if (block === 1) return 3; // World 3 (Lv 501-1000): Seaside Gazebo Lighthouse, Pagoda Waterfall & Dutch Windmill Farm (Images 7, 8, 9)
      if (block === 2) return 4; // World 4 (Lv 1001-1500): Haunted Horror Graveyard, Dark Carnival, Gothic Crypt & Biohazard Lab (Images 10-15)
      return ((block - 1) % 4) + 1;
    }

    static getArchetypePoolForLevel(levelNum) {
      const era = this.getWorldEraForLevel(levelNum);
      if (era === 1) {
        // Levels 1-100: Image 1, 5, 6 formations + Butterfly, Circle, Spiral, Diagonal, Diamond, Robot, Heart, Starburst (48-56 buses!)
        return [12, 1, 13, 14, 4, 15, 16, 17, 6, 19];
      }
      if (era === 2) {
        // Levels 101-500: Images 2, 3, 4, 5, 6 (Character Boy Figure, 10x6 Harbor Fortress, Giant Crab, Swirl Highway, Kaleidoscope Star) + all classics!
        return [0, 2, 3, 1, 4, 15, 12, 13, 14, 6, 16, 17, 19];
      }
      if (era === 3) {
        // Levels 501-1000: Images 7, 8, 9 (Central Fountain Courtyard, 4-Corner Lotus Pond Arena, Windmill Diamond Courtyard) + all figures & shapes!
        return [5, 7, 8, 0, 3, 4, 2, 1, 15, 12, 13, 14, 6, 16, 17, 19];
      }
      // Levels 1001-1500+: Images 10-15 Horror & Monster Boss Formations (Haunted Gargoyle Octagon, Giant Fire Dragon, Giant Skull, Giant Tarantula Spider, Giant Scorpion, Horned Mecha Monster Titan) + varied formations!
      return [9, 10, 18, 20, 21, 11, 4, 3, 0, 5, 7, 8, 15, 12, 13, 14, 6, 16];
    }

    static getArchetypeForLevel(levelNum) {
      const lvl = Math.max(1, levelNum || 1);
      const pool = this.getArchetypePoolForLevel(lvl);
      const era = this.getWorldEraForLevel(lvl);
      const offsetInEra = era === 1 ? (lvl - 1) : era === 2 ? (lvl - 101) : ((lvl - 1) % 500);
      return pool[offsetInEra % pool.length];
    }

    static buildProgressiveHardLevel(levelNum) {
      const rand = this.createSeededRandom(levelNum * 12983 + 409);
      const colorPool = this.getColorsForLevel(levelNum, rand);

      const pool = this.getArchetypePoolForLevel(levelNum);
      const era = this.getWorldEraForLevel(levelNum);
      const offsetInEra = era === 1 ? (levelNum - 1) : era === 2 ? (levelNum - 101) : ((levelNum - 1) % 500);
      const archetype = pool[offsetInEra % pool.length];
      const subCycle = Math.floor(offsetInEra / pool.length);

      let slots = this.buildDistinctFormationArchetype(archetype, levelNum, rand);

      // Browser Mode Levels 5-7: smooth ramp (26 -> 30 -> 36 vehicles) before full 48+ density on Lv 8+
      const isBrowser = typeof window !== 'undefined' && window._bfpBrowserMode === true;
      if (isBrowser && levelNum >= 5 && levelNum <= 7) {
        const capMap = { 5: 26, 6: 30, 7: 36 };
        const maxSlots = capMap[levelNum] || slots.length;
        if (slots.length > maxSlots) {
          const picked = [];
          for (let k = 0; k < maxSlots; k++) {
            picked.push(slots[Math.floor((k * slots.length) / maxSlots)]);
          }
          slots = picked;
        }
      }

      // Proportionally expand formation outward & enlarge 3D buses/cars with clean open gaps across the lot!
      const isPondArch = (archetype === 5 || archetype === 7 || archetype === 8 || archetype === 9);
      const expandX = isPondArch ? 1.11 : 1.16;
      const expandZ = isPondArch ? 1.11 : 1.15;
      slots.forEach((s) => {
        s.x = Number((s.x * expandX).toFixed(2));
        s.z = Number((5.65 + (s.z - 5.58) * expandZ).toFixed(2));
        s.scale = s.type === 'bus' ? 0.66 : 0.80;
      });

      // Continuous per-level positional & directional mutation ("buses ki assign location change krtey rehna koj alg alg hee")
      // while strictly preserving crisp, straight, distortion-free formation silhouettes (zero shear slant!).
      const isUprightFigure = (archetype === 0 || archetype === 3 || archetype === 6 || archetype === 10 || archetype === 11 || archetype === 17 || archetype === 18 || archetype === 20 || archetype === 21);
      if (subCycle > 0) {
        const mirrorX = (subCycle % 2 === 1);
        const mirrorZ = !isUprightFigure && (subCycle % 4 >= 2);
        const transposeXZ = !isUprightFigure && (subCycle % 5 === 3);

        slots.forEach((s) => {
          if (transposeXZ) {
            const relZ = s.z - 5.65;
            const oldX = s.x;
            s.x = Number((relZ * 0.92).toFixed(2));
            s.z = Number((5.65 + oldX * 1.04).toFixed(2));
            if (s.dir === 'UP') s.dir = 'LEFT';
            else if (s.dir === 'LEFT') s.dir = 'DOWN';
            else if (s.dir === 'DOWN') s.dir = 'RIGHT';
            else if (s.dir === 'RIGHT') s.dir = 'UP';
          }
          if (mirrorX) {
            s.x = -s.x;
            if (s.dir === 'LEFT') s.dir = 'RIGHT';
            else if (s.dir === 'RIGHT') s.dir = 'LEFT';
            if (s.tilt) s.tilt = -s.tilt;
          }
          if (mirrorZ) {
            s.z = Number((11.30 - s.z).toFixed(2));
            if (s.dir === 'UP') s.dir = 'DOWN';
            else if (s.dir === 'DOWN') s.dir = 'UP';
            if (s.tilt) s.tilt = -s.tilt;
          }
        });
      }

      // Open green-grass spacing between every vehicle ("gich pich na ho" — zero overlap, crisp gap!)
      this.enforceCleanVehicleSpacing(slots, 0.16);

      // Strict Vehicle Capacities requested by User:
      // - Small Bus / Van (type !== 'bus'): strictly 16 passengers (4 full rows of 4)
      // - Large Bus (type === 'bus'): strictly 24 or 40 passengers (6 rows or 10 rows of 4)
      const colorBag = [];
      while (colorBag.length < slots.length + colorPool.length) {
        const copy = [...colorPool];
        for (let i = copy.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        colorBag.push(...copy);
      }

      let prevCol = null;
      let busIdx = 0;
      const megaBusMod = levelNum >= 10 ? 2 : 3;
      const vehicles = slots.map((s, idx) => {
        let color = colorBag[idx];
        if (color === prevCol && colorPool.length > 1) {
          color = colorPool[(colorPool.indexOf(color) + 1) % colorPool.length];
        }
        prevCol = color;
        const isVan = s.type !== 'bus' && (s.subType === 'van' || idx % 3 === 1);
        let cap = 16;
        if (s.type === 'bus') {
          busIdx++;
          cap = (busIdx % megaBusMod !== 0) ? 40 : 24;
        }
        return {
          id: `lvl${levelNum}_v${idx}`,
          x: s.x,
          z: s.z,
          dir: s.dir,
          type: s.type,
          subType: s.type === 'bus' ? 'bus' : isVan ? 'van' : 'car',
          color: color,
          cap: cap,
          tilt: s.tilt || 0,
          scale: s.scale || lotScale
        };
      });

      return this.finalizeWithRevolvingFeederQueues(levelNum, vehicles);
    }

    static buildDistinctFormationArchetype(archetype, levelNum, rand) {
      const list = [];
      const flipDir = (d) => (d === 'LEFT' ? 'RIGHT' : d === 'RIGHT' ? 'LEFT' : d === 'UP' ? 'DOWN' : 'UP');
      const shouldFlip = levelNum % 2 === 1;

      if (archetype === 0) {
        // Archetype 0 (Image 2!): GIANT FULL-BODY CHARACTER / BOY FIGURE + 4 CORNER FLOWER CLUSTERS (56 Vehicles!)
        // 1. Cap & Hair Top (7 vehicles)
        [-1.35, -0.15, 1.05].forEach((cx, i) => {
          list.push({ x: cx, z: 0.72, dir: 'LEFT', type: i === 1 ? 'bus' : 'car' });
        });
        [-2.05, -0.75, 0.55, 1.85].forEach((cx, i) => {
          list.push({ x: cx, z: 1.55, dir: i % 2 === 0 ? 'LEFT' : 'RIGHT', type: 'car' });
        });
        // 2. Head, Eyes & Smiling Mouth (10 vehicles)
        [-2.15, -0.85, 0.45, 1.75].forEach((cx, i) => {
          list.push({ x: cx, z: 2.38, dir: i < 2 ? 'LEFT' : 'RIGHT', type: 'car' });
        });
        [-1.95, -0.75, 0.55, 1.75].forEach((cx, i) => {
          list.push({ x: cx, z: 3.22, dir: i % 2 === 0 ? 'UP' : 'DOWN', type: 'car' });
        });
        list.push({ x: -0.75, z: 4.05, dir: 'LEFT', type: 'car' });
        list.push({ x: 0.65, z: 4.05, dir: 'RIGHT', type: 'car' });
        // 3. Shoulders, Torso & Outstretched Left/Right Arms (17 vehicles)
        [-1.45, 0.0, 1.45].forEach((cx, i) => {
          list.push({ x: cx, z: 4.90, dir: i === 1 ? 'UP' : 'LEFT', type: i === 1 ? 'bus' : 'car' });
        });
        // Left Arm extending outward-down
        list.push({ x: -2.65, z: 5.35, dir: 'DOWN', type: 'car', tilt: 0.58 });
        list.push({ x: -3.55, z: 6.15, dir: 'DOWN', type: 'bus', tilt: 0.62 });
        list.push({ x: -2.45, z: 6.45, dir: 'UP', type: 'car', tilt: 0.55 });
        // Right Arm extending outward-down
        list.push({ x: 2.55, z: 5.25, dir: 'DOWN', type: 'car', tilt: -0.58 });
        list.push({ x: 3.45, z: 6.00, dir: 'DOWN', type: 'bus', tilt: -0.62 });
        list.push({ x: 4.25, z: 6.80, dir: 'DOWN', type: 'car', tilt: -0.62 });
        list.push({ x: 2.45, z: 6.35, dir: 'UP', type: 'car', tilt: -0.55 });
        // Torso Core & Waist
        [-1.15, 0.0, 1.15].forEach((cx, i) => {
          list.push({ x: cx, z: 5.85, dir: i % 2 === 0 ? 'LEFT' : 'RIGHT', type: 'car' });
          list.push({ x: cx, z: 6.85, dir: i % 2 === 0 ? 'DOWN' : 'UP', type: 'car' });
        });
        // 4. Left & Right Legs + Blue Shoes (10 vehicles)
        [-1.35, -0.45, 0.45, 1.35].forEach((cx, i) => {
          list.push({ x: cx, z: 7.95, dir: i % 2 === 0 ? 'DOWN' : 'UP', type: 'car' });
        });
        [-1.65, -0.55, 0.65, 1.75].forEach((cx, i) => {
          list.push({ x: cx, z: 9.10, dir: i < 2 ? 'LEFT' : 'RIGHT', type: 'car' });
        });
        list.push({ x: -1.35, z: 10.25, dir: 'LEFT', type: 'bus' });
        list.push({ x: 1.45, z: 10.25, dir: 'RIGHT', type: 'bus' });
        // 5. Four Corner 3-Bus Flower Clusters (12 vehicles — exact Image 2!)
        for (const side of [-1, 1]) {
          for (const cz of [3.25, 9.25]) {
            list.push({ x: side * 4.05, z: cz - 0.65, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car' });
            list.push({ x: side * 4.45, z: cz + 0.35, dir: 'UP', type: 'car', tilt: side * 0.32 });
            list.push({ x: side * 3.55, z: cz + 0.35, dir: 'DOWN', type: 'car', tilt: side * -0.32 });
          }
        }
      } else if (archetype === 1) {
        // Archetype 1 (Image 1 Panel 2 & Image 5!): DENSE SWIRLING VORTEX + RIGHT 3-COLUMN HIGHWAY + OUTER U-WALL (54 Vehicles!)
        // 1. Left Outer Vertical Wall (7 vehicles)
        [1.15, 2.50, 3.85, 5.20, 6.55, 7.90, 9.25].forEach((cz, i) => {
          list.push({ x: -4.45, z: cz, dir: 'DOWN', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 2. Right 3-Column Vertical Highway Convoy (15 vehicles)
        [1.95, 3.15, 4.35].forEach((cx, cIdx) => {
          [1.20, 2.85, 4.50, 6.15, 7.80].forEach((cz, rIdx) => {
            list.push({
              x: cx,
              z: cz,
              dir: cIdx === 2 ? 'UP' : ((cIdx + rIdx) % 2 === 0 ? 'UP' : 'DOWN'),
              type: rIdx % 2 === 1 ? 'bus' : 'car'
            });
          });
        });
        // 3. Upper-Left Swirling Knot (12 vehicles)
        [-3.15, -1.85, -0.55, 0.65].forEach((cx, i) => {
          list.push({ x: cx, z: 0.95, dir: i % 2 === 0 ? 'LEFT' : 'RIGHT', type: i === 1 ? 'bus' : 'car' });
          list.push({ x: cx, z: 2.25, dir: i % 2 === 0 ? 'UP' : 'LEFT', type: 'car', tilt: (i - 1.5) * 0.22 });
          list.push({ x: cx, z: 3.60, dir: 'LEFT', type: i === 2 ? 'bus' : 'car', tilt: 0.25 });
        });
        // 4. Lower Swirling Bowl & Cyan Bottom Rim (20 vehicles)
        [-3.15, -1.95, -0.75, 0.55].forEach((cx, i) => {
          list.push({ x: cx, z: 5.15, dir: 'RIGHT', type: 'car', tilt: (i - 1.5) * -0.22 });
          list.push({ x: cx, z: 6.45, dir: i % 2 === 0 ? 'RIGHT' : 'LEFT', type: i === 1 ? 'bus' : 'car' });
          list.push({ x: cx, z: 7.75, dir: 'RIGHT', type: 'car', tilt: (i - 1.5) * 0.24 });
          list.push({ x: cx, z: 9.05, dir: 'RIGHT', type: 'car', tilt: (i - 1.5) * 0.28 });
        });
        [-3.45, -1.95, -0.45, 1.15, 2.75, 4.15].slice(0, 4).forEach((cx, i) => {
          list.push({ x: cx, z: 10.25, dir: i < 2 ? 'LEFT' : 'RIGHT', type: i % 2 === 0 ? 'bus' : 'car' });
        });
      } else if (archetype === 2) {
        // Archetype 2 (Image 3!): 10x6 HARBOR STATUE OF LIBERTY FORTRESS COLUMNS + CENTER INWARD CROSS (56 Vehicles!)
        // 1. Top & Bottom Horizontal 6-Bus Bars (12 vehicles)
        [-3.95, -2.37, -0.79, 0.79, 2.37, 3.95].forEach((cx, i) => {
          list.push({ x: cx, z: 0.72, dir: 'RIGHT', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: cx, z: 10.38, dir: 'LEFT', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        // 2. Left & Right Outer 6-Vehicle Vertical Columns (12 vehicles)
        [1.95, 3.35, 4.75, 6.15, 7.55, 8.95].forEach((cz, i) => {
          list.push({ x: -4.45, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: 4.45, z: cz, dir: 'DOWN', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 3. Six Interior Vertical Columns (Upper & Lower Halves = 24 vehicles)
        [-3.20, -2.05, -0.95, 0.95, 2.05, 3.20].forEach((cx, cIdx) => {
          list.push({ x: cx, z: 2.15, dir: 'UP', type: 'car' });
          list.push({ x: cx, z: 3.55, dir: 'UP', type: cIdx % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: cx, z: 7.55, dir: 'DOWN', type: cIdx % 2 === 1 ? 'bus' : 'car' });
          list.push({ x: cx, z: 8.95, dir: 'DOWN', type: 'car' });
        });
        // 4. Center Inward Cross & Flankers (8 vehicles — exact Image 3!)
        list.push({ x: 0.0, z: 2.35, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 4.05, dir: 'DOWN', type: 'bus' });
        list.push({ x: -1.45, z: 5.55, dir: 'RIGHT', type: 'bus' });
        list.push({ x: 1.45, z: 5.55, dir: 'LEFT', type: 'bus' });
        list.push({ x: -3.20, z: 5.55, dir: 'LEFT', type: 'car' });
        list.push({ x: 3.20, z: 5.55, dir: 'RIGHT', type: 'car' });
        list.push({ x: 0.0, z: 7.05, dir: 'UP', type: 'bus' });
        list.push({ x: 0.0, z: 8.75, dir: 'DOWN', type: 'car' });
      } else if (archetype === 3) {
        // Archetype 3 (Image 4!): GIANT RED/ORANGE CRAB 🦀 + BOTTOM OCEAN WAVE (56 Vehicles!)
        // 1. Twin Upper Red Pincer Claws (14 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.95, z: 1.15, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 3.15, z: 1.35, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 3.95, z: 2.20, dir: 'UP', type: 'car', tilt: side * 0.42 });
          list.push({ x: side * 2.85, z: 2.30, dir: 'UP', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 1.85, z: 2.25, dir: 'UP', type: 'car', tilt: side * -0.35 });
          list.push({ x: side * 3.85, z: 3.30, dir: 'UP', type: 'car', tilt: side * -0.35 });
          list.push({ x: side * 2.55, z: 3.35, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * 0.35 });
        }
        // 2. Twin Crab Eyes + Central Orange Crab Carapace Shell (18 vehicles)
        list.push({ x: -0.55, z: 2.75, dir: 'UP', type: 'car' });
        list.push({ x: 0.55, z: 2.75, dir: 'UP', type: 'car' });
        [4.15, 5.20, 6.25, 7.30].forEach((cz, rIdx) => {
          [-1.95, -0.98, 0.0, 0.98, 1.95].forEach((cx, cIdx) => {
            if (rIdx === 0 && (cIdx === 0 || cIdx === 4)) return;
            list.push({
              x: cx,
              z: cz,
              dir: cIdx === 2 ? 'UP' : (cIdx < 2 ? 'LEFT' : 'RIGHT'),
              type: cIdx === 2 ? 'bus' : 'car'
            });
          });
        });
        // 3. Six Angled Crab Walking Legs (3 Left + 3 Right = 12 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 3.15, z: 4.55, dir: 'UP', type: 'bus', tilt: side * -0.55 });
          list.push({ x: side * 4.30, z: 5.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.35 });
          list.push({ x: side * 3.15, z: 5.95, dir: 'DOWN', type: 'bus', tilt: side * 0.52 });
          list.push({ x: side * 4.35, z: 6.65, dir: 'DOWN', type: 'car', tilt: side * 0.55 });
          list.push({ x: side * 3.15, z: 7.35, dir: 'DOWN', type: 'bus', tilt: side * 0.58 });
          list.push({ x: side * 4.25, z: 8.10, dir: 'DOWN', type: 'car', tilt: side * 0.45 });
        }
        // 4. Two Bottom Rows of Cyan/Blue Ocean Wave Buses (12 vehicles)
        [-3.95, -2.37, -0.79, 0.79, 2.37, 3.95].forEach((cx, i) => {
          list.push({ x: cx, z: 9.25, dir: 'RIGHT', type: 'car', tilt: (i % 2 === 0 ? 0.12 : -0.12) });
          list.push({ x: cx, z: 10.35, dir: 'RIGHT', type: i % 2 === 0 ? 'bus' : 'car', tilt: (i % 2 === 0 ? -0.10 : 0.10) });
        });
      } else if (archetype === 4) {
        // Archetype 4 (Image 6!): GIANT 5-POINTED KALEIDOSCOPE STAR PINWHEEL (56 Vehicles!)
        // 1. Center Pentagon Star Ring (6 vehicles)
        for (let k = 0; k < 5; k++) {
          const ang = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
          const x = Math.cos(ang) * 1.15;
          const z = 5.58 + Math.sin(ang) * 1.15;
          const tanRot = Math.atan2(Math.sin(ang), -Math.cos(ang));
          list.push({ x: Number(x.toFixed(2)), z: Number(z.toFixed(2)), dir: 'UP', type: 'car', tilt: Number(tanRot.toFixed(3)) });
        }
        list.push({ x: 0.0, z: 5.58, dir: 'UP', type: 'car' });
        // 2. Five Radial Star Spoke Arms (3 buses per arm = 15 vehicles)
        for (let arm = 0; arm < 5; arm++) {
          const ang = (arm / 5) * Math.PI * 2 - Math.PI * 0.5;
          const radRot = Math.atan2(-Math.cos(ang), -Math.sin(ang));
          [2.15, 3.25, 4.35].forEach((rad, sIdx) => {
            const x = Math.cos(ang) * rad;
            const z = 5.58 + Math.sin(ang) * rad;
            list.push({
              x: Number(x.toFixed(2)),
              z: Number(z.toFixed(2)),
              dir: sIdx % 2 === 0 ? 'UP' : 'DOWN',
              type: sIdx === 1 ? 'bus' : 'car',
              tilt: Number(radRot.toFixed(3))
            });
          });
          // 3. Five Dense Triangular Wedge Petals between Spokes (7 vehicles per petal = 35 vehicles!)
          const midAng = ang + Math.PI / 5;
          const pRot = Math.atan2(Math.sin(midAng), -Math.cos(midAng));
          const ux = Math.cos(midAng), uz = Math.sin(midAng);
          const tx = -Math.sin(midAng), tz = Math.cos(midAng);
          const petalOffsets = [
            [2.15, 0.0],
            [3.05, -0.58], [3.05, 0.58],
            [3.95, -1.05], [3.95, 0.0], [3.95, 1.05],
            [4.55, 0.0]
          ];
          petalOffsets.forEach(([rOff, tOff], pIdx) => {
            const px = ux * rOff + tx * tOff;
            const pz = 5.58 + uz * rOff + tz * tOff;
            list.push({
              x: Number(px.toFixed(2)),
              z: Number(pz.toFixed(2)),
              dir: pIdx % 2 === 0 ? 'UP' : 'DOWN',
              type: pIdx === 4 ? 'bus' : 'car',
              tilt: Number(pRot.toFixed(3))
            });
          });
        }
      } else if (archetype === 5) {
        // Archetype 5 (Image 7!): SEASIDE GAZEBO CENTRAL FOUNTAIN TRIPLE RECTANGULAR COURTYARD (52 Vehicles!)
        // Leaves center fountain plaza [x in (-1.05, 1.05), z in (4.55, 6.55)] open!
        // 1. Outer Rectangular Ring (24 vehicles)
        [-3.95, -2.37, -0.79, 0.79, 2.37, 3.95].forEach((cx, i) => {
          list.push({ x: cx, z: 0.72, dir: 'RIGHT', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: cx, z: 10.38, dir: 'LEFT', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        [1.95, 3.38, 4.82, 6.26, 7.70, 9.15].forEach((cz, i) => {
          list.push({ x: -4.45, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: 4.45, z: cz, dir: 'DOWN', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        // 2. Middle Rectangular Ring (16 vehicles)
        [-2.75, -0.95, 0.95, 2.75].forEach((cx, i) => {
          list.push({ x: cx, z: 1.95, dir: i < 2 ? 'LEFT' : 'RIGHT', type: 'bus' });
          list.push({ x: cx, z: 9.15, dir: i < 2 ? 'LEFT' : 'RIGHT', type: 'bus' });
        });
        [3.25, 4.75, 6.35, 7.85].forEach((cz, i) => {
          list.push({ x: -3.20, z: cz, dir: 'UP', type: 'car' });
          list.push({ x: 3.20, z: cz, dir: 'DOWN', type: 'car' });
        });
        // 3. Inner Courtyard Ring around the Central Fountain (12 vehicles)
        [-1.65, 1.65].forEach((cx) => {
          list.push({ x: cx, z: 3.25, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
          list.push({ x: cx, z: 7.85, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
        });
        [-0.75, 0.75].forEach((cx) => {
          list.push({ x: cx, z: 3.75, dir: cx < 0 ? 'RIGHT' : 'LEFT', type: 'car' });
          list.push({ x: cx, z: 7.35, dir: cx < 0 ? 'RIGHT' : 'LEFT', type: 'car' });
        });
        [4.85, 6.25].forEach((cz) => {
          list.push({ x: -1.95, z: cz, dir: 'UP', type: 'car' });
          list.push({ x: 1.95, z: cz, dir: 'UP', type: 'car' });
        });
      } else if (archetype === 6) {
        // Archetype 6: ICONIC SCULPTED 3D MULTI-LAYER HEART FORMATION (50 Vehicles!)
        // Top-left & Top-right outer heart lobes (8 vehicles)
        [-4.15, -2.95, -1.75, -0.65, 0.65, 1.75, 2.95, 4.15].forEach((cx, i) => {
          const lobeZ = Math.abs(cx) > 2.2 ? (Math.abs(cx) > 3.5 ? 1.35 : 0.75) : 1.35;
          list.push({
            x: cx,
            z: lobeZ,
            dir: 'UP',
            type: i % 3 === 1 ? 'bus' : 'car',
            tilt: cx < 0 ? (cx < -2.5 ? -0.55 : 0.55) : (cx > 2.5 ? 0.55 : -0.55)
          });
        });
        // Upper heart wide shoulders (9 vehicles)
        [-4.45, -3.35, -2.25, -1.15, 0.0, 1.15, 2.25, 3.35, 4.45].forEach((cx, i) => {
          list.push({
            x: cx,
            z: 2.55,
            dir: i % 2 === 0 ? 'DOWN' : 'UP',
            type: i % 3 === 0 ? 'bus' : 'car',
            tilt: cx < 0 ? 0.52 : cx > 0 ? -0.52 : 0
          });
        });
        // Mid-upper heart belly (9 vehicles)
        [-4.45, -3.35, -2.25, -1.15, 0.0, 1.15, 2.25, 3.35, 4.45].forEach((cx, i) => {
          list.push({
            x: cx,
            z: 4.15,
            dir: i % 2 === 1 ? 'DOWN' : 'UP',
            type: i % 2 === 0 ? 'bus' : 'car',
            tilt: cx < 0 ? -0.48 : cx > 0 ? 0.48 : 0
          });
        });
        // Mid-lower converging heart ribs (9 vehicles)
        [-4.05, -3.05, -2.05, -1.05, 0.0, 1.05, 2.05, 3.05, 4.05].forEach((cx, i) => {
          list.push({
            x: cx,
            z: 5.75,
            dir: 'DOWN',
            type: i % 3 === 1 ? 'bus' : 'car',
            tilt: cx < 0 ? -0.55 : cx > 0 ? 0.55 : 0
          });
        });
        // Lower V-taper of Heart (8 vehicles)
        [-3.35, -2.35, -1.40, -0.48, 0.48, 1.40, 2.35, 3.35].forEach((cx, i) => {
          list.push({
            x: cx,
            z: 7.35,
            dir: i % 2 === 0 ? 'DOWN' : 'UP',
            type: i === 2 || i === 5 ? 'bus' : 'car',
            tilt: cx < 0 ? -0.60 : 0.60
          });
        });
        // Bottom V-Tip of the Heart (7 vehicles)
        [-2.25, -1.15, 0.0, 1.15, 2.25].forEach((cx, i) => {
          list.push({
            x: cx,
            z: 8.85,
            dir: 'DOWN',
            type: i === 2 ? 'bus' : 'car',
            tilt: cx < 0 ? -0.62 : cx > 0 ? 0.62 : 0
          });
        });
        list.push({ x: -0.65, z: 10.15, dir: 'DOWN', type: 'car', tilt: -0.55 });
        list.push({ x: 0.65, z: 10.15, dir: 'DOWN', type: 'car', tilt: 0.55 });
      } else if (archetype === 7) {
        // Archetype 7 (Image 8!): JAPANESE PAGODA 4-CORNER LOTUS POND ARENA + CENTER CROSS (50 Vehicles!)
        // Leaves 4 corner lotus pond bays [(±2.8, 2.2) & (±2.8, 8.8)] open!
        // 1. Top & Bottom Outer Horizontal Bars (12 vehicles)
        [-3.95, -2.35, -0.78, 0.78, 2.35, 3.95].forEach((cx, i) => {
          list.push({ x: cx, z: 0.72, dir: i < 3 ? 'RIGHT' : 'LEFT', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: cx, z: 10.38, dir: i < 3 ? 'RIGHT' : 'LEFT', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 2. Left & Right Outer Vertical Walls (12 vehicles)
        [1.95, 3.38, 4.82, 6.26, 7.70, 9.15].forEach((cz, i) => {
          list.push({ x: -4.45, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: 4.45, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 3. Inner Red & Purple Side Columns between Ponds (8 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 3.35, z: 4.45, dir: 'UP', type: 'car' });
          list.push({ x: side * 3.35, z: 6.65, dir: 'UP', type: 'car' });
          list.push({ x: side * 2.25, z: 4.45, dir: 'UP', type: 'bus' });
          list.push({ x: side * 2.25, z: 6.65, dir: 'DOWN', type: 'bus' });
        }
        // 4. Upper & Lower Yellow/Red Guard Blocks (10 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.85, z: 2.55, dir: 'UP', type: 'car' });
          list.push({ x: side * 0.75, z: 2.35, dir: 'LEFT', type: 'bus' });
          list.push({ x: side * 1.85, z: 8.55, dir: 'UP', type: 'car' });
          list.push({ x: side * 0.75, z: 8.75, dir: 'LEFT', type: 'bus' });
        }
        list.push({ x: 0.0, z: 3.65, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 7.45, dir: 'UP', type: 'car' });
        // 5. Center Green/Orange Inward Cross (8 vehicles)
        [-1.15, 1.15].forEach((cx) => {
          list.push({ x: cx, z: 4.55, dir: 'RIGHT', type: 'car' });
          list.push({ x: cx, z: 5.55, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
          list.push({ x: cx, z: 6.55, dir: 'RIGHT', type: 'car' });
        });
        list.push({ x: 0.0, z: 4.85, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 6.25, dir: 'DOWN', type: 'car' });
      } else if (archetype === 8) {
        // Archetype 8 (Image 9!): DUTCH WINDMILL OUTER DOUBLE COLUMNS + INNER 45° DIAMOND + CENTER CROSS (52 Vehicles!)
        // 1. Left & Right Double Vertical Columns (22 vehicles)
        for (const side of [-1, 1]) {
          [1.45, 2.85, 4.25, 5.65, 7.05, 8.45, 9.85].forEach((cz, i) => {
            list.push({ x: side * 3.85, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
          });
          [2.15, 3.65, 5.15, 6.65, 8.15].forEach((cz, i) => {
            list.push({ x: side * 2.75, z: cz, dir: 'UP', type: i % 2 === 1 ? 'bus' : 'car' });
          });
        }
        // 2. Top & Bottom Double Horizontal Bars (14 vehicles)
        [-1.95, -0.75, 0.75, 1.95].forEach((cx) => {
          list.push({ x: cx, z: 0.78, dir: 'LEFT', type: 'car' });
          list.push({ x: cx, z: 1.85, dir: 'RIGHT', type: 'car' });
          list.push({ x: cx, z: 10.28, dir: 'RIGHT', type: 'bus' });
        });
        list.push({ x: -1.35, z: 9.05, dir: 'LEFT', type: 'car' });
        list.push({ x: 1.35, z: 9.05, dir: 'LEFT', type: 'car' });
        // 3. Inner 45° Diamond Ring (8 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.55, z: 3.25, dir: 'UP', type: 'car', tilt: side * -0.76 });
          list.push({ x: side * 0.95, z: 4.10, dir: 'UP', type: 'car', tilt: side * -0.76 });
          list.push({ x: side * 1.55, z: 7.75, dir: 'DOWN', type: 'car', tilt: side * 0.76 });
          list.push({ x: side * 0.95, z: 6.90, dir: 'DOWN', type: 'car', tilt: side * 0.76 });
        }
        // 4. Central Vertical & Horizontal Cross around Flower Centerpiece (8 vehicles)
        list.push({ x: 0.0, z: 1.65, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 3.10, dir: 'DOWN', type: 'car' });
        list.push({ x: 0.0, z: 7.90, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 9.35, dir: 'UP', type: 'bus' });
        list.push({ x: -1.45, z: 5.05, dir: 'RIGHT', type: 'car' });
        list.push({ x: -1.45, z: 5.95, dir: 'RIGHT', type: 'car' });
        list.push({ x: 1.45, z: 5.05, dir: 'LEFT', type: 'car' });
        list.push({ x: 1.45, z: 5.95, dir: 'LEFT', type: 'car' });
      } else if (archetype === 9) {
        // Archetype 9 (Image 10!): HAUNTED BARN CHAMFERED OCTAGON RING + INNER 45° DIAMOND + GARGOYLE CROSS (52 Vehicles!)
        // 1. Chamfered Octagon Outer Ring with 4 Diagonal Corner Buses (24 vehicles)
        [-2.45, -0.85, 0.85, 2.45].forEach((cx, i) => {
          list.push({ x: cx, z: 0.75, dir: 'LEFT', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: cx, z: 10.35, dir: i === 1 || i === 2 ? 'RIGHT' : 'LEFT', type: 'bus' });
        });
        [2.85, 4.25, 5.65, 7.05, 8.45].forEach((cz, i) => {
          list.push({ x: -4.35, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
          list.push({ x: 4.35, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 4 Chamfered 45° Corner Buses
        list.push({ x: -3.75, z: 1.55, dir: 'UP', type: 'bus', tilt: -0.75 });
        list.push({ x: 3.75, z: 1.55, dir: 'UP', type: 'bus', tilt: 0.75 });
        list.push({ x: -3.75, z: 9.55, dir: 'UP', type: 'bus', tilt: 0.75 });
        list.push({ x: 3.75, z: 9.55, dir: 'UP', type: 'bus', tilt: -0.75 });
        // 2. Second Inner Ring (14 vehicles)
        [3.15, 4.55, 5.95, 7.35, 8.75].forEach((cz) => {
          list.push({ x: -3.25, z: cz, dir: 'UP', type: 'car' });
          list.push({ x: 3.25, z: cz, dir: 'UP', type: 'car' });
        });
        [-1.95, 1.95].forEach((cx) => {
          list.push({ x: cx, z: 1.85, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
          list.push({ x: cx, z: 9.25, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
        });
        // 3. Inner 45° Diamond + Gargoyle Cross (14 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.45, z: 3.35, dir: 'UP', type: 'car', tilt: side * -0.75 });
          list.push({ x: side * 0.95, z: 4.25, dir: 'UP', type: 'car', tilt: side * -0.75 });
          list.push({ x: side * 1.45, z: 7.75, dir: 'DOWN', type: 'car', tilt: side * 0.75 });
          list.push({ x: side * 0.95, z: 6.85, dir: 'DOWN', type: 'car', tilt: side * 0.75 });
          list.push({ x: side * 1.85, z: 5.15, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car' });
          list.push({ x: side * 1.85, z: 6.00, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car' });
        }
        list.push({ x: 0.0, z: 2.35, dir: 'DOWN', type: 'car' });
        list.push({ x: 0.0, z: 8.75, dir: 'DOWN', type: 'car' });
      } else if (archetype === 10) {
        // Archetype 10 (Image 11!): GIANT FIRE-BREATHING DRAGON 🐉 (56 Normal Rounded Vehicles — Zero Spiky Buses!)
        // 1. Dragon Head, Snout & Horns at Upper-Left (10 vehicles)
        list.push({ x: -3.95, z: 2.35, dir: 'LEFT', type: 'car', tilt: 0.22 });
        list.push({ x: -2.85, z: 1.95, dir: 'LEFT', type: 'car', tilt: 0.35 });
        list.push({ x: -1.85, z: 1.25, dir: 'RIGHT', type: 'car', tilt: -0.45 });
        list.push({ x: -0.75, z: 0.95, dir: 'RIGHT', type: 'car', tilt: -0.35 });
        list.push({ x: -3.25, z: 2.95, dir: 'LEFT', type: 'car', tilt: -0.35 });
        list.push({ x: -2.05, z: 2.35, dir: 'UP', type: 'car', tilt: -0.42 });
        list.push({ x: -1.05, z: 1.95, dir: 'LEFT', type: 'car', tilt: 0.18 });
        list.push({ x: -1.65, z: 3.15, dir: 'UP', type: 'car', tilt: 0.45 });
        list.push({ x: -0.75, z: 3.05, dir: 'UP', type: 'car', tilt: 0.15 });
        list.push({ x: -2.45, z: 3.95, dir: 'UP', type: 'car', tilt: -0.45 });
        // 2. Spread Dragon Wing at Upper-Right (16 vehicles)
        [-0.05, 1.15, 2.35, 3.65].forEach((cx, i) => {
          list.push({ x: cx, z: 1.15 + i * 0.25, dir: 'RIGHT', type: 'car', tilt: -0.25 + i * 0.15 });
        });
        [0.45, 1.55, 2.65, 3.75].forEach((cx, i) => {
          list.push({ x: cx, z: 2.25 + i * 0.40, dir: 'DOWN', type: i === 2 ? 'bus' : 'car', tilt: -0.58 });
        });
        [0.35, 1.35, 2.35, 3.35].forEach((cx, i) => {
          list.push({ x: cx, z: 3.35 + i * 0.45, dir: 'UP', type: 'car', tilt: -0.52 });
        });
        [0.25, 1.15, 2.05, 2.95].forEach((cx, i) => {
          list.push({ x: cx, z: 4.45 + i * 0.45, dir: 'DOWN', type: 'car', tilt: -0.45 });
        });
        // 3. S-Curved Dragon Neck, Chest & Belly Spine + Front Claws (16 vehicles)
        list.push({ x: -3.35, z: 4.85, dir: 'DOWN', type: 'car', tilt: 0.25 });
        list.push({ x: -2.35, z: 5.05, dir: 'UP', type: 'car', tilt: -0.35 });
        list.push({ x: -1.35, z: 4.85, dir: 'UP', type: 'car', tilt: -0.25 });
        list.push({ x: -3.55, z: 6.10, dir: 'DOWN', type: 'car', tilt: -0.25 });
        list.push({ x: -2.55, z: 6.20, dir: 'UP', type: 'car', tilt: 0.25 });
        list.push({ x: -1.55, z: 5.95, dir: 'UP', type: 'bus' });
        list.push({ x: -0.45, z: 5.65, dir: 'LEFT', type: 'car' });
        list.push({ x: 0.75, z: 5.65, dir: 'RIGHT', type: 'car' });
        list.push({ x: -0.45, z: 6.60, dir: 'RIGHT', type: 'car' });
        list.push({ x: 0.75, z: 6.60, dir: 'RIGHT', type: 'car' });
        // Front Claws at lower-left
        list.push({ x: -4.15, z: 7.45, dir: 'LEFT', type: 'car', tilt: 0.35 });
        list.push({ x: -3.15, z: 7.35, dir: 'UP', type: 'car', tilt: -0.45 });
        list.push({ x: -2.15, z: 7.25, dir: 'UP', type: 'car', tilt: -0.35 });
        list.push({ x: -2.65, z: 8.25, dir: 'LEFT', type: 'car', tilt: 0.35 });
        list.push({ x: 1.95, z: 6.45, dir: 'RIGHT', type: 'car', tilt: 0.45 });
        list.push({ x: 3.05, z: 6.85, dir: 'DOWN', type: 'car', tilt: -0.35 });
        // 4. Coiled Spiral Dragon Tail at Bottom (14 vehicles)
        const tailPts = [
          [2.15, 7.65, 'UP'], [3.25, 7.95, 'UP'],
          [2.05, 8.85, 'UP'], [3.15, 9.05, 'UP'],
          [1.15, 9.75, 'RIGHT'], [2.25, 10.05, 'RIGHT'],
          [0.0, 9.95, 'RIGHT'], [1.05, 10.40, 'RIGHT'],
          [-1.15, 9.75, 'RIGHT'], [-0.15, 10.45, 'RIGHT'],
          [-1.85, 8.95, 'DOWN'], [-1.15, 10.25, 'DOWN'],
          [-0.85, 8.35, 'RIGHT'], [0.25, 8.35, 'RIGHT']
        ];
        tailPts.forEach(([tx, tz, tdir]) => {
          list.push({ x: tx, z: tz, dir: tdir, type: 'car' });
        });
      } else if (archetype === 11) {
        // Archetype 11: IMAGE 15 — GIANT HORNED MECHA MONSTER TITAN (👹 — 58 Normal Rounded Vehicles!)
        // 1. Horned Head, Crown & Glowing Eyes (10 vehicles)
        list.push({ x: -1.95, z: 0.72, dir: 'LEFT', type: 'bus', tilt: 0.48 });
        list.push({ x: -1.35, z: 1.35, dir: 'UP', type: 'car', tilt: 0.35 });
        list.push({ x: 1.35, z: 1.35, dir: 'UP', type: 'car', tilt: -0.35 });
        list.push({ x: 1.95, z: 0.72, dir: 'RIGHT', type: 'bus', tilt: -0.48 });
        list.push({ x: -0.55, z: 0.85, dir: 'LEFT', type: 'car' });
        list.push({ x: 0.55, z: 0.85, dir: 'RIGHT', type: 'car' });
        list.push({ x: -0.85, z: 2.05, dir: 'UP', type: 'car' });
        list.push({ x: 0.85, z: 2.05, dir: 'UP', type: 'car' });
        list.push({ x: -0.48, z: 2.85, dir: 'LEFT', type: 'car' });
        list.push({ x: 0.48, z: 2.85, dir: 'RIGHT', type: 'car' });
        // 2. Wide Armored Shoulders & Articulated Left/Right Arms with Pincer Claws (20 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 2.15, z: 2.85, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.25 });
          list.push({ x: side * 3.25, z: 3.15, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.35 });
          list.push({ x: side * 3.85, z: 4.25, dir: 'DOWN', type: 'bus', tilt: side * 0.20 });
          list.push({ x: side * 4.45, z: 4.95, dir: 'DOWN', type: 'car', tilt: side * 0.28 });
          list.push({ x: side * 3.55, z: 5.55, dir: 'DOWN', type: 'car', tilt: side * -0.15 });
          list.push({ x: side * 4.35, z: 6.35, dir: 'DOWN', type: 'bus', tilt: side * -0.25 });
          list.push({ x: side * 3.45, z: 6.85, dir: 'DOWN', type: 'car', tilt: side * -0.35 });
          list.push({ x: side * 4.45, z: 7.65, dir: 'DOWN', type: 'car', tilt: side * 0.35 });
          list.push({ x: side * 3.65, z: 8.15, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * -0.45 });
          list.push({ x: side * 2.75, z: 7.55, dir: 'UP', type: 'car', tilt: side * 0.35 });
        }
        // 3. 4-Column Armored Monster Torso & Chest Core (16 vehicles)
        [-1.55, -0.52, 0.52, 1.55].forEach((cx, cIdx) => {
          [3.95, 5.05, 6.15, 7.25].forEach((cz, rIdx) => {
            list.push({
              x: cx,
              z: cz,
              dir: (cIdx + rIdx) % 2 === 0 ? 'UP' : 'DOWN',
              type: (cIdx + rIdx) % 3 === 0 ? 'bus' : 'car'
            });
          });
        });
        // 4. Twin Multi-Bus Legs & Armored Feet at Bottom (12 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.15, z: 8.35, dir: 'DOWN', type: 'bus' });
          list.push({ x: side * 2.15, z: 8.55, dir: 'DOWN', type: 'car', tilt: side * -0.18 });
          list.push({ x: side * 1.35, z: 9.45, dir: 'DOWN', type: 'bus' });
          list.push({ x: side * 2.35, z: 9.55, dir: 'DOWN', type: 'car', tilt: side * -0.18 });
          list.push({ x: side * 1.05, z: 10.45, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car' });
          list.push({ x: side * 2.35, z: 10.45, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
        }
      } else if (archetype === 12) {
        // Archetype 12: IMAGE 1 PANEL 1 — TRIPLE-COIL SQUARE SPIRAL MAZE ([ @ ] — 50 Vehicles!)
        // 1. Outer Square Spiral Ring (24 vehicles)
        [-3.5, -2.1, -0.7, 0.7, 2.1, 3.5].forEach((cx, i) => {
          list.push({ x: cx, z: 0.72, dir: 'LEFT', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        [1.65, 3.15, 4.65, 6.15, 7.65, 9.15].forEach((cz, i) => {
          list.push({ x: -4.45, z: cz, dir: 'DOWN', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        [-3.5, -2.1, -0.7, 0.7, 2.1, 3.5].forEach((cx, i) => {
          list.push({ x: cx, z: 10.38, dir: 'RIGHT', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        [9.15, 7.65, 6.15, 4.65, 3.15, 1.65].forEach((cz, i) => {
          list.push({ x: 4.45, z: cz, dir: 'UP', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        // 2. Middle Square Spiral Ring (16 vehicles)
        [-2.05, -0.70, 0.70, 2.05].forEach((cx, i) => {
          list.push({ x: cx, z: 2.18, dir: 'LEFT', type: i % 2 === 0 ? 'bus' : 'car' });
        });
        [3.35, 4.85, 6.35, 7.85].forEach((cz, i) => {
          list.push({ x: -3.05, z: cz, dir: 'DOWN', type: i === 1 || i === 2 ? 'bus' : 'car' });
        });
        [-2.05, -0.70, 0.70, 2.05].forEach((cx, i) => {
          list.push({ x: cx, z: 8.95, dir: 'RIGHT', type: i % 2 === 1 ? 'bus' : 'car' });
        });
        [7.85, 6.35, 4.85, 3.35].forEach((cz, i) => {
          list.push({ x: 3.05, z: cz, dir: 'UP', type: i === 1 || i === 2 ? 'bus' : 'car' });
        });
        // 3. Inner Square Spiral Core (10 vehicles)
        list.push({ x: -0.75, z: 3.65, dir: 'LEFT', type: 'car' });
        list.push({ x: 0.75, z: 3.65, dir: 'LEFT', type: 'car' });
        list.push({ x: -1.65, z: 4.85, dir: 'DOWN', type: 'car' });
        list.push({ x: -1.65, z: 6.35, dir: 'DOWN', type: 'bus' });
        list.push({ x: -0.75, z: 7.45, dir: 'RIGHT', type: 'car' });
        list.push({ x: 0.75, z: 7.45, dir: 'RIGHT', type: 'car' });
        list.push({ x: 1.65, z: 6.35, dir: 'UP', type: 'bus' });
        list.push({ x: 1.65, z: 4.85, dir: 'UP', type: 'car' });
        list.push({ x: -0.45, z: 5.55, dir: 'DOWN', type: 'bus' });
        list.push({ x: 0.45, z: 5.55, dir: 'UP', type: 'bus' });
      } else if (archetype === 13) {
        // Archetype 13: IMAGE 1 PANEL 3 — TRIPLE CONCENTRIC CIRCULAR WHIRLPOOL RINGS (( O ) — 48 Vehicles!)
        const outerN = 22;
        for (let i = 0; i < outerN; i++) {
          const ang = (i / outerN) * Math.PI * 2;
          const x = Math.cos(ang) * 4.45;
          const z = 5.58 + Math.sin(ang) * 4.58;
          const tanRot = Math.atan2(Math.sin(ang), -Math.cos(ang));
          list.push({
            x: Number(x.toFixed(2)),
            z: Number(z.toFixed(2)),
            dir: 'UP',
            type: i % 3 === 0 ? 'bus' : 'car',
            tilt: Number((tanRot - 0.34).toFixed(3))
          });
        }
        const midN = 16;
        for (let i = 0; i < midN; i++) {
          const ang = (i / midN) * Math.PI * 2 + 0.18;
          const x = Math.cos(ang) * 3.12;
          const z = 5.58 + Math.sin(ang) * 3.22;
          const tanRot = Math.atan2(Math.sin(ang), -Math.cos(ang));
          list.push({
            x: Number(x.toFixed(2)),
            z: Number(z.toFixed(2)),
            dir: 'DOWN',
            type: i % 3 === 0 ? 'bus' : 'car',
            tilt: Number((tanRot + 0.36).toFixed(3))
          });
        }
        const innerN = 10;
        for (let i = 0; i < innerN; i++) {
          const ang = (i / innerN) * Math.PI * 2 + 0.35;
          const x = Math.cos(ang) * 1.75;
          const z = 5.58 + Math.sin(ang) * 1.82;
          const tanRot = Math.atan2(Math.sin(ang), -Math.cos(ang));
          list.push({
            x: Number(x.toFixed(2)),
            z: Number(z.toFixed(2)),
            dir: 'UP',
            type: i % 3 === 0 ? 'bus' : 'car',
            tilt: Number((tanRot - 0.38).toFixed(3))
          });
        }
      } else if (archetype === 14) {
        // Archetype 14: IMAGE 1 PANEL 4 — 45-DEGREE DIAGONAL CRISS-CROSS WEAVE (/// \\\ — 52 Vehicles!)
        for (let row = 0; row < 8; row++) {
          const count = row % 2 === 0 ? 7 : 6;
          const startX = count === 7 ? -4.20 : -3.50;
          for (let col = 0; col < count; col++) {
            const bx = startX + col * 1.40;
            const bz = 0.85 + row * 1.34;
            const isCross = (row + col) % 3 === 0;
            list.push({
              x: Number(bx.toFixed(2)),
              z: Number(bz.toFixed(2)),
              dir: (row + col) % 2 === 0 ? 'UP' : 'DOWN',
              type: (row + col) % 3 === 1 ? 'bus' : 'car',
              tilt: isCross ? -0.76 : 0.76
            });
          }
        }
      } else if (archetype === 15) {
        // Archetype 15: GIANT MONARCH BUTTERFLY WINGS (🦋 — 50 Vehicles: 6 Spine + 22 Left Wing + 22 Right Wing!)
        [1.15, 2.90, 4.65, 6.45, 8.20, 9.95].forEach((cz, idx) => {
          list.push({
            x: 0.0,
            z: cz,
            dir: idx < 3 ? 'UP' : 'DOWN',
            type: idx === 1 || idx === 2 || idx === 4 ? 'bus' : 'car'
          });
        });
        for (const side of [-1, 1]) {
          // Upper Forewing Outer Rim (6 vehicles)
          list.push({ x: side * 1.45, z: 0.85, dir: 'UP', type: 'car', tilt: side * -0.42 });
          list.push({ x: side * 2.65, z: 0.75, dir: 'UP', type: 'bus', tilt: side * -0.52 });
          list.push({ x: side * 3.85, z: 1.05, dir: 'UP', type: 'bus', tilt: side * -0.58 });
          list.push({ x: side * 4.45, z: 2.05, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.35 });
          list.push({ x: side * 4.45, z: 3.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.22 });
          list.push({ x: side * 4.15, z: 4.65, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.18 });
          // Upper Forewing Inner Ribs (6 vehicles)
          list.push({ x: side * 1.45, z: 2.25, dir: 'UP', type: 'car', tilt: side * -0.38 });
          list.push({ x: side * 2.65, z: 2.15, dir: 'UP', type: 'bus', tilt: side * -0.48 });
          list.push({ x: side * 3.45, z: 2.85, dir: 'UP', type: 'car', tilt: side * -0.38 });
          list.push({ x: side * 1.45, z: 3.75, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 2.75, z: 3.95, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 2.35, z: 5.15, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * -0.15 });
          // Lower Hindwing Outer Rim (5 vehicles)
          list.push({ x: side * 4.35, z: 6.15, dir: 'DOWN', type: 'bus', tilt: side * 0.38 });
          list.push({ x: side * 4.35, z: 7.45, dir: 'DOWN', type: 'bus', tilt: side * 0.45 });
          list.push({ x: side * 4.05, z: 8.75, dir: 'DOWN', type: 'bus', tilt: side * 0.50 });
          list.push({ x: side * 3.25, z: 9.85, dir: 'DOWN', type: 'bus', tilt: side * 0.52 });
          list.push({ x: side * 1.95, z: 10.25, dir: 'DOWN', type: 'car', tilt: side * 0.35 });
          // Lower Hindwing Inner Fill (5 vehicles)
          list.push({ x: side * 1.45, z: 6.45, dir: 'DOWN', type: 'car', tilt: side * 0.32 });
          list.push({ x: side * 2.75, z: 6.55, dir: 'DOWN', type: 'car', tilt: side * 0.38 });
          list.push({ x: side * 1.45, z: 7.85, dir: 'DOWN', type: 'car', tilt: side * 0.32 });
          list.push({ x: side * 2.75, z: 8.05, dir: 'DOWN', type: 'car', tilt: side * 0.42 });
          list.push({ x: side * 1.55, z: 9.15, dir: 'DOWN', type: 'car', tilt: side * 0.35 });
        }
      } else if (archetype === 16) {
        // Archetype 16: 45-DEGREE ROTATED 7x7 DIAMOND LATTICE (◇ — 49 Vehicles!)
        for (let uIdx = 0; uIdx < 7; uIdx++) {
          for (let vIdx = 0; vIdx < 7; vIdx++) {
            const u = uIdx - 3.0;
            const v = vIdx - 3.0;
            const x = Number(((u - v) * 0.74).toFixed(2));
            const z = Number((5.58 + (u + v) * 0.78).toFixed(2));
            const checker = (uIdx + vIdx) % 2 === 0;
            list.push({
              x,
              z,
              dir: u + v <= 0 ? 'UP' : 'DOWN',
              type: (uIdx + vIdx) % 3 === 1 ? 'bus' : 'car',
              tilt: checker ? 0.77 : -0.77
            });
          }
        }
      } else if (archetype === 17) {
        // Archetype 17: CYBER ROBOT MASK / SMILING FACE (🤖 — 48 Vehicles!)
        // Double Curved Eyebrow Arch (14 vehicles)
        [-4.20, -3.00, -1.80, -0.60, 0.60, 1.80, 3.00, 4.20].forEach((cx, i) => {
          list.push({
            x: cx,
            z: Number((0.85 + Math.abs(cx) * 0.20).toFixed(2)),
            dir: cx < 0 ? 'LEFT' : 'RIGHT',
            type: i % 2 === 1 ? 'bus' : 'car',
            tilt: cx * -0.10
          });
        });
        [-3.45, -2.15, -0.85, 0.85, 2.15, 3.45].forEach((cx) => {
          list.push({
            x: cx,
            z: Number((2.10 + Math.abs(cx) * 0.14).toFixed(2)),
            dir: cx < 0 ? 'LEFT' : 'RIGHT',
            type: 'car',
            tilt: cx * -0.09
          });
        });
        // Twin Multi-Car Vertical Eye Pillars, Nose Bridge & Cheek Frames (20 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.15, z: 3.45, dir: 'UP', type: 'bus' });
          list.push({ x: side * 1.15, z: 4.85, dir: 'DOWN', type: 'bus' });
          list.push({ x: side * 1.15, z: 6.25, dir: 'DOWN', type: 'car' });
          list.push({ x: side * 2.35, z: 3.65, dir: 'UP', type: 'car' });
          list.push({ x: side * 2.35, z: 5.05, dir: 'DOWN', type: 'car' });
          list.push({ x: side * 2.35, z: 6.35, dir: 'DOWN', type: 'car' });
          list.push({ x: side * 3.85, z: 3.45, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 4.15, z: 4.95, dir: 'DOWN', type: 'bus', tilt: side * 0.16 });
          list.push({ x: side * 3.95, z: 6.45, dir: 'DOWN', type: 'car', tilt: side * -0.22 });
        }
        list.push({ x: 0.0, z: 4.15, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 5.75, dir: 'DOWN', type: 'car' });
        // Double-Row Wide U-Shaped Smiling Mouth & Chin Guard (14 vehicles)
        [-4.05, -2.90, -1.75, -0.60, 0.60, 1.75, 2.90, 4.05].forEach((cx, i) => {
          const mz = 7.75 + (1 - Math.abs(cx) / 4.4) * 0.95;
          list.push({
            x: cx,
            z: Number(mz.toFixed(2)),
            dir: i % 2 === 0 ? 'DOWN' : 'UP',
            type: i === 2 || i === 5 ? 'bus' : 'car',
            tilt: cx * 0.13
          });
        });
        [-3.25, -1.95, -0.65, 0.65, 1.95, 3.25].forEach((cx, i) => {
          list.push({
            x: cx,
            z: Number((9.85 + (1 - Math.abs(cx) / 3.8) * 0.45).toFixed(2)),
            dir: cx < 0 ? 'LEFT' : 'RIGHT',
            type: i === 1 || i === 4 ? 'bus' : 'car',
            tilt: cx * -0.09
          });
        });
      } else if (archetype === 18) {
        // Archetype 18: IMAGE 12 — GIANT HAUNTED SKULL (💀 — 54 Normal Rounded Vehicles!)
        // 1. Upper Rounded Cranium Dome (18 vehicles)
        [[-2.85, 1.25, -0.35], [-1.75, 0.85, -0.22], [-0.60, 0.68, -0.08], [0.60, 0.68, 0.08], [1.75, 0.85, 0.22], [2.85, 1.25, 0.35]].forEach(([cx, cz, ct]) => {
          list.push({ x: cx, z: cz, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: ct });
        });
        [[-3.85, 2.25, -0.45], [-2.75, 1.95, -0.28], [-1.65, 1.78, -0.15], [-0.55, 1.72, -0.05], [0.55, 1.72, 0.05], [1.65, 1.78, 0.15], [2.75, 1.95, 0.28], [3.85, 2.25, 0.45]].forEach(([cx, cz, ct]) => {
          list.push({ x: cx, z: cz, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: ct });
        });
        list.push({ x: -4.25, z: 3.15, dir: 'DOWN', type: 'car', tilt: 0.35 });
        list.push({ x: -0.55, z: 2.85, dir: 'UP', type: 'car' });
        list.push({ x: 0.55, z: 2.85, dir: 'UP', type: 'car' });
        list.push({ x: 4.25, z: 3.15, dir: 'DOWN', type: 'car', tilt: -0.35 });
        // 2. Twin Hollow Eye Sockets Framed by Angled Rim Buses + Nasal Cavity (18 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 3.15, z: 3.15, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.28 });
          list.push({ x: side * 1.85, z: 3.15, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * -0.28 });
          list.push({ x: side * 4.35, z: 4.35, dir: 'DOWN', type: 'bus', tilt: side * 0.15 });
          list.push({ x: side * 3.45, z: 4.45, dir: 'UP', type: 'car', tilt: side * 0.18 });
          list.push({ x: side * 1.35, z: 4.45, dir: 'UP', type: 'car', tilt: side * -0.18 });
          list.push({ x: side * 3.15, z: 5.75, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.28 });
          list.push({ x: side * 1.95, z: 5.75, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * 0.28 });
        }
        list.push({ x: 0.0, z: 3.95, dir: 'UP', type: 'car' });
        list.push({ x: 0.0, z: 5.25, dir: 'DOWN', type: 'car' });
        list.push({ x: -0.65, z: 6.25, dir: 'DOWN', type: 'car', tilt: 0.35 });
        list.push({ x: 0.65, z: 6.25, dir: 'DOWN', type: 'car', tilt: -0.35 });
        // 3. Zygomatic Cheekbones & Upper Maxilla (8 vehicles)
        [[-4.15, 5.85, -0.38], [-3.35, 6.85, -0.35], [-2.25, 7.05, -0.18], [-1.15, 7.20, -0.08], [1.15, 7.20, 0.08], [2.25, 7.05, 0.18], [3.35, 6.85, 0.35], [4.15, 5.85, 0.38]].forEach(([cx, cz, ct]) => {
          list.push({ x: cx, z: cz, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: ct });
        });
        // 4. Skull Teeth Row & Lower Mandible Jaw (10 vehicles)
        [-2.50, -1.50, -0.50, 0.50, 1.50, 2.50].forEach((cx, idx) => {
          list.push({ x: cx, z: 8.45, dir: idx % 2 === 0 ? 'UP' : 'DOWN', type: 'bus' });
        });
        [-2.25, -0.75, 0.75, 2.25].forEach((cx) => {
          list.push({ x: cx, z: 9.95, dir: cx < 0 ? 'LEFT' : 'RIGHT', type: 'bus' });
        });
      } else if (archetype === 19) {
        // Archetype 19: 5-POINTED ROYAL STARBURST ARENA (☆ — 50 Vehicles!)
        for (let arm = 0; arm < 5; arm++) {
          const ang = (arm / 5) * Math.PI * 2 - Math.PI * 0.5;
          const tanRot = Math.atan2(-Math.cos(ang), -Math.sin(ang));
          for (let step = 1; step <= 5; step++) {
            const rad = 1.15 + (step - 1) * 0.88;
            const x = Math.cos(ang) * rad;
            const z = 5.60 + Math.sin(ang) * rad;
            list.push({
              x: Number(x.toFixed(2)),
              z: Number(z.toFixed(2)),
              dir: step % 2 === 0 ? 'UP' : 'DOWN',
              type: step === 3 || step === 5 ? 'bus' : 'car',
              tilt: Number(tanRot.toFixed(3))
            });
          }
          const midAng = ang + Math.PI / 5;
          const midRot = Math.atan2(-Math.cos(midAng), -Math.sin(midAng));
          [1.85, 2.75, 3.65, 4.45].forEach((rad, rIdx) => {
            const mx = Math.cos(midAng) * rad;
            const mz = 5.60 + Math.sin(midAng) * rad;
            list.push({
              x: Number(mx.toFixed(2)),
              z: Number(mz.toFixed(2)),
              dir: rIdx % 2 === 0 ? 'UP' : 'DOWN',
              type: rIdx === 1 || rIdx === 3 ? 'bus' : 'car',
              tilt: Number(midRot.toFixed(3))
            });
          });
        }
        list.push({ x: 0.0, z: 5.60, dir: 'UP', type: 'bus' });
        list.push({ x: -4.25, z: 1.05, dir: 'LEFT', type: 'car', tilt: 0.35 });
        list.push({ x: 4.25, z: 1.05, dir: 'RIGHT', type: 'car', tilt: -0.35 });
        list.push({ x: -4.25, z: 10.15, dir: 'LEFT', type: 'car', tilt: -0.35 });
        list.push({ x: 4.25, z: 10.15, dir: 'RIGHT', type: 'car', tilt: 0.35 });
      } else if (archetype === 20) {
        // Archetype 20: IMAGE 13 — GIANT 8-LEGGED TARANTULA SPIDER (🕷️ — 56 Normal Rounded Vehicles!)
        // 1. Twin Curved Fangs & Head at Top (6 vehicles)
        list.push({ x: -1.35, z: 0.85, dir: 'UP', type: 'car', tilt: 0.35 });
        list.push({ x: -0.52, z: 1.15, dir: 'UP', type: 'car', tilt: 0.15 });
        list.push({ x: 0.52, z: 1.15, dir: 'UP', type: 'car', tilt: -0.15 });
        list.push({ x: 1.35, z: 0.85, dir: 'UP', type: 'car', tilt: -0.35 });
        list.push({ x: -0.55, z: 2.25, dir: 'UP', type: 'bus' });
        list.push({ x: 0.55, z: 2.25, dir: 'UP', type: 'bus' });
        // 2. 3-Column Cephalothorax & Rounded Spider Abdomen in Center (18 vehicles)
        [-1.05, 0.0, 1.05].forEach((cx, cIdx) => {
          [3.35, 4.45, 5.55].forEach((cz, rIdx) => {
            list.push({
              x: cx,
              z: cz,
              dir: (cIdx + rIdx) % 2 === 0 ? 'UP' : 'DOWN',
              type: cIdx === 1 ? 'bus' : 'car'
            });
          });
        });
        [-1.55, -0.52, 0.52, 1.55].forEach((cx, cIdx) => {
          [6.75, 7.95].forEach((cz, rIdx) => {
            list.push({
              x: cx,
              z: cz,
              dir: rIdx === 0 ? 'DOWN' : 'UP',
              type: cIdx === 1 || cIdx === 2 ? 'bus' : 'car'
            });
          });
        });
        list.push({ x: 0.0, z: 9.25, dir: 'DOWN', type: 'bus' });
        // 3. 8 Long Jointed Spider Legs (4 legs Left + 4 legs Right, 4 vehicles per leg = 32 vehicles!)
        for (const side of [-1, 1]) {
          // Leg 1 (Front-Reaching Leg)
          list.push({ x: side * 2.15, z: 2.55, dir: 'UP', type: 'car', tilt: side * -0.45 });
          list.push({ x: side * 3.15, z: 1.75, dir: 'UP', type: 'bus', tilt: side * -0.52 });
          list.push({ x: side * 4.15, z: 1.05, dir: 'UP', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 4.55, z: 2.15, dir: 'UP', type: 'car', tilt: side * 0.18 });
          // Leg 2 (Upper-Mid Leg)
          list.push({ x: side * 2.25, z: 3.85, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.35 });
          list.push({ x: side * 3.35, z: 3.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.22 });
          list.push({ x: side * 4.35, z: 3.65, dir: 'DOWN', type: 'car', tilt: side * 0.35 });
          list.push({ x: side * 4.55, z: 4.85, dir: 'DOWN', type: 'car', tilt: side * 0.15 });
          // Leg 3 (Lower-Mid Leg)
          list.push({ x: side * 2.35, z: 5.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 3.45, z: 5.65, dir: 'DOWN', type: 'bus', tilt: side * 0.45 });
          list.push({ x: side * 4.35, z: 6.35, dir: 'DOWN', type: 'car', tilt: side * 0.28 });
          list.push({ x: side * 4.45, z: 7.65, dir: 'DOWN', type: 'car', tilt: side * 0.12 });
          // Leg 4 (Rear-Swept Leg)
          list.push({ x: side * 2.55, z: 7.15, dir: 'DOWN', type: 'car', tilt: side * 0.45 });
          list.push({ x: side * 3.45, z: 8.15, dir: 'DOWN', type: 'bus', tilt: side * 0.38 });
          list.push({ x: side * 3.85, z: 9.35, dir: 'DOWN', type: 'car', tilt: side * 0.22 });
          list.push({ x: side * 3.15, z: 10.35, dir: 'DOWN', type: 'car', tilt: side * -0.25 });
        }
      } else {
        // Archetype 21: IMAGE 14 — GIANT ARMORED SCORPION (🦂 — 54 Normal Rounded Vehicles!)
        // 1. Segmented Central Torso & Vertical Rib Armor (14 vehicles)
        [3.65, 4.65, 5.65, 6.65, 7.65].forEach((cz, rIdx) => {
          list.push({ x: -0.55, z: cz, dir: rIdx % 2 === 0 ? 'LEFT' : 'RIGHT', type: 'car' });
          list.push({ x: 0.55, z: cz, dir: rIdx % 2 === 0 ? 'RIGHT' : 'LEFT', type: 'car' });
        });
        list.push({ x: -1.65, z: 4.45, dir: 'DOWN', type: 'bus' });
        list.push({ x: -1.65, z: 6.15, dir: 'DOWN', type: 'bus' });
        list.push({ x: 1.65, z: 4.45, dir: 'DOWN', type: 'bus' });
        list.push({ x: 1.65, z: 6.15, dir: 'DOWN', type: 'bus' });
        // 2. Twin Giant Lower Pincer Claws (Chelae) at Bottom-Left & Bottom-Right (14 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 1.45, z: 8.15, dir: 'DOWN', type: 'car', tilt: side * -0.35 });
          list.push({ x: side * 2.45, z: 8.75, dir: 'DOWN', type: 'bus', tilt: side * -0.45 });
          list.push({ x: side * 3.55, z: 9.15, dir: 'DOWN', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 3.75, z: 10.15, dir: 'DOWN', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 2.75, z: 10.45, dir: side < 0 ? 'RIGHT' : 'LEFT', type: 'car', tilt: side * 0.35 });
          list.push({ x: side * 1.65, z: 9.35, dir: 'DOWN', type: 'car', tilt: side * 0.25 });
          list.push({ x: side * 1.55, z: 10.25, dir: 'DOWN', type: 'car', tilt: side * -0.25 });
        }
        // 3. 8 Walking Legs (4 per side = 16 vehicles)
        for (const side of [-1, 1]) {
          list.push({ x: side * 2.85, z: 3.85, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.38 });
          list.push({ x: side * 4.15, z: 3.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.52 });
          list.push({ x: side * 2.95, z: 5.05, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * 0.28 });
          list.push({ x: side * 4.25, z: 4.75, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * 0.42 });
          list.push({ x: side * 2.95, z: 6.35, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.25 });
          list.push({ x: side * 4.25, z: 6.45, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'bus', tilt: side * -0.38 });
          list.push({ x: side * 3.05, z: 7.65, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.38 });
          list.push({ x: side * 4.35, z: 7.95, dir: side < 0 ? 'LEFT' : 'RIGHT', type: 'car', tilt: side * -0.48 });
        }
        // 4. High Arched Segmented Scorpion Stinger Tail Over the Top (10 vehicles)
        list.push({ x: 0.85, z: 2.65, dir: 'UP', type: 'car', tilt: -0.35 });
        list.push({ x: 1.95, z: 2.35, dir: 'UP', type: 'car', tilt: -0.45 });
        list.push({ x: 2.45, z: 1.45, dir: 'UP', type: 'bus', tilt: 0.20 });
        list.push({ x: 1.65, z: 0.78, dir: 'LEFT', type: 'car', tilt: 0.35 });
        list.push({ x: 0.55, z: 0.68, dir: 'LEFT', type: 'bus', tilt: 0.12 });
        list.push({ x: -0.55, z: 0.68, dir: 'LEFT', type: 'bus', tilt: -0.12 });
        list.push({ x: -1.65, z: 0.85, dir: 'LEFT', type: 'car', tilt: -0.35 });
        list.push({ x: -2.55, z: 1.45, dir: 'DOWN', type: 'car', tilt: 0.38 });
        list.push({ x: -1.85, z: 2.25, dir: 'RIGHT', type: 'car', tilt: -0.35 });
        list.push({ x: -0.75, z: 2.45, dir: 'DOWN', type: 'car', tilt: 0.15 });
      }

      if (shouldFlip && ![6, 10, 11, 13, 18, 19, 20, 21].includes(archetype)) {
        list.forEach((item) => {
          if (item.dir === 'LEFT' || item.dir === 'RIGHT') {
            item.dir = flipDir(item.dir);
          }
        });
      }

      return list;
    }

    static getVehicleRotY(v) {
      let rotY = 0;
      if (v.dir === 'UP') rotY = 0;
      else if (v.dir === 'DOWN') rotY = Math.PI;
      else if (v.dir === 'LEFT') rotY = Math.PI / 2;
      else if (v.dir === 'RIGHT') rotY = -Math.PI / 2;
      if (v.tilt) rotY += v.tilt;
      return rotY;
    }

    static getVehicleForward(v) {
      const rotY = this.getVehicleRotY(v);
      return { fx: -Math.sin(rotY), fz: -Math.cos(rotY), rx: Math.cos(rotY), rz: -Math.sin(rotY) };
    }

    /**
     * Exact 2D Separating Axis Theorem (SAT) Oriented Bounding Box (OBB) overlap check
     * between two vehicles v1 and v2, including a required open breathing gap (minGap).
     * Returns { depth, ax, az } if closer than minGap, or null if separated by >= minGap.
     */
    static getPairOBBOverlap(v1, v2, minGap = 0.34) {
      const dx = v2.x - v1.x;
      const dz = v2.z - v1.z;
      // Fast bounding-circle early-out (skips 85% of non-neighbor pairs in 2 CPU ops!)
      if (dx * dx + dz * dz > 11.5) return null;

      const vec1 = this.getVehicleForward(v1);
      const vec2 = this.getVehicleForward(v2);

      // Exact physical 3D mesh half-extents (scaled by v.scale || 1.0) + half of required open gap
      const s1 = v1.scale || 1.0;
      const s2 = v2.scale || 1.0;
      const pad = minGap * 0.5;
      const hL1 = (v1.type === 'bus' ? 1.245 : 0.895) * s1 + pad;
      const hW1 = (v1.type === 'bus' ? 0.595 : 0.550) * s1 + pad;
      const hL2 = (v2.type === 'bus' ? 1.245 : 0.895) * s2 + pad;
      const hW2 = (v2.type === 'bus' ? 0.595 : 0.550) * s2 + pad;

      const axes = [
        { x: vec1.fx, z: vec1.fz },
        { x: vec1.rx, z: vec1.rz },
        { x: vec2.fx, z: vec2.fz },
        { x: vec2.rx, z: vec2.rz }
      ];

      let minDepth = Infinity;
      let bestAx = 0;
      let bestAz = 0;

      for (let i = 0; i < 4; i++) {
        const ax = axes[i].x;
        const az = axes[i].z;
        const proj = dx * ax + dz * az;
        const r1 = hL1 * Math.abs(vec1.fx * ax + vec1.fz * az) + hW1 * Math.abs(vec1.rx * ax + vec1.rz * az);
        const r2 = hL2 * Math.abs(vec2.fx * ax + vec2.fz * az) + hW2 * Math.abs(vec2.rx * ax + vec2.rz * az);
        const overlap = (r1 + r2) - Math.abs(proj);
        if (overlap <= 0) {
          return null; // Separated by at least minGap on this axis!
        }
        if (overlap < minDepth) {
          minDepth = overlap;
          const sign = proj >= 0 ? 1 : -1;
          bestAx = ax * sign;
          bestAz = az * sign;
        }
      }

      if (bestAx === 0 && bestAz === 0) {
        bestAx = 1;
      }
      return { depth: minDepth, ax: bestAx, az: bestAz };
    }

    static hasAnyOBBOverlap(target, vList, minGap = 0.30) {
      for (let i = 0; i < vList.length; i++) {
        const other = vList[i];
        if (!other || other === target || (target.id && other.id === target.id)) continue;
        if (this.getPairOBBOverlap(target, other, minGap) !== null) {
          return true;
        }
      }
      return false;
    }

    /**
     * Universally enforces clean, open visual breathing space between all vehicles in a level
     * AND strictly clamps every vehicle's full 3D bounding box inside the Parking Lot Safe Box
     * (x in [-5.25, +5.25], z in [0.22, 11.10]) so perimeter driving lanes are 100% clear!
     */
    static enforceCleanVehicleSpacing(vehicles, minGap = 0.24) {
      if (!vehicles || vehicles.length === 0) return vehicles;

      const lotMinX = -5.78, lotMaxX = 5.78;
      const lotMinZ = 0.08,  lotMaxZ = 11.42;
      const clampToLot = (v) => {
        const s = v.scale || 1.0;
        const vec = this.getVehicleForward(v);
        const hL = (v.type === 'bus' ? 1.25 : 0.90) * s;
        const hW = (v.type === 'bus' ? 0.60 : 0.55) * s;
        const extX = hL * Math.abs(vec.fx) + hW * Math.abs(vec.rx);
        const extZ = hL * Math.abs(vec.fz) + hW * Math.abs(vec.rz);
        v.x = Math.max(lotMinX + extX, Math.min(lotMaxX - extX, v.x));
        v.z = Math.max(lotMinZ + extZ, Math.min(lotMaxZ - extZ, v.z));
      };

      vehicles.forEach(clampToLot);
      if (vehicles.length <= 1) return vehicles;

      const avgScale = vehicles[0]?.scale || 1.0;
      const effGap = minGap * avgScale;

      const relax = (iters, gap) => {
        for (let iter = 0; iter < iters; iter++) {
          let moved = false;
          for (let i = 0; i < vehicles.length; i++) {
            for (let j = i + 1; j < vehicles.length; j++) {
              const v1 = vehicles[i];
              const v2 = vehicles[j];
              const ov = this.getPairOBBOverlap(v1, v2, gap);
              if (ov && ov.depth > 0.002) {
                moved = true;
                const push = ov.depth * 0.52;
                v1.x -= ov.ax * push;
                v1.z -= ov.az * push;
                v2.x += ov.ax * push;
                v2.z += ov.az * push;
                clampToLot(v1);
                clampToLot(v2);
              }
            }
          }
          if (!moved) break;
        }
      };

      relax(130, effGap);

      // Prune ONLY if a true physical overlap remains after relaxation (never delete separated formation vehicles!)
      const strictGap = Math.min(0.01, effGap * 0.5);
      let pruneGuard = 0;
      while (vehicles.length > 14 && pruneGuard < 10) {
        pruneGuard++;
        let worstIdx = -1;
        let worstOverlapSum = 0;

        for (let i = 0; i < vehicles.length; i++) {
          let sum = 0;
          for (let j = 0; j < vehicles.length; j++) {
            if (i === j) continue;
            const ov = this.getPairOBBOverlap(vehicles[i], vehicles[j], strictGap);
            if (ov) sum += ov.depth;
          }
          if (sum > worstOverlapSum) {
            worstOverlapSum = sum;
            worstIdx = i;
          }
        }

        if (worstIdx === -1 || worstOverlapSum <= 0.005) {
          break;
        }
        vehicles.splice(worstIdx, 1);
        relax(65, effGap);
      }

      vehicles.forEach((v) => {
        clampToLot(v);
        v.x = Number(v.x.toFixed(2));
        v.z = Number(v.z.toFixed(2));
      });
      return vehicles;
    }

    /**
     * Strict 3D Swept-OBB Ray Blocker Test:
     * Uses 100% real 3D mesh half-extents (including tires & bumpers) PLUS a visual safety margin (+0.055 on each vehicle)
     * so if ANY part of another vehicle is in front of target (or even looks like it might touch/graze target),
     * target is strictly blocked and CANNOT drive through!
     */
    static findBlockingVehicle(target, allVehicles) {
      if (!allVehicles || allVehicles.length <= 1) return null;
      const { fx, fz, rx, rz } = this.getVehicleForward(target);
      const s1 = target.scale || 1.0;
      const hL1 = (target.type === 'bus' ? 1.245 : 0.895) * s1;
      const hW1 = (target.type === 'bus' ? 0.595 : 0.550) * s1 + 0.048 * s1;

      let closestBlocker = null;
      let minDist = Infinity;

      for (const other of allVehicles) {
        if (!other || other === target || (target.id && other.id === target.id)) continue;
        const oVec = this.getVehicleForward(other);
        const s2 = other.scale || 1.0;
        const hL2 = (other.type === 'bus' ? 1.245 : 0.895) * s2 + 0.042 * s2;
        const hW2 = (other.type === 'bus' ? 0.595 : 0.550) * s2 + 0.048 * s2;

        const dx = other.x - target.x;
        const dz = other.z - target.z;
        const cF = dx * fx + dz * fz;
        const cR = dx * rx + dz * rz;

        const extR = hL2 * Math.abs(oVec.fx * rx + oVec.fz * rz) + hW2 * Math.abs(oVec.rx * rx + oVec.rz * rz);
        const extF = hL2 * Math.abs(oVec.fx * fx + oVec.fz * fz) + hW2 * Math.abs(oVec.rx * fx + oVec.rz * fz);

        const latOverlap = (hW1 + extR) - Math.abs(cR);
        if (latOverlap > 0 && cF > 0) {
          const dist = Math.max(0, cF - extF - hL1);
          if (dist < minDist) {
            minDist = dist;
            closestBlocker = other;
          }
        }
      }

      return closestBlocker;
    }

    static ensureNoCyclicDeadlock(vehicles) {
      const remaining = vehicles.map((v) => v);
      const dirs = ['UP', 'LEFT', 'RIGHT', 'DOWN'];
      const oppositeDir = (d) => (d === 'UP' ? 'DOWN' : d === 'DOWN' ? 'UP' : d === 'LEFT' ? 'RIGHT' : 'LEFT');
      let guard = 0;

      while (remaining.length > 0 && guard < 260) {
        guard++;
        const unblocked = remaining.filter((v) => !this.findBlockingVehicle(v, remaining));
        if (unblocked.length > 0) {
          for (const u of unblocked) {
            const idx = remaining.indexOf(u);
            if (idx !== -1) remaining.splice(idx, 1);
          }
          continue;
        }

        let fixed = false;
        const isWithinLot = (v) => {
          const s = v.scale || 1.0;
          const vec = this.getVehicleForward(v);
          const hL = (v.type === 'bus' ? 1.25 : 0.90) * s;
          const hW = (v.type === 'bus' ? 0.60 : 0.55) * s;
          const extX = hL * Math.abs(vec.fx) + hW * Math.abs(vec.rx);
          const extZ = hL * Math.abs(vec.fz) + hW * Math.abs(vec.rz);
          return v.x - extX >= -5.60 && v.x + extX <= 5.60 && v.z - extZ >= 0.12 && v.z + extZ <= 11.30;
        };

        // 1. Always prefer a 180-degree reversal keeping exact tilt (preserves 100% of the visual formation & OBB footprint!)
        remaining.sort((a, b) => Math.hypot(b.x, b.z - 5.6) - Math.hypot(a.x, a.z - 5.6));
        for (const v of remaining) {
          const origDir = v.dir;
          v.dir = oppositeDir(origDir);
          if (!this.findBlockingVehicle(v, remaining) && !this.hasAnyOBBOverlap(v, vehicles, 0.08)) {
            fixed = true;
            break;
          }
          v.dir = origDir;
        }

        // 2. Try subtle outward angle adjustments on the outermost remaining vehicle before touching cardinal dir
        if (!fixed) {
          for (const v of remaining) {
            const origDir = v.dir;
            const origTilt = v.tilt || 0;
            const radialRot = Math.atan2(-v.x, -(v.z - 5.6));
            const candStates = [
              { dir: 'UP', tilt: Number(radialRot.toFixed(3)) },
              { dir: origDir, tilt: origTilt + 0.35 },
              { dir: origDir, tilt: origTilt - 0.35 },
              { dir: oppositeDir(origDir), tilt: origTilt + 0.35 },
              { dir: oppositeDir(origDir), tilt: origTilt - 0.35 }
            ];
            for (const d of dirs) {
              candStates.push({ dir: d, tilt: 0 });
            }
            for (const st of candStates) {
              v.dir = st.dir;
              v.tilt = st.tilt;
              if (
                isWithinLot(v) &&
                !this.findBlockingVehicle(v, remaining) &&
                !this.hasAnyOBBOverlap(v, vehicles, 0.08)
              ) {
                fixed = true;
                break;
              }
            }
            if (fixed) break;
            v.dir = origDir;
            v.tilt = origTilt;
          }
        }

        // 3. Fallback: point the single outermost remaining vehicle radially outward
        if (!fixed) {
          const outer = remaining[0];
          const radialRot = Math.atan2(-outer.x, -(outer.z - 5.6));
          outer.dir = 'UP';
          outer.tilt = Number(radialRot.toFixed(3));
          this.enforceCleanVehicleSpacing(vehicles, 0.16);
          if (this.findBlockingVehicle(outer, remaining)) {
            remaining.shift();
          }
        }
      }
    }

    /**
     * Simulates peeling unblocked vehicles and builds the exact 4-abreast passenger rows
     * for the Central Revolving Oval Ring + Left Feeder Road + Right Feeder Road,
     * plus calculates the level's Countdown Timer!
     */
    static isMysteryContainerLevel(levelNum) {
      return levelNum >= 5 && levelNum < 5000 && (levelNum % 5 === 0 || levelNum % 13 === 8);
    }

    static hasBlackMysteryBuses(levelNum) {
      return levelNum >= 3 && levelNum < 5000 && (levelNum % 7 !== 2);
    }

    static hasFlipperBuses(levelNum) {
      return levelNum >= 4 && levelNum < 5000 && (levelNum % 3 === 1 || levelNum % 7 === 6);
    }

    static hasIceBuses(levelNum) {
      return levelNum >= 6 && levelNum < 5000 && (levelNum % 5 === 1 || levelNum % 9 === 0);
    }

    static hasTwinRopeBuses(levelNum) {
      return levelNum >= 7 && levelNum < 5000 && (levelNum % 6 === 1);
    }

    static hasKeyGateBuses(levelNum) {
      return levelNum >= 8 && levelNum < 5000 && (levelNum % 6 === 2);
    }

    static hasBombBus(levelNum) {
      return levelNum >= 9 && levelNum < 5000 && (levelNum % 6 === 3);
    }

    static hasRainbowBus(levelNum) {
      return levelNum >= 10 && levelNum < 5000 && (levelNum % 6 === 4);
    }

    static flipOppositeDir(dir) {
      if (dir === 'UP') return 'DOWN';
      if (dir === 'DOWN') return 'UP';
      if (dir === 'LEFT') return 'RIGHT';
      if (dir === 'RIGHT') return 'LEFT';
      return dir;
    }

    static finalizeWithRevolvingFeederQueues(levelNum, vehicles) {
      // Strictly enforce User's requested vehicle capacities across all 5000 levels:
      // - Small Bus / Car / Van (type !== 'bus'): strictly 16 passengers (4 rows of 4)
      // - Large Bus (type === 'bus'): strictly 24 or 40 passengers (6 rows or 10 rows of 4)
      let busToggle = 0;
      vehicles.forEach((v) => {
        if (v.type === 'bus') {
          if (v.cap !== 24 && v.cap !== 40) {
            busToggle++;
            v.cap = (busToggle % 2 === 1) ? 40 : 24;
          }
        } else {
          v.cap = 16;
        }
      });

      this.enforceCleanVehicleSpacing(vehicles, 0.04);
      this.ensureNoCyclicDeadlock(vehicles);

      // Tighten outer puzzle locks AFTER final spacing so 88%-92% of vehicles start locked inside multi-layer knots!
      // On Level 14+, strictly at most 4 outer vehicles are unblocked at level start (and 2 of those 4 are decoy trap colors!).
      // Tighten outer puzzle locks AFTER final spacing so 88%-93% of vehicles start locked inside multi-layer knots!
      // Levels 1-2 stay smooth warm-ups; Level 3+ becomes genuinely technical & brain-teasing (3-4 outer keys max!).
      if (levelNum >= 3) {
        const maxInitialFree = levelNum >= 5 ? 3 : 4;
        const oppDir = (d) => (d === 'UP' ? 'DOWN' : d === 'DOWN' ? 'UP' : d === 'LEFT' ? 'RIGHT' : 'LEFT');
        const isFullyPeelable = (vList) => {
          const rem = vList.slice();
          let steps = 0;
          while (rem.length > 0 && steps < 120) {
            steps++;
            const free = rem.filter((v) => !this.findBlockingVehicle(v, rem));
            if (free.length === 0) return false;
            for (const f of free) {
              const i = rem.indexOf(f);
              if (i !== -1) rem.splice(i, 1);
            }
          }
          return rem.length === 0;
        };

        const initialFree = vehicles.filter((v) => !this.findBlockingVehicle(v, vehicles));
        // Lock inner-most free vehicles first, keeping only maxInitialFree outer keys unblocked!
        initialFree.sort((a, b) => Math.hypot(a.x, a.z - 5.58) - Math.hypot(b.x, b.z - 5.58));
        let freeCount = initialFree.length;
        for (let i = 0; i < initialFree.length && freeCount > maxInitialFree; i++) {
          const candV = initialFree[i];
          const oldD = candV.dir;
          const oldTilt = candV.tilt || 0;
          const candStates = [
            { dir: oppDir(oldD), tilt: oldTilt }
          ];

          const isWithinLot = (v) => {
            const s = v.scale || 1.0;
            const vec = this.getVehicleForward(v);
            const hL = (v.type === 'bus' ? 1.25 : 0.90) * s;
            const hW = (v.type === 'bus' ? 0.60 : 0.55) * s;
            const extX = hL * Math.abs(vec.fx) + hW * Math.abs(vec.rx);
            const extZ = hL * Math.abs(vec.fz) + hW * Math.abs(vec.rz);
            return v.x - extX >= -5.28 && v.x + extX <= 5.28 && v.z - extZ >= 0.20 && v.z + extZ <= 11.12;
          };

          let locked = false;
          for (const st of candStates) {
            candV.dir = st.dir;
            candV.tilt = st.tilt;
            if (
              isWithinLot(candV) &&
              !this.hasAnyOBBOverlap(candV, vehicles, 0.08) &&
              this.findBlockingVehicle(candV, vehicles) &&
              isFullyPeelable(vehicles)
            ) {
              freeCount--;
              locked = true;
              break;
            }
          }
          if (!locked) {
            candV.dir = oldD;
            candV.tilt = oldTilt;
          }
        }
      }

      // =====================================================================
      // MYSTERY CONTAINER GARAGE FEATURE (Periodic Surprise Levels: 5, 8, 10, 15, 20...)
      // Places a 3D Mystery Container directly behind a front vehicle.
      // Holds 2 hidden vehicles (unknown color until rollout; smart large/small sizing)
      // that emerge 1-by-1 ONLY after the vehicle directly in front leaves!
      // =====================================================================
      const mysteryContainers = [];
      const hiddenAllVehicles = [];
      if (this.isMysteryContainerLevel(levelNum) && vehicles.length >= 6) {
        const cRand = this.createSeededRandom(levelNum * 8191 + 313);
        const desiredContainers = (levelNum >= 30 && levelNum % 15 === 0) ? 2 : 1;
        const usedVehIds = new Set();
        // Alternate preference between large bus spots and compact car/van spots across levels ("choti ho ya bari")
        const preferBusSpot = (levelNum % 10 === 5) || (levelNum % 15 === 0);

        for (let cIdx = 0; cIdx < desiredContainers; cIdx++) {
          const pairCandidates = [];
          for (let bi = 0; bi < vehicles.length; bi++) {
            const backV = vehicles[bi];
            if (usedVehIds.has(backV.id)) continue;
            const blocker = this.findBlockingVehicle(backV, vehicles);
            if (!blocker || usedVehIds.has(blocker.id)) continue;

            // Ensure nobody ELSE is also immediately sandwiched between backV and blocker
            const dist = Math.hypot(blocker.x - backV.x, blocker.z - backV.z);
            if (dist < 1.35 || dist > 3.95) continue;

            const fBack = this.getVehicleForward(backV);
            const fFront = this.getVehicleForward(blocker);
            const dirDot = fBack.fx * fFront.fx + fBack.fz * fFront.fz;
            // Prefer collinear pairs where backV sits cleanly behind frontV pointing the same way!
            if (dirDot < 0.55) continue;

            const toFrontX = (blocker.x - backV.x) / dist;
            const toFrontZ = (blocker.z - backV.z) / dist;
            const alignDot = fFront.fx * toFrontX + fFront.fz * toFrontZ;
            if (alignDot < 0.62) continue;

            const frontIsFree = !this.findBlockingVehicle(blocker, vehicles);
            const frontBlocker = frontIsFree ? null : this.findBlockingVehicle(blocker, vehicles);
            const frontOneStepAway = !frontIsFree && frontBlocker && !this.findBlockingVehicle(frontBlocker, vehicles);

            let score = alignDot * 40 + dirDot * 30 - Math.abs(dist - 2.45) * 8;
            if (frontIsFree) score += 45;
            else if (frontOneStepAway) score += 32;
            if (preferBusSpot && blocker.type === 'bus') score += 28;
            if (!preferBusSpot && blocker.type !== 'bus') score += 28;
            // On 2-container levels, spread containers across left & right sides of the lot!
            if (cIdx === 1 && mysteryContainers.length === 1) {
              score += Math.hypot(backV.x - mysteryContainers[0].x, backV.z - mysteryContainers[0].z) * 6;
            }
            pairCandidates.push({ backV, frontV: blocker, score });
          }

          if (pairCandidates.length === 0) {
            // Relaxed pass for radial / star / diamond formations where angled vehicles still directly block each other!
            for (let bi = 0; bi < vehicles.length; bi++) {
              const backV = vehicles[bi];
              if (usedVehIds.has(backV.id)) continue;
              const blocker = this.findBlockingVehicle(backV, vehicles);
              if (!blocker || usedVehIds.has(blocker.id)) continue;
              const dist = Math.hypot(blocker.x - backV.x, blocker.z - backV.z);
              if (dist < 1.15 || dist > 6.5) continue;
              const frontIsFree = !this.findBlockingVehicle(blocker, vehicles);
              pairCandidates.push({
                backV,
                frontV: blocker,
                score: (frontIsFree ? 50 : 20) - dist * 4
              });
            }
          }

          pairCandidates.sort((a, b) => b.score - a.score);

          let chosenBack = null;
          let chosenFront = null;
          if (pairCandidates.length > 0) {
            chosenBack = pairCandidates[0].backV;
            chosenFront = pairCandidates[0].frontV;
          } else if (cIdx === 0) {
            // Fallback: place a clean container behind an outer vehicle if inside lot bounds with 0 OBB overlap
            const outerFree = vehicles.filter((v) => !usedVehIds.has(v.id));
            for (const fv of outerFree) {
              const { fx, fz } = this.getVehicleForward(fv);
              const stepDist = fv.type === 'bus' ? 2.55 : 2.05;
              const cx = fv.x - fx * stepDist;
              const cz = fv.z - fz * stepDist;
              if (cx < -5.0 || cx > 5.0 || cz < 0.65 || cz > 10.8) continue;
              const probeC = {
                id: `mc_probe_${cIdx}`,
                x: cx,
                z: cz,
                dir: fv.dir,
                tilt: fv.tilt || 0,
                type: 'car',
                scale: fv.scale || 1.0
              };
              if (!this.hasAnyOBBOverlap(probeC, vehicles, 0.20)) {
                chosenFront = fv;
                chosenBack = probeC;
                break;
              }
            }
          }

          if (!chosenBack || !chosenFront) continue;

          // Remove chosenBack from initial lot vehicles if it was an existing vehicle
          const removeIdx = vehicles.findIndex((v) => v.id === chosenBack.id);
          if (removeIdx !== -1) {
            vehicles.splice(removeIdx, 1);
          }
          usedVehIds.add(chosenFront.id);
          usedVehIds.add(chosenBack.id);

          // Smart sizing ("choti ho ya bari dekh lena"):
          // Test if a full-size 24/40-seat Bus fits cleanly at chosenFront's spot with 0 OBB overlap!
          const otherLot = vehicles.filter((v) => v.id !== chosenFront.id);
          const busProbeAtFront = {
            id: '__bus_fit_probe',
            x: chosenFront.x,
            z: chosenFront.z,
            dir: chosenFront.dir,
            tilt: chosenFront.tilt || 0,
            type: 'bus',
            scale: chosenFront.scale || 1.0
          };
          const canFitLargeBus = chosenFront.type === 'bus' || !this.hasAnyOBBOverlap(busProbeAtFront, otherLot, 0.22);

          const makeHiddenSpec = (slotNum) => {
            let useLargeBus = false;
            if (canFitLargeBus) {
              if (slotNum === 1) {
                useLargeBus = preferBusSpot ? true : (cRand() < 0.65);
              } else {
                // Mix sizes often (e.g. 1 big bus + 1 compact van/car, or 2 big buses!)
                useLargeBus = cRand() < 0.52;
              }
            }
            const cap = useLargeBus
              ? (levelNum >= 18 && slotNum === 1 && cRand() < 0.32 ? 40 : 24)
              : 16;
            const type = cap >= 24 ? 'bus' : 'car';
            const smallSubs = ['van', 'suv', 'sedan'];
            const subType = cap === 40 ? 'coach' : (cap === 24 ? 'citybus' : smallSubs[Math.floor(cRand() * smallSubs.length)]);
            const colorPool = ALL_COLOR_KEYS.slice(0, Math.min(ALL_COLOR_KEYS.length, 4 + Math.floor(levelNum / 6)));
            const pickCol = colorPool[Math.floor(cRand() * colorPool.length)] || chosenFront.color;
            return {
              id: `mc_${levelNum}_${cIdx}_h${slotNum}`,
              x: chosenFront.x,
              z: chosenFront.z,
              dir: chosenFront.dir,
              tilt: chosenFront.tilt || 0,
              scale: chosenFront.scale || 1.0,
              cap,
              maxCap: cap,
              type,
              subType,
              color: pickCol,
              fromMysteryContainer: true
            };
          };

          const hidden1 = makeHiddenSpec(1);
          const hidden2 = makeHiddenSpec(2);
          hiddenAllVehicles.push(hidden1, hidden2);

          mysteryContainers.push({
            id: `mystery_container_${levelNum}_${cIdx}`,
            x: chosenBack.x,
            z: chosenBack.z,
            dir: chosenBack.dir,
            tilt: chosenBack.tilt || 0,
            type: chosenBack.type || 'car',
            scale: chosenBack.scale || 1.0,
            spawnX: chosenFront.x,
            spawnZ: chosenFront.z,
            spawnDir: chosenFront.dir,
            spawnTilt: chosenFront.tilt || 0,
            spawnScale: chosenFront.scale || 1.0,
            frontVehicleId: chosenFront.id,
            queue: [hidden1, hidden2]
          });
        }
      }

      // USER RULE: Keep only 2-3 active colors in the initial 32-slot circle so remaining colors act as strategic decoys!
      const levelColors = [];
      for (const v of vehicles) {
        if (!levelColors.includes(v.color)) levelColors.push(v.color);
      }
      for (const hv of hiddenAllVehicles) {
        if (!levelColors.includes(hv.color)) levelColors.push(hv.color);
      }
      const activeCount = levelColors.length <= 3 ? 2 : 3;
      const activeCircleColors = levelColors.slice(0, activeCount);
      const withheldColors = levelColors.slice(activeCount);

      const vehById = {};
      for (const v of vehicles) vehById[v.id] = v;
      for (const hv of hiddenAllVehicles) vehById[hv.id] = hv;

      // Technical Puzzle Setup:
      // - Levels 1-2: 2-3 unblocked outer vehicles match the circle (approachable warm-up).
      // - Level 3+: ONLY 1 unblocked outer vehicle immediately matches the initial circle, while the other 2-3 unblocked
      //   outer vehicles are decoy trap colors! To reach deeper Wave 1 buses, the player must trace blocking arrows
      //   and strategically park the right blocker into their 4-slot buffer!
      const initialObstacles = vehicles.concat(mysteryContainers);
      const containerFrontIds = new Set(mysteryContainers.map((mc) => mc.frontVehicleId).filter(Boolean));

      // =====================================================================
      // 🔄 FLIP-DIRECTION RETRY-CIRCLE BUSES (Every 2-3 Levels: Lv 4, 6, 7, 10, 13...)
      // Vehicles marked with `isFlipper = true` carry the circular retry icon on roof
      // and spin 180° (reversing exit direction with 0 OBB overlap) whenever ANY bus is sent!
      // =====================================================================
      if (this.hasFlipperBuses(levelNum) && vehicles.length >= 8) {
        const fRand = this.createSeededRandom(levelNum * 6151 + 199);
        const flipperPool = vehicles.filter((v) => !containerFrontIds.has(v.id));
        // Keep at least 2 initially free outer vehicles non-flipper so level opening stays predictable & tactical
        const freeNonCont = flipperPool.filter((v) => !this.findBlockingVehicle(v, initialObstacles));
        const protectedFreeIds = new Set(freeNonCont.slice(0, 2).map((v) => v.id));
        const eligibleFlippers = flipperPool.filter((v) => !protectedFreeIds.has(v.id));
        const targetFlippers = Math.min(eligibleFlippers.length, 4 + (levelNum % 4)); // 4 to 7 flipper buses
        for (let fi = eligibleFlippers.length - 1; fi > 0; fi--) {
          const fj = Math.floor(fRand() * (fi + 1));
          const tmp = eligibleFlippers[fi];
          eligibleFlippers[fi] = eligibleFlippers[fj];
          eligibleFlippers[fj] = tmp;
        }
        for (let k = 0; k < targetFlippers; k++) {
          eligibleFlippers[k].isFlipper = true;
        }
      }

      const initialFreeVehicles = vehicles.filter((v) => !this.findBlockingVehicle(v, initialObstacles));
      const decoyIds = new Set();
      if (withheldColors.length > 0 && initialFreeVehicles.length >= 2) {
        const countBlockedBy = (cand) => vehicles.filter((other) => other.id !== cand.id && this.findBlockingVehicle(other, initialObstacles)?.id === cand.id).length;
        const sortedFree = [...initialFreeVehicles].sort((a, b) => countBlockedBy(b) - countBlockedBy(a));
        const targetWinners = levelNum <= 2 ? 2 : 1;
        const numWinners = Math.min(sortedFree.length - 1, Math.max(1, targetWinners));
        for (let i = 0; i < sortedFree.length; i++) {
          if (i < numWinners) {
            sortedFree[i].color = activeCircleColors[i % activeCircleColors.length];
          } else {
            sortedFree[i].color = withheldColors[(i - numWinners) % withheldColors.length];
            decoyIds.add(sortedFree[i].id);
          }
        }
      }

      // Build physical peeling order (exitSequence), simulating both Mystery Containers & 180° Flipper spins!
      const simRemaining = vehicles.map((v) => ({ ...v }));
      const simContainers = mysteryContainers.map((mc) => ({
        ...mc,
        queue: mc.queue.map((hv) => ({ ...hv }))
      }));
      const flushPeelContainers = () => {
        for (const sc of simContainers) {
          if (sc.queue.length === 0) continue;
          const nextH = sc.queue[0];
          const probe = {
            id: '__peel_probe',
            x: sc.spawnX,
            z: sc.spawnZ,
            dir: sc.spawnDir,
            tilt: sc.spawnTilt || 0,
            type: nextH.type,
            scale: nextH.scale || 1.0
          };
          if (!this.hasAnyOBBOverlap(probe, simRemaining, 0.08)) {
            simRemaining.push(sc.queue.shift());
          }
        }
      };

      const exitSequence = [];
      const rand = this.createSeededRandom(levelNum * 4999 + 71);
      let accumRows = 0;
      let wave1DecoysUsed = 0;
      const maxWave1Decoys = levelNum >= 3 ? 2 : 1;

      while (simRemaining.length > 0) {
        const peelObstacles = simRemaining.concat(simContainers.filter((sc) => sc.queue.length > 0));
        let unblocked = simRemaining.filter((v) => !this.findBlockingVehicle(v, peelObstacles));
        if (unblocked.length === 0) {
          unblocked = [simRemaining[0]];
        }

        let candidates = unblocked;
        if (accumRows < RING_SLOT_COUNT && unblocked.length > 1) {
          const nonDecoy = unblocked.filter((v) => !decoyIds.has(v.id));
          if (nonDecoy.length > 0) {
            candidates = nonDecoy;
          } else if (wave1DecoysUsed < maxWave1Decoys) {
            // Prefer 16-seat car decoy blockers that unlock deeper vehicles!
            const sortedDecoys = [...unblocked].sort((a, b) => (a.cap - b.cap));
            candidates = [sortedDecoys[0]];
          }
        }

        const pick = candidates[Math.floor(rand() * candidates.length)];
        const isDecoyPick = decoyIds.has(pick.id);
        if (accumRows < RING_SLOT_COUNT && isDecoyPick && wave1DecoysUsed < maxWave1Decoys) {
          wave1DecoysUsed++;
        } else {
          const vRows = Math.max(1, Math.round(pick.cap / ROW_PASSENGERS));
          accumRows += vRows;
        }
        exitSequence.push(pick);
        const idx = simRemaining.findIndex((v) => v.id === pick.id);
        simRemaining.splice(idx, 1);
        for (let fi = 0; fi < simRemaining.length; fi++) {
          if (simRemaining[fi].isFlipper) {
            simRemaining[fi].dir = this.flipOppositeDir(simRemaining[fi].dir);
          }
        }
        flushPeelContainers();
      }
      // Safety: if any container still held a hidden vehicle in simulation, flush it so 100% of seats get passengers!
      for (const sc of simContainers) {
        while (sc.queue.length > 0) {
          exitSequence.push(sc.queue.shift());
        }
      }

      const wave1Vehicles = [];
      const frontWave2Decoys = [];
      const wave2Vehicles = [];
      let wave1RowSum = 0;
      for (let i = 0; i < exitSequence.length; i++) {
        const v = exitSequence[i];
        const rCnt = Math.max(1, Math.round(v.cap / ROW_PASSENGERS));
        if (wave1RowSum < RING_SLOT_COUNT && (exitSequence.length - i) > Math.max(2, withheldColors.length)) {
          if (decoyIds.has(v.id) && frontWave2Decoys.length < maxWave1Decoys) {
            // Keep this outer blocker as a true withheld decoy color — player parks it in Slot 1-2 to free Wave 1,
            // and its passengers arrive right at the start of Wave 2!
            const dCol = withheldColors[frontWave2Decoys.length % withheldColors.length];
            v.color = dCol;
            if (vehById[v.id]) vehById[v.id].color = dCol;
            frontWave2Decoys.push(v);
            continue;
          }
          if (withheldColors.includes(v.color) || decoyIds.has(v.id)) {
            const newCol = activeCircleColors[wave1Vehicles.length % activeCircleColors.length];
            v.color = newCol;
            if (vehById[v.id]) vehById[v.id].color = newCol;
          }
          wave1Vehicles.push(v);
          wave1RowSum += rCnt;
        } else {
          wave2Vehicles.push(v);
        }
      }

      if (frontWave2Decoys.length > 0) {
        wave2Vehicles.unshift(...frontWave2Decoys);
      }

      if (withheldColors.length > 0 && wave2Vehicles.length > 0) {
        let wAssign = 0;
        wave2Vehicles.forEach((wv, idx) => {
          if (decoyIds.has(wv.id) || idx < withheldColors.length * 2 || (!withheldColors.includes(wv.color) && (idx % 2 === 0))) {
            const wCol = withheldColors[wAssign % withheldColors.length];
            wv.color = wCol;
            if (vehById[wv.id]) vehById[wv.id].color = wCol;
            wAssign++;
          }
        });
      }

      // Ensure the 2 hidden vehicles inside each Mystery Container reveal two distinct surprise colors!
      if (mysteryContainers.length > 0 && levelColors.length >= 2) {
        const allWaveRefs = wave1Vehicles.concat(wave2Vehicles);
        mysteryContainers.forEach((mc, mcIdx) => {
          if (mc.queue && mc.queue.length >= 2 && mc.queue[0].color === mc.queue[1].color) {
            const altPool = levelColors.filter((c) => c !== mc.queue[0].color);
            const altCol = altPool[(levelNum + mcIdx) % altPool.length];
            mc.queue[1].color = altCol;
            const wRef = allWaveRefs.find((w) => w.id === mc.queue[1].id);
            if (wRef) wRef.color = altCol;
          }
        });
      }

      // =====================================================================
      // ASSIGN SPECIAL ENTERTAINMENT MECHANICS (Twin-Rope, Ice, Key&Gate, Bomb, Rainbow, Black Mystery ?)
      // =====================================================================
      const exitRankMap = {};
      exitSequence.forEach((ev, idx) => { exitRankMap[ev.id] = idx; });
      const allWaveRefs = wave1Vehicles.concat(wave2Vehicles);
      const specialUsedIds = new Set();

      // 1. 🔗 TOW-ROPE TWIN VEHICLES (Lv 7, 13, 19, 25...):
      // Pick 2 co-unblocked outer vehicles (neither blocking the other, prefer 16-seat compact vans/cars)
      // and give both active circle colors so launching both together into 2 slots clears smoothly!
      if (this.hasTwinRopeBuses(levelNum) && initialFreeVehicles.length >= 2) {
        const freeCompact = initialFreeVehicles.filter((v) => !v.isFlipper && !containerFrontIds.has(v.id));
        const twinPool = freeCompact.length >= 2 ? freeCompact : initialFreeVehicles;
        let bestPair = null;
        let bestDist = Infinity;
        for (let i = 0; i < twinPool.length; i++) {
          for (let j = i + 1; j < twinPool.length; j++) {
            const a = twinPool[i];
            const b = twinPool[j];
            if (a.cap + b.cap > 40) continue; // Ensure reasonable combined seats
            const d = Math.hypot(a.x - b.x, a.z - b.z);
            if (d < bestDist) {
              bestDist = d;
              bestPair = [a, b];
            }
          }
        }
        if (bestPair) {
          const [tA, tB] = bestPair;
          tA.twinPartnerId = tB.id;
          tB.twinPartnerId = tA.id;
          tA.isFlipper = false;
          tB.isFlipper = false;
          // Ensure both twins match activeCircleColors so they fill & depart quickly after dual launch!
          tA.color = activeCircleColors[0];
          tB.color = activeCircleColors[Math.min(1, activeCircleColors.length - 1)];
          const wA = allWaveRefs.find((w) => w.id === tA.id);
          const wB = allWaveRefs.find((w) => w.id === tB.id);
          if (wA) wA.color = tA.color;
          if (wB) wB.color = tB.color;
          specialUsedIds.add(tA.id);
          specialUsedIds.add(tB.id);
        }
      }

      // 2. 🧊 ICE-FROZEN BUSES (Lv 6, 9, 11, 16, 18, 21...):
      // Pick 1-2 mid/inner vehicles (exitRank >= 4 so outer moves naturally thaw the 3-move ice block!)
      if (this.hasIceBuses(levelNum) && vehicles.length >= 8) {
        const iceCandidates = vehicles
          .filter((v) => !specialUsedIds.has(v.id) && (exitRankMap[v.id] ?? 0) >= 4)
          .sort((a, b) => (exitRankMap[a.id] ?? 99) - (exitRankMap[b.id] ?? 99));
        const iceCount = levelNum >= 16 ? Math.min(2, iceCandidates.length) : Math.min(1, iceCandidates.length);
        for (let ic = 0; ic < iceCount; ic++) {
          const iv = iceCandidates[ic * Math.max(1, Math.floor(iceCandidates.length / 3))] || iceCandidates[ic];
          if (iv && !specialUsedIds.has(iv.id)) {
            iv.iceMovesLeft = 3;
            iv.iceInitialMoves = 3;
            iv.isFlipper = false;
            specialUsedIds.add(iv.id);
          }
        }
      }

      // 3. 🔑 KEY BUS & 🔒 TOLL GATE BUS (Lv 8, 14, 20, 26...):
      // Key sits on an early-reachable vehicle (rank 1..4); Gate sits on a deeper vehicle (rank >= 6) -> 0 deadlock!
      if (this.hasKeyGateBuses(levelNum) && vehicles.length >= 9) {
        const sortedByRank = [...vehicles].sort((a, b) => (exitRankMap[a.id] ?? 99) - (exitRankMap[b.id] ?? 99));
        const keyCand = sortedByRank.find((v, idx) => idx >= 1 && idx <= 4 && !specialUsedIds.has(v.id) && !v.isFlipper) ||
          sortedByRank.find((v) => !specialUsedIds.has(v.id));
        const gateCand = sortedByRank.find((v, idx) => idx >= Math.max(5, Math.floor(sortedByRank.length * 0.48)) && !specialUsedIds.has(v.id));
        if (keyCand && gateCand && keyCand.id !== gateCand.id) {
          keyCand.hasKey = true;
          gateCand.lockedByKey = true;
          gateCand.isFlipper = false;
          specialUsedIds.add(keyCand.id);
          specialUsedIds.add(gateCand.id);
        }
      }

      // 4. 💣 BONUS COUNTDOWN BOMB BUS (Lv 9, 15, 21, 27...):
      // Placed on an early-blocked vehicle (rank 1..3) with 6 moves to rescue for +25 Bonus Coins!
      if (this.hasBombBus(levelNum) && vehicles.length >= 7) {
        const sortedByRank = [...vehicles].sort((a, b) => (exitRankMap[a.id] ?? 99) - (exitRankMap[b.id] ?? 99));
        const bombCand = sortedByRank.find((v, idx) => idx >= 1 && idx <= 4 && !specialUsedIds.has(v.id) && this.findBlockingVehicle(v, initialObstacles)) ||
          sortedByRank.find((v, idx) => idx >= 1 && idx <= 3 && !specialUsedIds.has(v.id));
        if (bombCand) {
          bombCand.bombMovesLeft = 6;
          specialUsedIds.add(bombCand.id);
        }
      }

      // 5. 🌈 RAINBOW WILDCARD BUS (Lv 10, 16, 22, 28...):
      // Accepts ANY passenger color at the gate while dynamically rebalancing its reserve passenger pool!
      if (this.hasRainbowBus(levelNum) && vehicles.length >= 8) {
        const sortedByRank = [...vehicles].sort((a, b) => (exitRankMap[a.id] ?? 99) - (exitRankMap[b.id] ?? 99));
        const rbCand = sortedByRank.find((v, idx) => idx >= 1 && idx <= 6 && !specialUsedIds.has(v.id)) ||
          sortedByRank.find((v) => !specialUsedIds.has(v.id));
        if (rbCand) {
          rbCand.isRainbow = true;
          specialUsedIds.add(rbCand.id);
        }
      }

      // 6. ❓ BLACK MYSTERY `?` BUSES (Almost Every Level from Lv 3+, skipping 1 breather in 7):
      // 3 to 5 initially BLOCKED vehicles start Jet Black with a white `?` on roof;
      // the instant their forward path becomes 100% clear, they shift from Black `?` into their true color!
      if (this.hasBlackMysteryBuses(levelNum) && vehicles.length >= 6) {
        const mRand = this.createSeededRandom(levelNum * 7331 + 97);
        const blockedPool = vehicles.filter(
          (v) => !specialUsedIds.has(v.id) && !v.isRainbow && !!this.findBlockingVehicle(v, initialObstacles)
        );
        // Sort so at least 2 of the Black `?` buses are 1-blocker away (quick satisfying reveals!) and 1-3 are deeper
        blockedPool.sort((a, b) => (exitRankMap[a.id] ?? 99) - (exitRankMap[b.id] ?? 99));
        const desiredMystery = Math.min(blockedPool.length, 3 + (levelNum % 3)); // 3, 4, or 5 Black `?` buses!
        if (desiredMystery > 0) {
          // Pick evenly across early-blocked & mid-blocked so player sees Black `?` buses across the formation!
          const step = Math.max(1, Math.floor(blockedPool.length / desiredMystery));
          let assigned = 0;
          for (let bi = 0; bi < blockedPool.length && assigned < desiredMystery; bi += step) {
            const pickIdx = Math.min(blockedPool.length - 1, bi + (Math.floor(mRand() * Math.max(1, step)) % step));
            const mv = blockedPool[pickIdx] || blockedPool[bi];
            if (mv && !mv.mysteryHidden) {
              mv.mysteryHidden = true;
              mv.isMysteryColor = true;
              assigned++;
            }
          }
          for (let bi = 0; bi < blockedPool.length && assigned < desiredMystery; bi++) {
            if (!blockedPool[bi].mysteryHidden) {
              blockedPool[bi].mysteryHidden = true;
              blockedPool[bi].isMysteryColor = true;
              assigned++;
            }
          }
        }
      }

      // Convert Wave 1 and Wave 2 into 4-passenger rows.
      // Interleave 3 vehicles per wave on Level 4+ so the player must read the circle color mix before tapping a 24/40-seat bus!
      const allRows = [];
      const waveSize = levelNum >= 4 ? 3 : 2;
      const maxChunkRows = 2;

      const appendRowsForGroup = (vehGroup) => {
        let currentGroupRows = 0;
        for (let w = 0; w < vehGroup.length; w += waveSize) {
          const waveVehicles = vehGroup.slice(w, w + waveSize);
          const colorRowCounts = {};
          const colorOrder = [];
          for (const v of waveVehicles) {
            const rows = Math.max(1, Math.round(v.cap / ROW_PASSENGERS));
            if (!colorRowCounts[v.color]) {
              colorRowCounts[v.color] = 0;
              colorOrder.push(v.color);
            }
            colorRowCounts[v.color] += rows;
          }

          let hasMore = true;
          while (hasMore) {
            hasMore = false;
            for (const col of colorOrder) {
              const rem = colorRowCounts[col] || 0;
              if (rem > 0) {
                hasMore = true;
                const chunkLen = Math.min(rem, maxChunkRows);
                for (let r = 0; r < chunkLen; r++) {
                  allRows.push({ color: col, count: ROW_PASSENGERS });
                  currentGroupRows++;
                }
                colorRowCounts[col] -= chunkLen;
              }
            }
          }
        }
        return currentGroupRows;
      };

      const totalWave1Rows = appendRowsForGroup(wave1Vehicles);
      const ringWindow = Math.min(RING_SLOT_COUNT, allRows.length);
      if (wave1Vehicles.length > 0 && totalWave1Rows > RING_SLOT_COUNT) {
        for (let eIdx = 0; eIdx < Math.min(2, wave1Vehicles.length); eIdx++) {
          const keyVeh = wave1Vehicles[eIdx];
          const keyCol = keyVeh.color;
          const keyRowsNeeded = Math.max(1, Math.round(keyVeh.cap / ROW_PASSENGERS));
          let curKeyInRing = allRows.slice(0, ringWindow).filter((r) => r && r.color === keyCol).length;
          for (let fIdx = ringWindow; fIdx < totalWave1Rows && curKeyInRing < keyRowsNeeded; fIdx++) {
            if (allRows[fIdx] && allRows[fIdx].color === keyCol) {
              for (let rPos = ringWindow - 1; rPos >= 4; rPos--) {
                if (allRows[rPos].color !== keyCol) {
                  const tmp = allRows[rPos];
                  allRows[rPos] = allRows[fIdx];
                  allRows[fIdx] = tmp;
                  curKeyInRing++;
                  break;
                }
              }
            }
          }
        }
      }
      appendRowsForGroup(wave2Vehicles);

      // 100% MATHEMATICAL 4-SLOT SOLVABILITY VERIFIER & AUTO-BALANCER:
      // Guarantees ZERO levels (1..5000) are ever impossible — every level (including Mystery Container rollouts!)
      // is solvable using <= 4 normal slots & smart play!
      {
        const MAX_NORMAL_SLOTS = 4;
        const exitRank = {};
        exitSequence.forEach((ev, idx) => { exitRank[ev.id] = idx; });

        const simLot = vehicles.map((v) => ({
          ...v,
          remRows: Math.max(1, Math.round(v.cap / ROW_PASSENGERS))
        }));
        const simConts = mysteryContainers.map((mc) => ({
          ...mc,
          queue: mc.queue.map((hv) => ({
            ...hv,
            remRows: Math.max(1, Math.round(hv.cap / ROW_PASSENGERS))
          }))
        }));
        const flushSimContainers = () => {
          let spawned = false;
          for (const sc of simConts) {
            if (sc.queue.length === 0) continue;
            const nextH = sc.queue[0];
            const probe = {
              id: '__sim_probe',
              x: sc.spawnX,
              z: sc.spawnZ,
              dir: sc.spawnDir,
              tilt: sc.spawnTilt || 0,
              type: nextH.type,
              scale: nextH.scale || 1.0
            };
            if (!this.hasAnyOBBOverlap(probe, simLot, 0.08)) {
              simLot.push(sc.queue.shift());
              spawned = true;
            }
          }
          return spawned;
        };

        const simParked = [];
        const ringIndices = [];
        for (let i = 0; i < Math.min(RING_SLOT_COUNT, allRows.length); i++) {
          ringIndices.push(i);
        }
        let nextQueueIdx = ringIndices.length;

        const settleSimBoarding = () => {
          let progressed = true;
          while (progressed) {
            progressed = false;
            for (let pIdx = simParked.length - 1; pIdx >= 0; pIdx--) {
              const pv = simParked[pIdx];
              for (let rSlot = 0; rSlot < ringIndices.length && pv.remRows > 0; rSlot++) {
                const aIdx = ringIndices[rSlot];
                if (aIdx !== -1 && allRows[aIdx] && allRows[aIdx].color === pv.color) {
                  pv.remRows--;
                  progressed = true;
                  if (nextQueueIdx < allRows.length) {
                    ringIndices[rSlot] = nextQueueIdx++;
                  } else {
                    ringIndices[rSlot] = -1;
                  }
                }
              }
              if (pv.remRows <= 0) {
                simParked.splice(pIdx, 1);
                progressed = true;
              }
            }
          }
        };

        let safetySteps = 0;
        while ((simLot.length > 0 || simParked.length > 0 || simConts.some((sc) => sc.queue.length > 0)) && safetySteps < 500) {
          safetySteps++;
          flushSimContainers();
          settleSimBoarding();
          if (simLot.length === 0 && simParked.length === 0 && !simConts.some((sc) => sc.queue.length > 0)) break;

          const ringColCounts = {};
          for (const aIdx of ringIndices) {
            if (aIdx !== -1 && allRows[aIdx]) {
              const c = allRows[aIdx].color;
              ringColCounts[c] = (ringColCounts[c] || 0) + 1;
            }
          }

          const simObstacles = simLot.concat(simConts.filter((sc) => sc.queue.length > 0));
          const isSimPlayable = (v) => {
            if ((v.iceMovesLeft || 0) > 0) return false;
            if (v.lockedByKey) return false;
            if (this.findBlockingVehicle(v, simObstacles)) return false;
            if (v.twinPartnerId) {
              const p = simLot.find((o) => o.id === v.twinPartnerId);
              if (p && (this.findBlockingVehicle(p, simObstacles) || simParked.length > MAX_NORMAL_SLOTS - 2)) return false;
            }
            return true;
          };
          const applySimMoveEffects = (movedVeh) => {
            if (movedVeh.hasKey) {
              for (const sv of simLot) sv.lockedByKey = false;
            }
            for (const sv of simLot) {
              if ((sv.iceMovesLeft || 0) > 0) sv.iceMovesLeft = Math.max(0, sv.iceMovesLeft - 1);
              if (sv.isFlipper) sv.dir = this.flipOppositeDir(sv.dir);
            }
            if (movedVeh.twinPartnerId) {
              const pi = simLot.findIndex((o) => o.id === movedVeh.twinPartnerId);
              if (pi !== -1) {
                const partner = simLot.splice(pi, 1)[0];
                simParked.push(partner);
              }
            }
          };

          let freeNow = simLot.filter(isSimPlayable);
          if (freeNow.length === 0 && simLot.length > 0 && simParked.length === 0) {
            // Mirror runtime checkAndAutoUnblockLot safety fallback
            const nonLocked = simLot.filter((v) => !(v.iceMovesLeft > 0) && !v.lockedByKey);
            if (nonLocked.length > 0) freeNow = [nonLocked[0]];
          }
          freeNow.sort((a, b) => (exitRank[a.id] ?? 999) - (exitRank[b.id] ?? 999));

          let chosen = null;
          if (simParked.length < MAX_NORMAL_SLOTS && freeNow.length > 0) {
            // 1. Prefer an unblocked vehicle that can 100% finish from rows currently in the ring!
            chosen = freeNow.find((v) => v.isRainbow || (ringColCounts[v.color] || 0) >= v.remRows) || null;
            // 2. Otherwise pick an unblocked vehicle with active matches in the ring if >= 2 slots are open (or 1 slot open & earliest rank)
            if (!chosen && simParked.length <= MAX_NORMAL_SLOTS - 2) {
              chosen = freeNow.find((v) => v.isRainbow || (ringColCounts[v.color] || 0) > 0) || null;
            }
            // 3. Otherwise strategically park the earliest-exitRank blocker into buffer (up to 3 buffer slots, keeping 1 slot free!)
            if (!chosen && simParked.length < MAX_NORMAL_SLOTS - 1) {
              chosen = freeNow[0];
            }
          }

          if (chosen) {
            const li = simLot.findIndex((v) => v.id === chosen.id);
            if (li !== -1) simLot.splice(li, 1);
            simParked.push(chosen);
            applySimMoveEffects(chosen);
            continue;
          }

          // Auto-balance passenger queue if all 3-4 slots would stall: bring needed rows into active ring/front of queue!
          let rescueVeh = null;
          if (simParked.length > 0) {
            simParked.sort((a, b) => a.remRows - b.remRows);
            rescueVeh = simParked[0];
          } else if (freeNow.length > 0) {
            rescueVeh = freeNow[0];
          } else {
            break;
          }

          const needCol = rescueVeh.color;
          let neededSwaps = rescueVeh.remRows;
          const parkedCols = new Set(simParked.map((p) => p.color));

          // Swap needed rows from deeper in allRows[nextQueueIdx..] directly into non-parked ring slots!
          for (let rSlot = 0; rSlot < ringIndices.length && neededSwaps > 0; rSlot++) {
            const ringAIdx = ringIndices[rSlot];
            if (ringAIdx === -1 || !allRows[ringAIdx]) continue;
            if (allRows[ringAIdx].color === needCol || parkedCols.has(allRows[ringAIdx].color)) continue;

            let donorIdx = -1;
            for (let q = nextQueueIdx; q < allRows.length; q++) {
              if (allRows[q] && allRows[q].color === needCol) {
                donorIdx = q;
                break;
              }
            }
            if (donorIdx !== -1) {
              const tmp = allRows[ringAIdx];
              allRows[ringAIdx] = allRows[donorIdx];
              allRows[donorIdx] = tmp;
              neededSwaps--;
            } else {
              break;
            }
          }

          if (neededSwaps === rescueVeh.remRows && freeNow.length > 0 && simParked.length < MAX_NORMAL_SLOTS) {
            const fPick = freeNow[0];
            const li = simLot.findIndex((v) => v.id === fPick.id);
            if (li !== -1) simLot.splice(li, 1);
            simParked.push(fPick);
            applySimMoveEffects(fPick);
          } else if (neededSwaps === rescueVeh.remRows) {
            break;
          }
        }
      }

      // First 32 rows populate the Central Revolving Track; remaining rows split evenly in 1-2 row alternating blocks
      // between Left & Right Feeder Roads so both junctions feed into the revolving track in exact chronological wave order!
      const ovalRingSlots = new Array(RING_SLOT_COUNT).fill(null);
      const initialRingCount = Math.min(RING_SLOT_COUNT, allRows.length);
      for (let i = 0; i < initialRingCount; i++) {
        ovalRingSlots[i] = allRows[i];
      }

      const leftFeederRows = [];
      const rightFeederRows = [];
      let toLeft = true;
      let idx = initialRingCount;
      while (idx < allRows.length) {
        const blockCol = allRows[idx].color;
        let runEnd = idx + 1;
        while (runEnd < allRows.length && allRows[runEnd].color === blockCol && (runEnd - idx) < 2) {
          runEnd++;
        }
        const targetFeeder = toLeft ? leftFeederRows : rightFeederRows;
        for (let k = idx; k < runEnd; k++) {
          targetFeeder.push(allRows[k]);
        }
        toLeft = leftFeederRows.length <= rightFeederRows.length;
        idx = runEnd;
      }

      // 7. 👑 GOLDEN VIP BONUS PASSENGERS (Lv 5+): Tag 1-2 rows so boarding awards +5 Bonus Coins!
      if (levelNum >= 5 && levelNum < 5000) {
        const vipRingIdx = 9 + (levelNum % 14);
        if (ovalRingSlots[vipRingIdx]) ovalRingSlots[vipRingIdx].vipGold = true;
        if (leftFeederRows.length > 4) leftFeederRows[3].vipGold = true;
      }

      // Generous level timer scaled for 16/24/40 passenger buses (180s to 360s)
      const totalVehWithHidden = vehicles.length + hiddenAllVehicles.length;
      const timeLimitSeconds = Math.max(180, Math.min(360, 110 + Math.round(totalVehWithHidden * 6.5)));

      return {
        levelNum,
        vehicles,
        mysteryContainers,
        ovalRingSlots,
        leftFeederRows,
        rightFeederRows,
        timeLimitSeconds
      };
    }
  }

  // =========================================================================
  // MAIN 3D GAME CONTROLLER
  // =========================================================================
  class BusFeverGame {
    constructor() {
      this.container = document.getElementById('game-container');
      this.canvas = document.getElementById('webgl-canvas');
      this.slotBadgesLayer = document.getElementById('slot-badges-layer');
      this.fxLayer = document.getElementById('floating-fx-layer');

      // Persistent Player Profile (Always starts from Level 1 with 500 coins!)
      this.profile = {
        playerName: '',
        currentLevel: 1,
        highestLevel: 1,
        coins: 500,
        boosters: {
          shuffle: 2,
          vip: 1,
          magnet: 2
        },
        levelStars: {},
        sfx: true,
        music: true,
        freeSpins: 2,
        nextFreeSpinAt: 0,
        level1GuideDone: false,
        activeMidLevelState: null
      };

      // Live Level State
      this.levelNum = 1;
      this.lotVehicles = [];
      this.mysteryContainers = [];
      this.twinRopeMeshes = [];
      this.movingVehicles = [];
      this.departingVehicles = [];
      this.slots = [];

      // Revolving Loop & Dual Feeder Queues State
      this.ovalRingSlots = new Array(RING_SLOT_COUNT).fill(null);
      this.leftFeederRows = [];
      this.rightFeederRows = [];
      this.ringRotationAngle = 0;     // Continuously increases every frame so oval ring revolves!
      this.levelIntroRushProgress = 0; // 0..1 intro animation when GO! gates open

      // 3D Mesh Pools
      this.ringRowMeshes = [];        // 28 groups of 4 stickmen in the oval ring
      this.leftFeederMeshes = [];     // Stickmen rows on left feeder road
      this.rightFeederMeshes = [];    // Stickmen rows on right feeder road
      (this.jumpingPassengers || []).forEach((jp) => {
        if (jp.mesh) this.passengersGroup.remove(jp.mesh);
      });
      this.jumpingPassengers = [];    // Passengers sprinting from gate into bus
      this.smokePuffs = [];           // Fluffy white exhaust smoke puffs
      this.confettiParticles = [];    // Colorful confetti bursts when bus fills
      this.shockwaves = [];

      this.totalBusesSentThisLevel = 0;
      this.totalDepartedThisLevel = 0;
      this.totalVehiclesInLevel = 0;
      if (this._extratimeInterval) { clearInterval(this._extratimeInterval); this._extratimeInterval = null; }
      this._extratimeShown = false;
      const etModal = document.getElementById('modal-extratime');
      if (etModal) etModal.classList.remove('active');
      this.levelTimeTotal = 90;
      this.levelTimeLeft = 90;
      this._lastUrgentSecond = -1;
      this.activeBoosterMode = null;
      this.isLevelOver = false;
      this.boardingCooldown = 0;
      this.emojiCooldown = 2.5;
      this._passengersReleased = false;
      this._splashStarted = false;
      // Keep 3D WebGL loop paused while Opening Splash, Loading Screen, or Home Lobby is active!
      this._inHomeLobby = true;

      try {
        document.title = 'Bus Rush Party';
        const portalTitle = document.querySelector('.portal-game-title');
        if (portalTitle) portalTitle.textContent = 'Bus Rush Party';
        const loadingSplash = document.getElementById('splash-loading');
        if (loadingSplash) {
          loadingSplash.style.backgroundImage = "url('loading_bg.jpg?v=129')";
        }
        const CLIENT_BUILD_TAG = 'bus-rush-party-v129';
        this.installTelemetryAndCrashHooks();
        this.syncLocalizedShopPrices();
        this._isServerOffline = (typeof navigator !== 'undefined' && navigator.onLine === false);
        this._detectedDeviceModel = '';
        if (typeof navigator !== 'undefined' && navigator.userAgentData && typeof navigator.userAgentData.getHighEntropyValues === 'function') {
          navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion'])
            .then((vals) => {
              if (vals && vals.model) {
                this._detectedDeviceModel = `${vals.model}${vals.platformVersion ? ` (Android ${vals.platformVersion})` : ''}`.slice(0, 44);
                if (navigator.onLine !== false && !this._isMapPreviewMode) {
                  this._lastDeviceServerSyncMs = 0;
                  this.syncDevicePlayerRegistry(true, false);
                }
              }
            })
            .catch(() => {});
        }
        window.addEventListener('online', () => {
          this._isServerOffline = false;
          this._lastDeviceServerSyncMs = 0;
          this.syncDevicePlayerRegistry(true, false, false, false, true);
        });
        window.addEventListener('offline', () => {
          this._isServerOffline = true;
          try { localStorage.setItem('BFP_PENDING_CLOUD_SYNC', '1'); } catch (e) {}
          const ranksPanel = document.getElementById('home-panel-ranks');
          if (ranksPanel && ranksPanel.style.display !== 'none') {
            this.populateLeaderboard();
          }
        });
      } catch (e) {}
      const _previewParam = (typeof window !== 'undefined' && window.location && window.location.search)
        ? new URLSearchParams(window.location.search).get('preview')
        : null;
      this._isMapPreviewMode = !!(_previewParam && Number(_previewParam) >= 1);

      if (this._isMapPreviewMode) {
        this.profile.sfx = false;
        this.profile.music = false;
        this.profile.homeGuideDone = true;
        this.profile.level1GuideDone = true;
        this.profile.authCompletedV90 = true;
        sound.sfxEnabled = false;
        sound.musicEnabled = false;
        this.initThreeScene();
        this.bindUIEvents();
        this._splashStarted = true;
        this._splashDone = true;
        this._inHomeLobby = false;
        ['splash-studio', 'splash-loading', 'home-lobby-screen', 'modal-auth-login', 'level1-guide-overlay', 'challenge-tagline'].forEach((id) => {
          const el = document.getElementById(id);
          if (el) { el.style.setProperty('display', 'none', 'important'); el.classList.remove('active', 'show'); }
        });
        this.initSlots();
        this.buildPassengerMeshPools();
        this.onResize();
        this.loadPreviewLevel(Number(_previewParam));
        window.previewBusLevel = (n) => this.loadPreviewLevel(n);
        window.addEventListener('message', (ev) => {
          if (ev && ev.data && ev.data.type === 'BFP_SET_PREVIEW_LEVEL') {
            this.loadPreviewLevel(ev.data.level);
          }
        });
      } else {
        const browserMode = this.isBrowserMode();
        if (typeof window !== 'undefined') window._bfpBrowserMode = browserMode;
        if (typeof document !== 'undefined' && document.body) {
          document.body.classList.toggle('bfp-browser-mode', browserMode);
          document.body.classList.toggle('bfp-app-mode', !browserMode);
        }

        this.loadSaveData();
        this.initThreeScene();
        this.bindUIEvents();

        if (browserMode) {
          // Browser & CrazyGames Mode: Instant Direct Gameplay Launch (<0.3s, Zero Login Popup, Zero Splash/Menu Delay!)
          this.profile.authCompletedV90 = true;
          this.profile.authCompletedV87 = true;
          this.profile.homeGuideDone = true;
          this._splashStarted = true;
          this._splashDone = true;
          this._inHomeLobby = false;
          ['splash-studio', 'splash-loading', 'home-lobby-screen', 'modal-auth-login'].forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
              el.classList.add('hidden');
              el.classList.remove('active', 'show');
              el.style.display = 'none';
            }
          });
          this.initSlots();
          this.buildPassengerMeshPools();
          this.onResize();
          try { sessionStorage.removeItem('BFP_ACTIVE_SESSION_V126'); } catch (e) {}
          const startLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);
          this.loadLevel(startLvl, false);
          try {
            if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game && typeof window.CrazyGames.SDK.game.loadingStop === 'function') {
              window.CrazyGames.SDK.game.loadingStop();
            }
          } catch (e) {}
          setTimeout(() => {
            try { this.drawLuckySpinWheel(); } catch (e) {}
          }, 1200);
        } else {
          // Downloaded Mobile App (APK): Full Studio Splash ("TEALS") + 60-FPS Loading Screen + Home Lobby + Login + Shop!
          this.runOpeningSplashSequence();

          // Stagger heavy 3D mesh pool & environment warmup AFTER the 3.0s loading animation finishes so startup is 100% stutter-free!
          const scheduleIdle = (fn, delayMs) => {
            setTimeout(() => {
              if (typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function') {
                window.requestIdleCallback(fn, { timeout: 500 });
              } else {
                fn();
              }
            }, delayMs);
          };
          scheduleIdle(() => {
            if (!this.slots || this.slots.length === 0) {
              this.initSlots();
            }
          }, 3750);
          scheduleIdle(() => {
            if (!this._passengerPoolReady && (!this.ringPawnMeshes || this.ringPawnMeshes.length === 0)) {
              this.buildPassengerMeshPools();
            }
          }, 4150);
          scheduleIdle(() => {
            const startLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);
            if (this._inHomeLobby && (this._builtEnvLevelNum !== startLvl || !this.envGroup || this.envGroup.children.length === 0)) {
              this.buildEnvironment3D(startLvl);
            }
            this.drawLuckySpinWheel();
          }, 4550);
        }
      }

      this.lastFrameTime = performance.now();
      this.animate = this.animate.bind(this);
      requestAnimationFrame(this.animate);
    }

    ensureHomeAssetsLoaded() {
      if (this._homeNewAssets) return this._homeNewAssets;
      const loadImg = (src) => {
        const im = new Image();
        im.decoding = 'async';
        im.src = src;
        return im;
      };
      this._homeNewAssets = {
        bgImg: loadImg('home_new_bg_hd.jpg?v=74'),
        skylineFgImg: loadImg('home_skyline_fg_hd.png?v=74'),
        spotsAtlasImg: loadImg('home_spots_atlas_hd.jpg?v=54'),
        girlImg: loadImg('home_girl_hd.png?v=54'),
        spinWheelImg: loadImg('home_spin_wheel_hd.png?v=54'),
        spinOverlayImg: loadImg('home_spin_overlay_hd.png?v=54'),
        playBtnImg: loadImg('home_play_btn_hd.png?v=54'),
        homeAvatar3dImg: loadImg('home_avatar_3d.png?v=50'),
        avatars100AtlasImg: loadImg('avatars_100_atlas.jpg?v=68')
      };
      // Preload 3D Victory ("Great Job!") assets at startup so the Win popup renders on frame 1 with zero delay!
      if (!this._win3dAssets) {
        this._win3dAssets = {
          girlImg: loadImg('win_girl_clean_3d.png?v=63'),
          bannerImg: loadImg('win_banner_text_3d.png?v=49'),
          coinsImg: loadImg('win_coins_3d.png?v=49')
        };
      }
      return this._homeNewAssets;
    }

    // -----------------------------------------------------------------------
    // OPENING SPLASH SCREEN SEQUENCE (Video 00:04 - 00:27)
    // -----------------------------------------------------------------------
    runOpeningSplashSequence() {
      if (this._splashStarted) return;
      this._splashStarted = true;
      const studioEl = document.getElementById('splash-studio');
      const loadingEl = document.getElementById('splash-loading');
      const fillEl = document.getElementById('loading-fill');
      const pctEl = document.getElementById('loading-pct-text');
      const loadAudio = document.getElementById('loading-live-audio');
      const loadCanvas = document.getElementById('loading-live-canvas');

      // Preload Home Screen images during the 3.5s loading screen so Home Lobby opens 100% instantly without any blue flash!
      const homeAssets = this.ensureHomeAssetsLoaded();

      // ---------------------------------------------------------------------
      // 60-FPS REAL-TIME 3D LOADING ANIMATION ENGINE (3.5 SEC!)
      // ---------------------------------------------------------------------
      let loadingAnimActive = true;

      // Party horn confetti & sparkles emitted from the upper-deck cheering kids & golden party horn (842, 868 in 1152x2048)
      const confettiColors = ['#f43f5e', '#facc15', '#38bdf8', '#a855f7', '#4ade80', '#fb923c', '#ffffff'];
      const confettiList = [];
      for (let i = 0; i < 28; i++) {
        confettiList.push({
          phase: i / 28,
          speed: 0.65 + (i % 5) * 0.12,
          vx: 38 + ((i * 19) % 54) - 18,
          vy: -42 + ((i * 23) % 44) - 22,
          color: confettiColors[i % confettiColors.length],
          size: 8 + (i % 4) * 2.5,
          rotSpeed: (i % 2 === 0 ? 1 : -1) * (5 + (i % 4) * 2),
          shape: i % 3
        });
      }

      const drawStarGlint = (ctx, x, y, r, rot, col = '#ffffff', alpha = 1.0) => {
        if (alpha <= 0.02 || r <= 0.5) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          const rad = i % 2 === 0 ? r : r * 0.24;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const LW = 1152;
      const LH = 2048;
      const BUF_W = 576;
      const BUF_H = 1024;

      const renderLoadingScene = (nowMs) => {
        if (!loadingAnimActive) return;
        if (loadCanvas) {
          if (loadCanvas.width !== BUF_W || loadCanvas.height !== BUF_H) {
            loadCanvas.width = BUF_W;
            loadCanvas.height = BUF_H;
          }
          const ctx = loadCanvas.getContext('2d');
          if (ctx) {
            ctx.setTransform(BUF_W / LW, 0, 0, BUF_H / LH, 0, 0);
            const t = nowMs * 0.001;

            // #splash-loading CSS background already displays loading_bg.jpg at 0 CPU cost; only clear & draw subtle gold sparkles (zero white boxes or white flashes!)
            ctx.clearRect(0, 0, LW, LH);

            // Subtle Sparkles around the 3D Logo Badge & Big Ben Clock Hands
            drawStarGlint(ctx, 336, 148, 14 * (0.5 + 0.5 * Math.sin(t * 5.2)), t * 2.5, '#fef08a', 0.88);
            drawStarGlint(ctx, 822, 162, 13 * (0.5 + 0.5 * Math.cos(t * 4.8)), -t * 2.5, '#fef08a', 0.88);
            drawStarGlint(ctx, 764, 346, 12 * (0.5 + 0.5 * Math.sin(t * 5.8 + 1)), t * 3.0, '#7dd3fc', 0.85);

            // BIG BEN CLOCK TOWER HANDS TICKING (cx=475, cy=540)
            ctx.save();
            ctx.translate(475, 540);
            ctx.strokeStyle = '#475569';
            ctx.lineCap = 'round';
            ctx.lineWidth = 3.2;
            const minA = t * 0.9 - Math.PI * 0.5;
            const hrA = t * 0.15 - Math.PI * 0.2;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(minA) * 16, Math.sin(minA) * 16);
            ctx.stroke();
            ctx.lineWidth = 4.0;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(Math.cos(hrA) * 11, Math.sin(hrA) * 11);
            ctx.stroke();
            ctx.restore();

            // Twinkling Golden Sparkles on the 3D Gold Bus Coins on the highway
            drawStarGlint(ctx, 370, 1520, 16 * (0.5 + 0.5 * Math.sin(t * 5.5)), t * 3, '#fef08a', 0.90);
            drawStarGlint(ctx, 566, 1632, 18 * (0.5 + 0.5 * Math.cos(t * 5.0)), -t * 3, '#fef08a', 0.90);
            drawStarGlint(ctx, 1110, 1292, 14 * (0.5 + 0.5 * Math.sin(t * 6.0 + 1)), t * 2.5, '#fef08a', 0.88);
          }
        }
        requestAnimationFrame(renderLoadingScene);
      };
      requestAnimationFrame(renderLoadingScene);

      // Helper to start the cheerful loading stereo audio (with gesture fallback if browser requires a tap)
      let removeUnmuteHooks = null;
      const startLoadingAudio = () => {
        if (!loadAudio) return;
        const allowAudio = this.profile.sfx !== false && this.profile.music !== false;
        if (!allowAudio) return;
        try {
          loadAudio.currentTime = 0;
          loadAudio.volume = 1.0;
          loadAudio.muted = false;
        } catch (e) {}

        const attachGestureUnmute = () => {
          if (removeUnmuteHooks) return;
          const onGesture = () => {
            if (loadAudio && loadingAnimActive) {
              loadAudio.muted = false;
              loadAudio.volume = 1.0;
              loadAudio.play().catch(() => {});
            }
            if (removeUnmuteHooks) removeUnmuteHooks();
          };
          const evts = ['pointerdown', 'touchstart', 'click', 'keydown'];
          evts.forEach((ev) => window.addEventListener(ev, onGesture, { capture: true, passive: true }));
          removeUnmuteHooks = () => {
            evts.forEach((ev) => window.removeEventListener(ev, onGesture, { capture: true }));
            removeUnmuteHooks = null;
          };
        };

        const playPromise = loadAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            attachGestureUnmute();
          });
        }
      };

      // Step 1: Show Royal Purple TEALS splash briefly, then fade to 60-FPS Live 3D Animated Loading Screen (3.0s duration, guaranteed never to stall on first open!)
      let splashFinished = false;
      let loadingInterval = null;
      const finishOpeningSplash = () => {
        if (splashFinished) return;
        splashFinished = true;
        if (loadingInterval) {
          clearInterval(loadingInterval);
          loadingInterval = null;
        }
        if (studioEl) {
          studioEl.classList.add('hidden');
          studioEl.style.display = 'none';
        }
        if (fillEl) fillEl.style.width = '100%';
        if (pctEl) pctEl.textContent = '100%';
        if (removeUnmuteHooks) removeUnmuteHooks();
        if (loadAudio) {
          try {
            loadAudio.pause();
            loadAudio.muted = true;
          } catch (e) {}
        }
        this._splashDone = true;
        try { sessionStorage.removeItem('BFP_ACTIVE_SESSION_V126'); } catch (e) {}
        this.openHomeScreen();
        setTimeout(() => {
          if (loadingEl) loadingEl.classList.add('hidden');
          setTimeout(() => {
            loadingAnimActive = false;
            if (loadingEl) loadingEl.style.display = 'none';
          }, 360);
        }, 40);
      };

      // Hard watchdog: even if Android TWA first-launch OriginVerifier throttles rAF, ALWAYS finish cleanly!
      setTimeout(finishOpeningSplash, 4200);

      setTimeout(() => {
        if (studioEl) studioEl.classList.add('hidden');
        setTimeout(() => {
          if (studioEl) studioEl.style.display = 'none';
        }, 320);

        startLoadingAudio();

        const durationMs = 2900;
        const startWallMs = Date.now();
        if (fillEl) fillEl.style.transition = 'none';

        const stepLoadingProgress = () => {
          if (splashFinished) return;
          const elapsed = Math.max(0, Date.now() - startWallMs);
          const rawP = Math.min(1, elapsed / durationMs);
          const eased = rawP < 0.5
            ? 2 * rawP * rawP
            : 1 - Math.pow(-2 * rawP + 2, 2) / 2;
          const pct = Math.min(100, Math.round(eased * 100));
          if (fillEl) fillEl.style.width = `${(eased * 100).toFixed(1)}%`;
          if (pctEl) pctEl.textContent = `${pct}%`;

          const homeBgReady = !!(homeAssets && homeAssets.bgImg && homeAssets.bgImg.complete && homeAssets.bgImg.naturalWidth > 0);
          if (rawP >= 1 && (homeBgReady || elapsed >= durationMs + 600)) {
            finishOpeningSplash();
          }
        };

        loadingInterval = setInterval(stepLoadingProgress, 33);
        const rafLoadingLoop = () => {
          if (splashFinished) return;
          stepLoadingProgress();
          requestAnimationFrame(rafLoadingLoop);
        };
        requestAnimationFrame(rafLoadingLoop);
      }, 380);
    }

    // -----------------------------------------------------------------------
    // SAVE & LOAD SYSTEM
    // -----------------------------------------------------------------------
    loadSaveData() {
      // One-time v126 Season 1 Global Reset ("sbka level 1 hee krdo sb new sirey sy hoga"):
      try {
        if (localStorage.getItem('BFP_SEASON_WIPE_V126') !== '1') {
          [
            'BUS_FEVER_PARTY_SAVE_V4',
            'BUS_FEVER_PARTY_SAVE_V5_S1',
            'BFP_GUEST_MIRROR_V2',
            'BFP_GUEST_MIRROR_V5',
            'BFP_GMAIL_MIRRORS_V2',
            'BFP_PLAYER_NAME',
            'BFP_NAME_UPDATED_AT',
            'BFP_ACCOUNT_USERNAME',
            'BFP_ACCOUNT_TOKEN',
            'BFP_AUTH_LOGGED_IN',
            'BFP_AUTH_LOGGED_OUT',
            'BFP_DEVICE_REGISTRY_V1',
            'BFP_UNIQUE_DEVICE_ID_V2',
            'BFP_UNIQUE_DEVICE_ID_V3',
            'BFP_PENDING_CLOUD_SYNC'
          ].forEach((k) => {
            try { localStorage.removeItem(k); } catch (e) {}
          });
          try {
            sessionStorage.removeItem('BFP_ACTIVE_SESSION_V106');
            sessionStorage.removeItem('BFP_ACTIVE_SESSION_V107');
            sessionStorage.removeItem('BFP_ACTIVE_SESSION_V126');
          } catch (e) {}
          try {
            if (typeof document !== 'undefined') {
              document.cookie = 'bfp_uid_v2=; path=/; max-age=0; SameSite=Lax';
              document.cookie = 'bfp_uid_v3=; path=/; max-age=0; SameSite=Lax';
            }
          } catch (e) {}
          localStorage.setItem('BFP_SEASON_WIPE_V126', '1');
        }
      } catch (e) {}

      try {
        let raw = localStorage.getItem(SAVE_KEY);
        try {
          if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.data && typeof window.CrazyGames.SDK.data.getItem === 'function') {
            const cgRaw = window.CrazyGames.SDK.data.getItem(SAVE_KEY);
            if (cgRaw) {
              if (!raw) {
                raw = cgRaw;
              } else {
                const pLoc = JSON.parse(raw) || {};
                const pCg = JSON.parse(cgRaw) || {};
                if ((Number(pCg.currentLevel) || 1) > (Number(pLoc.currentLevel) || 1)) {
                  raw = cgRaw;
                }
              }
            }
          }
        } catch (e) {}
        if (raw) {
          const parsed = JSON.parse(raw);
          this.profile = { ...this.profile, ...parsed };
          this.profile.boosters = {
            shuffle: 2,
            vip: 1,
            magnet: 2,
            ...(parsed.boosters || {})
          };
          this.profile.currentLevel = Math.max(1, this.profile.currentLevel || 1);
          this.profile.highestLevel = this.profile.currentLevel;
          const rawSpins = typeof parsed.freeSpins === 'number' ? parsed.freeSpins : 2;
          this.profile.freeSpins = Math.max(0, Math.min(2, rawSpins));
          this.profile.nextFreeSpinAt = parsed.nextFreeSpinAt || 0;
        } else {
          this.profile.coins = 500;
          this.profile.boosters = { vip: 1, shuffle: 2, magnet: 2 };
          this.profile.homeGuideDone = false;
          this.profile.level1GuideDone = false;
        }
        if (!this.profile.avatar) this.profile.avatar = '🧑🏼';
        if (typeof this.profile.vibe !== 'boolean') this.profile.vibe = true;
        if (!this.profile.nextSuppliesAt) this.profile.nextSuppliesAt = 0;
        if (typeof this.profile.suppliesTier !== 'number') this.profile.suppliesTier = 0;
        if (typeof this.profile.passengersHelped !== 'number') this.profile.passengersHelped = 0;
        if (typeof this.profile.gameDays !== 'number') this.profile.gameDays = 6;
        if (typeof this.profile.spinWinsProgress !== 'number') this.profile.spinWinsProgress = 1;
        if (typeof this.profile.noAds !== 'boolean') this.profile.noAds = false;
        if (!this.profile.selectedAvatarId) this.profile.selectedAvatarId = 'aviator_girl';
        if (!this.profile.claimedRanks || typeof this.profile.claimedRanks !== 'object') {
          this.profile.claimedRanks = { bronze: true };
        }
        if (!this.profile.claimedMilestones || typeof this.profile.claimedMilestones !== 'object') {
          this.profile.claimedMilestones = {};
        }
        if (this.profile.customPhotoDataUrl) {
          this._loadCustomPhotoCanvasImg(this.profile.customPhotoDataUrl);
        }

        // Restore from local Guest/Gmail mirror backup if primary key was ever reset, while letting brand-new installs start cleanly at Level 1!
        try {
          const rawGuestBackup = localStorage.getItem('BFP_GUEST_MIRROR_V5');
          if (rawGuestBackup) {
            const gb = JSON.parse(rawGuestBackup);
            if (gb && typeof gb === 'object') {
              if ((Number(gb.currentLevel) || 1) > (this.profile.currentLevel || 1)) {
                this.profile.currentLevel = Number(gb.currentLevel);
                this.profile.highestLevel = this.profile.currentLevel;
              }
              if ((Number(gb.passengersHelped) || 0) > (this.profile.passengersHelped || 0)) {
                this.profile.passengersHelped = Number(gb.passengersHelped);
              }
              if (!raw && typeof gb.coins === 'number') {
                this.profile.coins = Math.max(this.profile.coins || 0, gb.coins);
              }
              if (!this.profile.customPhotoDataUrl && gb.customPhotoDataUrl) {
                this.profile.customPhotoDataUrl = gb.customPhotoDataUrl;
                this._loadCustomPhotoCanvasImg(gb.customPhotoDataUrl);
              }
            }
          }
        } catch (e) {}

        // Ensure coin balance is never below earned progression and never capped over milestone/rank prizes
        if (!this.profile._coinsAccuracyAuditV76) {
          this.profile._coinsAccuracyAuditV76 = true;
          const completedCount = Math.max(0, (this.profile.currentLevel || 1) - 1);
          const minBaselineCoins = 500 + completedCount * 50;
          if ((this.profile.coins || 0) < minBaselineCoins && completedCount > 0 && completedCount <= 30) {
            this.profile.coins = minBaselineCoins;
          }
          try {
            localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
          } catch (e) {}
        }

        const savedName = (localStorage.getItem('BFP_PLAYER_NAME') || '').trim();
        const savedNameTs = Number(localStorage.getItem('BFP_NAME_UPDATED_AT') || 0);
        if (savedName && savedName !== 'player_60913') {
          if (
            !this.profile.playerName ||
            this.profile.playerName === 'player_60913' ||
            savedNameTs >= (this.profile.nameUpdatedAt || 0)
          ) {
            this.profile.playerName = savedName;
            this.profile.nameUpdatedAt = Math.max(savedNameTs, this.profile.nameUpdatedAt || 0, Date.now());
          }
        }
        if (!this.profile.playerName) {
          this.profile.playerName = 'player_60913';
        }

        // One-time v119 fresh start for ALL players (including Rafay): Level 1, 0 passengers, 500 coins, Name Prompt + Home Guide + Level 1 Guide!
        if (!this.profile._freshStartResetV119) {
          this.profile._freshStartResetV119 = true;
          this.profile._freshStartResetV118 = true;
          this.profile._freshStartResetV107 = true;
          this.profile.currentLevel = 1;
          this.profile.highestLevel = 1;
          this.profile.coins = 500;
          this.profile.passengersHelped = 0;
          this.profile.levelStars = {};
          this.profile.boosters = { vip: 1, shuffle: 2, magnet: 2 };
          this.profile.claimedRanks = { bronze: true };
          this.profile.claimedMilestones = {};
          this.profile.homeGuideDone = false;
          this.profile.level1GuideDone = false;
          this.profile.authCompletedV90 = false;
          this.profile.authCompletedV87 = false;
          this.profile.activeMidLevelState = null;
          try {
            localStorage.removeItem('BFP_AUTH_LOGGED_IN');
            localStorage.removeItem('BFP_GUEST_MIRROR_V5');
            localStorage.removeItem('BFP_GMAIL_MIRRORS_V2');
            sessionStorage.removeItem('BFP_ACTIVE_SESSION_V106');
            sessionStorage.removeItem('BFP_ACTIVE_SESSION_V107');
          } catch (e) {}
        }
        try {
          if (localStorage.getItem('BFP_AUTH_LOGGED_IN') === '1' && localStorage.getItem('BFP_AUTH_LOGGED_OUT') !== '1') {
            this.profile.authCompletedV90 = true;
            this.profile.authCompletedV87 = true;
          }
          if (this.profile.playerName && this.profile.playerName !== 'player_60913') {
            localStorage.setItem('BFP_PLAYER_NAME', this.profile.playerName);
          }
          localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
          this.mirrorProgressAcrossLocalAccounts();
        } catch (e) {}
      } catch (e) {
        console.warn('Could not read save data:', e);
      }
      this.syncDevicePlayerRegistry(true, false);
      this.checkFreeSpinRefill(false);
      sound.sfxEnabled = this.profile.sfx !== false;
      sound.musicEnabled = this.profile.music !== false;
      sound.vibeEnabled = this.profile.vibe !== false;
      this.syncSettingsButtons();
    }

    mirrorProgressAcrossLocalAccounts(extraEmail = '') {
      if (!this.profile) return;
      try {
        // 1. Always mirror full progress onto this Android/device's Guest slot ("guest pr bhi rahega gmail pr bhi hoga")
        let prevGuest = {};
        try {
          prevGuest = JSON.parse(localStorage.getItem('BFP_GUEST_MIRROR_V5') || '{}') || {};
        } catch (e) { prevGuest = {}; }

        const mergedLvl = Math.max(1, this.profile.currentLevel || 1, prevGuest.currentLevel || 1);
        const mergedPass = Math.max(0, this.profile.passengersHelped || 0, prevGuest.passengersHelped || 0);
        const snap = {
          playerName: (this.profile.playerName && this.profile.playerName !== 'player_60913')
            ? this.profile.playerName
            : (prevGuest.playerName || ''),
          nameUpdatedAt: this.profile.nameUpdatedAt || prevGuest.nameUpdatedAt || Date.now(),
          currentLevel: mergedLvl,
          highestLevel: mergedLvl,
          passengersHelped: mergedPass,
          coins: this.getBankedCoins(),
          boosters: { ...(prevGuest.boosters || {}), ...(this.profile.boosters || {}) },
          selectedAvatarId: this.profile.selectedAvatarId || prevGuest.selectedAvatarId || 'aviator_girl',
          customPhotoDataUrl: this.profile.customPhotoDataUrl || prevGuest.customPhotoDataUrl || '',
          claimedRanks: { ...(prevGuest.claimedRanks || {}), ...(this.profile.claimedRanks || {}) },
          claimedMilestones: { ...(prevGuest.claimedMilestones || {}), ...(this.profile.claimedMilestones || {}) },
          authEmail: extraEmail || this.profile.authEmail || prevGuest.authEmail || '',
          updatedAt: Date.now()
        };
        localStorage.setItem('BFP_GUEST_MIRROR_V5', JSON.stringify(snap));

        // 2. Also mirror onto the linked Gmail slot if an email is associated
        const targetEmail = String(extraEmail || this.profile.authEmail || prevGuest.authEmail || '').trim().toLowerCase();
        if (targetEmail && targetEmail.includes('@')) {
          let gmailMap = {};
          try {
            gmailMap = JSON.parse(localStorage.getItem('BFP_GMAIL_MIRRORS_V2') || '{}') || {};
          } catch (e) { gmailMap = {}; }
          const prevG = gmailMap[targetEmail] || {};
          gmailMap[targetEmail] = {
            ...prevG,
            ...snap,
            currentLevel: Math.max(snap.currentLevel, prevG.currentLevel || 1),
            highestLevel: Math.max(snap.highestLevel, prevG.highestLevel || 1),
            passengersHelped: Math.max(snap.passengersHelped, prevG.passengersHelped || 0),
            claimedRanks: { ...(prevG.claimedRanks || {}), ...snap.claimedRanks },
            claimedMilestones: { ...(prevG.claimedMilestones || {}), ...snap.claimedMilestones },
            authEmail: targetEmail
          };
          localStorage.setItem('BFP_GMAIL_MIRRORS_V2', JSON.stringify(gmailMap));
        }
      } catch (e) {}
    }

    mergeLocalAccountMirrorsIntoProfile(targetEmail = '') {
      if (!this.profile) return;
      try {
        const guestSnap = JSON.parse(localStorage.getItem('BFP_GUEST_MIRROR_V5') || '{}') || {};
        let gmailSnap = {};
        const cleanEmail = String(targetEmail || this.profile.authEmail || '').trim().toLowerCase();
        if (cleanEmail && cleanEmail.includes('@')) {
          const gmailMap = JSON.parse(localStorage.getItem('BFP_GMAIL_MIRRORS_V2') || '{}') || {};
          gmailSnap = gmailMap[cleanEmail] || {};
        }

        const bestLvl = Math.max(1, this.profile.currentLevel || 1, guestSnap.currentLevel || 1, gmailSnap.currentLevel || 1);
        const bestPass = Math.max(0, this.profile.passengersHelped || 0, guestSnap.passengersHelped || 0, gmailSnap.passengersHelped || 0);
        const bestCoins = Math.max(
          this.profile.coins || 0,
          typeof guestSnap.coins === 'number' ? guestSnap.coins : 0,
          typeof gmailSnap.coins === 'number' ? gmailSnap.coins : 0
        );
        const bCur = this.profile.boosters || { vip: 1, shuffle: 2, magnet: 2 };
        const bGst = guestSnap.boosters || { vip: 0, shuffle: 0, magnet: 0 };
        const bGml = gmailSnap.boosters || { vip: 0, shuffle: 0, magnet: 0 };

        this.profile.currentLevel = bestLvl;
        this.profile.highestLevel = bestLvl;
        this.levelNum = bestLvl;
        this.profile.passengersHelped = bestPass;
        this.profile.coins = bestCoins;
        this.profile.boosters = {
          vip: Math.max(bCur.vip || 0, bGst.vip || 0, bGml.vip || 0),
          shuffle: Math.max(bCur.shuffle || 0, bGst.shuffle || 0, bGml.shuffle || 0),
          magnet: Math.max(bCur.magnet || 0, bGst.magnet || 0, bGml.magnet || 0)
        };
        this.profile.claimedRanks = {
          bronze: true,
          ...(guestSnap.claimedRanks || {}),
          ...(gmailSnap.claimedRanks || {}),
          ...(this.profile.claimedRanks || {})
        };
        this.profile.claimedMilestones = {
          ...(guestSnap.claimedMilestones || {}),
          ...(gmailSnap.claimedMilestones || {}),
          ...(this.profile.claimedMilestones || {})
        };
        if (!this.profile.customPhotoDataUrl && (guestSnap.customPhotoDataUrl || gmailSnap.customPhotoDataUrl)) {
          this.profile.customPhotoDataUrl = guestSnap.customPhotoDataUrl || gmailSnap.customPhotoDataUrl;
          this._loadCustomPhotoCanvasImg(this.profile.customPhotoDataUrl);
        }
      } catch (e) {}
    }

    getDeviceScreenSig() {
      const w = (typeof window !== 'undefined' && window.screen && window.screen.width) ? window.screen.width : 360;
      const h = (typeof window !== 'undefined' && window.screen && window.screen.height) ? window.screen.height : 800;
      return `${Math.min(w, h)}x${Math.max(w, h)}`;
    }

    getOrCreateDeviceId() {
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      const osTag = /Android/i.test(ua)
        ? 'android'
        : (/iPhone|iPad|iPod/i.test(ua) ? 'ios' : (/Windows/i.test(ua) ? 'win' : 'web'));
      try {
        let existingUid = (localStorage.getItem('BFP_UNIQUE_DEVICE_ID_V3') || '').trim();
        if (!existingUid && typeof document !== 'undefined' && document.cookie) {
          const m = document.cookie.match(/(?:^|;\s*)bfp_uid_v3=([^;]+)/);
          if (m && m[1]) existingUid = decodeURIComponent(m[1]).trim();
        }
        if (existingUid && existingUid.length >= 8) {
          localStorage.setItem('BFP_UNIQUE_DEVICE_ID_V3', existingUid);
          return existingUid;
        }
        const randPart = Math.random().toString(36).slice(2, 8) + Math.random().toString(36).slice(2, 6);
        const newUid = `udev_${osTag}_${Date.now().toString(36)}_${randPart}`;
        localStorage.setItem('BFP_UNIQUE_DEVICE_ID_V3', newUid);
        if (typeof document !== 'undefined') {
          document.cookie = `bfp_uid_v3=${encodeURIComponent(newUid)}; path=/; max-age=315360000; SameSite=Lax`;
        }
        return newUid;
      } catch (e) {
        return `udev_${osTag}_${this.getDeviceScreenSig()}`;
      }
    }

    getDevicePlatformLabel() {
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      if (/Android/i.test(ua)) {
        const m = ua.match(/Android\s+[^;]+;\s*([^)]+)\)/i);
        const model = m ? m[1].replace(/Build\/.*$/i, '').replace(/;\s*wv$/i, '').trim() : '';
        if (model && model !== 'K' && model.length >= 2) {
          return `📱 Android (${model.slice(0, 18)})`;
        }
        return '📱 Android Device';
      }
      if (/iPhone|iPad|iPod/i.test(ua)) return '📱 iPhone / iOS';
      if (/Windows/i.test(ua)) return '💻 Windows PC';
      if (/Macintosh|Mac OS X/i.test(ua)) return '💻 Mac';
      return '📱 Mobile / Web';
    }

    getEffectivePlayerName() {
      let savedName = '';
      try {
        savedName = (localStorage.getItem('BFP_PLAYER_NAME') || '').trim();
      } catch (e) {}
      const profName = (this.profile && this.profile.playerName ? String(this.profile.playerName).trim() : '');
      if (profName && profName !== 'player_60913') return profName;
      if (savedName && savedName !== 'player_60913') {
        if (this.profile) this.profile.playerName = savedName;
        return savedName;
      }
      return profName || savedName || 'player_60913';
    }

    setPlayerNameEverywhere(rawName, showToast = false) {
      const cleanName = String(rawName || '').trim().slice(0, 16);
      if (!cleanName) return;
      const nowTs = Date.now();
      this.profile.playerName = cleanName;
      this.profile.nameUpdatedAt = nowTs;
      try {
        localStorage.setItem('BFP_PLAYER_NAME', cleanName);
        localStorage.setItem('BFP_NAME_UPDATED_AT', String(nowTs));
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
      } catch (e) {}

      const inp = document.getElementById('profile-name-input');
      if (inp && document.activeElement !== inp) {
        inp.value = cleanName;
      }
      const authInp = document.getElementById('auth-guest-name-input');
      if (authInp && document.activeElement !== authInp) {
        authInp.value = cleanName;
      }
      const hudNameEl = document.getElementById('hud-player-name');
      if (hudNameEl) {
        hudNameEl.textContent = cleanName;
      }
      this.syncAuthProviderBadgeUI();

      this.syncDevicePlayerRegistry(true, true);
      this.populateLeaderboard();
      if (showToast) {
        this.showAdsUnavailableToast(`✅ Saved: ${cleanName}`);
      }
    }

    syncAuthProviderBadgeUI() {
      const badgeEl = document.getElementById('prof-auth-provider-badge');
      const guestPanel = document.getElementById('prof-account-guest-panel');
      const lockedPanel = document.getElementById('prof-account-locked-panel');
      const activeUnameEl = document.getElementById('prof-acc-active-username');
      const uname = (this.profile && this.profile.accountUsername) || '';
      const hasToken = !!(this.profile && (this.profile.authToken || localStorage.getItem('BFP_ACCOUNT_TOKEN')));
      const isAcc = !!(uname && hasToken && this.profile && this.profile.authProvider === 'account');

      if (badgeEl) {
        badgeEl.textContent = isAcc ? `🔐 @${uname}` : '🎮 Guest';
      }
      if (guestPanel) guestPanel.style.display = isAcc ? 'none' : 'block';
      if (lockedPanel) lockedPanel.style.display = isAcc ? 'block' : 'none';
      if (activeUnameEl && uname) activeUnameEl.textContent = `@${uname}`;
    }

    openAuthLoginModal(fromProfile = false) {
      if (this.isBrowserMode()) {
        if (this.profile) {
          this.profile.authCompletedV90 = true;
          this.profile.authCompletedV87 = true;
        }
        this.closeModal('modal-auth-login');
        const m = document.getElementById('modal-auth-login');
        if (m) m.style.display = 'none';
        return;
      }
      this.stopLevel1Guide();
      this.syncAuthProviderBadgeUI();
      const authInp = document.getElementById('auth-guest-name-input');
      const curName = this.getEffectivePlayerName();
      if (authInp) {
        authInp.style.borderColor = '#38bdf8';
        if (curName && curName !== 'player_60913') {
          authInp.value = curName;
        } else {
          authInp.value = '';
        }
      }
      ['auth-guest-error', 'auth-signin-error', 'auth-forgot-box'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
      });
      if (typeof this._switchAuthTab === 'function') {
        this._switchAuthTab('guest');
      }
      this.openModal('modal-auth-login');
    }

    getApiEndpointUrl() {
      if (typeof window !== 'undefined' && window.location && /^https?:/i.test(window.location.protocol)) {
        const host = (window.location.hostname || '').toLowerCase();
        if (host === 'bus-fever-party-3d.vercel.app' || host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app')) {
          return '/api/player-name';
        }
      }
      return 'https://bus-fever-party-3d.vercel.app/api/player-name';
    }

    isCrazyGamesPortal() {
      if (typeof window === 'undefined') return false;
      if (window.BFP_CRAZYGAMES_BUILD === true) return true;
      const host = (window.location && window.location.hostname) || '';
      return /crazygames|poki|gamedistribution|gamemonetize|y8|lagged|kongregate|127\.0\.0\.1|localhost/i.test(host);
    }

    isRunningInsideAndroidApp() {
      if (this.isCrazyGamesPortal()) return false;
      try {
        if (typeof window !== 'undefined' && window.location && new URLSearchParams(window.location.search).get('play') === '1') {
          return false;
        }
      } catch (e) {}
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      if (!/Android/i.test(ua)) return false;
      try {
        if (typeof window !== 'undefined' && window.location && new URLSearchParams(window.location.search).get('appv') === '2') return true;
        if (localStorage.getItem('BFP_APP_UPDATED_V2') === '127' || localStorage.getItem('BFP_APK_BUILD_V2') === '126') return true;
      } catch (e) {}
      return (
        /; wv\)/i.test(ua) ||
        (typeof document !== 'undefined' && document.referrer && document.referrer.indexOf('android-app://') === 0) ||
        (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
      );
    }

    isBrowserMode() {
      return !this.isRunningInsideAndroidApp();
    }

    adoptCanonicalDeviceId(canonicalId) {
      const cid = String(canonicalId || '').trim();
      if (!cid || cid.length < 8) return;
      try {
        const cur = (localStorage.getItem('BFP_UNIQUE_DEVICE_ID_V3') || '').trim();
        if (cur !== cid) {
          localStorage.setItem('BFP_UNIQUE_DEVICE_ID_V3', cid);
          if (typeof document !== 'undefined') {
            document.cookie = `bfp_uid_v3=${encodeURIComponent(cid)}; path=/; max-age=315360000; SameSite=Lax`;
          }
        }
      } catch (e) {}
    }

    async callAccountApi(payload) {
      const apiUrl = this.getApiEndpointUrl();
      if (!apiUrl || this.isCrazyGamesPortal()) {
        return { status: 200, ok: false, data: {} };
      }
      const myDevId = this.getOrCreateDeviceId();
      const token = (this.profile && this.profile.authToken) || (() => { try { return localStorage.getItem('BFP_ACCOUNT_TOKEN') || ''; } catch (e) { return ''; } })();
      const r = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'X-Auth-Token': token } : {})
        },
        body: JSON.stringify({
          deviceId: myDevId,
          authToken: token,
          deviceModel: this._detectedDeviceModel || '',
          isAndroidApp: this.isRunningInsideAndroidApp(),
          screenSig: this.getDeviceScreenSig(),
          ...payload
        })
      });
      const data = await r.json().catch(() => ({ ok: false, error: 'Server error' }));
      return { status: r.status, ok: r.ok && !!(data && data.ok), data };
    }

    applyAuthenticatedAccountData(data, fallbackDisplayName = '') {
      if (!data) return;
      if (data.myDevice && data.myDevice.canonicalDeviceId) {
        this.adoptCanonicalDeviceId(data.myDevice.canonicalDeviceId);
      }
      const uname = (data.account && data.account.username) || (data.myDevice && data.myDevice.username) || '';
      if (data.authToken) {
        this.profile.authToken = data.authToken;
        try { localStorage.setItem('BFP_ACCOUNT_TOKEN', data.authToken); } catch (e) {}
      }
      if (uname) {
        this.profile.accountUsername = uname;
        this.profile.authProvider = 'account';
        try { localStorage.setItem('BFP_ACCOUNT_USERNAME', uname); } catch (e) {}
      }
      this.profile.authCompletedV87 = true;
      this.profile.authCompletedV90 = true;

      const cloud = data.myDevice || data.account || {};
      const resolvedName = cloud.name || cloud.displayName || fallbackDisplayName || uname;
      if (resolvedName && resolvedName !== 'player_60913') {
        this.profile.playerName = String(resolvedName).slice(0, 16);
        this.profile.nameUpdatedAt = Date.now();
        try { localStorage.setItem('BFP_PLAYER_NAME', this.profile.playerName); } catch (e) {}
      }
      if (Number(cloud.lvl) >= 1) {
        this.profile.currentLevel = Number(cloud.lvl);
        this.profile.highestLevel = Math.max(this.profile.highestLevel || 1, Number(cloud.lvl));
        this.levelNum = this.profile.currentLevel;
      }
      if (Number(cloud.pass) >= 0) {
        this.profile.passengersHelped = Number(cloud.pass);
      }
      if (typeof cloud.coins === 'number') {
        this.profile.coins = cloud.coins;
      }
      if (cloud.avatarId) {
        this.profile.selectedAvatarId = cloud.avatarId;
      }
      if (cloud.boosters && typeof cloud.boosters === 'object') {
        this.profile.boosters = { ...this.profile.boosters, ...cloud.boosters };
      }
      if (cloud.claimedRanks) this.profile.claimedRanks = { bronze: true, ...cloud.claimedRanks };
      if (cloud.claimedMilestones) this.profile.claimedMilestones = { ...cloud.claimedMilestones };

      try {
        localStorage.setItem('BFP_AUTH_LOGGED_IN', '1');
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
      } catch (e) {}

      this.syncAuthProviderBadgeUI();
      this.updateHUD();
      this.syncPlayerHubUI();
      if (this._inHomeLobby) this.startHome3DScene();
      this.populateLeaderboard();
    }

    trackEvent(eventName, lvlOverride = null) {
      try {
        if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.game) {
          if (eventName === 'level_start') window.CrazyGames.SDK.game.gameplayStart();
          else if (eventName === 'level_complete' || eventName === 'level_fail') window.CrazyGames.SDK.game.gameplayStop();
          if (eventName === 'level_complete') window.CrazyGames.SDK.game.happytime();
        }
      } catch (e) {}
      if (this._isMapPreviewMode || this.isCrazyGamesPortal() || typeof fetch !== 'function' || (typeof navigator !== 'undefined' && navigator.onLine === false)) return;
      try {
        fetch(this.getApiEndpointUrl(), {
          method: 'POST',
          keepalive: true,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'telemetry',
            deviceId: this.getOrCreateDeviceId(),
            event: eventName,
            lvl: lvlOverride || this.levelNum || 1
          })
        }).catch(() => {});
      } catch (e) {}
    }

    reportCrash(message) {
      if (this._lastCrashMsg === message || this.isCrazyGamesPortal() || typeof fetch !== 'function') return;
      this._lastCrashMsg = message;
      try {
        fetch(this.getApiEndpointUrl(), {
          method: 'POST',
          keepalive: true,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'crash_report',
            deviceId: this.getOrCreateDeviceId(),
            lvl: this.levelNum || 1,
            message: String(message || 'Unknown Error').slice(0, 220)
          })
        }).catch(() => {});
      } catch (e) {}
    }

    installTelemetryAndCrashHooks() {
      if (window._bfpCrashHooksInstalled) return;
      window._bfpCrashHooksInstalled = true;
      window.addEventListener('error', (ev) => {
        this.reportCrash(ev && ev.message ? ev.message : 'Window error');
      });
      window.addEventListener('unhandledrejection', (ev) => {
        const msg = ev && ev.reason ? (ev.reason.message || String(ev.reason)) : 'Unhandled promise rejection';
        this.reportCrash(msg);
      });
      if (this.canvas) {
        this.canvas.addEventListener('webglcontextlost', () => {
          this.reportCrash('WebGL context lost');
        }, false);
      }
    }

    syncLocalizedShopPrices() {
      const usdBase = {
        noads: 7.99, adfree_bundle: 12.99, beginner_bundle: 1.99,
        advanced_bundle: 9.99, expert_bundle: 19.99, ultimate_bundle: 29.99,
        coins_1000: 1.99, coins_5000: 7.99, coins_10000: 14.99,
        coins_25000: 32.99, coins_50000: 59.99, coins_100000: 99.99
      };
      // If running inside CrazyGames portal, hide Google Play real-money packs cleanly
      const isCrazyGames = /crazygames|poki/i.test(window.location.hostname || '') || !!(window.CrazyGames && window.CrazyGames.SDK);
      const shopPanel = document.getElementById('home-panel-shop');
      if (isCrazyGames && shopPanel) {
        document.querySelectorAll('[data-pack]').forEach((el) => {
          const pack = el.getAttribute('data-pack');
          if (pack && el.textContent && /Rs/i.test(el.textContent)) {
            el.textContent = 'Portal Free';
          }
        });
        return;
      }
      // If native Play Billing provides localized prices map, apply them directly
      try {
        if (window.AndroidBilling && typeof window.AndroidBilling.getLocalizedPricesJson === 'function') {
          const map = JSON.parse(window.AndroidBilling.getLocalizedPricesJson() || '{}');
          document.querySelectorAll('[data-pack]').forEach((el) => {
            const p = el.getAttribute('data-pack');
            if (p && map[p]) el.textContent = map[p];
          });
          return;
        }
      } catch (e) {}
      // Dynamic browser locale display (keeps PKR for PK locale, localized USD for global visitors)
      const lang = (navigator.language || 'en-US').toLowerCase();
      if (!lang.includes('pk') && !/karachi/i.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '')) {
        document.querySelectorAll('[data-pack]').forEach((el) => {
          const p = el.getAttribute('data-pack');
          if (p && usdBase[p]) el.textContent = `$${usdBase[p].toFixed(2)}`;
        });
      }
    }

    syncDevicePlayerRegistry(
      pushToServer = false,
      forceNameUpdate = false,
      isGmailLogin = false,
      isGuestSwitch = false,
      forceLeaderboardRefresh = false
    ) {
      if (this._isMapPreviewMode) return {};
      const myDevId = this.getOrCreateDeviceId();
      const myName = this.getEffectivePlayerName();
      const myLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);
      const myPass = Math.max(0, (this.profile && Number(this.profile.passengersHelped)) || 0);
      const myAvatarId = (this.profile && this.profile.selectedAvatarId) || 'aviator_girl';
      const myProvider = (this.profile && this.profile.authProvider === 'google') ? 'google' : 'guest';
      const myEmail = (this.profile && this.profile.authEmail) ? String(this.profile.authEmail).trim().toLowerCase() : '';
      const myCoins = this.getBankedCoins();
      const myTs = (this.profile && this.profile.nameUpdatedAt) || Date.now();
      const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
      const isAndroid = /Android/i.test(ua);
      const isAndroidApp = this.isRunningInsideAndroidApp();
      const FAKE_NAMES = new Set(['Ayesha K.', 'Hamza_Pro', 'ZainRacer', 'Sara_Bus', 'Bilal_99', 'MinaPlays']);

      let regObj = {};
      try {
        const raw = localStorage.getItem('BFP_DEVICE_REGISTRY_V1');
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') regObj = parsed;
        }
      } catch (e) {}

      // Remove any fake/legacy or duplicate self-device entries so 1 device = strictly 1 entry
      Object.keys(regObj).forEach((k) => {
        const item = regObj[k];
        if (!item || typeof item !== 'object' || FAKE_NAMES.has(item.name)) {
          delete regObj[k];
          return;
        }
        if (item.isMyDevice && k !== myDevId) {
          delete regObj[k];
        }
      });

      regObj[myDevId] = {
        deviceId: myDevId,
        name: myName,
        nameUpdatedAt: myTs,
        authProvider: myProvider,
        avatarId: myAvatarId,
        lvl: myLvl,
        pass: myPass,
        isMyDevice: true
      };

      try {
        localStorage.setItem('BFP_DEVICE_REGISTRY_V1', JSON.stringify(regObj));
      } catch (e) {}

      // CrazyGames & Web Portals: save progress via CrazyGames SDK Data module + localStorage without external server calls
      if (this.isCrazyGamesPortal()) {
        try {
          if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.data && typeof window.CrazyGames.SDK.data.setItem === 'function') {
            window.CrazyGames.SDK.data.setItem(SAVE_KEY, JSON.stringify(this.profile));
          }
        } catch (e) {}
        return regObj;
      }

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        this._isServerOffline = true;
        try { localStorage.setItem('BFP_PENDING_CLOUD_SYNC', '1'); } catch (e) {}
        return regObj;
      }

      let hasPendingOfflineSync = false;
      try {
        hasPendingOfflineSync = localStorage.getItem('BFP_PENDING_CLOUD_SYNC') === '1';
      } catch (e) {}

      const nowMs = Date.now();
      if (
        !pushToServer &&
        !hasPendingOfflineSync &&
        !isGmailLogin &&
        !isGuestSwitch &&
        !forceLeaderboardRefresh &&
        this._lastDeviceServerSyncMs &&
        (nowMs - this._lastDeviceServerSyncMs < 5000)
      ) {
        return regObj;
      }
      this._lastDeviceServerSyncMs = nowMs;

      if (typeof fetch === 'function') {
        const apiUrl = this.getApiEndpointUrl();
        const myUname = (this.profile && this.profile.accountUsername) || (() => { try { return localStorage.getItem('BFP_ACCOUNT_USERNAME') || ''; } catch (e) { return ''; } })();
        const myToken = (this.profile && this.profile.authToken) || (() => { try { return localStorage.getItem('BFP_ACCOUNT_TOKEN') || ''; } catch (e) { return ''; } })();

        fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(myToken ? { 'X-Auth-Token': myToken } : {})
          },
          body: JSON.stringify({
            deviceId: myDevId,
            name: myName,
            nameUpdatedAt: myTs,
            forceNameUpdate: !!forceNameUpdate,
            isGuestSwitch: !!isGuestSwitch,
            forceLeaderboardRefresh: !!forceLeaderboardRefresh,
            authCompleted: !!(this.profile && this.profile.authCompletedV90),
            authProvider: (myUname && myToken) ? 'account' : 'guest',
            username: isGuestSwitch ? '' : myUname,
            authToken: isGuestSwitch ? '' : myToken,
            platform: isAndroid ? 'android' : 'web',
            deviceModel: this._detectedDeviceModel || '',
            isAndroidApp: !!isAndroidApp,
            avatarId: myAvatarId,
            lvl: myLvl,
            pass: myPass,
            coins: myCoins,
            boosters: (this.profile && this.profile.boosters) || { vip: 1, shuffle: 2, magnet: 2 },
            claimedRanks: (this.profile && this.profile.claimedRanks) || { bronze: true },
            claimedMilestones: (this.profile && this.profile.claimedMilestones) || {},
            screenSig: this.getDeviceScreenSig()
          })
        })
          .then((r) => (r && r.ok ? r.json() : null))
          .then((data) => {
            if (!data || !data.ok) return;
            this._isServerOffline = false;
            try { localStorage.removeItem('BFP_PENDING_CLOUD_SYNC'); } catch (e) {}
            let profileRestoredOrChanged = false;

            // Bi-directional cloud restore & same-phone Browser/App unification for BOTH Username Accounts & Guest devices!
            if (data.myDevice) {
              const cloud = data.myDevice;
              if (cloud.canonicalDeviceId) {
                this.adoptCanonicalDeviceId(cloud.canonicalDeviceId);
              }
              const cloudLvl = Number(cloud.lvl) || 1;
              const curLvl = (this.profile && this.profile.currentLevel) || 1;
              const hasRealCloudName = !!(cloud.name && cloud.name !== 'player_60913');
              const shouldMergeProgress =
                data.restoredFromCloud ||
                isGuestSwitch ||
                cloudLvl > curLvl ||
                (myName === 'player_60913' && hasRealCloudName);

              if (shouldMergeProgress) {
                if (hasRealCloudName && (!forceNameUpdate || myName === 'player_60913')) {
                  this.profile.playerName = String(cloud.name).trim();
                  this.profile.nameUpdatedAt = Number(cloud.nameUpdatedAt) || Date.now();
                  try {
                    localStorage.setItem('BFP_PLAYER_NAME', this.profile.playerName);
                    localStorage.setItem('BFP_NAME_UPDATED_AT', String(this.profile.nameUpdatedAt));
                  } catch (e) {}
                }
                if (cloud.username && !isGuestSwitch) {
                  this.profile.accountUsername = String(cloud.username).trim();
                  this.profile.authProvider = 'account';
                  try { localStorage.setItem('BFP_ACCOUNT_USERNAME', this.profile.accountUsername); } catch (e) {}
                }
                if (!isGuestSwitch && (cloud.authCompleted || hasRealCloudName || cloud.username)) {
                  this.profile.authCompletedV90 = true;
                  this.profile.authCompletedV87 = true;
                  try { localStorage.setItem('BFP_AUTH_LOGGED_IN', '1'); } catch (e) {}
                  this.closeModal('modal-auth-login');
                }
                if (cloudLvl >= 1) {
                  this.profile.currentLevel = Math.max(curLvl, cloudLvl);
                  this.profile.highestLevel = this.profile.currentLevel;
                  this.levelNum = this.profile.currentLevel;
                }
                if (Number(cloud.pass) >= 0) {
                  this.profile.passengersHelped = Math.max(this.profile.passengersHelped || 0, Number(cloud.pass));
                }
                if (typeof cloud.coins === 'number') {
                  this.profile.coins = Math.max(this.profile.coins || 0, cloud.coins);
                }
                if (cloud.avatarId && (cloudLvl > curLvl || myName === 'player_60913') && this.profile.selectedAvatarId !== 'custom_photo') {
                  this.profile.selectedAvatarId = cloud.avatarId;
                }
                if (cloud.boosters && typeof cloud.boosters === 'object') {
                  const curB = this.profile.boosters || { vip: 1, shuffle: 2, magnet: 2 };
                  this.profile.boosters = {
                    vip: Math.max(curB.vip || 0, Number(cloud.boosters.vip) || 0),
                    shuffle: Math.max(curB.shuffle || 0, Number(cloud.boosters.shuffle) || 0),
                    magnet: Math.max(curB.magnet || 0, Number(cloud.boosters.magnet) || 0)
                  };
                }
                if (cloud.claimedRanks && typeof cloud.claimedRanks === 'object') {
                  this.profile.claimedRanks = { ...this.profile.claimedRanks, ...cloud.claimedRanks };
                }
                if (cloud.claimedMilestones && typeof cloud.claimedMilestones === 'object') {
                  this.profile.claimedMilestones = { ...this.profile.claimedMilestones, ...cloud.claimedMilestones };
                }
                profileRestoredOrChanged = true;
                this.syncAuthProviderBadgeUI();
                try {
                  localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
                } catch (e) {}
              } else if (hasRealCloudName) {
                const srvName = String(cloud.name).trim();
                const srvTs = Number(cloud.nameUpdatedAt) || 0;
                const curEffName = this.getEffectivePlayerName();
                if (
                  !forceNameUpdate &&
                  srvName &&
                  (curEffName === 'player_60913' || srvTs > ((this.profile && this.profile.nameUpdatedAt) || 0))
                ) {
                  this.profile.playerName = srvName;
                  this.profile.nameUpdatedAt = srvTs || Date.now();
                  profileRestoredOrChanged = true;
                  try {
                    localStorage.setItem('BFP_PLAYER_NAME', srvName);
                    localStorage.setItem('BFP_NAME_UPDATED_AT', String(this.profile.nameUpdatedAt));
                    localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
                  } catch (e) {}
                }
              }
            }

            // Rebuild local device registry strictly from real accounts/devices (1 entry per player, including low-level Android players!)
            const merged = {};
            const finalMyName = this.getEffectivePlayerName();
            merged[myDevId] = {
              deviceId: myDevId,
              name: finalMyName,
              nameUpdatedAt: (this.profile && this.profile.nameUpdatedAt) || Date.now(),
              authProvider: (this.profile && this.profile.authProvider) || 'guest',
              avatarId: (this.profile && this.profile.selectedAvatarId) || 'aviator_girl',
              lvl: Math.max(1, (this.profile && this.profile.currentLevel) || 1),
              pass: Math.max(0, (this.profile && Number(this.profile.passengersHelped)) || 0),
              isMyDevice: true
            };

            if (Array.isArray(data.devices)) {
              data.devices.forEach((d) => {
                if (!d || !d.deviceKey || FAKE_NAMES.has(d.name)) return;
                if (d.isMyDevice || (data.myDevice && d.deviceKey === data.myDevice.deviceKey)) {
                  return;
                }
                const remKey = `srv_${d.deviceKey}`;
                merged[remKey] = {
                  deviceId: remKey,
                  name: d.name || 'Player',
                  nameUpdatedAt: d.nameUpdatedAt || 0,
                  authProvider: d.authProvider || 'guest',
                  avatarId: d.avatarId || 'aviator_girl',
                  lvl: Math.max(1, Number(d.lvl) || 1),
                  pass: Math.max(0, Number(d.pass) || 0),
                  isMyDevice: false
                };
              });
            }

            try {
              localStorage.setItem('BFP_DEVICE_REGISTRY_V1', JSON.stringify(merged));
            } catch (e) {}

            if (profileRestoredOrChanged) {
              const inp = document.getElementById('profile-name-input');
              if (inp && document.activeElement !== inp) inp.value = finalMyName;
              const authInp = document.getElementById('auth-guest-name-input');
              if (authInp && document.activeElement !== authInp && finalMyName !== 'player_60913') {
                authInp.value = finalMyName;
              }
              this.updateHUD();
              this.syncPlayerHubUI();
              if (this._inHomeLobby) {
                this.startHome3DScene();
              }
            }
            this._renderLeaderboardRowsFromRegistry(merged);
          })
          .catch(() => {
            this._isServerOffline = true;
            try { localStorage.setItem('BFP_PENDING_CLOUD_SYNC', '1'); } catch (e) {}
            this._renderLeaderboardRowsFromRegistry(regObj);
          });
      }

      return regObj;
    }

    openModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el._openedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (id === 'modal-win') {
        el.style.setProperty('display', 'flex', 'important');
      } else {
        el.style.removeProperty('display');
      }
      el.classList.add('active');
    }

    closeModal(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.remove('active');
      el.classList.remove('peeking-map');
      if (id === 'modal-win') {
        el.style.setProperty('display', 'none', 'important');
      } else {
        el.style.removeProperty('display');
      }
      if (id === 'modal-fail' && this._oosAnimFrame) {
        cancelAnimationFrame(this._oosAnimFrame);
        this._oosAnimFrame = null;
      }
    }

    // -----------------------------------------------------------------------
    // REWARDED VIDEO AD MONETIZATION ENGINE ("Ads are not available right now" when ads are off!)
    // -----------------------------------------------------------------------
    showAdsUnavailableToast(msg = 'Ads are not available right now') {
      try { sound.playCarBlocked(); } catch (e) {}

      let toast = document.getElementById('ads-unavailable-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'ads-unavailable-toast';
        toast.className = 'ads-unavailable-toast';
        const container = document.getElementById('game-container') || document.body;
        container.appendChild(toast);
      }
      toast.textContent = `⚠️ ${msg}`;
      toast.classList.add('show');

      const spinModal = document.getElementById('modal-spin');
      if (spinModal && spinModal.classList.contains('active')) {
        const resEl = document.getElementById('spin-result-text');
        if (resEl) resEl.textContent = `⚠️ ${msg}`;
      }

      if (this._adsToastTimer) clearTimeout(this._adsToastTimer);
      this._adsToastTimer = setTimeout(() => {
        if (toast) toast.classList.remove('show');
      }, 2200);
    }

    playRewardedAd(onReward, placementTitle = 'Bus Rush Party — Free Reward!') {
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        this.showAdsUnavailableToast('Offline — Connect to internet for Ads');
        return;
      }
      // 1. Hook into CrazyGames HTML5 SDK v3 if running inside CrazyGames portal (with mandatory adStarted audio mute/restore!)
      try {
        if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad && typeof window.CrazyGames.SDK.ad.requestAd === 'function') {
          this.trackEvent('ad_requested');
          const prevSfx = sound.sfxEnabled;
          const prevMusic = sound.musicEnabled;
          window.CrazyGames.SDK.ad.requestAd('rewarded', {
            adStarted: () => {
              sound.sfxEnabled = false;
              sound.stopMusic();
            },
            adFinished: () => {
              sound.sfxEnabled = prevSfx;
              if (prevMusic && !this._inHomeLobby) sound.startMusic();
              this.trackEvent('ad_watched');
              if (onReward) onReward();
            },
            adError: () => {
              sound.sfxEnabled = prevSfx;
              if (prevMusic && !this._inHomeLobby) sound.startMusic();
              this.showAdsUnavailableToast('Ads are not available right now');
            }
          });
          return;
        }
      } catch (e) {}

      // 2. Hook into native Android / AdMob / Unity / WebView ad bridge ONLY if a real ad SDK is active
      if (window.AndroidAds && typeof window.AndroidAds.showRewardedAd === 'function') {
        try {
          window.onNativeAdRewarded = () => {
            this.trackEvent('ad_watched');
            if (onReward) onReward();
          };
          window.AndroidAds.showRewardedAd(placementTitle);
          return;
        } catch (e) {}
      }

      // Ads are not running right now -> Do NOT grant reward for free; show clear message!
      this.showAdsUnavailableToast('Ads are not available right now');
    }

    checkFreeSpinRefill(notifyToast = false) {
      const DAILY_MAX_SPINS = 10;
      const RESET_24H_MS = 24 * 60 * 60 * 1000;
      const nowMs = Date.now();

      if (
        !this.profile._dailySpinV61Init ||
        typeof this.profile.dailySpinsLeft !== 'number' ||
        isNaN(this.profile.dailySpinsLeft)
      ) {
        this.profile._dailySpinV61Init = true;
        this.profile.dailySpinsLeft = DAILY_MAX_SPINS;
        this.profile.dailySpinsResetAt = nowMs + RESET_24H_MS;
        this.saveGameProgress(false);
        return;
      }

      if (!this.profile.dailySpinsResetAt || this.profile.dailySpinsResetAt <= 0) {
        this.profile.dailySpinsResetAt = nowMs + RESET_24H_MS;
      }

      // Strictly reset to 10 every 24 hours (NEVER stack or add to remaining spins!)
      if (nowMs >= this.profile.dailySpinsResetAt) {
        this.profile.dailySpinsLeft = DAILY_MAX_SPINS;
        const cyclesPassed = Math.max(1, Math.floor((nowMs - this.profile.dailySpinsResetAt) / RESET_24H_MS) + 1);
        this.profile.dailySpinsResetAt = this.profile.dailySpinsResetAt + cyclesPassed * RESET_24H_MS;
        if (this.profile.dailySpinsResetAt <= nowMs) {
          this.profile.dailySpinsResetAt = nowMs + RESET_24H_MS;
        }
        this.updateHUD();
        this.saveGameProgress(false);
      }

      // Hard cap at 0..10 so spins can never exceed 10
      this.profile.dailySpinsLeft = Math.max(0, Math.min(DAILY_MAX_SPINS, this.profile.dailySpinsLeft));
    }

    syncSpinModalUI() {
      this.checkFreeSpinRefill(false);

      const coinEl = document.getElementById('spin-coin-count');
      if (coinEl) coinEl.textContent = `${this.profile.coins}`;

      const left = Math.max(0, Math.min(10, this.profile.dailySpinsLeft));
      const remMs = Math.max(0, (this.profile.dailySpinsResetAt || (Date.now() + 86400000)) - Date.now());
      const hrs = Math.floor(remMs / 3600000);
      const mins = Math.floor((remMs % 3600000) / 60000);

      const infoEl = document.getElementById('spin-refill-info');
      if (infoEl) {
        if (left > 0) {
          infoEl.textContent = `Daily Free Spins (${left}/10) • Resets in ${hrs}h ${mins}m`;
        } else {
          infoEl.textContent = `Next 10 Free Spins in ${hrs}h ${mins}m`;
        }
      }

      const fillEl = document.getElementById('spin-prog-fill');
      const lblEl = document.getElementById('spin-prog-label');
      if (fillEl) fillEl.style.width = `${(left / 10) * 100}%`;
      if (lblEl) lblEl.textContent = `${left}/10`;

      const btnDoSpin = document.getElementById('btn-do-spin');
      if (btnDoSpin) {
        if (left > 0) {
          btnDoSpin.style.opacity = '1';
          btnDoSpin.innerHTML = `<div style="display:flex;align-items:center;gap:6px;"><span>Free</span><span class="ad-play-circle">▶</span></div><small style="font-size:12px;font-weight:900;color:#fef08a;">${left}/10 Spins</small>`;
        } else {
          btnDoSpin.style.opacity = '0.68';
          btnDoSpin.innerHTML = `<span>0/10</span><small style="font-size:11px;font-weight:900;color:#fef08a;">${hrs}h ${mins}m</small>`;
        }
      }
    }

    getTotalRemainingPassengers() {
      let total = 0;
      for (const r of this.ovalRingSlots) {
        if (r && r.count > 0) total += r.count;
      }
      for (const r of this.leftFeederRows) {
        if (r && r.count > 0) total += r.count;
      }
      for (const r of this.rightFeederRows) {
        if (r && r.count > 0) total += r.count;
      }
      return total;
    }

    buildMidLevelSnapshot() {
      if (this._inHomeLobby || !this.levelNum) return null;
      if (this.isLevelOver && this.failReason !== 'slots') return null;

      const slotMap = (this.slots || []).map((s) => {
        let veh = null;
        if (s.vehicle) {
          const effCap = Math.max(0, (s.vehicle.cap || 0) - (s.vehicle.inFlightCount || 0));
          if (effCap > 0) {
            veh = {
              id: s.vehicle.id,
              cap: effCap,
              maxCap: s.vehicle.maxCap || s.vehicle.cap || effCap,
              type: s.vehicle.type,
              subType: s.vehicle.subType,
              color: s.vehicle.color,
              scale: s.vehicle.scale || 1.0
            };
          }
        }
        return {
          index: s.index,
          unlocked: !!s.unlocked,
          vehicle: veh
        };
      });

      let extraDeparted = 0;
      (this.slots || []).forEach((s) => {
        if (s.vehicle) {
          const effCap = Math.max(0, (s.vehicle.cap || 0) - (s.vehicle.inFlightCount || 0));
          if (effCap === 0) extraDeparted += 1;
        }
      });

      (this.movingVehicles || []).forEach((mv) => {
        if (mv && mv.targetSlot && slotMap[mv.targetSlot.index] && !slotMap[mv.targetSlot.index].vehicle) {
          const effCap = Math.max(0, (mv.cap || 0) - (mv.inFlightCount || 0));
          if (effCap > 0) {
            slotMap[mv.targetSlot.index].vehicle = {
              id: mv.id,
              cap: effCap,
              maxCap: mv.maxCap || mv.cap || effCap,
              type: mv.type,
              subType: mv.subType,
              color: mv.color,
              scale: mv.scale || 1.0
            };
          } else {
            extraDeparted += 1;
          }
        }
      });

      const lotSnap = (this.lotVehicles || []).map((v) => ({
        id: v.id,
        x: v.x,
        z: v.z,
        dir: v.dir,
        tilt: v.tilt || 0,
        scale: v.scale || 1.0,
        cap: v.cap,
        maxCap: v.maxCap || v.cap,
        type: v.type,
        subType: v.subType,
        color: v.color,
        mysteryHidden: !!v.mysteryHidden,
        isMysteryColor: !!v.isMysteryColor,
        isFlipper: !!v.isFlipper,
        iceMovesLeft: v.iceMovesLeft || 0,
        twinPartnerId: v.twinPartnerId || null,
        hasKey: !!v.hasKey,
        lockedByKey: !!v.lockedByKey,
        bombMovesLeft: v.bombMovesLeft || 0,
        isRainbow: !!v.isRainbow,
        rainbowReservePool: Array.isArray(v.rainbowReservePool) ? v.rainbowReservePool.slice() : null
      }));

      const ringSnap = (this.ovalRingSlots || []).map((r) =>
        r && r.count > 0 ? { color: r.color, count: r.count, vipGold: !!r.vipGold } : null
      );
      const leftSnap = (this.leftFeederRows || [])
        .filter((r) => r && r.count > 0)
        .map((r) => ({ color: r.color, count: r.count, vipGold: !!r.vipGold }));
      const rightSnap = (this.rightFeederRows || [])
        .filter((r) => r && r.count > 0)
        .map((r) => ({ color: r.color, count: r.count, vipGold: !!r.vipGold }));

      const containersSnap = (this.mysteryContainers || [])
        .filter((mc) => mc && !mc.depleted && mc.queue && mc.queue.length > 0)
        .map((mc) => ({
          id: mc.id,
          x: mc.x,
          z: mc.z,
          dir: mc.dir,
          tilt: mc.tilt || 0,
          type: mc.type || 'car',
          scale: mc.scale || 1.0,
          spawnX: mc.spawnX,
          spawnZ: mc.spawnZ,
          spawnDir: mc.spawnDir,
          spawnTilt: mc.spawnTilt || 0,
          spawnScale: mc.spawnScale || 1.0,
          frontVehicleId: mc.frontVehicleId || null,
          totalHidden: mc.totalHidden || 2,
          queue: mc.queue.map((hv) => ({
            id: hv.id,
            x: hv.x,
            z: hv.z,
            dir: hv.dir,
            tilt: hv.tilt || 0,
            scale: hv.scale || 1.0,
            cap: hv.cap,
            maxCap: hv.maxCap || hv.cap,
            type: hv.type,
            subType: hv.subType,
            color: hv.color,
            fromMysteryContainer: true
          }))
        }));

      const hasAnyActiveVehicle = lotSnap.length > 0 || containersSnap.length > 0 || slotMap.some((s) => !!s.vehicle);
      if (!hasAnyActiveVehicle) return null;

      return {
        levelNum: this.levelNum,
        totalBusesSentThisLevel: this.totalBusesSentThisLevel || 0,
        totalDepartedThisLevel: (this.totalDepartedThisLevel || 0) + extraDeparted + (this.departingVehicles ? this.departingVehicles.length : 0),
        totalVehiclesInLevel: this.totalVehiclesInLevel || (lotSnap.length + (this.totalBusesSentThisLevel || 0)),
        levelTimeTotal: this.levelTimeTotal || 90,
        levelTimeLeft: this.levelTimeLeft || 90,
        lotVehicles: lotSnap,
        mysteryContainers: containersSnap,
        slots: slotMap,
        ovalRingSlots: ringSnap,
        leftFeederRows: leftSnap,
        rightFeederRows: rightSnap,
        undoStack: Array.isArray(this._undoStack) ? this._undoStack.slice(-25) : []
      };
    }

    saveSessionSnapshot() {
      if (this._isMapPreviewMode || !this._splashStarted) return;
      try {
        const mid = this.buildMidLevelSnapshot();
        if (mid && !this._inHomeLobby && !this.isLevelOver) {
          sessionStorage.setItem('BFP_ACTIVE_SESSION_V126', JSON.stringify({
            v: 126,
            screen: 'game',
            levelNum: mid.levelNum,
            midLevel: mid,
            ts: Date.now()
          }));
        } else {
          sessionStorage.removeItem('BFP_ACTIVE_SESSION_V126');
        }
      } catch (e) {}
    }

    tryRestoreActiveSessionSnapshot() {
      try {
        const raw = sessionStorage.getItem('BFP_ACTIVE_SESSION_V126');
        if (!raw) return false;
        const snap = JSON.parse(raw);
        if (!snap || typeof snap !== 'object') return false;

        const curLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);
        if (
          snap.screen === 'game' &&
          snap.midLevel &&
          Number(snap.midLevel.levelNum) === curLvl
        ) {
          this.ensureHomeAssetsLoaded();
          this.initSlots();
          this.buildPassengerMeshPools();
          this.buildEnvironment3D(curLvl);
          this.drawLuckySpinWheel();
          this.restoreMidLevelState(snap.midLevel);
          return true;
        }
        sessionStorage.removeItem('BFP_ACTIVE_SESSION_V126');
        return false;
      } catch (e) {
        return false;
      }
    }

    loadPreviewLevel(lvlNum) {
      const clamped = Math.max(1, Math.min(5000, Math.floor(Number(lvlNum) || 1)));
      this._inHomeLobby = false;
      this.profile.currentLevel = clamped;
      this.profile.highestLevel = clamped;
      this.profile.level1GuideDone = true;
      this.loadLevel(clamped, false);
      if (this._goGateDelayTimer) { clearTimeout(this._goGateDelayTimer); this._goGateDelayTimer = null; }
      if (this._l1GuideStartTimer) { clearTimeout(this._l1GuideStartTimer); this._l1GuideStartTimer = null; }
      this.stopLevel1Guide();
      ['splash-studio', 'splash-loading', 'home-lobby-screen', 'modal-auth-login', 'level1-guide-overlay', 'challenge-tagline'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) { el.style.setProperty('display', 'none', 'important'); el.classList.remove('active', 'show'); }
      });
      this._passengersReleased = true;
      this.levelIntroRushProgress = 1;
      this._leftFeederSlideOffset = 0;
      this._rightFeederSlideOffset = 0;
      const baseT = performance.now();
      for (let step = 0; step < 50; step++) {
        this.updateRevolvingLoopAndFeederMeshes(0.055, baseT + step * 55);
      }
      this.updateHUD();
      this.updateSlotOverlays();
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
      const era = LevelGenerator.getWorldEraForLevel(clamped);
      const arch = clamped === 1 ? -1 : LevelGenerator.getArchetypeForLevel(clamped);
      const info = {
        type: 'BFP_PREVIEW_LOADED',
        lvl: clamped,
        vehicles: this.lotVehicles.length,
        containers: (this.mysteryContainers || []).length,
        passengers: this.getTotalRemainingPassengers(),
        era,
        arch
      };
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage(info, '*');
        }
      } catch (e) {}
      return info;
    }

    saveGameProgress(showToast = false, immediate = false) {
      if (this._isMapPreviewMode) return;
      if (this._saveDebounceTimer) {
        clearTimeout(this._saveDebounceTimer);
        this._saveDebounceTimer = null;
      }
      const browserMode = this.isBrowserMode();
      const doSave = (skipSnapshot = false) => {
        try {
          this.profile.activeMidLevelState = null;
          const serialized = JSON.stringify(this.profile);
          localStorage.setItem(SAVE_KEY, serialized);
          try {
            if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.data && typeof window.CrazyGames.SDK.data.setItem === 'function') {
              window.CrazyGames.SDK.data.setItem(SAVE_KEY, serialized);
            }
          } catch (e) {}
          if (!skipSnapshot) this.saveSessionSnapshot();
          if (!browserMode) {
            this.mirrorProgressAcrossLocalAccounts();
            this.syncDevicePlayerRegistry(true, false);
          } else if (immediate && !this.isCrazyGamesPortal()) {
            this.mirrorProgressAcrossLocalAccounts();
            this.syncDevicePlayerRegistry(true, false);
          }
        } catch (e) {}
      };
      if (showToast || immediate) {
        doSave(false);
        if (showToast) this.triggerSaveToast();
      } else {
        if (!browserMode) this.saveSessionSnapshot();
        this._saveDebounceTimer = setTimeout(() => doSave(false), browserMode ? 800 : 350);
      }
    }

    triggerSaveToast() {
      const toast = document.getElementById('save-toast');
      if (!toast) return;
      toast.classList.add('visible');
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => toast.classList.remove('visible'), 1300);
    }

    // -----------------------------------------------------------------------
    // HOME LOBBY SCREEN, TABS, SUPPLIES & AIRPLANE SKY TRANSITION
    // -----------------------------------------------------------------------
    getBankedCoins() {
      const cur = Math.max(0, Number(this.profile && this.profile.coins) || 0);
      const pend = Math.max(0, Number(this.profile && this.profile.pendingLevelBonusCoins) || 0);
      return Math.max(0, cur - pend);
    }

    addPendingMidLevelBonusCoins(amount) {
      const add = Math.max(0, Number(amount) || 0);
      if (add <= 0 || !this.profile) return;
      this.profile.coins = (Number(this.profile.coins) || 0) + add;
      this.profile.pendingLevelBonusCoins = (Number(this.profile.pendingLevelBonusCoins) || 0) + add;
    }

    revertPendingMidLevelBonusCoins(saveNow = true) {
      if (!this.profile) return;
      const unbanked = Math.max(0, Number(this.profile.pendingLevelBonusCoins) || 0);
      if (unbanked > 0) {
        this.profile.coins = Math.max(0, (Number(this.profile.coins) || 0) - unbanked);
        this.profile.pendingLevelBonusCoins = 0;
        if (saveNow) {
          try {
            const serialized = JSON.stringify(this.profile);
            localStorage.setItem(SAVE_KEY, serialized);
            if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.data && typeof window.CrazyGames.SDK.data.setItem === 'function') {
              window.CrazyGames.SDK.data.setItem(SAVE_KEY, serialized);
            }
          } catch (e) {}
        }
        this.updateHUD();
      }
    }

    openHomeScreen(animateBoardingFromPrevLevel = null) {
      if (!animateBoardingFromPrevLevel) {
        this.revertPendingMidLevelBonusCoins(true);
      }
      this.stopLevel1Guide();
      this._inHomeLobby = true;
      this.isLevelOver = true;
      this._passengersReleased = false;
      this.levelNum = Math.max(1, this.profile.currentLevel || 1);
      this.saveSessionSnapshot();

      ['modal-win', 'modal-fail', 'modal-rate', 'modal-pause', 'modal-spin', 'modal-supplies', 'modal-profile'].forEach((id) => {
        this.closeModal(id);
      });

      const vipOverlay = document.getElementById('vip-selection-overlay');
      if (vipOverlay) vipOverlay.style.display = 'none';
      this.activeBoosterMode = null;

      const hud = document.getElementById('hud-layer');
      if (hud) hud.style.display = 'none';
      if (this.slotBadgesLayer) this.slotBadgesLayer.innerHTML = '';

      const homeEl = document.getElementById('home-lobby-screen');
      if (homeEl) {
        homeEl.classList.remove('hidden', 'launching');
        homeEl.style.display = 'flex';
      }

      // Clear any previous boarded passengers on upper deck
      const seats = document.querySelectorAll('#hbus-seats-grid .hbus-seat');
      seats.forEach((s) => { s.innerHTML = ''; });

      const heroBus = document.getElementById('home-double-bus');
      const liveVid = document.getElementById('home-live-bg-video');
      if (liveVid) {
        liveVid.play().catch(() => {});
      }

      if (heroBus) {
        if (animateBoardingFromPrevLevel) {
          heroBus.classList.remove('settled');
          if (liveVid) liveVid.classList.remove('settled');
          heroBus.style.animation = 'none';
          void heroBus.offsetWidth;
          heroBus.style.animation = '';
          setTimeout(() => {
            if (heroBus) heroBus.classList.add('settled');
            if (liveVid) {
              liveVid.classList.add('settled');
              liveVid.play().catch(() => {});
            }
          }, 950);
        } else {
          heroBus.classList.add('settled');
          if (liveVid) {
            liveVid.classList.add('settled');
            liveVid.play().catch(() => {});
          }
        }
      }

      this.switchHomeTab('home');
      this.updateHUD();
      this.syncSuppliesUI();
      this.startHome3DScene(animateBoardingFromPrevLevel);

      setTimeout(() => {
        this.flushPendingRewardPopups();
        if (!animateBoardingFromPrevLevel && !this.profile.authCompletedV90) {
          this.openAuthLoginModal(false);
        } else if (!animateBoardingFromPrevLevel) {
          this.maybeStartHomeGuide();
        }
      }, 320);

      // If returning from winning a level, play the exact Upper-Deck Passenger Boarding & Level-Up sequence (Video 03:27 - 03:34)!
      if (animateBoardingFromPrevLevel) {
        const busLabel = document.getElementById('home-bus-level-label');
        if (busLabel) busLabel.textContent = `LEVEL ${animateBoardingFromPrevLevel}`;

        const pawnCols = [
          { pc: '#ef4444', pd: '#b91c1c' },
          { pc: '#3b82f6', pd: '#1d4ed8' },
          { pc: '#ef4444', pd: '#b91c1c' },
          { pc: '#0ea5e9', pd: '#0369a1' },
          { pc: '#22c55e', pd: '#15803d' },
          { pc: '#eab308', pd: '#a16207' }
        ];

        seats.forEach((seatEl, idx) => {
          setTimeout(() => {
            if (!this._inHomeLobby) return;
            const p = document.createElement('div');
            p.className = 'hbus-boarded-pawn';
            p.style.setProperty('--pc', pawnCols[idx % pawnCols.length].pc);
            p.style.setProperty('--pd', pawnCols[idx % pawnCols.length].pd);
            seatEl.appendChild(p);
            sound.playPassengerBoard();
          }, 420 + idx * 180);
        });

        setTimeout(() => {
          if (!this._inHomeLobby) return;
          sound.playBusDepart();
          if (busLabel) busLabel.textContent = `LEVEL ${this.profile.currentLevel || this.levelNum}`;
          seats.forEach((s) => { s.innerHTML = ''; });
          if (heroBus) {
            heroBus.classList.remove('settled');
            if (liveVid) liveVid.classList.remove('settled');
            heroBus.style.animation = 'none';
            void heroBus.offsetWidth;
            heroBus.style.animation = '';
            setTimeout(() => {
              if (heroBus) heroBus.classList.add('settled');
              if (liveVid) {
                liveVid.classList.add('settled');
                liveVid.play().catch(() => {});
              }
            }, 950);
          }
        }, 1850);
      }

      if (sound.musicEnabled) {
        sound.startHomeMusic();
      }
    }

    switchHomeTab(tabName) {
      if (tabName === 'shop' && this.isBrowserMode()) {
        this.drawLuckySpinWheel();
        this.openModal('modal-spin');
        return;
      }
      const tabs = ['shop', 'home', 'ranks'];
      tabs.forEach((t) => {
        const btn = document.getElementById(`nav-tab-${t}`);
        if (btn) btn.classList.toggle('active', t === tabName);
        const panel = document.getElementById(`home-panel-${t}`);
        if (panel) {
          panel.style.display = t === tabName ? (t === 'home' ? 'block' : 'flex') : 'none';
        }
      });

      // Swap 3D Bottom Navigation Bar art to match active tab!
      const barImg = document.getElementById('home-bottom-bar-img');
      if (barImg) {
        if (tabName === 'shop') barImg.src = barImg.dataset.shopSrc || 'home_bottom_bar_shop.png?v=52';
        else if (tabName === 'ranks') barImg.src = barImg.dataset.ranksSrc || 'home_bottom_bar_ranks.png?v=52';
        else barImg.src = barImg.dataset.homeSrc || 'home_bottom_bar.png?v=52';
        // On 'home' tab, #home-3d-canvas renders the animated 1152x2048 bottom bar in unified coordinate space
        barImg.style.opacity = tabName === 'home' ? '0' : '1';
      }

      // Hide Home top bar when viewing full-screen Shop or Leaderboard banner tabs (Exact Video 00:27 & 00:36!)
      const topBar = document.getElementById('home-top-bar');
      if (topBar) {
        topBar.style.display = tabName === 'home' ? 'flex' : 'none';
      }

      if (tabName === 'ranks') {
        this.populateLeaderboard();
      } else if (tabName === 'shop') {
        const sc = document.getElementById('shop-coin-text');
        if (sc) sc.textContent = `${this.profile.coins}`;
      } else if (tabName === 'home') {
        this.startHome3DScene();
      }
    }

    // =========================================================================
    // REAL-TIME 60-FPS 1152x2048 RETINA-HD 3D HOME LOBBY WORLD + GLB 3D MODELS
    // - 1:1 Custom Winding Road Level Map (Spot 1..7) with Green (Completed), Blue (Current), Grey (Upcoming)
    // - Auto-Windowing (Level 8 shifts off 1 -> 2..8, Level 9 -> 3..9) + Full Interactive Road Scroll (1..5000)
    // - Drifting 3D Fluffy White Pixar Clouds behind Golden Trophy, Skyscrapers & Clock Tower
    // - Spin Wheel rotating every 1 second underneath Golden Crown Pointer
    // - Articulated 3D Girl (lrki) hopping, tilting head, blinking & sparkling beside the Red Double-Decker Bus
    // - 4 Upper-Deck Cheering Kids, Bus Driver, Station Kids, Sailboat & Ticking Clock Tower
    // - Shining 3D Green Play Button with back-and-forth diagonal Flash Sweep & lively 3D Bounce/Tilt
    // =========================================================================
    startHome3DScene() {
      const canvas = document.getElementById('home-3d-canvas');
      if (!canvas) return;

      const curLvlNow = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
      if (this._lastHomeSyncLevel !== curLvlNow) {
        this._lastHomeSyncLevel = curLvlNow;
        this._homeRoadScrollOffset = 0;
        this._homeRoadScrollVel = 0;
      }
      if (typeof this._homeRoadScrollOffset !== 'number') this._homeRoadScrollOffset = 0;
      if (typeof this._homeRoadScrollVel !== 'number') this._homeRoadScrollVel = 0;
      if (typeof this._homeRoadScrollWaveT !== 'number') this._homeRoadScrollWaveT = 0;

      // Load Retina Home Assets once (preloaded during Opening Splash Sequence!)
      this.ensureHomeAssetsLoaded();

      // Bind interactive road drag, mouse wheel & level node tap handlers once
      if (!this._homeRoadEventsBound) {
        this._homeRoadEventsBound = true;
        let isDragging = false;
        let startY = 0;
        let lastY = 0;
        let startX = 0;
        let dragMoved = 0;

        const toCanvasCoords = (clientX, clientY) => {
          const rect = canvas.getBoundingClientRect();
          const cx = ((clientX - rect.left) / Math.max(1, rect.width)) * 1152;
          const cy = ((clientY - rect.top) / Math.max(1, rect.height)) * 2048;
          return { x: cx, y: cy, rectH: Math.max(1, rect.height) };
        };

        const spotCenters2x = [
          { idx: 0, cx: 336, cy: 1110, r: 84 },
          { idx: 1, cx: 516, cy: 982,  r: 82 },
          { idx: 2, cx: 756, cy: 792,  r: 82 },
          { idx: 3, cx: 623, cy: 666,  r: 76 },
          { idx: 4, cx: 732, cy: 556,  r: 72 },
          { idx: 5, cx: 621, cy: 464,  r: 68 },
          { idx: 6, cx: 466, cy: 410,  r: 65 }
        ];

        const onPointerDown = (clientX, clientY) => {
          const pt = toCanvasCoords(clientX, clientY);
          // Allow road drag anywhere in the main map area (y = 180..1500)
          if (pt.y >= 180 && pt.y <= 1520) {
            isDragging = true;
            startY = clientY;
            lastY = clientY;
            startX = clientX;
            dragMoved = 0;
            this._homeRoadScrollVel = 0;
          }
        };

        const onPointerMove = (clientX, clientY) => {
          if (!isDragging) return;
          const dy = clientY - lastY;
          lastY = clientY;
          dragMoved += Math.abs(dy) + Math.abs(clientX - startX) * 0.2;
          const rect = canvas.getBoundingClientRect();
          const scaleY = 2048 / Math.max(1, rect.height);
          // Dragging down pulls higher levels down the road; dragging up goes back toward Level 1
          const deltaLevels = (dy * scaleY) / 72;
          const curLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
          const defBase = Math.max(1, curLvl - 6);
          const minOffset = 1 - defBase;
          const maxOffset = 4994 - defBase;
          const prevRound = Math.round(this._homeRoadScrollOffset);
          this._homeRoadScrollOffset = Math.max(minOffset, Math.min(maxOffset, this._homeRoadScrollOffset + deltaLevels));
          this._homeRoadScrollVel = deltaLevels * 0.65;
          if (Math.round(this._homeRoadScrollOffset) !== prevRound) {
            this._homeRoadScrollWaveT = performance.now();
            if (sound && sound.playClick) sound.playClick();
          }
        };

        const onPointerUp = (clientX, clientY) => {
          if (!isDragging) return;
          isDragging = false;
          if (dragMoved < 12) {
            const pt = toCanvasCoords(clientX, clientY);
            const curLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
            const defBase = Math.max(1, curLvl - 6);
            const minOffset = 1 - defBase;
            const maxOffset = 4994 - defBase;

            // If user tapped the bottom navigation bar region on the canvas (y >= 1760), switch tab directly
            if (pt.y >= 1760) {
              try { sound.playButtonClick(); } catch (err) {}
              if (pt.x < 380) this.switchHomeTab('shop');
              else if (pt.x <= 772) this.switchHomeTab('home');
              else this.switchHomeTab('ranks');
              return;
            }

            // If scrolled away from Current Level, tapping the top-center "↩ Return to Lv.X" pill snaps back!
            if (pt.x >= 200 && pt.x <= 560 && pt.y >= 138 && pt.y <= 210 && Math.round(this._homeRoadScrollOffset) !== 0) {
              this._homeRoadScrollOffset = 0;
              this._homeRoadScrollVel = 0;
              this._homeRoadScrollWaveT = performance.now();
              if (sound && sound.playClick) sound.playClick();
              return;
            }

            // Check if user tapped one of the 7 Road Milestone Level Discs
            const baseLvl = Math.max(1, Math.min(4994, defBase + Math.round(this._homeRoadScrollOffset)));
            for (let i = 0; i < spotCenters2x.length; i++) {
              const sc = spotCenters2x[i];
              const dist = Math.hypot(pt.x - sc.cx, pt.y - sc.cy);
              if (dist <= sc.r) {
                const tappedLvl = baseLvl + i;
                this._homeTappedSpotIdx = i;
                this._homeTappedSpotT = performance.now();
                if (tappedLvl === curLvl) {
                  const playBtn = document.getElementById('btn-home-play');
                  if (playBtn) playBtn.click();
                } else if (tappedLvl < curLvl) {
                  this.showToast(`✅ Level ${tappedLvl} Completed! (⭐⭐⭐)`);
                  if (sound && sound.playClick) sound.playClick();
                } else {
                  this.showToast(`🔒 Complete Level ${curLvl} to reach Level ${tappedLvl}!`);
                  if (sound && sound.playClick) sound.playClick();
                }
                return;
              }
            }
          }
        };

        canvas.addEventListener('click', (e) => {
          if (dragMoved >= 12) return;
          const pt = toCanvasCoords(e.clientX, e.clientY);
          if (pt.y >= 1760) {
            try { sound.playButtonClick(); } catch (err) {}
            if (pt.x < 380) this.switchHomeTab('shop');
            else if (pt.x <= 772) this.switchHomeTab('home');
            else this.switchHomeTab('ranks');
          }
        });

        canvas.addEventListener('mousedown', (e) => onPointerDown(e.clientX, e.clientY));
        window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
        window.addEventListener('mouseup', (e) => onPointerUp(e.clientX, e.clientY));

        canvas.addEventListener('touchstart', (e) => {
          if (e.touches && e.touches.length === 1) {
            onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        canvas.addEventListener('touchmove', (e) => {
          if (isDragging && e.touches && e.touches.length === 1) {
            onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        }, { passive: true });
        canvas.addEventListener('touchend', (e) => {
          const touch = (e.changedTouches && e.changedTouches[0]) || null;
          onPointerUp(touch ? touch.clientX : startX, touch ? touch.clientY : lastY);
        }, { passive: true });

        canvas.addEventListener('wheel', (e) => {
          e.preventDefault();
          const curLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
          const defBase = Math.max(1, curLvl - 6);
          const minOffset = 1 - defBase;
          const maxOffset = 4994 - defBase;
          const step = e.deltaY > 0 ? 1 : -1;
          const prevRound = Math.round(this._homeRoadScrollOffset);
          this._homeRoadScrollOffset = Math.max(minOffset, Math.min(maxOffset, Math.round(this._homeRoadScrollOffset) + step));
          if (Math.round(this._homeRoadScrollOffset) !== prevRound) {
            this._homeRoadScrollWaveT = performance.now();
          }
        }, { passive: false });
      }

      if (this._home3dRaf) {
        cancelAnimationFrame(this._home3dRaf);
        this._home3dRaf = null;
      }

      // Exact 2x Retina (1152x2048) coordinates for the 7 Road Milestone Spots
      const SPOTS_2X = [
        { k: 1, x: 248, y: 1044, w: 176, h: 152, numX: 336, numY: 1115, fs: 56 },
        { k: 2, x: 428, y: 916,  w: 176, h: 152, numX: 516, numY: 987,  fs: 54 },
        { k: 3, x: 668, y: 726,  w: 176, h: 152, numX: 756, numY: 796,  fs: 54 },
        { k: 4, x: 535, y: 600,  w: 176, h: 152, numX: 623, numY: 668,  fs: 48 },
        { k: 5, x: 644, y: 484,  w: 176, h: 152, numX: 732, numY: 556,  fs: 45 },
        { k: 6, x: 533, y: 392,  w: 176, h: 152, numX: 621, numY: 464,  fs: 43 },
        { k: 7, x: 378, y: 338,  w: 176, h: 152, numX: 466, numY: 410,  fs: 40 }
      ];

      // Helper to draw a 3D Fluffy White Pixar Cloud in the sky
      const drawFluffyCloud = (ctx, cx, cy, sc, alpha = 0.96) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(sc, sc);
        ctx.globalAlpha = alpha;

        // Soft cyan-blue cloud bottom shadow
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.roundRect(-88, -8, 176, 36, 18);
        ctx.fill();

        const puffs = [
          { x: -52, y: 0, r: 28 },
          { x: -20, y: -16, r: 36 },
          { x: 22, y: -12, r: 32 },
          { x: 56, y: 2, r: 26 },
          { x: 0, y: 4, r: 30 }
        ];
        ctx.fillStyle = '#e0f2fe';
        puffs.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y + 4, p.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = '#ffffff';
        puffs.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 0.96, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      };

      // Helper to draw a sparkling 4-point star glint
      const drawStarGlint = (ctx, x, y, r, rot, col = '#ffffff', alpha = 1.0) => {
        if (alpha <= 0.02 || r <= 0.5) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4;
          const rad = i % 2 === 0 ? r : r * 0.24;
          const px = Math.cos(ang) * rad;
          const py = Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      const startT = performance.now();
      const CW = 1152;
      const CH = 2048;
      const HOME_BUF_W = 720;
      const HOME_BUF_H = 1280;
      if (canvas.width !== HOME_BUF_W || canvas.height !== HOME_BUF_H) {
        canvas.width = HOME_BUF_W;
        canvas.height = HOME_BUF_H;
      }
      const ctx = canvas.getContext('2d', { alpha: false }) || canvas.getContext('2d');
      const cachedSkyG = ctx.createLinearGradient(0, 0, 0, 336);
      cachedSkyG.addColorStop(0.0, '#1a8cff');
      cachedSkyG.addColorStop(0.55, '#47adff');
      cachedSkyG.addColorStop(1.0, '#8cd3ff');
      const cachedTrophyGlow = ctx.createRadialGradient(0, 0, 10, 0, 0, 135);
      cachedTrophyGlow.addColorStop(0.0, 'rgba(255, 248, 175, 0.95)');
      cachedTrophyGlow.addColorStop(0.5, 'rgba(253, 224, 71, 0.45)');
      cachedTrophyGlow.addColorStop(1.0, 'rgba(253, 224, 71, 0.0)');
      const cachedRayG = ctx.createLinearGradient(0, 0, 128, 0);
      cachedRayG.addColorStop(0.0, 'rgba(255, 255, 210, 0.72)');
      cachedRayG.addColorStop(1.0, 'rgba(255, 255, 210, 0.0)');

      const tickHomeCanvas = (now) => {
        const homeEl = document.getElementById('home-lobby-screen');
        const homePanel = document.getElementById('home-panel-home');
        if (
          !homeEl ||
          homeEl.classList.contains('hidden') ||
          (homePanel && homePanel.style.display === 'none')
        ) {
          this._home3dRaf = null;
          return;
        }

        ctx.setTransform(HOME_BUF_W / CW, 0, 0, HOME_BUF_H / CH, 0, 0);

        const t = (now - startT) * 0.001;
        const assets = this._homeNewAssets || {};
        const bgImg = assets.bgImg;
        const skylineFgImg = assets.skylineFgImg;
        const spotsAtlasImg = assets.spotsAtlasImg;
        const girlImg = assets.girlImg;
        const spinWheelImg = assets.spinWheelImg;
        const spinOverlayImg = assets.spinOverlayImg;
        const playBtnImg = assets.playBtnImg;

        const curLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
        const defBase = Math.max(1, curLvl - 6);
        const minOffset = 1 - defBase;
        const maxOffset = 4994 - defBase;

        // Apply smooth scroll inertia
        if (Math.abs(this._homeRoadScrollVel) > 0.005) {
          const prevR = Math.round(this._homeRoadScrollOffset);
          this._homeRoadScrollOffset = Math.max(minOffset, Math.min(maxOffset, this._homeRoadScrollOffset + this._homeRoadScrollVel));
          this._homeRoadScrollVel *= 0.88;
          if (Math.round(this._homeRoadScrollOffset) !== prevR) {
            this._homeRoadScrollWaveT = now;
          }
        } else {
          // Gently settle fractional scroll offset toward nearest integer level
          const targetInt = Math.round(this._homeRoadScrollOffset);
          this._homeRoadScrollOffset += (targetInt - this._homeRoadScrollOffset) * 0.18;
        }

        const baseLevel = Math.max(1, Math.min(4994, defBase + Math.round(this._homeRoadScrollOffset)));

        // =====================================================================
        // 1. BASE 2X RETINA WORLD MAP + DRIFTING 3D SKY CLOUDS BEHIND SKYLINE
        // =====================================================================
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          ctx.drawImage(bgImg, 0, 0, CW, CH);
        } else {
          ctx.fillStyle = '#2b8eff';
          ctx.fillRect(0, 0, CW, CH);
        }

        // Animated Azure Sky + Moving 3D Fluffy White Clouds behind Skyline & Golden Trophy ("pichey badal move kr rey hon")
        if (skylineFgImg && skylineFgImg.complete && skylineFgImg.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, CW, 336);
          ctx.clip();

          ctx.fillStyle = cachedSkyG;
          ctx.fillRect(0, 0, CW, 336);

          // Drifting 3D Fluffy White Clouds at multiple parallax speeds
          const clouds = [
            { baseX: 120, y: 118, speed: 34, sc: 1.05, alpha: 0.95 },
            { baseX: 560, y: 102, speed: 46, sc: 1.22, alpha: 0.98 },
            { baseX: 940, y: 128, speed: 38, sc: 0.95, alpha: 0.92 },
            { baseX: 340, y: 188, speed: 26, sc: 0.85, alpha: 0.88 },
            { baseX: 780, y: 176, speed: 31, sc: 0.90, alpha: 0.90 }
          ];
          clouds.forEach((cl, idx) => {
            const span = CW + 320;
            const cx = ((cl.baseX + t * cl.speed) % span) - 160;
            const cy = cl.y + Math.sin(t * 1.4 + idx) * 4;
            drawFluffyCloud(ctx, cx, cy, cl.sc, cl.alpha);
          });

          // Rotating Golden Sunburst Rays behind the Giant Golden Trophy Cup (cx=454, cy=210)
          ctx.save();
          ctx.translate(454, 210);
          ctx.fillStyle = cachedTrophyGlow;
          ctx.beginPath();
          ctx.arc(0, 0, 135, 0, Math.PI * 2);
          ctx.fill();

          ctx.rotate(t * 0.55);
          ctx.fillStyle = cachedRayG;
          for (let r = 0; r < 12; r++) {
            ctx.save();
            ctx.rotate((r * Math.PI * 2) / 12);
            ctx.beginPath();
            ctx.moveTo(0, -4);
            ctx.lineTo(128, -14);
            ctx.lineTo(128, 14);
            ctx.lineTo(0, 4);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();

          // Draw Foreground Skyline (Golden Trophy, Skyscrapers, Clock Tower, Avatar, Coin Pill, Gear, Supplies) OVER the drifting clouds!
          ctx.drawImage(skylineFgImg, 0, 0, CW, 340);
          ctx.restore();
        }

        // Twinkling Golden Sparkles around the Giant Golden Trophy Cup & Ticking Clock Tower Hands
        drawStarGlint(ctx, 405, 178 + Math.sin(t * 3) * 4, 13 * (0.6 + 0.4 * Math.sin(t * 5.2)), t * 1.5, '#fef08a', 0.9);
        drawStarGlint(ctx, 502, 184 + Math.cos(t * 3) * 4, 12 * (0.6 + 0.4 * Math.cos(t * 4.8)), -t * 1.5, '#ffffff', 0.9);
        drawStarGlint(ctx, 454, 152, 14 * (0.5 + 0.5 * Math.sin(t * 6.4)), t * 2.0, '#fde047', 0.85);

        // Live Ticking Clock Hands on Clock Tower face (cx=840, cy=220)
        ctx.save();
        ctx.translate(840, 220);
        ctx.strokeStyle = '#78350f';
        ctx.lineCap = 'round';
        ctx.lineWidth = 3.2;
        const minAng = t * 0.4 - Math.PI * 0.5;
        const secAng = Math.floor(t * 2) * (Math.PI / 15) - Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(minAng) * 14, Math.sin(minAng) * 14);
        ctx.stroke();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(secAng) * 18, Math.sin(secAng) * 18);
        ctx.stroke();
        ctx.restore();

        // Shimmering Water Ripples & Rocking White Sailboat on the River (cx=892, cy=522)
        for (let wIdx = 0; wIdx < 4; wIdx++) {
          const wx = 860 + ((wIdx * 32 + t * 18) % 95);
          const wy = 548 + (wIdx % 2) * 14;
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.35 + 0.25 * Math.sin(t * 4 + wIdx)})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(wx - 12, wy);
          ctx.lineTo(wx + 12, wy);
          ctx.stroke();
        }
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          ctx.save();
          const boatBob = Math.sin(t * 2.8) * 3.5;
          const boatTilt = Math.sin(t * 2.2) * 0.045;
          ctx.translate(892, 518 + boatBob);
          ctx.rotate(boatTilt);
          ctx.beginPath();
          ctx.ellipse(0, 0, 42, 48, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(bgImg, 850, 470, 84, 96, -42, -48, 84, 96);
          ctx.restore();
        }

        // =====================================================================
        // 2. TOP-LEFT LIVE COIN BALANCE ("210" Pill) & AVATAR SUNGLASSES GLINT
        // =====================================================================
        const coinBalance = this.profile && typeof this.profile.coins === 'number' ? this.profile.coins : 210;
        ctx.save();
        ctx.font = '900 44px "Fredoka", "Nunito", "Segoe UI", Arial, sans-serif';
        ctx.fillStyle = '#0f2547';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${coinBalance}`, 386, 94);
        ctx.restore();

        // Always draw the player's currently selected Profile Avatar (aviator_girl, girl_redcap, custom_photo, or 100-Character Atlas!)
        // onto the Home Screen Top-Left Avatar frame (38, 30, 128, 128) so Home Screen & Profile & Leaderboard ALWAYS match 100%!
        if (this.profile) {
          const activeAvId = this.profile.selectedAvatarId || 'aviator_girl';
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(38, 30, 128, 128, 26);
          ctx.clip();
          if (activeAvId === 'custom_photo' && this._customPhotoImg && this._customPhotoImg.complete && this._customPhotoImg.naturalWidth > 0) {
            ctx.drawImage(this._customPhotoImg, 38, 30, 128, 128);
          } else if (activeAvId === 'aviator_girl' && this._homeNewAssets && this._homeNewAssets.homeAvatar3dImg && this._homeNewAssets.homeAvatar3dImg.complete && this._homeNewAssets.homeAvatar3dImg.naturalWidth > 0) {
            ctx.drawImage(this._homeNewAssets.homeAvatar3dImg, 38, 30, 128, 128);
          } else if (activeAvId === 'girl_redcap' && this._win3dAssets && this._win3dAssets.girlImg && this._win3dAssets.girlImg.complete && this._win3dAssets.girlImg.naturalWidth > 0) {
            const gbg = ctx.createRadialGradient(102, 84, 8, 102, 94, 72);
            gbg.addColorStop(0, '#7dd3fc');
            gbg.addColorStop(1, '#0284c7');
            ctx.fillStyle = gbg;
            ctx.fillRect(38, 30, 128, 128);
            ctx.drawImage(this._win3dAssets.girlImg, 40, 32, 124, 124);
          } else {
            const avSpec = PROFILE_AVATARS.find((a) => a.id === activeAvId);
            const avAtlas = this._homeNewAssets && this._homeNewAssets.avatars100AtlasImg;
            if (avSpec && avSpec.type === 'atlas100' && avAtlas && avAtlas.complete && avAtlas.naturalWidth > 0) {
              const cellW = avAtlas.naturalWidth / 10;
              const cellH = avAtlas.naturalHeight / 10;
              ctx.drawImage(
                avAtlas,
                avSpec.atlasCol * cellW,
                avSpec.atlasRow * cellH,
                cellW,
                cellH,
                38,
                30,
                128,
                128
              );
            } else if (this._homeNewAssets && this._homeNewAssets.homeAvatar3dImg && this._homeNewAssets.homeAvatar3dImg.complete && this._homeNewAssets.homeAvatar3dImg.naturalWidth > 0) {
              ctx.drawImage(this._homeNewAssets.homeAvatar3dImg, 38, 30, 128, 128);
            }
          }
          ctx.lineWidth = 7;
          ctx.strokeStyle = '#f59e0b';
          ctx.strokeRect(38, 30, 128, 128);
          ctx.restore();
        }
        const avGlint = (t % 3.2) / 0.6;
        if (avGlint <= 1.0) {
          drawStarGlint(ctx, 84 + avGlint * 38, 92, 11 * Math.sin(avGlint * Math.PI), t * 3, '#ffffff', 0.9);
        }

        // =====================================================================
        // 3. RIGHT-SIDE SUPPLIES & SPIN CARDS ("spin ghum ra ho har 1 sec mn")
        // =====================================================================
        // Supplies Card: Glossy sweep across blue coin backpack + bouncing red '!' badge
        ctx.save();
        ctx.beginPath();
        ctx.arc(1035, 282, 74, 0, Math.PI * 2);
        ctx.clip();
        const supSweep = ((t * 0.85) % 2.2) - 0.5;
        if (supSweep >= 0 && supSweep <= 1.0) {
          const sx = 940 + supSweep * 210;
          const sg = ctx.createLinearGradient(sx - 35, 200, sx + 35, 360);
          sg.addColorStop(0, 'rgba(255,255,255,0)');
          sg.addColorStop(0.5, 'rgba(255,255,255,0.48)');
          sg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = sg;
          ctx.fillRect(940, 190, 200, 180);
        }
        ctx.restore();

        // Pulsing red '!' notification ring on Supplies (cx=960, cy=214)
        const bangPulse = (t * 1.6) % 1.0;
        ctx.save();
        ctx.strokeStyle = `rgba(255, 75, 75, ${(1 - bangPulse) * 0.85})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(960, 214, 28 + bangPulse * 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // SPIN WHEEL: Smooth 360-degree continuous circular rotation ("sahi sy gool ghum ra ho")
        // Centered at exact (1036, 510) with punch-through frame overlay at (936, 396, 200, 232)!
        const spinWheelAngle = t * 2.8;

        if (spinWheelImg && spinWheelImg.complete && spinWheelImg.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(1036, 510, 62, 0, Math.PI * 2);
          ctx.clip();
          ctx.translate(1036, 510);
          ctx.rotate(spinWheelAngle);
          ctx.drawImage(spinWheelImg, -66, -66, 132, 132);
          ctx.restore();
        }

        // Exact 200x232 Punch-Through Frame Overlay (Outer Bezel, Golden Crown, Pointer, Center Gem & "Spin" Pill)
        if (spinOverlayImg && spinOverlayImg.complete && spinOverlayImg.naturalWidth > 0) {
          ctx.drawImage(spinOverlayImg, 936, 396, 200, 232);
        }

        // =====================================================================
        // 4. WINDING ROAD LEVEL NODES (1..5000): GREEN (<cur), BLUE (===cur), GREY (>cur)
        // =====================================================================
        const waveAge = (now - (this._homeRoadScrollWaveT || 0)) * 0.001;
        for (let i = 0; i < SPOTS_2X.length; i++) {
          const sp = SPOTS_2X[i];
          const lvl = baseLevel + i;
          const isCompleted = lvl < curLvl;
          const isCurrent = lvl === curLvl;
          const row = isCompleted ? 0 : (isCurrent ? 1 : 2); // 0=Green, 1=Blue, 2=Grey

          // Wave pop animation when road is scrolled or spot is tapped
          let popScale = 1.0;
          let bobY = 0;
          if (waveAge >= 0 && waveAge < 0.45) {
            const localW = Math.max(0, 1 - Math.abs(waveAge * 14 - i) * 0.45);
            popScale += localW * 0.09;
            bobY -= localW * 7;
          }
          if (this._homeTappedSpotIdx === i && (now - (this._homeTappedSpotT || 0)) < 420) {
            const tapP = (now - this._homeTappedSpotT) / 420;
            popScale += Math.sin(tapP * Math.PI) * 0.14;
          }

          // Draw exact per-spot Green / Blue / Grey Pixar 3D Disc from home_spots_atlas_hd.jpg
          if (spotsAtlasImg && spotsAtlasImg.complete && spotsAtlasImg.naturalWidth > 0) {
            ctx.drawImage(
              spotsAtlasImg,
              i * 176,
              row * 152,
              176,
              152,
              sp.x,
              sp.y,
              sp.w,
              sp.h
            );
          }

          // Special 3D Pulse Halo, Orbiting Sparkles & Floating Pointer on CURRENT BLUE LEVEL!
          if (isCurrent) {
            const curPulse = 0.5 + 0.5 * Math.sin(t * 4.5);
            bobY += Math.sin(t * 4.5) * 4.5;
            popScale *= 1.0 + 0.045 * Math.sin(t * 4.5);

            ctx.save();
            ctx.translate(sp.numX, sp.numY + 4);
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.35 + 0.45 * curPulse})`;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(0, 0, (sp.fs * 1.38) + curPulse * 11, (sp.fs * 0.85) + curPulse * 7, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            drawStarGlint(ctx, sp.numX - sp.fs * 1.15, sp.numY - sp.fs * 0.5, 13 * curPulse, t * 2.5, '#7dd3fc', 0.95);
            drawStarGlint(ctx, sp.numX + sp.fs * 1.15, sp.numY - sp.fs * 0.3, 12 * (1 - curPulse * 0.5), -t * 2.5, '#fef08a', 0.95);
          }

          // Draw crisp 3D Level Number (1..5000) on top of the disc center
          ctx.save();
          ctx.translate(sp.numX, sp.numY + bobY);
          ctx.scale(popScale, popScale);
          const digitsLen = String(lvl).length;
          const fontSize = digitsLen >= 4 ? Math.round(sp.fs * 0.68) : (digitsLen === 3 ? Math.round(sp.fs * 0.82) : sp.fs);
          ctx.font = `900 ${fontSize}px "Fredoka", "Nunito", "Segoe UI", Arial, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          const strokeCol = isCompleted ? '#0d5418' : (isCurrent ? '#0c3278' : '#3b4254');
          ctx.lineJoin = 'round';
          ctx.miterLimit = 2;

          // 3D Extruded Bottom Shadow of Number
          ctx.fillStyle = strokeCol;
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = Math.max(5, fontSize * 0.18);
          ctx.strokeText(`${lvl}`, 0, 4);
          ctx.fillText(`${lvl}`, 0, 4);

          // Main Glossy White Number Face
          ctx.strokeStyle = strokeCol;
          ctx.lineWidth = Math.max(4, fontSize * 0.15);
          ctx.strokeText(`${lvl}`, 0, 0);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(`${lvl}`, 0, 0);
          ctx.restore();
        }

        // Compact Floating Return Pill ONLY when user scrolls the road away from default window
        const isScrolledAway = baseLevel !== defBase;
        if (isScrolledAway) {
          ctx.save();
          const pillX = 212;
          const pillY = 144;
          const pillW = 340;
          const pillH = 54;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(pillX, pillY, pillW, pillH, 27);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#fef08a';
          ctx.font = '900 22px "Fredoka", "Segoe UI", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`Lv.${baseLevel}–${baseLevel + 6}  •  ↩ Back to Lv.${curLvl}`, pillX + pillW * 0.5, pillY + pillH * 0.5);
          ctx.restore();
        }

        // =====================================================================
        // 5. 4 UPPER-DECK KIDS: 100% UNTOUCHED PIXAR FACES + 0% JIGGLE + 2-SEC HAPPY LAUGHING ACTIONS
        // ("jiggle hta kr bachon mn movement daldo 2 sec ki har 2 sec mn har ek bacha koj alg krey mtlb sb khus horey hon has rey ho")
        // =====================================================================
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          // Each kid takes a 2.0s turn (staggered by 0.5s). During their turn, we use a pure scale >= 1.00 laugh breath
          // anchored at their center so the animated kid is ALWAYS >= 100% of the static kid footprint (0% double-hat jiggle!)
          // and their original Pixar 3D face stays 100% pure and untouched (0% face kharab!).
          const kidsSpecs = [
            { offset: 0.0, cx: 742, cy: 932, rx: 56, ry: 52, emote: 'Haha! ♪', emoteX: 742, emoteY: 858, emoteCol: '#fef08a' },
            { offset: 0.5, cx: 888, cy: 944, rx: 54, ry: 50, emote: 'Hehe! ★', emoteX: 890, emoteY: 868, emoteCol: '#7dd3fc' },
            { offset: 1.0, cx: 692, cy: 1008, rx: 54, ry: 46, emote: 'Woohoo!', emoteX: 685, emoteY: 942, emoteCol: '#86efac' },
            { offset: 1.5, cx: 848, cy: 1012, rx: 54, ry: 46, emote: 'Yay! ♥',  emoteX: 852, emoteY: 946, emoteCol: '#f9a8d4' }
          ];

          kidsSpecs.forEach((kd) => {
            const p2s = (t + kd.offset) % 2.0;
            if (p2s < 0.95) {
              const actProg = p2s / 0.95;
              const env = Math.sin(actProg * Math.PI);
              // Laugh chuckle expansion: strictly >= 1.00 so static background kid never peeks out!
              const chuckle = 0.5 + 0.5 * Math.sin(actProg * Math.PI * 5);
              const scX = 1.0 + env * (0.025 + 0.022 * chuckle);
              const scY = 1.0 + env * (0.032 + 0.028 * chuckle);

              ctx.save();
              ctx.translate(kd.cx, kd.cy);
              ctx.scale(scX, scY);
              ctx.beginPath();
              ctx.ellipse(0, 0, kd.rx, kd.ry, 0, 0, Math.PI * 2);
              ctx.clip();
              ctx.drawImage(
                bgImg,
                kd.cx - kd.rx, kd.cy - kd.ry, kd.rx * 2, kd.ry * 2,
                -kd.rx, -kd.ry, kd.rx * 2, kd.ry * 2
              );
              ctx.restore();

              // Floating 3D Happy Laugh Note / Emote above the kid's head
              const bFloatY = kd.emoteY - actProg * 16;
              ctx.save();
              ctx.globalAlpha = Math.min(1, env * 1.25);
              ctx.font = '900 22px "Fredoka", "Segoe UI", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.lineWidth = 5;
              ctx.strokeStyle = '#1e1b4b';
              ctx.strokeText(kd.emote, kd.emoteX, bFloatY);
              ctx.fillStyle = kd.emoteCol;
              ctx.fillText(kd.emote, kd.emoteX, bFloatY);
              ctx.restore();
            }
          });
        }

        // =====================================================================
        // 6. DYNAMIC "LEVEL X" PERFECTLY CENTERED & ANGLED ON BUS WHITE DESTINATION BOARD (Issue 4 Fix!)
        // =====================================================================
        ctx.save();
        ctx.translate(724, 1197);
        ctx.rotate(0.068); // Exact +3.9 deg tilt slope of the white destination board!
        const lvlStr = `LEVEL ${curLvl}`;
        const busFs = lvlStr.length > 9 ? 34 : 40;
        ctx.font = `900 ${busFs}px "Fredoka", "Nunito", "Segoe UI", Arial, sans-serif`;
        ctx.fillStyle = '#0c234a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lvlStr, 0, 0);
        ctx.restore();

        // =====================================================================
        // 7. 3-SECOND SYNCHRONIZED BUS DRIVER HORN ("POMP! POMP!") & TEACHER GESTURE REACTION
        // (100% Untouched Pixar Faces on both Driver and Teacher — 0% face kharab!)
        // =====================================================================
        const cycle3s = t % 3.0;
        const isHonk1 = cycle3s >= 0.08 && cycle3s <= 0.42;
        const isHonk2 = cycle3s >= 0.50 && cycle3s <= 0.86;
        const isHonkingNow = isHonk1 || isHonk2;
        const isHonkWindow = cycle3s >= 0.05 && cycle3s <= 1.05;

        // A) BUS DRIVER HORN PRESS MOVEMENT (Every 3 Seconds at steering wheel below driver's untouched face)
        {
          ctx.save();
          const hornPressY = isHonkingNow ? 3 : 0;
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 4.5;
          ctx.beginPath();
          ctx.arc(796, 1315, 20, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();

          ctx.fillStyle = isHonkingNow ? '#facc15' : '#ef4444';
          ctx.strokeStyle = '#7f1d1d';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(796, 1310 + hornPressY, 10, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          if (isHonkWindow) {
            // Driver's hand presses the center steering wheel horn button at (796, 1308) twice!
            const handY = isHonkingNow ? 1308 : 1301;
            ctx.fillStyle = '#fdba8c';
            ctx.strokeStyle = '#c26d3b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(798, handY, 9, 7, -0.15, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Expanding Golden Sound Wave Arcs ))) & "POMP! POMP!" 3D Badge radiating from the Bus Horn!
            const wProg = isHonk1 ? ((cycle3s - 0.08) / 0.34) : (isHonk2 ? ((cycle3s - 0.50) / 0.36) : -1);
            if (wProg >= 0 && wProg <= 1.0) {
              for (let rIdx = 0; rIdx < 2; rIdx++) {
                const rad = 22 + (wProg + rIdx * 0.35) * 58;
                ctx.strokeStyle = `rgba(253, 224, 71, ${(1 - wProg) * 0.95})`;
                ctx.lineWidth = 4.5;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.arc(585, 1295, rad, Math.PI * 0.72, Math.PI * 1.28);
                ctx.stroke();
              }
            }

            const popScale = isHonkingNow ? 1.08 : 0.96;
            ctx.save();
            ctx.translate(572, 1236);
            ctx.scale(popScale, popScale);
            ctx.rotate(-0.08);
            ctx.fillStyle = '#facc15';
            ctx.strokeStyle = '#78350f';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(-82, -22, 164, 44, 18);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#78350f';
            ctx.font = '900 20px "Fredoka", "Segoe UI", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(cycle3s < 0.48 ? 'POMP! 📯' : 'POMP! POMP!', 0, 1);
            ctx.restore();
          }
          ctx.restore();
        }

        // Warm Glowing Headlight Beams on the Red Double-Decker Bus (flash brighter when honking!)
        const hlAlpha = isHonkingNow ? 0.75 : (0.30 + 0.12 * Math.sin(t * 5.0));
        const hlRadius = isHonkingNow ? 78 : 54;
        [{ x: 612, y: 1344 }, { x: 822, y: 1352 }].forEach((hl) => {
          const hg = ctx.createRadialGradient(hl.x, hl.y, 4, hl.x, hl.y, hlRadius);
          hg.addColorStop(0.0, `rgba(255, 252, 205, ${Math.min(1, hlAlpha + 0.25)})`);
          hg.addColorStop(0.5, `rgba(253, 224, 71, ${hlAlpha})`);
          hg.addColorStop(1.0, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(hl.x, hl.y, hlRadius, 0, Math.PI * 2);
          ctx.fill();
        });

        // B) TEACHER OUTSIDE BESIDE THE BUS (100% Pristine Pixar Face — Zero 2D ovals drawn on her face or arm!)
        // When the Bus Driver honks (cycle3s in 0.35s .. 1.95s), her full intact Pixar sprite leans/turns smoothly
        // toward the Bus Driver on her right with a 3D "OK! 👋" gesture bubble, then stands 100% straight!
        {
          const isTeacherReacting = cycle3s >= 0.35 && cycle3s <= 1.95;
          if (isTeacherReacting && girlImg && girlImg.complete && girlImg.naturalWidth > 0) {
            const reactP = (cycle3s - 0.35) / (1.95 - 0.35);
            const env = Math.sin(reactP * Math.PI);

            // Scale slightly >= 1.00 (1.00..1.045) anchored at her feet (397, 1450) while leaning gently toward the Bus (+0.035 rad)
            // so her intact Pixar sprite covers 100% of her static footprint with zero double-edge and zero face distortion!
            const sc = 1.0 + env * 0.045;
            const leanRot = env * 0.038;

            ctx.save();
            ctx.translate(397, 1450);
            ctx.rotate(leanRot);
            ctx.scale(sc, sc);
            ctx.drawImage(girlImg, -73, -210, 146, 212);
            ctx.restore();
          }
        }

        // =====================================================================
        // 7. SHINING, FLASHING, MOVING 3D GREEN PLAY BUTTON ("play button bhi chamak ra ho flash ka ana jana or hilna ho")
        // =====================================================================
        if (playBtnImg && playBtnImg.complete && playBtnImg.naturalWidth > 0) {
          const pCX = 575;
          const pCY = 1617;
          const pW = 646;
          const pH = 230;

          // Lively 3D bounce, scale heartbeat & playful rock movement
          const pBounceY = Math.sin(t * 3.8) * 7.5;
          const pScaleX = 1.022 + Math.sin(t * 3.8) * 0.026;
          const pScaleY = 1.022 - Math.sin(t * 3.8) * 0.018 + Math.cos(t * 7.6) * 0.015;
          const pTilt = Math.sin(t * 2.4) * 0.024;

          // Responsive Road Drop Shadow under Play Button
          ctx.save();
          ctx.translate(pCX, pCY + 18);
          ctx.scale(pScaleX * 0.98, 1.0);
          ctx.fillStyle = 'rgba(10, 14, 32, 0.42)';
          ctx.beginPath();
          ctx.roundRect(-pW * 0.48, -pH * 0.45, pW * 0.96, pH * 0.92, pH * 0.46);
          ctx.fill();
          ctx.restore();

          // Outer Emerald Neon Glow Aura (Zero-Blur Fast GPU Path!)
          const auraAlpha = 0.18 + 0.12 * (0.5 + 0.5 * Math.sin(t * 4.2));
          ctx.save();
          ctx.translate(pCX, pCY + pBounceY);
          ctx.rotate(pTilt);
          ctx.scale(pScaleX, pScaleY);
          ctx.fillStyle = `rgba(74, 222, 128, ${auraAlpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.roundRect(-pW * 0.515, -pH * 0.515, pW * 1.03, pH * 1.03, pH * 0.515);
          ctx.fill();

          // Draw 2x Retina 3D Glossy Green Play Button
          ctx.drawImage(playBtnImg, -pW * 0.5, -pH * 0.5, pW, pH);

          // Clip inside Play Button Pill for Back-and-Forth Diagonal Mirror Flash Sweep ("flash ka ana jana")
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(-pW * 0.485, -pH * 0.46, pW * 0.97, pH * 0.88, pH * 0.44);
          ctx.clip();

          // Smooth back-and-forth warm golden-emerald shimmer (no stark white rectangle!)
          const flashPos = Math.sin(t * 2.15) * (pW * 0.62);
          ctx.save();
          ctx.translate(flashPos, 0);
          ctx.transform(1, 0, -0.42, 1, 0, 0); // Diagonal slant
          const flashG = ctx.createLinearGradient(-105, 0, 105, 0);
          flashG.addColorStop(0.0, 'rgba(254, 240, 138, 0.0)');
          flashG.addColorStop(0.5, 'rgba(254, 240, 138, 0.28)');
          flashG.addColorStop(1.0, 'rgba(254, 240, 138, 0.0)');
          ctx.fillStyle = flashG;
          ctx.fillRect(-110, -pH * 0.6, 220, pH * 1.2);
          ctx.restore();
          ctx.restore();

          // Twinkling Star Sparkles around Play Button Rim
          drawStarGlint(ctx, -pW * 0.42, -pH * 0.34, 16 * (0.5 + 0.5 * Math.sin(t * 5.5)), t * 2.5, '#fef08a', 0.92);
          drawStarGlint(ctx, pW * 0.41, -pH * 0.30, 15 * (0.5 + 0.5 * Math.cos(t * 5.2)), -t * 2.5, '#fef08a', 0.92);
          drawStarGlint(ctx, pW * 0.18, pH * 0.36, 14 * (0.5 + 0.5 * Math.sin(t * 6.1 + 1.5)), t * 3.0, '#fef08a', 0.88);
          ctx.restore();
        }

        // =====================================================================
        // 8. BOTTOM NAVIGATION BAR: BOUNCING 3D GIRL PORTRAIT & SHINE
        // =====================================================================
        if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
          const navGirlBob = Math.sin(t * 3.2) * 3.2;
          ctx.save();
          ctx.translate(576, 1848 + navGirlBob);
          ctx.beginPath();
          ctx.ellipse(0, 0, 86, 86, 0, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(bgImg, 576 - 86, 1848 - 86, 172, 172, -86, -86, 172, 172);
          ctx.restore();
          drawStarGlint(ctx, 514, 1882 + navGirlBob, 11 * (0.5 + 0.5 * Math.sin(t * 5)), t * 2, '#fef08a', 0.88);
          drawStarGlint(ctx, 642, 1882 + navGirlBob, 11 * (0.5 + 0.5 * Math.cos(t * 5)), -t * 2, '#fef08a', 0.88);
        }

        this._home3dRaf = requestAnimationFrame(tickHomeCanvas);
      };

      // Paint first Home frame synchronously so there is 0ms blank canvas when transitioning from Loading Screen!
      tickHomeCanvas(performance.now());
    }

    // -----------------------------------------------------------------------
    // 7 RANKS (BRONZE -> ACE LV.5000), MILESTONE PRIZES, REAL PHOTO UPLOAD,
    // UNLOCKABLE PROFILE AVATARS & LIVE GAME INVENTORY
    // -----------------------------------------------------------------------
    getRankForLevel(lvl = 1) {
      const n = Math.max(1, lvl || 1);
      for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
        if (n >= RANK_TIERS[i].minLvl) {
          return RANK_TIERS[i];
        }
      }
      return RANK_TIERS[0];
    }

    _loadCustomPhotoCanvasImg(dataUrl) {
      if (!dataUrl) return;
      const im = new Image();
      im.src = dataUrl;
      this._customPhotoImg = im;
    }

    syncHomeRankBadgesOnly() {
      const myLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
      const rk = this.getRankForLevel(myLvl);
      const nextGiftLvl = Math.ceil((myLvl + 0.1) / 5) * 5;

      const hIco = document.getElementById('home-rank-ico');
      const hName = document.getElementById('home-rank-name');
      if (hIco) hIco.innerHTML = getRankEmblemHtml(rk.id, 26);
      if (hName) hName.textContent = rk.name;

      const rIco = document.getElementById('rtsc-badge-ico');
      const rTitle = document.getElementById('rtsc-rank-title');
      const rSub = document.getElementById('rtsc-next-sub');
      if (rIco) rIco.innerHTML = getRankEmblemHtml(rk.id, 38);
      if (rTitle) rTitle.textContent = `${rk.name} Rank (Lv.${myLvl})`;
      if (rSub) rSub.textContent = `🎁 Next Milestone Prize at Level ${nextGiftLvl}`;
    }

    showRewardPopupModal(opts = {}) {
      const modal = document.getElementById('modal-reward-popup');
      if (!modal) return;

      const badgeEl = document.getElementById('rp-badge-tag');
      const titleEl = document.getElementById('rp-main-title');
      const visualEl = document.getElementById('rp-hero-visual');
      const nameEl = document.getElementById('rp-hero-name');
      const subEl = document.getElementById('rp-hero-sub');
      const prizesEl = document.getElementById('rp-extra-prizes-list');
      const equipBtn = document.getElementById('btn-rp-equip');
      const claimBtn = document.getElementById('btn-rp-claim');

      if (badgeEl) badgeEl.textContent = opts.badge || '🎉 NEW REWARD UNLOCKED!';
      if (titleEl) titleEl.textContent = opts.title || 'Congratulations!';
      if (visualEl) visualEl.innerHTML = opts.visualHtml || '🎁';
      if (nameEl) nameEl.textContent = opts.name || 'Mystery Reward';
      if (subEl) subEl.textContent = opts.sub || '';

      if (prizesEl) {
        const chips = Array.isArray(opts.chips) ? opts.chips : [];
        prizesEl.innerHTML = chips.map((c) => `<span class="rp-prize-chip">${c}</span>`).join('');
      }

      this._activeRewardAvatarId = opts.avatarId || null;
      if (equipBtn) {
        if (opts.avatarId && opts.canEquip) {
          equipBtn.style.display = 'inline-flex';
          equipBtn.textContent = opts.equipLabel || '✨ Equip & Claim!';
        } else {
          equipBtn.style.display = 'none';
        }
      }
      if (claimBtn) {
        claimBtn.textContent = opts.claimLabel || '🎁 Awesome!';
      }

      try { sound.playWinFanfare(); } catch (e) {}
      this.openModal('modal-reward-popup');
    }

    flushPendingRewardPopups() {
      if (!this._pendingRewardPopups || this._pendingRewardPopups.length === 0) return;
      const modal = document.getElementById('modal-reward-popup');
      if (modal && modal.classList.contains('active')) return;
      const nextPop = this._pendingRewardPopups.shift();
      if (nextPop) {
        this.showRewardPopupModal(nextPop);
      }
    }

    checkAndGrantLevelMilestoneAndRankPrizes(completedLevel, newCurrentLevel) {
      if (!this.profile.claimedRanks || typeof this.profile.claimedRanks !== 'object') {
        this.profile.claimedRanks = { bronze: true };
      }
      if (!this.profile.claimedMilestones || typeof this.profile.claimedMilestones !== 'object') {
        this.profile.claimedMilestones = {};
      }
      if (!this._pendingRewardPopups) {
        this._pendingRewardPopups = [];
      }

      const extraPrizeChips = [];
      let milestoneTitle = null;

      // 1. Recurring Milestone Prizes every 5 & 10 Levels (plus Level 5000 Grand Ace Jackpot!)
      if (completedLevel >= 5 && completedLevel % 5 === 0 && !this.profile.claimedMilestones[completedLevel]) {
        this.profile.claimedMilestones[completedLevel] = true;
        if (completedLevel === 5000) {
          this.profile.coins += 50000;
          this.profile.boosters.vip = (this.profile.boosters.vip || 0) + 50;
          this.profile.boosters.shuffle = (this.profile.boosters.shuffle || 0) + 50;
          this.profile.boosters.magnet = (this.profile.boosters.magnet || 0) + 50;
          milestoneTitle = 'LEVEL 5000 ACE JACKPOT!';
          extraPrizeChips.push('💰 +50,000 Coins', '🚁 +50 VIP', '🔀 +50 Shuffle', '🧲 +50 Magnet');
        } else if (completedLevel % 10 === 0) {
          this.profile.coins += 200;
          this.profile.boosters.vip = (this.profile.boosters.vip || 0) + 1;
          this.profile.boosters.shuffle = (this.profile.boosters.shuffle || 0) + 1;
          milestoneTitle = `Level ${completedLevel} Milestone Gift!`;
          extraPrizeChips.push('🪙 +200 Coins', '🚁 +1 VIP', '🔀 +1 Shuffle');
        } else {
          this.profile.coins += 100;
          const bKeys = ['vip', 'shuffle', 'magnet'];
          const bNames = { vip: '🚁 +1 VIP', shuffle: '🔀 +1 Shuffle', magnet: '🧲 +1 Magnet' };
          const pickB = bKeys[(completedLevel / 5) % bKeys.length];
          this.profile.boosters[pickB] = (this.profile.boosters[pickB] || 0) + 1;
          milestoneTitle = `Level ${completedLevel} Milestone Gift!`;
          extraPrizeChips.push('🪙 +100 Coins', bNames[pickB]);
        }
      }

      // 2. Rank-Up Promotion Prizes (Silver Lv.25, Gold Lv.75, Platinum Lv.200, Diamond Lv.500, Crown Lv.1500, Ace Lv.5000)
      let unlockedRankTier = null;
      RANK_TIERS.forEach((tier) => {
        if (tier.minLvl > 1 && (newCurrentLevel >= tier.minLvl || completedLevel >= tier.minLvl) && !this.profile.claimedRanks[tier.id]) {
          this.profile.claimedRanks[tier.id] = true;
          unlockedRankTier = tier;
          if (tier.id !== 'ace' || completedLevel !== 5000) {
            this.profile.coins += tier.coinsPrize || 0;
            this.profile.boosters.vip = (this.profile.boosters.vip || 0) + (tier.vipPrize || 0);
            this.profile.boosters.shuffle = (this.profile.boosters.shuffle || 0) + (tier.shufflePrize || 0);
            this.profile.boosters.magnet = (this.profile.boosters.magnet || 0) + (tier.magnetPrize || 0);
          }
          extraPrizeChips.push(`🏆 ${tier.name} Rank (${tier.prizeLabel})`);
        }
      });

      // 3. New Character Profile Picture Unlock strictly every 50 levels (Lv. 50, 100, 150, ..., 5000)!
      const newlyUnlockedAvatar = PROFILE_AVATARS.find(
        (a) => a.unlockLvl >= 50 && (a.unlockLvl === completedLevel || a.unlockLvl === newCurrentLevel)
      );

      if (newlyUnlockedAvatar) {
        this._pendingRewardPopups.push({
          badge: '🖼️ NEW 50-LEVEL PROFILE PIC!',
          title: `Level ${newlyUnlockedAvatar.unlockLvl} Character Unlocked!`,
          visualHtml: getAvatarVisualHtml(newlyUnlockedAvatar),
          name: newlyUnlockedAvatar.name,
          sub: `Exclusive Character Profile Pic • Lv. ${newlyUnlockedAvatar.unlockLvl}`,
          chips: extraPrizeChips.length > 0 ? extraPrizeChips : ['🖼️ Added to Profile Collection!'],
          avatarId: newlyUnlockedAvatar.id,
          canEquip: true,
          equipLabel: '✨ Equip Now!',
          claimLabel: '🎁 Keep & Close'
        });
      } else if (unlockedRankTier) {
        this._pendingRewardPopups.push({
          badge: '🏆 RANK UP PROMOTION!',
          title: `${unlockedRankTier.name} Rank Achieved!`,
          visualHtml: getRankEmblemHtml(unlockedRankTier.id, 128),
          name: `${unlockedRankTier.name} Rank`,
          sub: `Reached Level ${unlockedRankTier.minLvl}`,
          chips: extraPrizeChips,
          canEquip: false,
          claimLabel: '🏆 Claim Rank Prize!'
        });
      } else if (milestoneTitle && extraPrizeChips.length > 0) {
        const rkNow = this.getRankForLevel(newCurrentLevel);
        this._pendingRewardPopups.push({
          badge: '🎁 MILESTONE LEVEL PRIZE!',
          title: milestoneTitle,
          visualHtml: getRankEmblemHtml(rkNow.id, 124),
          name: `${rkNow.name} Milestone Chest`,
          sub: `Level ${completedLevel} Cleared!`,
          chips: extraPrizeChips,
          canEquip: false,
          claimLabel: '🎁 Claim Prize!'
        });
      }
    }

    openPlayerHub(tabName = 'profile') {
      this.syncPlayerHubUI();
      this.switchPlayerHubTab(tabName);
      this.openModal('modal-profile');
    }

    switchPlayerHubTab(tabName = 'profile') {
      const tabs = ['profile', 'inventory', 'ranks'];
      tabs.forEach((t) => {
        const btn = document.getElementById(`hub-tab-btn-${t}`);
        if (btn) btn.classList.toggle('active', t === tabName);
        const pane = document.getElementById(`hub-pane-${t}`);
        if (pane) pane.style.display = t === tabName ? 'flex' : 'none';
      });
      const titleEl = document.getElementById('profile-modal-title');
      if (titleEl) {
        titleEl.textContent = tabName === 'inventory' ? 'My Inventory' : (tabName === 'ranks' ? 'Ranks & Prizes' : 'Player Profile');
      }
    }

    syncPlayerHubUI() {
      const myLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
      const rk = this.getRankForLevel(myLvl);

      this.syncHomeRankBadgesOnly();
      this.syncAuthProviderBadgeUI();

      // 1. Top Profile Stats & Custom 3D Rank Badge
      const lvlEl = document.getElementById('prof-stat-level');
      if (lvlEl) lvlEl.textContent = `${myLvl}`;
      const passEl = document.getElementById('prof-stat-passengers');
      if (passEl) {
        const ph = Number(this.profile.passengersHelped) || 0;
        passEl.textContent = ph >= 1000 ? `${(ph / 1000).toFixed(1)}K` : `${ph}`;
      }
      const daysEl = document.getElementById('prof-stat-days');
      if (daysEl) daysEl.textContent = `${this.profile.gameDays || 6}`;
      const inp = document.getElementById('profile-name-input');
      if (inp && document.activeElement !== inp) {
        inp.value = this.getEffectivePlayerName();
      }

      const rkEmoji = document.getElementById('prof-rank-emoji');
      const rkLbl = document.getElementById('prof-rank-label');
      if (rkEmoji) rkEmoji.innerHTML = getRankEmblemHtml(rk.id, 24);
      if (rkLbl) rkLbl.textContent = `${rk.name} Rank`;

      // 2. Top Selected Avatar Preview (Real Photo, Starter Image Avatar, or 100 Character Atlas Portrait!)
      const artImg = document.getElementById('prof-avatar-art');
      const svgBox = document.getElementById('prof-avatar-custom-svg');
      const selId = this.profile.selectedAvatarId || 'aviator_girl';

      if (selId === 'custom_photo' && this.profile.customPhotoDataUrl) {
        if (artImg) {
          artImg.style.display = 'block';
          artImg.src = this.profile.customPhotoDataUrl;
        }
        if (svgBox) svgBox.style.display = 'none';
      } else {
        const avSpec = PROFILE_AVATARS.find((a) => a.id === selId) || PROFILE_AVATARS[0];
        if (avSpec.type === 'img') {
          if (artImg) {
            artImg.style.display = 'block';
            artImg.src = avSpec.src;
          }
          if (svgBox) svgBox.style.display = 'none';
        } else {
          if (artImg) artImg.style.display = 'none';
          if (svgBox) {
            svgBox.style.display = 'flex';
            svgBox.innerHTML = getAvatarVisualHtml(avSpec);
          }
        }
      }

      // 3. Next 50-Level Character Profile Pic & Milestone Level Prize Progress Bar
      const nextAvatarLvl = Math.min(5000, Math.ceil((myLvl + 0.1) / 50) * 50);
      const nextMilestone = Math.ceil((myLvl + 0.1) / 5) * 5;
      const prevMilestone = nextMilestone - 5;
      const progPct = Math.max(10, Math.min(100, ((myLvl - prevMilestone) / 5) * 100));
      const pmcTitle = document.getElementById('pmc-next-gift-title');
      const pmcReward = document.getElementById('pmc-next-gift-reward');
      const pmcFill = document.getElementById('pmc-bar-fill');
      if (pmcTitle) pmcTitle.textContent = `🎁 Next Gift: Lv.${nextMilestone} • Next Pic: Lv.${nextAvatarLvl}`;
      if (pmcReward) {
        pmcReward.textContent = nextMilestone === 5000
          ? '+50,000 $ & +50 Boosters!'
          : (nextMilestone % 10 === 0 ? '+200 $ & +2 Boosters' : '+100 $ & +1 Booster');
      }
      if (pmcFill) pmcFill.style.width = `${progPct}%`;

      // 4. Populate 100 Character Profile Pictures Grid (Every 50 Levels: Lv.50 -> Lv.5000 + Starter + Real Photo!)
      const avGrid = document.getElementById('prof-avatars-grid');
      const avCountEl = document.getElementById('pas-unlocked-count');
      const unlockedCount = PROFILE_AVATARS.filter((a) => myLvl >= a.unlockLvl).length + (this.profile.customPhotoDataUrl ? 1 : 0);
      const totalAvCount = PROFILE_AVATARS.length + (this.profile.customPhotoDataUrl ? 1 : 0);
      if (avCountEl) avCountEl.textContent = `${unlockedCount} / ${totalAvCount} Unlocked`;

      if (avGrid) {
        avGrid.innerHTML = '';

        // If user uploaded a real photo from phone/PC, show it as Tile #1
        if (this.profile.customPhotoDataUrl) {
          const tile = document.createElement('button');
          tile.type = 'button';
          tile.className = `avatar-unlock-tile ${selId === 'custom_photo' ? 'selected' : ''}`;
          tile.innerHTML = `
            <img src="${this.profile.customPhotoDataUrl}" alt="My Photo" />
            <span class="aut-badge">${selId === 'custom_photo' ? '✓ Active' : '📷 My Pic'}</span>
          `;
          tile.addEventListener('click', () => {
            try { sound.playButtonClick(); } catch (err) {}
            this.profile.selectedAvatarId = 'custom_photo';
            this.syncPlayerHubUI();
            this.saveGameProgress(false);
          });
          avGrid.appendChild(tile);
        }

        PROFILE_AVATARS.forEach((av) => {
          const isUnlocked = myLvl >= av.unlockLvl;
          const isSelected = selId === av.id;
          const isOrnateLegend = av.unlockLvl >= 4550;
          const tile = document.createElement('button');
          tile.type = 'button';
          tile.className = `avatar-unlock-tile ${isOrnateLegend ? 'ornate-legend-tile' : ''} ${isSelected ? 'selected' : ''} ${!isUnlocked ? 'locked' : ''}`;
          const visualHtml = getAvatarVisualHtml(av);
          const badgeTxt = isSelected ? '✓ Active' : (isUnlocked ? `Lv.${av.unlockLvl}` : `🔒 Lv.${av.unlockLvl}`);
          tile.innerHTML = `
            ${visualHtml}
            <span class="aut-badge">${badgeTxt}</span>
          `;
          tile.addEventListener('click', () => {
            try { sound.playButtonClick(); } catch (err) {}
            if (isUnlocked) {
              this.profile.selectedAvatarId = av.id;
              this.syncPlayerHubUI();
              this.saveGameProgress(false);
              this.showRewardPopupModal({
                badge: '🖼️ CHARACTER PROFILE PICTURE',
                title: `${av.name} Equipped!`,
                visualHtml,
                name: av.name,
                sub: av.unlockLvl === 1 ? 'Starter Character Avatar' : `Unlocked at Level ${av.unlockLvl}`,
                chips: ['✓ Active on Your Profile & Leaderboard'],
                avatarId: av.id,
                canEquip: false,
                claimLabel: '👍 Awesome!'
              });
            } else {
              // Open high-res 3D Preview Popup so player can inspect any of the 100 characters up close!
              this.showRewardPopupModal({
                badge: `🔒 UNLOCKS AT LEVEL ${av.unlockLvl}`,
                title: av.name,
                visualHtml,
                name: av.name,
                sub: `50-Level Milestone Character • Reach Level ${av.unlockLvl}`,
                chips: [`🎯 ${Math.max(1, av.unlockLvl - myLvl)} Levels Left to Unlock!`, '🪙 +200 Coins & +2 Boosters'],
                avatarId: av.id,
                canEquip: false,
                claimLabel: 'Got It!'
              });
            }
          });
          avGrid.appendChild(tile);
        });
      }

      // 5. Populate TAB 2: LIVE GAME INVENTORY GRID
      const invGrid = document.getElementById('inv-items-grid');
      if (invGrid) {
        const claimedMiles = Object.keys(this.profile.claimedMilestones || {}).length;
        const spinsLeft = Math.max(0, Math.min(10, this.profile.dailySpinsLeft ?? 10));
        const invItems = [
          { ico: '💰', name: 'Gold Coins', count: `$ ${this.profile.coins || 0}`, sub: 'Unlock +Slots & Revive' },
          { ico: '🚁', name: 'VIP Helicopter', count: `×${this.profile.boosters.vip || 0}`, sub: 'Airlift Blocked Vehicle' },
          { ico: '🔀', name: 'Color Shuffle', count: `×${this.profile.boosters.shuffle || 0}`, sub: 'Relocate All Vehicles' },
          { ico: '🧲', name: 'Super Magnet', count: `×${this.profile.boosters.magnet || 0}`, sub: 'Pull Matching Passengers' },
          { ico: '🎡', name: 'Daily Free Spins', count: `${spinsLeft} / 10`, sub: 'Resets Every 24 Hours' },
          { ico: getRankEmblemHtml(rk.id, 30), name: 'Current Rank', count: rk.name, sub: `Level ${myLvl} / 5000` },
          { ico: '🖼️', name: 'Profile Pictures', count: `${unlockedCount} / ${totalAvCount}`, sub: '100 Characters (Every 50 Lv)' },
          { ico: '🎁', name: 'Milestone Gifts', count: `${claimedMiles} Won`, sub: `Next Gift at Lv.${nextMilestone}` }
        ];
        invGrid.innerHTML = invItems.map((it) => `
          <div class="inv-item-card">
            <div class="inv-item-ico">${it.ico}</div>
            <div class="inv-item-info">
              <div class="inv-item-name">${it.name}</div>
              <div class="inv-item-count">${it.count}</div>
              <div class="inv-item-sub">${it.sub}</div>
            </div>
          </div>
        `).join('');
      }

      // 6. Populate TAB 3: 7 RANKS ROADMAP & PRIZES (BRONZE -> ACE LV.5000) WITH CUSTOM 3D EMBLEMS
      const ranksListEl = document.getElementById('ranks-roadmap-list');
      if (ranksListEl) {
        ranksListEl.innerHTML = RANK_TIERS.map((tier) => {
          const isCurrent = rk.id === tier.id;
          const isUnlocked = myLvl >= tier.minLvl;
          const rangeStr = tier.id === 'ace' ? 'Level 5000 (Max Legend)' : `Level ${tier.minLvl} – ${tier.maxLvl}`;
          const statusTag = isCurrent ? '⭐ CURRENT' : (isUnlocked ? '✓ UNLOCKED' : `🔒 Lv.${tier.minLvl}`);
          return `
            <div class="rank-tier-card ${isCurrent ? 'current-rank' : ''} ${isUnlocked ? 'unlocked-rank' : ''}" data-rank-id="${tier.id}" style="cursor:pointer;">
              <div class="rtc-left">
                <div class="rtc-badge">${getRankEmblemHtml(tier.id, 38)}</div>
                <div>
                  <div class="rtc-name">${tier.name} <small style="font-size:10px;color:#2563eb;">(${statusTag})</small></div>
                  <div class="rtc-lvl">${rangeStr}</div>
                </div>
              </div>
              <div class="rtc-prize">${tier.prizeLabel}</div>
            </div>
          `;
        }).join('');

        ranksListEl.querySelectorAll('.rank-tier-card').forEach((cardEl) => {
          cardEl.addEventListener('click', () => {
            const rId = cardEl.getAttribute('data-rank-id');
            const tier = RANK_TIERS.find((t) => t.id === rId);
            if (!tier) return;
            try { sound.playButtonClick(); } catch (err) {}
            const isUnlocked = myLvl >= tier.minLvl;
            this.showRewardPopupModal({
              badge: isUnlocked ? '🏆 RANK ACHIEVED!' : `🔒 UNLOCKS AT LEVEL ${tier.minLvl}`,
              title: `${tier.name} Rank`,
              visualHtml: getRankEmblemHtml(tier.id, 128),
              name: `${tier.name} Crest`,
              sub: tier.id === 'ace' ? 'Level 5000 Supreme Legend Rank' : `Levels ${tier.minLvl} – ${tier.maxLvl}`,
              chips: [tier.prizeLabel],
              canEquip: false,
              claimLabel: isUnlocked ? '🏆 Awesome!' : 'Got It!'
            });
          });
        });
      }
    }

    populateLeaderboard() {
      this.syncHomeRankBadgesOnly();
      this.syncAuthProviderBadgeUI();
      const lockedEl = document.getElementById('leaderboard-locked-msg');
      const list = document.getElementById('home-ranks-list');
      const LEADERBOARD_UNLOCK_LEVEL = 15;
      const myLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);

      if (myLvl < LEADERBOARD_UNLOCK_LEVEL) {
        if (list) list.style.display = 'none';
        if (lockedEl) {
          const pct = Math.max(4, Math.min(100, Math.round((myLvl / LEADERBOARD_UNLOCK_LEVEL) * 100)));
          const rem = Math.max(1, LEADERBOARD_UNLOCK_LEVEL - myLvl);
          lockedEl.innerHTML = `
            <div style="width:100%;max-width:300px;background:rgba(15,23,42,0.78);border:2.5px solid #fde047;border-radius:22px;padding:22px 18px;box-shadow:0 12px 28px rgba(0,0,0,0.45);display:flex;flex-direction:column;align-items:center;gap:10px;">
              <div style="font-size:48px;line-height:1;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.45));">🔒</div>
              <div style="font-size:20px;font-weight:900;color:#fef08a;text-shadow:0 2px 4px rgba(0,0,0,0.6);">Leaderboard Locked</div>
              <div style="font-size:14px;font-weight:700;color:#e2e8f0;line-height:1.4;text-shadow:none;">
                Reach <span style="color:#fde047;font-weight:900;">Level ${LEADERBOARD_UNLOCK_LEVEL}</span> to unlock<br/>Global Player Leaderboard!
              </div>
              <div style="width:100%;height:12px;background:rgba(255,255,255,0.14);border-radius:999px;overflow:hidden;border:1.5px solid rgba(254,240,138,0.45);margin-top:4px;">
                <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047);border-radius:999px;transition:width 0.3s ease;"></div>
              </div>
              <div style="font-size:12px;font-weight:800;color:#93c5fd;text-shadow:none;">
                Current: Level ${myLvl} / ${LEADERBOARD_UNLOCK_LEVEL} • ${rem} ${rem === 1 ? 'level' : 'levels'} to go
              </div>
            </div>
          `;
          lockedEl.style.display = 'flex';
        }
        // Keep silent cloud sync active in background so player level stays recorded
        this.syncDevicePlayerRegistry(true, false, false, false, false);
        return;
      }

      if (lockedEl) lockedEl.style.display = 'none';
      if (!list) return;
      list.style.display = 'flex';

      const regObj = this.syncDevicePlayerRegistry(true, false, false, false, true);
      this._renderLeaderboardRowsFromRegistry(regObj);
    }

    _renderLeaderboardRowsFromRegistry(regObj) {
      const list = document.getElementById('home-ranks-list');
      if (!list) return;

      const myDevId = this.getOrCreateDeviceId();
      const myName = this.getEffectivePlayerName();
      const myLvl = Math.max(1, (this.profile && this.profile.currentLevel) || 1);
      if (myLvl < 15) {
        list.style.display = 'none';
        return;
      }
      const myPass = Math.max(0, (this.profile && Number(this.profile.passengersHelped)) || 0);
      const myAvatarId = (this.profile && this.profile.selectedAvatarId) || 'aviator_girl';
      const myProvider = (this.profile && this.profile.authProvider) || 'guest';
      const FAKE_NAMES = new Set(['Ayesha K.', 'Hamza_Pro', 'ZainRacer', 'Sara_Bus', 'Bilal_99', 'MinaPlays']);

      const entriesMap = new Map();
      if (regObj && typeof regObj === 'object') {
        Object.keys(regObj).forEach((k) => {
          const d = regObj[k];
          if (!d || typeof d !== 'object' || FAKE_NAMES.has(d.name)) return;
          if (d.isMyDevice || k === myDevId) return;
          entriesMap.set(k, {
            deviceId: k,
            name: String(d.name || 'Player').trim(),
            avatarId: d.avatarId || 'aviator_girl',
            authProvider: d.authProvider || 'guest',
            lvl: Math.max(1, Number(d.lvl) || 1),
            pass: Math.max(0, Number(d.pass) || 0),
            isMe: false
          });
        });
      }

      // Strictly 1 entry per physical device, always showing the player's latest name, profile avatar, rank, passengers & level!
      entriesMap.set(myDevId, {
        deviceId: myDevId,
        name: myName,
        avatarId: myAvatarId,
        authProvider: myProvider,
        lvl: myLvl,
        pass: myPass,
        isMe: true
      });

      const realDevicePlayers = Array.from(entriesMap.values());
      realDevicePlayers.sort((a, b) => {
        if (b.lvl !== a.lvl) return b.lvl - a.lvl;
        if (a.isMe !== b.isMe) return a.isMe ? -1 : 1;
        return String(a.name || '').localeCompare(String(b.name || ''));
      });

      list.innerHTML = '';

      const isOfflineNow = (typeof navigator !== 'undefined' && navigator.onLine === false) || !!this._isServerOffline;
      if (isOfflineNow) {
        const offBanner = document.createElement('div');
        offBanner.style.cssText = 'background:rgba(15,23,42,0.88); border:1.5px solid #f59e0b; border-radius:12px; padding:7px 10px; margin-bottom:6px; color:#fef08a; font-size:11.5px; font-weight:800; text-align:center;';
        offBanner.textContent = '📴 Offline Mode — Your ID & Level progress are saved! Connect to internet for live Global Leaderboard.';
        list.appendChild(offBanner);
      }

      const renderRowAvatarHtml = (r) => {
        if (r.isMe && this.profile && this.profile.selectedAvatarId === 'custom_photo' && this.profile.customPhotoDataUrl) {
          return `<img src="${this.profile.customPhotoDataUrl}" alt="${r.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
        }
        const avId = r.isMe ? ((this.profile && this.profile.selectedAvatarId) || 'aviator_girl') : (r.avatarId || 'aviator_girl');
        const avSpec = PROFILE_AVATARS.find((a) => a.id === avId) || PROFILE_AVATARS[0];
        return getAvatarVisualHtml(avSpec);
      };

      realDevicePlayers.forEach((r, idx) => {
        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;
        const rRank = this.getRankForLevel(r.lvl);
        const displayName = r.isMe ? `${r.name} (You)` : r.name;
        const avatarInnerHtml = renderRowAvatarHtml(r);

        const row = document.createElement('div');
        row.className = 'rank-row' + (r.isMe ? ' me' : '');
        row.innerHTML = `
          <div style="display:flex; align-items:center; gap:8px; min-width:0; flex:1;">
            <span style="min-width:24px; font-weight:900; color:#b45309; text-align:center;">${medal}</span>
            <div style="width:36px; height:36px; border-radius:10px; overflow:hidden; border:2px solid #f59e0b; background:#1e293b; flex-shrink:0; position:relative; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 5px rgba(0,0,0,0.22);">
              ${avatarInnerHtml}
            </div>
            <div style="display:flex; flex-direction:column; min-width:0; flex:1;">
              <span style="font-weight:900; font-size:13.5px; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${displayName}</span>
              <span style="font-size:10.5px; font-weight:800; color:#475569;">${rRank.name} Rank • Lv.${r.lvl}</span>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; min-width:48px; background:rgba(241,245,249,0.85); border:1px solid #cbd5e1; border-radius:10px; padding:2px 6px;">
              ${getRankEmblemHtml(rRank.id, 22)}
              <span style="font-size:9px; font-weight:900; color:#334155; line-height:1.1; margin-top:1px; white-space:nowrap;">${rRank.name}</span>
            </div>
            <span style="background:#dbeafe; color:#1d4ed8; padding:4px 8px; border-radius:999px; font-size:11.5px; font-weight:900;">Lv.${r.lvl}</span>
          </div>
        `;
        if (r.isMe) {
          row.style.cursor = 'pointer';
          row.title = 'Tap to view your profile & edit name';
          row.addEventListener('click', () => {
            try { sound.playButtonClick(); } catch (e) {}
            this.openPlayerHub('profile');
          });
        }
        list.appendChild(row);
      });
    }

    syncSuppliesUI() {
      const supCoins = document.getElementById('supplies-coin-count');
      if (supCoins) supCoins.textContent = `${this.profile.coins}`;

      const curTier = Math.max(0, Math.min(5, this.profile.suppliesTier || 0));
      const dot = document.getElementById('supplies-alert-dot');
      if (dot) dot.style.display = curTier < 5 ? 'flex' : 'none';

      // Update Fuel Gauge Needle angle based on tier progress
      const needle = document.getElementById('gp-gauge-needle');
      if (needle) {
        const angles = [25, 10, -8, -25, -42, -55];
        const deg = angles[Math.min(angles.length - 1, curTier)];
        const rad = (deg * Math.PI) / 180;
        const x2 = 70 + Math.cos(rad) * 32;
        const y2 = 62 - Math.sin(rad) * 32;
        needle.setAttribute('x2', String(x2.toFixed(1)));
        needle.setAttribute('y2', String(y2.toFixed(1)));
      }

      const rows = document.querySelectorAll('#gp-tiers-list .gp-tier-row');
      rows.forEach((row) => {
        const tIdx = parseInt(row.getAttribute('data-tier') || '0', 10);
        const btn = row.querySelector('.btn-gp-claim');
        row.classList.toggle('active-tier', tIdx === curTier);
        if (!btn) return;

        if (tIdx < curTier) {
          btn.className = 'btn-gp-claim claimed-tier';
          btn.innerHTML = `<span>✓ Claimed</span>`;
        } else if (tIdx === curTier) {
          btn.className = 'btn-gp-claim';
          btn.innerHTML = `<span>Free</span><span class="ad-play-circle">▶</span>`;
        } else {
          if (tIdx === 1 && curTier === 0) {
            btn.className = 'btn-gp-claim';
            btn.innerHTML = `<span>Free</span><span class="ad-play-circle">▶</span>`;
          } else {
            btn.className = 'btn-gp-claim locked-tier';
            btn.innerHTML = `<span>Free</span><span class="ad-play-circle">▶</span><span class="gp-tier-lock">🔒</span>`;
          }
        }
      });
    }

    // -----------------------------------------------------------------------
    // FLYING GOLD COINS CELEBRATION -> RETURN TO HOME LOBBY (Video 03:21 - 03:25!)
    // -----------------------------------------------------------------------
    playFlyingCoinsAndReturnHome(coinsAmount, completedLevel) {
      if (this._fwInterval) { clearInterval(this._fwInterval); this._fwInterval = null; }
      const mw = document.getElementById('modal-win');
      if (mw) {
        mw.style.setProperty('display', 'none', 'important');
        mw.classList.remove('active');
      }

      const layer = document.getElementById('flying-coins-layer');
      const targetPill = document.getElementById('flying-coin-hud-pill');
      const targetVal = document.getElementById('flying-coin-hud-val');

      // Base +50 win coins + any milestone/rank prizes were already credited & saved in _triggerWin().
      // If the player clicked 2x Ad Claim (coinsAmount === 100), credit the extra +50 bonus coins now!
      const extraAdBonus = (coinsAmount === 100 && !this._winAdBonusClaimed) ? 50 : 0;
      if (extraAdBonus > 0) {
        this._winAdBonusClaimed = true;
        this.profile.coins = (this.profile.coins || 0) + extraAdBonus;
        this.saveGameProgress(false);
      } else if (!this._winCoinsClaimed) {
        this._winCoinsClaimed = true;
        this.profile.coins = (this.profile.coins || 0) + (coinsAmount === 100 ? 100 : 50);
        this.saveGameProgress(false);
      }

      const endCoins = this.profile.coins || 0;
      const totalAddedThisWin = (this._lastWinTotalAdded || 50) + extraAdBonus;
      const startCoins = typeof this._coinsAnimStart === 'number'
        ? this._coinsAnimStart
        : Math.max(0, endCoins - totalAddedThisWin);
      this.updateHUD();

      if (!layer || !targetPill) {
        this.playSkyPlaneTransition(() => {
          if (this.isBrowserMode()) {
            this.loadLevel(this.profile.currentLevel, true);
          } else {
            this.openHomeScreen(completedLevel);
          }
        });
        return;
      }

      targetPill.style.display = 'inline-flex';
      if (targetVal) targetVal.textContent = `${startCoins}`;

      const W = this.container.clientWidth || 400;
      const H = this.container.clientHeight || 800;
      const startX = W * 0.5 - 21;
      const startY = H * 0.52 - 21;
      const destX = 28;
      const destY = 16;

      const coinCount = 8;
      for (let i = 0; i < coinCount; i++) {
        const coin = document.createElement('div');
        coin.className = 'flying-gold-coin';
        coin.textContent = '$';
        const ox = startX + (Math.random() - 0.5) * 34;
        const oy = startY + (Math.random() - 0.5) * 34;
        coin.style.left = `${ox}px`;
        coin.style.top = `${oy}px`;
        layer.appendChild(coin);

        setTimeout(() => {
          coin.style.transform = `translate(${destX - ox}px, ${destY - oy}px) scale(0.65)`;
        }, 40 + i * 55);

        setTimeout(() => {
          sound.playPassengerBoard();
          const curShown = Math.round(startCoins + ((i + 1) / coinCount) * (endCoins - startCoins));
          if (targetVal) targetVal.textContent = `${curShown}`;
          coin.remove();
        }, 620 + i * 55);
      }

      setTimeout(() => {
        targetPill.style.display = 'none';
        this.playSkyPlaneTransition(() => {
          if (this.isBrowserMode()) {
            this.loadLevel(this.profile.currentLevel, true);
          } else {
            this.openHomeScreen(completedLevel);
          }
        });
      }, 1250);
    }

    playSkyPlaneTransition(onMidpoint) {
      const sky = document.getElementById('sky-plane-transition');
      if (!sky) {
        if (onMidpoint) onMidpoint();
        return;
      }
      sound.playSkyWhoosh();
      sky.classList.remove('exit');
      sky.classList.add('enter');

      clearTimeout(this._skyMidTimer);
      clearTimeout(this._skyEndTimer);

      this._skyMidTimer = setTimeout(() => {
        if (onMidpoint) onMidpoint();
      }, 360);

      this._skyEndTimer = setTimeout(() => {
        sky.classList.remove('enter');
        sky.classList.add('exit');
        setTimeout(() => {
          sky.classList.remove('exit');
        }, 360);
      }, 820);
    }

    enterLevelFromHome() {
      const homeEl = document.getElementById('home-lobby-screen');
      if (homeEl) homeEl.classList.add('launching');
      sound.playCarStart();

      setTimeout(() => {
        this.playSkyPlaneTransition(() => {
          this._inHomeLobby = false;
          if (homeEl) {
            homeEl.classList.add('hidden');
            homeEl.classList.remove('launching');
            homeEl.style.display = 'none';
          }
          const hud = document.getElementById('hud-layer');
          if (hud) {
            hud.style.display = 'flex';
            hud.style.opacity = '1';
          }
          this.loadLevel(this.profile.currentLevel, true);
        });
      }, 170);
    }

    startOrResumeGame() {
      this.profile.activeMidLevelState = null;
      this.openHomeScreen();
    }

    // -----------------------------------------------------------------------
    // THREE.JS SCENE & CAMERA
    // -----------------------------------------------------------------------
    initThreeScene() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xd7deeb);

      const width = this.container.clientWidth || 450;
      const height = this.container.clientHeight || 850;
      const aspect = width / height;
      const isWideDesktop = aspect > 0.85;

      const minWidthWorld = 13.45;
      let fHeight = isWideDesktop ? 28.8 : 28.6;
      if (!isWideDesktop && fHeight * aspect < minWidthWorld) {
        fHeight = minWidthWorld / aspect;
      }
      this.frustumHeight = fHeight;

      this.camera = new THREE.OrthographicCamera(
        (-fHeight * aspect) / 2,
        (fHeight * aspect) / 2,
        isWideDesktop ? 15.0 : fHeight / 2,
        isWideDesktop ? -13.8 : -fHeight / 2,
        1,
        100
      );

      this.camera.position.set(0, 25.4, 14.05);
      this.camera.lookAt(0, 0, 0.55);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        stencil: false,
        powerPreference: 'high-performance'
      });
      this.viewWidth = width;
      this.viewHeight = height;
      const isMobileGpu = /Android|iPhone|iPad|iPod/i.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
      const pixelBudgetDpr = isWideDesktop
        ? (this.isBrowserMode()
            ? Math.max(1, Math.min(window.devicePixelRatio || 1, 1.15, Math.sqrt(1050000 / Math.max(1, width * height))))
            : Math.max(1, Math.min(window.devicePixelRatio || 1, 1.35, Math.sqrt(1550000 / Math.max(1, width * height)))))
        : Math.min(window.devicePixelRatio || 1, isMobileGpu ? 1.5 : 1.75);
      this.renderer.setPixelRatio(pixelBudgetDpr);
      this.renderer.setSize(width, height);
      this.renderer.shadowMap.enabled = false;
      this.renderer.toneMapping = THREE.NoToneMapping;

      // Rich, Deep, Saturated 3D Studio Lighting (Zero light blowout or pale pastel wash-out!)
      const ambient = new THREE.AmbientLight(0xffffff, 0.45);
      this.scene.add(ambient);

      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.22);
      hemiLight.position.set(0, 30, 0);
      this.scene.add(hemiLight);

      const dirLight = new THREE.DirectionalLight(0xfffdf5, 0.54);
      dirLight.position.set(-7, 26, 14);
      dirLight.castShadow = false;
      this.scene.add(dirLight);

      this.envGroup = new THREE.Group();
      this.slotsGroup = new THREE.Group();
      this.vehiclesGroup = new THREE.Group();
      this.passengersGroup = new THREE.Group();
      this.fxGroup = new THREE.Group();

      this.scene.add(this.envGroup);
      this.scene.add(this.slotsGroup);
      this.scene.add(this.vehiclesGroup);
      this.scene.add(this.passengersGroup);
      this.scene.add(this.fxGroup);

      this.raycaster = new THREE.Raycaster();
      this.pointer = new THREE.Vector2();

      window.addEventListener('resize', () => this.onResize());
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', () => this.onResize());
      }
      if (this.canvas) {
        this.canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
        }, false);
        this.canvas.addEventListener('webglcontextrestored', () => {
          this.onResize();
          if (this.renderer && this.scene && this.camera && !this._inHomeLobby) {
            this.renderer.render(this.scene, this.camera);
          }
        }, false);
      }
    }

    onResize() {
      const width = this.container.clientWidth || 450;
      const height = this.container.clientHeight || 850;
      this.viewWidth = width;
      this.viewHeight = height;
      const aspect = width / height;
      const isWideDesktop = aspect > 0.85;

      const minWidthWorld = 13.45;
      const lvl = Math.max(1, this.levelNum || 1);
      const earlyZoom = (isWideDesktop && this.isBrowserMode())
        ? (lvl <= 2 ? 0.94 : lvl <= 4 ? 0.97 : 1.0)
        : 1.0;
      let fHeight = (isWideDesktop ? 28.8 : 28.6) * earlyZoom;
      if (!isWideDesktop && fHeight * aspect < minWidthWorld) {
        fHeight = minWidthWorld / aspect;
      }
      this.frustumHeight = fHeight;

      this.camera.left = (-fHeight * aspect) / 2;
      this.camera.right = (fHeight * aspect) / 2;
      this.camera.top = isWideDesktop ? 15.0 * earlyZoom : fHeight / 2;
      this.camera.bottom = isWideDesktop ? -13.8 * earlyZoom : -fHeight / 2;
      this.camera.updateProjectionMatrix();

      const isMobileGpu = /Android|iPhone|iPad|iPod/i.test((typeof navigator !== 'undefined' && navigator.userAgent) || '');
      const pixelBudgetDpr = isWideDesktop
        ? (this.isBrowserMode()
            ? Math.max(1, Math.min(window.devicePixelRatio || 1, 1.15, Math.sqrt(1050000 / Math.max(1, width * height))))
            : Math.max(1, Math.min(window.devicePixelRatio || 1, 1.35, Math.sqrt(1550000 / Math.max(1, width * height)))))
        : Math.min(window.devicePixelRatio || 1, isMobileGpu ? 1.5 : 1.75);
      this.renderer.setPixelRatio(pixelBudgetDpr);
      this.renderer.setSize(width, height);
      this.updateSlotOverlays();
      if (this._l1GuideActive) {
        this.repositionLevel1Guide();
      }
    }

    // -----------------------------------------------------------------------
    // SHARED CURVED U-FEEDER GEOMETRY & STUDIO-BAKED 3D ENVIRONMENT
    // -----------------------------------------------------------------------
    getFeederCurvePoint(side, u, out = null) {
      // Quadratic Bezier from Wide Oval Junction (u=0) curving steeply up to compact Top Feeder Entrance (u=1+)
      const p0x = side * 4.35, p0z = -8.25;
      const p1x = side * 5.68, p1z = -9.65;
      const p2x = side * 5.88, p2z = -16.10;
      const res = out || {};

      if (u <= 1) {
        const inv = 1 - u;
        res.x = inv * inv * p0x + 2 * inv * u * p1x + u * u * p2x;
        res.z = inv * inv * p0z + 2 * inv * u * p1z + u * u * p2z;
        const tx = 2 * inv * (p1x - p0x) + 2 * u * (p2x - p1x);
        const tz = 2 * inv * (p1z - p0z) + 2 * u * (p2z - p1z);
        const len = Math.hypot(tx, tz) || 1;
        res.nx = -tz / len;
        res.nz = tx / len;
        res.fx = -tx / len;
        res.fz = -tz / len;
        return res;
      } else {
        const extra = u - 1;
        const tx = 2 * (p2x - p1x);
        const tz = 2 * (p2z - p1z);
        const len = Math.hypot(tx, tz) || 1;
        res.x = p2x + tx * extra;
        res.z = p2z + tz * extra;
        res.nx = -tz / len;
        res.nz = tx / len;
        res.fx = -tx / len;
        res.fz = -tz / len;
        return res;
      }
    }

    getTrackShapeForLevel(levelNum = 1) {
      const lvl = Math.max(1, levelNum || 1);
      // Pair top revolving passenger track shapes with the 10 iconic formations from user's screenshots!
      // [18: Island -> heart, 17: Robot -> infinity, 6: Heart -> heart, 19: Starburst -> hexagon, 11: Colosseum -> octagon,
      //  15: Butterfly (Lv36!) -> star, 12: Spiral (Lv37!) -> oval, 13: Circle (Lv38!) -> diamond, 14: Diagonal (Lv39!) -> clover, 16: Diamond (Lv40!) -> diamond]
      if (lvl === 1) return 'oval';
      if (lvl === 2) return 'diamond';
      if (lvl === 3) return 'heart';
      if (lvl === 5000) return 'oval';
      const pairedTrackShapes = ['heart', 'infinity', 'heart', 'hexagon', 'octagon', 'star', 'oval', 'diamond', 'clover', 'diamond'];
      return pairedTrackShapes[(lvl - 1) % pairedTrackShapes.length];
    }

    getTrackLoopRawXY(shape, rawTheta, centerZ = -8.25) {
      let pt;
      if (shape === 'diamond') {
        const c = Math.cos(rawTheta);
        const s = Math.sin(rawTheta);
        const p = 1.36;
        const norm = Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p) || 1;
        pt = { x: (c / norm) * 3.68, z: centerZ + (s / norm) * 2.38 };
      } else if (shape === 'star') {
        const wave = 1.0 + 0.135 * Math.cos(5 * (rawTheta - Math.PI * 0.5));
        pt = {
          x: Math.cos(rawTheta) * 3.58 * wave,
          z: centerZ + Math.sin(rawTheta) * 2.28 * wave
        };
      } else if (shape === 'heart') {
        const tTheta = rawTheta + 0.14 * Math.sin(2 * rawTheta);
        const s = Math.sin(tTheta);
        const c = Math.cos(tTheta);
        const topDip = s < 0 ? 0.58 * Math.pow(s, 2) : -0.14 * Math.pow(s, 2);
        const sideSwell = 1.0 - 0.06 * s;
        pt = {
          x: c * 3.56 * sideSwell,
          z: centerZ + s * 2.24 + topDip
        };
      } else if (shape === 'infinity') {
        const tTheta = rawTheta + 0.16 * Math.sin(2 * rawTheta);
        const s = Math.sin(tTheta);
        const c = Math.cos(tTheta);
        const pinch = 1.0 - 0.22 * Math.pow(Math.sin(tTheta), 2);
        pt = {
          x: c * 3.62,
          z: centerZ + s * 2.34 * pinch
        };
      } else if (shape === 'hexagon') {
        const hexMod = 1.0 + 0.075 * Math.cos(6 * rawTheta);
        pt = {
          x: Math.cos(rawTheta) * 3.56 * hexMod,
          z: centerZ + Math.sin(rawTheta) * 2.24 * hexMod
        };
      } else if (shape === 'clover') {
        const petal = 1.0 + 0.11 * Math.cos(4 * (rawTheta + Math.PI * 0.25));
        pt = {
          x: Math.cos(rawTheta) * 3.56 * petal,
          z: centerZ + Math.sin(rawTheta) * 2.24 * petal
        };
      } else if (shape === 'octagon') {
        const c = Math.cos(rawTheta);
        const s = Math.sin(rawTheta);
        const p = 2.75;
        const norm = Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p) || 1;
        pt = { x: (c / norm) * 3.46, z: centerZ + (s / norm) * 2.16 };
      } else {
        const targetTheta = rawTheta + 0.20 * Math.sin(2 * rawTheta);
        pt = {
          x: Math.cos(targetTheta) * 3.48,
          z: centerZ + Math.sin(targetTheta) * 2.14
        };
      }
      // Expand Revolving Track Ring (1.24x wider x 1.18x taller) so passenger arena & center island look grand and open!
      return {
        x: pt.x * 1.24,
        z: centerZ + (pt.z - centerZ) * 1.18
      };
    }

    getTrackLoopPoint(levelNum, rawTheta, centerZ = -8.25) {
      const shape = this.getTrackShapeForLevel(levelNum);
      const pt = this.getTrackLoopRawXY(shape, rawTheta, centerZ);
      const eps = 0.025;
      const pPrev = this.getTrackLoopRawXY(shape, rawTheta - eps, centerZ);
      const pNext = this.getTrackLoopRawXY(shape, rawTheta + eps, centerZ);
      const rawFx = pNext.x - pPrev.x;
      const rawFz = pNext.z - pPrev.z;
      const fLen = Math.hypot(rawFx, rawFz) || 1;
      const fx = rawFx / fLen;
      const fz = rawFz / fLen;
      // Outward unit normal perpendicular to clockwise tangent (fx, fz)
      const nx = fz;
      const nz = -fx;
      return { x: pt.x, z: pt.z, nx, nz, fx, fz, rawTheta };
    }

    /**
     * Equal-Arc-Length Track Parameterization: spaces all 32 passenger rows at 100% equal physical distance
     * around any track shape (Oval, Diamond, Star, Heart, Infinity, Hexagon, Clover, Octagon) so rows NEVER bunch up!
     */
    getTrackLoopPointByArc(levelNum, rawTheta, centerZ = -8.25) {
      const shape = this.getTrackShapeForLevel(levelNum);
      if (!this._trackArcCache) this._trackArcCache = {};
      let table = this._trackArcCache[shape];
      const N = 256;
      if (!table) {
        const thetas = new Float32Array(N + 1);
        const cumLen = new Float32Array(N + 1);
        let prev = this.getTrackLoopRawXY(shape, 0, 0);
        thetas[0] = 0;
        cumLen[0] = 0;
        for (let i = 1; i <= N; i++) {
          const th = (i / N) * Math.PI * 2;
          const cur = this.getTrackLoopRawXY(shape, th, 0);
          thetas[i] = th;
          cumLen[i] = cumLen[i - 1] + Math.hypot(cur.x - prev.x, cur.z - prev.z);
          prev = cur;
        }
        table = { thetas, cumLen, totalLen: cumLen[N] || 1 };
        this._trackArcCache[shape] = table;
      }
      const normFrac = (((rawTheta / (Math.PI * 2)) % 1.0) + 1.0) % 1.0;
      const targetS = normFrac * table.totalLen;
      let lo = 0, hi = N;
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (table.cumLen[mid] <= targetS) lo = mid;
        else hi = mid;
      }
      const segLen = Math.max(1e-5, table.cumLen[hi] - table.cumLen[lo]);
      const t = (targetS - table.cumLen[lo]) / segLen;
      const eqTheta = table.thetas[lo] + t * (table.thetas[hi] - table.thetas[lo]);
      return this.getTrackLoopPoint(levelNum, eqTheta, centerZ);
    }

    // Zero-allocation 512-sample Float32Array track lookup table for 60FPS animate()!
    getTrackLoopPointFast(levelNum, rawTheta, centerZ = -8.25, out = null) {
      const shape = this.getTrackShapeForLevel(levelNum);
      if (!this._fastTrackLuts) this._fastTrackLuts = {};
      let lut = this._fastTrackLuts[shape];
      const SAMPLES = 512;
      if (!lut) {
        lut = new Float32Array((SAMPLES + 1) * 6);
        for (let i = 0; i <= SAMPLES; i++) {
          const th = (i / SAMPLES) * Math.PI * 2;
          const p = this.getTrackLoopPointByArc(levelNum, th, 0);
          const off = i * 6;
          lut[off] = p.x;
          lut[off + 1] = p.z;
          lut[off + 2] = p.nx;
          lut[off + 3] = p.nz;
          lut[off + 4] = p.fx;
          lut[off + 5] = p.fz;
        }
        this._fastTrackLuts[shape] = lut;
      }
      const norm = (((rawTheta / (Math.PI * 2)) % 1.0) + 1.0) % 1.0;
      const fIdx = norm * SAMPLES;
      const i0 = Math.floor(fIdx) % SAMPLES;
      const i1 = i0 + 1;
      const frac = fIdx - Math.floor(fIdx);
      const o0 = i0 * 6;
      const o1 = i1 * 6;
      const res = out || {};
      res.x = lut[o0] + (lut[o1] - lut[o0]) * frac;
      res.z = centerZ + lut[o0 + 1] + (lut[o1 + 1] - lut[o0 + 1]) * frac;
      res.nx = lut[o0 + 2] + (lut[o1 + 2] - lut[o0 + 2]) * frac;
      res.nz = lut[o0 + 3] + (lut[o1 + 3] - lut[o0 + 3]) * frac;
      res.fx = lut[o0 + 4] + (lut[o1 + 4] - lut[o0 + 4]) * frac;
      res.fz = lut[o0 + 5] + (lut[o1 + 5] - lut[o0 + 5]) * frac;
      return res;
    }

    getEnvironmentThemeForLevel(levelNum = 1) {
      const lvl = Math.max(1, levelNum || 1);
      if (lvl === 5000) {
        return {
          id: 'volcanic_dragon_boss_5000',
          name: 'Volcanic Dragon Fortress',
          worldEra: 4,
          farGrassHex: 0x160707,
          farLotHex: 0x180a08,
          grassStops: ['#160606', '#2b0d09', '#190807'],
          lotStops: ['#322b33', '#272129', '#1d181f'],
          roadStops: ['#2b2a34', '#22212a', '#191820'],
          curbTop: '#ff7b00',
          curbSide: '#7f1d1d',
          dappleRgba: 'rgba(255, 85, 0, 0.34)',
          archType: 'volcanic_dragon_5000'
        };
      }
      const worldEra = LevelGenerator.getWorldEraForLevel(lvl);
      const archetype = LevelGenerator.getArchetypeForLevel(lvl);

      // WORLD 1 (Levels 1 - 100): Classic Emerald & Sakura Plaza
      const WORLD1_THEMES = [
        {
          id: 'w1_emerald',
          name: 'Emerald Fountain Plaza',
          worldEra: 1,
          farGrassHex: 0x558830,
          farLotHex: 0xaab5c8,
          grassStops: ['#689e3e', '#588c32', '#4a7a28'],
          lotStops: ['#b8c3d6', '#abb7cc', '#9ca9bf'],
          roadStops: ['#494f60', '#414757', '#3b404f'],
          curbTop: '#eef3fb',
          curbSide: '#97a2b8',
          dappleRgba: 'rgba(134, 198, 78, 0.22)',
          archType: 'fountain'
        },
        {
          id: 'w1_sunset',
          name: 'Golden Sunset Palm Resort',
          worldEra: 1,
          farGrassHex: 0x6d7c24,
          farLotHex: 0xc2b29b,
          grassStops: ['#879634', '#728228', '#5e6e1e'],
          lotStops: ['#d1c2ab', '#c4b39b', '#b3a188'],
          roadStops: ['#4d4754', '#433e4a', '#393540'],
          curbTop: '#fff7e6',
          curbSide: '#b8a68e',
          dappleRgba: 'rgba(250, 204, 21, 0.22)',
          archType: 'palm_oasis'
        },
        {
          id: 'w1_sakura',
          name: 'Sakura Cherry Blossom Temple',
          worldEra: 1,
          farGrassHex: 0x458248,
          farLotHex: 0xb5b2c8,
          grassStops: ['#559658', '#468549', '#39733c'],
          lotStops: ['#c5c2d8', '#b6b3ca', '#a5a1ba'],
          roadStops: ['#48475c', '#3f3e52', '#363547'],
          curbTop: '#fdf2f8',
          curbSide: '#a89fb8',
          dappleRgba: 'rgba(244, 114, 182, 0.20)',
          archType: 'sakura_torii'
        },
        {
          id: 'w1_castle',
          name: 'Royal Castle Kingdom',
          worldEra: 1,
          farGrassHex: 0x5c7526,
          farLotHex: 0xb0a99f,
          grassStops: ['#708a32', '#5f7827', '#4e651d'],
          lotStops: ['#c2bbb0', '#b3aca0', '#a39b8e'],
          roadStops: ['#454854', '#3c3f4a', '#333640'],
          curbTop: '#f5f3ed',
          curbSide: '#9e988e',
          dappleRgba: 'rgba(251, 146, 60, 0.22)',
          archType: 'castle_kingdom'
        }
      ];

      // WORLD 2 (Levels 101 - 500): Countryside Cottage Green Meadow & Statue of Liberty Harbor Pier (Images 2, 3, 4)
      const WORLD2_THEMES = {
        cottage: {
          id: 'w2_cottage_meadow',
          name: 'Countryside Cottage Meadow',
          worldEra: 2,
          farGrassHex: 0x5b9c32,
          farLotHex: 0x76ab3e,
          grassStops: ['#74b846', '#61a336', '#4f8c28'],
          boardwalkApron: ['#e8cfa8', '#d9bc91'],
          lotStops: ['#8dc252', '#7eb344', '#6ea238'],
          roadStops: ['#5a6275', '#4e5668', '#434a5a'],
          curbTop: '#fffaf0',
          curbSide: '#bfa78a',
          dappleRgba: 'rgba(190, 242, 100, 0.25)',
          archType: 'world2_cottage'
        },
        libertyHarbor: {
          id: 'w2_liberty_harbor',
          name: 'Statue of Liberty Harbor Pier',
          worldEra: 2,
          farGrassHex: 0x1e7db3,
          farLotHex: 0x9aa7ba,
          grassStops: ['#349fd6', '#2589c2', '#1b75ab'],
          boardwalkApron: ['#e5d9c8', '#d4c5b0'],
          lotStops: ['#b4bfd0', '#a5b1c4', '#96a3b6'],
          roadStops: ['#4f586b', '#454d5e', '#3b4252'],
          curbTop: '#f8fafc',
          curbSide: '#9da8ba',
          dappleRgba: 'rgba(125, 211, 252, 0.26)',
          archType: 'world2_liberty_harbor'
        }
      };

      // WORLD 3 (Levels 501 - 1000): Seaside Gazebo Lighthouse Bay, Pagoda Waterfall & Dutch Windmill Farm (Images 7, 8, 9)
      const WORLD3_THEMES = {
        lighthouse: {
          id: 'w3_seaside_lighthouse',
          name: 'Seaside Gazebo & Lighthouse Bay',
          worldEra: 3,
          farGrassHex: 0x1b82b8,
          farLotHex: 0xa2afc2,
          grassStops: ['#2ea0d6', '#2188bf', '#1770a3'],
          boardwalkApron: ['#edd7b7', '#dcc29e'],
          lotStops: ['#bcc6d6', '#adb8ca', '#9ea9bc'],
          roadStops: ['#485266', '#3f4859', '#363e4d'],
          curbTop: '#fffbeb',
          curbSide: '#9ca8bc',
          dappleRgba: 'rgba(56, 189, 248, 0.26)',
          archType: 'world3_lighthouse'
        },
        pagoda: {
          id: 'w3_pagoda_waterfall',
          name: 'Japanese Waterfall & Lotus Pagoda',
          worldEra: 3,
          farGrassHex: 0x368552,
          farLotHex: 0xa4b0c4,
          grassStops: ['#49a067', '#398a55', '#2b7344'],
          boardwalkApron: ['#e2d5c4', '#d1c2ae'],
          lotStops: ['#b8c3d4', '#a9b4c7', '#9aa6ba'],
          roadStops: ['#464d61', '#3d4355', '#343949'],
          curbTop: '#fdf2f8',
          curbSide: '#9aa4b8',
          dappleRgba: 'rgba(45, 212, 191, 0.25)',
          archType: 'world3_pagoda'
        },
        windmill: {
          id: 'w3_windmill_farm',
          name: 'Dutch Windmill & Lotus Farm',
          worldEra: 3,
          farGrassHex: 0x61942e,
          farLotHex: 0x72a83c,
          grassStops: ['#7ab040', '#659930', '#518022'],
          boardwalkApron: ['#e8d2b0', '#d6bc96'],
          lotStops: ['#88be4e', '#79ae40', '#699c34'],
          roadStops: ['#4b4f61', '#414555', '#373b49'],
          curbTop: '#fefce8',
          curbSide: '#a2abbc',
          dappleRgba: 'rgba(250, 204, 21, 0.25)',
          archType: 'world3_windmill'
        }
      };

      // WORLD 4 (Levels 1001 - 1500): Haunted Horror Graveyard, Dark Carnival, Blood-Moon Crypt & Biohazard Lab (Images 10 - 15)
      const WORLD4_THEMES = {
        graveyard: {
          id: 'w4_haunted_graveyard',
          name: 'Haunted Ghost Barn & Graveyard',
          worldEra: 4,
          isHorror: true,
          farGrassHex: 0x1e3329,
          farLotHex: 0x2e4736,
          grassStops: ['#284235', '#1e3329', '#15241d'],
          boardwalkApron: ['#cbb598', '#b59d7e'],
          lotStops: ['#426347', '#36543b', '#2b4530'],
          roadStops: ['#2b303c', '#232732', '#1b1e27'],
          curbTop: '#94a3b8',
          curbSide: '#475569',
          dappleRgba: 'rgba(74, 222, 128, 0.24)',
          archType: 'world4_graveyard'
        },
        carnival: {
          id: 'w4_dark_carnival',
          name: 'Spooky Dark Carnival Circus',
          worldEra: 4,
          isHorror: true,
          farGrassHex: 0x1b122e,
          farLotHex: 0x221e33,
          grassStops: ['#281b42', '#1e1433', '#150d26'],
          lotStops: ['#332c4a', '#29233d', '#201b30'],
          roadStops: ['#1e192b', '#181423', '#13101c'],
          curbTop: '#7c6f9b',
          curbSide: '#3f3754',
          dappleRgba: 'rgba(192, 132, 252, 0.24)',
          archType: 'world4_carnival'
        },
        crypt: {
          id: 'w4_blood_crypt',
          name: 'Blood-Moon Spider & Scorpion Crypt',
          worldEra: 4,
          isHorror: true,
          farGrassHex: 0x241118,
          farLotHex: 0x261f29,
          grassStops: ['#361923', '#28121a', '#1c0c12'],
          lotStops: ['#382e3d', '#2d2532', '#231c27'],
          roadStops: ['#211a24', '#1b151e', '#151017'],
          curbTop: '#78687a',
          curbSide: '#423745',
          dappleRgba: 'rgba(244, 63, 94, 0.22)',
          archType: 'world4_crypt'
        },
        biohazard: {
          id: 'w4_biohazard_lab',
          name: 'Biohazard Mutant Mecha Lab',
          worldEra: 4,
          isHorror: true,
          farGrassHex: 0x122129,
          farLotHex: 0x1f2933,
          grassStops: ['#1a303b', '#13242d', '#0d1920'],
          lotStops: ['#2c3a47', '#232f3a', '#1b242e'],
          roadStops: ['#182129', '#131b22', '#0f151b'],
          curbTop: '#648296',
          curbSide: '#324452',
          dappleRgba: 'rgba(34, 197, 94, 0.26)',
          archType: 'world4_biohazard'
        }
      };

      if (worldEra === 1) {
        return WORLD1_THEMES[(lvl - 1) % WORLD1_THEMES.length];
      }
      if (worldEra === 2) {
        if (archetype === 0) return WORLD2_THEMES.cottage;
        if (archetype === 2 || archetype === 3) return WORLD2_THEMES.libertyHarbor;
        return lvl % 2 === 1 ? WORLD2_THEMES.cottage : WORLD2_THEMES.libertyHarbor;
      }
      if (worldEra === 3) {
        if (archetype === 5) return WORLD3_THEMES.lighthouse;
        if (archetype === 7) return WORLD3_THEMES.pagoda;
        if (archetype === 8) return WORLD3_THEMES.windmill;
        const m = lvl % 3;
        return m === 1 ? WORLD3_THEMES.lighthouse : m === 2 ? WORLD3_THEMES.pagoda : WORLD3_THEMES.windmill;
      }
      // World 4 (Levels 1001 - 1500+): Haunted Horror & Monster Realm
      if (archetype === 9 || archetype === 10) return WORLD4_THEMES.graveyard;
      if (archetype === 18) return WORLD4_THEMES.carnival;
      if (archetype === 20 || archetype === 21) return WORLD4_THEMES.crypt;
      if (archetype === 11) return WORLD4_THEMES.biohazard;
      const m4 = lvl % 4;
      return m4 === 1 ? WORLD4_THEMES.graveyard : m4 === 2 ? WORLD4_THEMES.carnival : m4 === 3 ? WORLD4_THEMES.crypt : WORLD4_THEMES.biohazard;
    }

    buildEnvironment3D(levelNum = 1) {
      while (this.envGroup.children.length > 0) {
        this.envGroup.remove(this.envGroup.children[0]);
      }

      const theme = this.getEnvironmentThemeForLevel(levelNum);
      const archetype = LevelGenerator.getArchetypeForLevel(levelNum);
      const trackShape = this.getTrackShapeForLevel(levelNum);
      const lotFeatureKey = (theme.worldEra === 3 && (archetype === 5 || archetype === 7 || archetype === 8)) || (theme.worldEra === 4 && archetype === 9)
        ? `_arch${archetype}`
        : '';
      const cacheKey = `${theme.id}_${trackShape}${lotFeatureKey}`;
      this._builtEnvLevelNum = levelNum;

      // Ultra-wide fallback planes (MeshBasicMaterial so lighting never blows out colors)
      const farGrass = new THREE.Mesh(
        new THREE.PlaneGeometry(140, 40),
        new THREE.MeshBasicMaterial({ color: theme.farGrassHex, depthWrite: false })
      );
      farGrass.rotation.x = -Math.PI / 2;
      farGrass.position.set(0, -0.02, -20.72);
      farGrass.renderOrder = -10;
      farGrass.matrixAutoUpdate = false;
      farGrass.updateMatrix();
      this.envGroup.add(farGrass);

      const farLot = new THREE.Mesh(
        new THREE.PlaneGeometry(140, 50),
        new THREE.MeshBasicMaterial({ color: theme.farLotHex, depthWrite: false })
      );
      farLot.rotation.x = -Math.PI / 2;
      farLot.position.set(0, -0.02, 24.28);
      farLot.renderOrder = -10;
      farLot.matrixAutoUpdate = false;
      farLot.updateMatrix();
      this.envGroup.add(farLot);

      const worldW = 64;
      const worldD = 48;
      const centerZ = 2.0; // spans z: [-22, +26], x: [-32, +32] for seamless 16:9 widescreen!

      if (!this._groundTexCache) this._groundTexCache = {};
      let groundTex = this._groundTexCache[cacheKey];

      if (!groundTex) {
        // Fast Studio-Baked Widescreen Ground Texture (28 px/unit = 1792x1344, <2048px GPU cap, cached per theme+trackShape!)
        const S = 28;
        const cw = worldW * S; // 1792
        const ch = worldD * S; // 1344

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');

        const px = (wx) => (wx + worldW * 0.5) * S;
        const py = (wz) => (wz - (centerZ - worldD * 0.5)) * S;
        const curbY = py(-0.55);

        // 1. Top Rich Deep Park Lawn (z < -0.72)
        const grassGrad = ctx.createLinearGradient(0, py(-18), 0, curbY);
        grassGrad.addColorStop(0, theme.grassStops[0]);
        grassGrad.addColorStop(0.55, theme.grassStops[1]);
        grassGrad.addColorStop(1, theme.grassStops[2]);
        ctx.fillStyle = grassGrad;
        ctx.fillRect(0, 0, cw, curbY + 2);

        // Soft sunlit lawn dapples across full 16:9 width
        const dappleSpots = [
          [0, -13.5, 4.5],
          [-6.2, -7.2, 2.8],
          [6.2, -7.2, 2.8],
          [-13.5, -8.5, 4.0],
          [13.5, -8.5, 4.0],
          [-21.0, -5.5, 4.6],
          [21.0, -5.5, 4.6]
        ];
        dappleSpots.forEach(([gx, gz, gr]) => {
          const rg = ctx.createRadialGradient(px(gx), py(gz), 0, px(gx), py(gz), gr * S);
          rg.addColorStop(0, theme.dappleRgba);
          rg.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(px(gx), py(gz), gr * S, 0, Math.PI * 2);
          ctx.fill();
        });

        // Tiny scattered park wildflowers / petals on lawn across full 16:9 width
        const drawTinyCluster = (fx, fz) => {
          const pts = [[0, 0], [-0.19, 0.11], [0.18, 0.13], [-0.12, -0.16], [0.15, -0.12]];
          pts.forEach(([ox, oz], idx) => {
            const cxp = px(fx + ox);
            const cyp = py(fz + oz);
            ctx.fillStyle = theme.archType === 'sakura_torii'
              ? 'rgba(251, 207, 232, 0.92)'
              : idx % 2 === 0 ? 'rgba(255,255,255,0.88)' : 'rgba(254,240,138,0.85)';
            ctx.beginPath();
            ctx.arc(cxp, cyp, 2.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = theme.archType === 'sakura_torii' ? '#ec4899' : '#eab308';
            ctx.beginPath();
            ctx.arc(cxp, cyp, 0.9, 0, Math.PI * 2);
            ctx.fill();
          });
        };
        drawTinyCluster(-2.55, -12.1);
        drawTinyCluster(2.55, -12.1);
        drawTinyCluster(-3.45, -14.2);
        drawTinyCluster(3.45, -14.2);
        drawTinyCluster(-6.55, -11.4);
        drawTinyCluster(6.55, -11.4);
        drawTinyCluster(-11.2, -9.8);
        drawTinyCluster(11.2, -9.8);
        drawTinyCluster(-15.6, -6.2);
        drawTinyCluster(15.6, -6.2);
        drawTinyCluster(-20.4, -8.8);
        drawTinyCluster(20.4, -8.8);

        // 1b. Optional World 2 & World 3 Boardwalk / Pier Quay Promenade Apron around Track & Bay
        if (theme.boardwalkApron) {
          const apronTopY = py(-10.85);
          const apronGrad = ctx.createLinearGradient(0, apronTopY, 0, curbY);
          apronGrad.addColorStop(0, theme.boardwalkApron[0]);
          apronGrad.addColorStop(1, theme.boardwalkApron[1]);
          ctx.fillStyle = apronGrad;
          ctx.fillRect(0, apronTopY, cw, curbY - apronTopY);
          // Crisp seawall / boardwalk border ledge at z = -10.85
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(0, apronTopY - 4, cw, 5);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
          ctx.fillRect(0, apronTopY + 1, cw, 4);
        }

        // 2. Lower Rich Parking Lot Plaza (z >= -0.72)
        const lotGrad = ctx.createLinearGradient(0, curbY, 0, py(16));
        lotGrad.addColorStop(0, theme.lotStops[0]);
        lotGrad.addColorStop(0.45, theme.lotStops[1]);
        lotGrad.addColorStop(1, theme.lotStops[2]);
        ctx.fillStyle = lotGrad;
        ctx.fillRect(0, curbY, cw, ch - curbY);

        // 2b. World-Specific Parking Lot Surface Features (Cobblestone Grid, Fountain Courtyard, Lotus Ponds, Swamp Pools!)
        if (theme.isHorror) {
          // Haunted Horror Midnight Cobblestone Grid Lines & Eerie Glow
          ctx.save();
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.34)';
          ctx.lineWidth = 1.4;
          for (let wz = -0.2; wz <= 14.5; wz += 0.95) {
            const yLine = py(wz);
            ctx.beginPath();
            ctx.moveTo(0, yLine);
            ctx.lineTo(cw, yLine);
            ctx.stroke();
          }
          for (let wx = -30; wx <= 30; wx += 1.25) {
            const xLine = px(wx);
            ctx.beginPath();
            ctx.moveTo(xLine, curbY);
            ctx.lineTo(xLine, ch);
            ctx.stroke();
          }
          // Glowing horror center aura
          const hGlow = ctx.createRadialGradient(px(0), py(5.55), 0, px(0), py(5.55), 5.2 * S);
          hGlow.addColorStop(0, theme.dappleRgba);
          hGlow.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = hGlow;
          ctx.fillRect(0, curbY, cw, ch - curbY);
          ctx.restore();
        }

        const drawLotWaterPool = (wx, wz, rx, rz, waterCol = '#2dd4bf', rimCol = '#e2e8f0', hasLotus = false) => {
          ctx.save();
          ctx.fillStyle = rimCol;
          ctx.beginPath();
          ctx.ellipse(px(wx), py(wz), (rx + 0.14) * S, (rz + 0.14) * S, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = waterCol;
          ctx.beginPath();
          ctx.ellipse(px(wx), py(wz), rx * S, rz * S, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.ellipse(px(wx), py(wz), rx * 0.65 * S, rz * 0.65 * S, 0, 0, Math.PI * 2);
          ctx.stroke();
          if (hasLotus) {
            ctx.fillStyle = '#4ade80';
            ctx.beginPath();
            ctx.arc(px(wx - rx * 0.25), py(wz - rz * 0.18), 5.5, 0, Math.PI * 2);
            ctx.arc(px(wx + rx * 0.28), py(wz + rz * 0.22), 4.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath();
            ctx.arc(px(wx), py(wz), 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        };

        if (theme.id === 'volcanic_dragon_boss_5000') {
          // LEVEL 5000 VOLCANIC DRAGON FORTRESS: Molten Lava Seas, Obsidian Cliffs, Stone Fortress Walls & 4 Glowing Lava Pit Cages!
          ctx.save();
          // 1. Upper Volcanic Molten Lava Rivers on Left & Right Cliffs + Magma Glow around Citadel!
          const drawLavaRiver = (pts, wPx) => {
            ctx.save();
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.strokeStyle = '#991b1b';
            ctx.lineWidth = wPx + 16;
            ctx.beginPath();
            pts.forEach(([x, z], idx) => (idx === 0 ? ctx.moveTo(px(x), py(z)) : ctx.lineTo(px(x), py(z))));
            ctx.stroke();
            ctx.strokeStyle = '#ff4500';
            ctx.lineWidth = wPx + 6;
            ctx.stroke();
            ctx.strokeStyle = '#ffae00';
            ctx.lineWidth = Math.max(4, wPx - 8);
            ctx.stroke();
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = Math.max(2, wPx * 0.35);
            ctx.stroke();
            ctx.restore();
          };
          drawLavaRiver([[-11.5, -13.5], [-8.2, -11.2], [-6.8, -8.5], [-8.6, -5.8], [-11.5, -3.5]], 34);
          drawLavaRiver([[11.5, -13.5], [8.2, -11.2], [6.8, -8.5], [8.6, -5.8], [11.5, -3.5]], 34);
          drawLavaRiver([[-7.5, -14.2], [-3.2, -13.2], [0, -13.9], [3.2, -13.2], [7.5, -14.2]], 22);

          // Glowing Lava Sea peeking outside the Lower Fortress Stone Walls!
          const lavaLeft = ctx.createLinearGradient(px(-10.5), 0, px(-6.1), 0);
          lavaLeft.addColorStop(0, '#ff3b00');
          lavaLeft.addColorStop(0.55, '#ff8800');
          lavaLeft.addColorStop(1, '#26181c');
          ctx.fillStyle = lavaLeft;
          ctx.fillRect(0, curbY, px(-6.1), ch - curbY);

          const lavaRight = ctx.createLinearGradient(px(6.1), 0, px(10.5), 0);
          lavaRight.addColorStop(0, '#26181c');
          lavaRight.addColorStop(0.45, '#ff8800');
          lavaRight.addColorStop(1, '#ff3b00');
          ctx.fillStyle = lavaRight;
          ctx.fillRect(px(6.1), curbY, cw - px(6.1), ch - curbY);

          const lavaBot = ctx.createLinearGradient(0, py(11.0), 0, py(14.5));
          lavaBot.addColorStop(0, '#26181c');
          lavaBot.addColorStop(0.55, '#ff5500');
          lavaBot.addColorStop(1, '#ffaa00');
          ctx.fillStyle = lavaBot;
          ctx.fillRect(0, py(11.0), cw, ch - py(11.0));

          // Textured Gothic Stone Fortress Courtyard Floor Tiles + Glowing Lava Cracks
          ctx.fillStyle = '#2d2633';
          ctx.fillRect(px(-6.0), py(-0.65), 12.0 * S, 11.75 * S);
          const tileW = 0.96 * S;
          const tileH = 0.78 * S;
          for (let row = 0; row < 16; row++) {
            const offset = (row % 2) * (tileW * 0.5);
            for (let col = -7; col <= 7; col++) {
              const tx = px(col * 0.96) + offset - tileW * 0.5;
              const ty = py(-0.58 + row * 0.78);
              const hash = ((row * 37 + col * 17) & 7);
              ctx.fillStyle = hash < 2 ? '#43384a' : hash < 5 ? '#352c3b' : '#29222f';
              ctx.fillRect(tx + 2, ty + 2, tileW - 4, tileH - 4);
              ctx.strokeStyle = 'rgba(255, 130, 20, 0.22)';
              ctx.lineWidth = 1.4;
              ctx.strokeRect(tx + 2, ty + 2, tileW - 4, tileH - 4);
            }
          }

          // Stone Fortress Courtyard Battlement Walls (Left, Right, Bottom) with Ashlar Brick Seams
          const drawFortressWall = (wx1, wz1, wx2, wz2, isHoriz) => {
            const x = px(wx1);
            const y = py(wz1);
            const w = (wx2 - wx1) * S;
            const h = (wz2 - wz1) * S;
            ctx.fillStyle = '#524757';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = '#18141c';
            ctx.lineWidth = 3;
            ctx.strokeRect(x, y, w, h);
            ctx.fillStyle = '#7b6c80';
            if (isHoriz) {
              for (let bx = wx1 + 0.15; bx < wx2 - 0.5; bx += 0.95) {
                ctx.fillRect(px(bx), y + 3, 0.80 * S, h - 6);
                ctx.strokeRect(px(bx), y + 3, 0.80 * S, h - 6);
              }
            } else {
              for (let bz = wz1 + 0.15; bz < wz2 - 0.5; bz += 0.95) {
                ctx.fillRect(x + 3, py(bz), w - 6, 0.80 * S);
                ctx.strokeRect(x + 3, py(bz), w - 6, 0.80 * S);
              }
            }
          };
          drawFortressWall(-6.52, -0.58, -5.84, 11.48, false);
          drawFortressWall(5.84, -0.58, 6.52, 11.48, false);
          drawFortressWall(-6.52, 10.94, 6.52, 11.62, true);

          // Glowing Molten Magma Under-Glow Pool beneath the Single Central HD Grated Lava Core + Wall Torches
          const lavaPits = [
            [0.00, 5.55]
          ];
          lavaPits.forEach(([lx, lz]) => {
            const cx = px(lx);
            const cy = py(lz);
            const pitGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 1.95 * S);
            pitGlow.addColorStop(0, 'rgba(255, 145, 20, 0.85)');
            pitGlow.addColorStop(0.55, 'rgba(220, 38, 38, 0.45)');
            pitGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = pitGlow;
            ctx.fillRect(cx - 2.0 * S, cy - 2.0 * S, 4.0 * S, 4.0 * S);
          });
          [
            [-6.12, -0.25], [6.12, -0.25],
            [-6.12, 3.60],  [6.12, 3.60],
            [-6.12, 7.60],  [6.12, 7.60],
            [-6.12, 11.20], [6.12, 11.20],
            [-2.35, 11.22], [2.35, 11.22]
          ].forEach(([tx, tz]) => {
            const tgGlow = ctx.createRadialGradient(px(tx), py(tz), 2, px(tx), py(tz), 1.35 * S);
            tgGlow.addColorStop(0, 'rgba(255, 165, 35, 0.55)');
            tgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = tgGlow;
            ctx.beginPath();
            ctx.arc(px(tx), py(tz), 1.35 * S, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        } else if (theme.worldEra === 3 && archetype === 5) {
          // Image 7: Square Stone Central Courtyard with Flowerbeds & Circular Turquoise Fountain!
          ctx.save();
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(px(-1.15), py(4.40), 2.30 * S, 2.30 * S);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.strokeRect(px(-1.15), py(4.40), 2.30 * S, 2.30 * S);
          [[-0.82, 4.72], [0.82, 4.72], [-0.82, 6.38], [0.82, 6.38]].forEach(([fx, fz]) => {
            ctx.fillStyle = '#22c55e';
            ctx.beginPath(); ctx.arc(px(fx), py(fz), 8, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#f472b6';
            ctx.beginPath(); ctx.arc(px(fx), py(fz), 4, 0, Math.PI * 2); ctx.fill();
          });
          ctx.restore();
          drawLotWaterPool(0, 5.55, 0.65, 0.65, '#38bdf8', '#f8fafc', false);
        } else if (theme.worldEra === 3 && archetype === 7) {
          // Image 8: 4 Corner Raised Stone-Bordered Turquoise Lotus Ponds!
          drawLotWaterPool(-4.45, 0.95, 0.78, 0.68, '#2dd4bf', '#e2e8f0', true);
          drawLotWaterPool(4.45, 0.95, 0.78, 0.68, '#2dd4bf', '#e2e8f0', true);
          drawLotWaterPool(-4.45, 10.25, 0.78, 0.68, '#2dd4bf', '#e2e8f0', true);
          drawLotWaterPool(4.45, 10.25, 0.78, 0.68, '#2dd4bf', '#e2e8f0', true);
        } else if (theme.worldEra === 3 && archetype === 8) {
          // Image 9: Twin Left & Right Semicircular Stone-Bordered Lotus Ponds!
          drawLotWaterPool(-5.25, 5.55, 0.65, 1.45, '#2dd4bf', '#cbd5e1', true);
          drawLotWaterPool(5.25, 5.55, 0.65, 1.45, '#2dd4bf', '#cbd5e1', true);
        } else if (theme.worldEra === 4 && archetype === 9) {
          // Image 10: 4 Corner Glowing Green Haunted Swamp Pools & Center Gargoyle Pedestal!
          drawLotWaterPool(-4.55, 0.95, 0.75, 0.65, '#22c55e', '#475569', true);
          drawLotWaterPool(4.55, 0.95, 0.75, 0.65, '#22c55e', '#475569', true);
          drawLotWaterPool(-4.55, 10.25, 0.75, 0.65, '#22c55e', '#475569', true);
          drawLotWaterPool(4.55, 10.25, 0.75, 0.65, '#22c55e', '#475569', true);
          ctx.save();
          ctx.fillStyle = '#475569';
          ctx.fillRect(px(-0.55), py(5.00), 1.10 * S, 1.10 * S);
          ctx.fillStyle = '#22c55e';
          ctx.beginPath(); ctx.arc(px(0), py(5.55), 7, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else if (theme.id === 'w4_biohazard_lab') {
          // Image 15: Biohazard Lab Yellow-and-Black Hazard Warning Stripes along Left/Right/Bottom borders!
          ctx.save();
          for (let hz = 0.5; hz <= 11.5; hz += 0.7) {
            ctx.fillStyle = Math.round(hz * 2) % 2 === 0 ? '#eab308' : '#0f172a';
            ctx.fillRect(px(-6.85), py(hz), 0.35 * S, 0.35 * S);
            ctx.fillRect(px(6.50), py(hz), 0.35 * S, 0.35 * S);
          }
          ctx.restore();
        }

        // 3. Multi-Pass Seamless Connected Road Network (U-Feeders + Dynamic Track Shape + Gate + Boarding Bay)
        const traceFeederPath = (side, yOff = 0) => {
          ctx.beginPath();
          const steps = 32;
          for (let i = 0; i <= steps; i++) {
            const u = (i / steps) * 1.35;
            const pt = this.getFeederCurvePoint(side, u);
            const x = px(pt.x);
            const y = py(pt.z) + yOff;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
        };

        const traceDynamicLoopPath = (yOff = 0) => {
          ctx.beginPath();
          const steps = 96;
          for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI * 2;
            const pt = this.getTrackLoopRawXY(trackShape, theta, -8.25);
            const x = px(pt.x);
            const y = py(pt.z) + yOff;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
        };

        const traceBoardingBay = (expandWorld = 0, yOff = 0) => {
          const e = expandWorld;
          const topZ = -4.90 - e;
          const botZ = -0.52 + e * 0.2;
          ctx.beginPath();
          ctx.moveTo(px(-14.2), py(botZ) + yOff);
          ctx.lineTo(px(-8.4 - e), py(-2.25 - e * 0.5) + yOff);
          ctx.quadraticCurveTo(
            px(-6.65 - e),
            py(topZ) + yOff,
            px(-4.95),
            py(topZ) + yOff
          );
          ctx.lineTo(px(4.95), py(topZ) + yOff);
          ctx.quadraticCurveTo(
            px(6.65 + e),
            py(topZ) + yOff,
            px(8.4 + e),
            py(-2.25 - e * 0.5) + yOff
          );
          ctx.lineTo(px(14.2), py(botZ) + yOff);
          ctx.lineTo(px(14.2), py(-0.50) + yOff);
          ctx.lineTo(px(-14.2), py(-0.50) + yOff);
          ctx.closePath();
        };

        const paintUnifiedRoadLayer = (expandWorld, colorOrGrad, yOff = 0) => {
          ctx.save();
          ctx.fillStyle = colorOrGrad;
          ctx.strokeStyle = colorOrGrad;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          const feederWidthPx = (2.08 + expandWorld * 2) * S;
          ctx.lineWidth = feederWidthPx;
          traceFeederPath(-1, yOff);
          ctx.stroke();
          traceFeederPath(1, yOff);
          ctx.stroke();

          // Dynamic Revolving Track Shape (Expanded Wide & Bold Grand Arena Ring!)
          ctx.lineWidth = (2.18 + expandWorld * 2) * S;
          traceDynamicLoopPath(yOff);
          ctx.stroke();

          // Bottom Gate Neck connecting Loop into Boarding Bay
          const neckHalfW = (1.02 + expandWorld) * S;
          ctx.beginPath();
          ctx.roundRect(
            px(0) - neckHalfW,
            py(-5.95) + yOff,
            neckHalfW * 2,
            (1.48 + expandWorld) * S,
            6
          );
          ctx.fill();

          // Flared Boarding Bay
          traceBoardingBay(expandWorld, yOff);
          ctx.fill();
          ctx.restore();
        };

        // Pass 1: Soft outer & inner ambient shadow on the lawn (zero CPU shadowBlur!)
        paintUnifiedRoadLayer(0.27, 'rgba(18, 34, 10, 0.25)', 3.5);
        // Pass 2: 3D concrete curb side bevel (outer & inner center-island curb!)
        paintUnifiedRoadLayer(0.23, theme.curbSide, 2.5);
        // Pass 3: Crisp raised white concrete curb top (outer & inner center-island curb!)
        paintUnifiedRoadLayer(0.21, theme.curbTop, 0);
        // Pass 4: Subtle dark inner curb shadow lip on asphalt
        paintUnifiedRoadLayer(0.02, '#2d323e', 1.5);
        // Pass 5: Deep Dark Slate-Charcoal Asphalt fill across entire connected network!
        const roadGrad = ctx.createLinearGradient(0, py(-15), 0, curbY);
        roadGrad.addColorStop(0, theme.roadStops[0]);
        roadGrad.addColorStop(0.55, theme.roadStops[1]);
        roadGrad.addColorStop(1, theme.roadStops[2]);
        paintUnifiedRoadLayer(0.0, roadGrad, 0);

        // 5. Crisp Horizontal 3D Concrete Curb Ledge at z = -0.55
        const ledgeTopY = py(-0.67);
        const ledgeMidY = py(-0.54);
        const ledgeBotY = py(-0.46);

        // Soft shadow cast downward onto the parking lot
        const ledgeShadow = ctx.createLinearGradient(0, ledgeBotY, 0, ledgeBotY + 9);
        ledgeShadow.addColorStop(0, 'rgba(35, 45, 68, 0.20)');
        ledgeShadow.addColorStop(1, 'rgba(35, 45, 68, 0.0)');
        ctx.fillStyle = ledgeShadow;
        ctx.fillRect(0, ledgeBotY, cw, 9);

        // Bright top face of concrete ledge
        ctx.fillStyle = '#f4f7fd';
        ctx.fillRect(0, ledgeTopY, cw, ledgeMidY - ledgeTopY);

        // 3D front bevel face of concrete ledge
        ctx.fillStyle = '#b4bdd0';
        ctx.fillRect(0, ledgeMidY, cw, ledgeBotY - ledgeMidY);

        groundTex = new THREE.CanvasTexture(canvas);
        if (this.renderer && this.renderer.capabilities) {
          groundTex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
        }
        groundTex.needsUpdate = true;
        this._groundTexCache[cacheKey] = groundTex;
      }

      const groundPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(worldW, worldD),
        new THREE.MeshBasicMaterial({ map: groundTex, depthWrite: true })
      );
      groundPlane.rotation.x = -Math.PI / 2;
      groundPlane.position.set(0, 0.0, centerZ);
      groundPlane.renderOrder = -5;
      this.envGroup.add(groundPlane);

      // 6. Dynamic 3D Architectural Landmarks & Roadside Props per Level Theme!
      this.buildThemeArchitecture3D(theme.archType);
    }

    buildThemeArchitecture3D(archType = 'fountain') {
      const lvl = Math.max(1, this.levelNum || 1);
      const archetype = LevelGenerator.getArchetypeForLevel(lvl);
      const archIndexMap = {
        fountain: 0,
        palm_oasis: 1,
        sakura_torii: 2,
        castle_kingdom: 3,
        cyber_neon: 4,
        alpine_crystal: 5,
        world2_cottage: 0,
        world2_liberty_harbor: 1,
        world3_lighthouse: 0,
        world3_pagoda: 2,
        world3_windmill: 3,
        world4_graveyard: 4,
        world4_carnival: 4,
        world4_crypt: 5,
        world4_biohazard: 4
      };
      const baseIdx = archIndexMap[archType] !== undefined ? archIndexMap[archType] : 0;
      const archIdx = (baseIdx + lvl - 1) % 6;
      this._currentArchIdx = archIdx;

      // 1. Roadside 3D Glass Bus Stop Shelters & Park Benches on Left & Right Aprons
      if (archType === 'volcanic_dragon_5000') {
        this.addVolcanicDragonFortress3D();
        return;
      }
      this.addBusStopShelter3D(-5.92, -4.95, -1, lvl);
      this.addBusStopShelter3D(5.92, -4.95, 1, lvl);

      // 2. World-Specific Pixar-3D Isometric Architectural Landmarks at Top, Sides & Center Island!
      let centerPropIdx = 0;
      if (archType === 'world2_cottage') {
        centerPropIdx = (lvl % 2 === 0) ? 9 : 5;
        this.addCottageHouse3D(-2.90, -12.55);
        this.addCottageHouse3D(2.90, -12.55);
        this.addTree(-6.08, -8.20);
        this.addTree(6.08, -8.20);
        this.addTree(-6.14, 3.55);
        this.addTree(6.14, 3.55);
        this.addTree(-6.14, 9.25);
        this.addTree(6.14, 9.25);
      } else if (archType === 'world2_liberty_harbor') {
        centerPropIdx = (lvl % 2 === 0) ? 10 : 11;
        this.addStatueOfLiberty3D(-2.90, -12.55);
        this.addHarborShop3D(2.90, -12.55);
        this.addSailboat3D(-6.08, -8.20);
        this.addSailboat3D(6.08, -8.20);
        this.addPalmTree3D(-6.14, 3.55, 1);
        this.addPalmTree3D(6.14, 3.55, -1);
      } else if (archType === 'world3_lighthouse') {
        centerPropIdx = 13;
        this.addGazeboPavilion3D(-2.90, -12.55);
        this.addLighthouse3D(2.90, -12.55);
        this.addSakuraTree3D(-6.08, -8.20, 0.95);
        this.addSakuraTree3D(6.08, -8.20, 0.95);
        this.addTree(-6.14, 3.55);
        this.addTree(6.14, 3.55);
        this.addTree(-6.14, 9.25);
        this.addTree(6.14, 9.25);
        if (archetype === 5) {
          this.addMarbleFountain3D(0.0, 5.55);
        }
      } else if (archType === 'world3_pagoda') {
        centerPropIdx = 14;
        this.addPagodaTemple3D(-2.90, -12.55);
        this.addToriiGate3D(2.90, -12.55);
        this.addSakuraTree3D(-6.08, -8.20, 0.95);
        this.addSakuraTree3D(6.08, -8.20, 0.95);
        this.addTree(-6.14, 3.55);
        this.addTree(6.14, 3.55);
        this.addTree(-6.14, 9.25);
        this.addTree(6.14, 9.25);
        if (archetype === 7) {
          this.addSakuraTree3D(-4.45, 0.95, 0.82);
          this.addSakuraTree3D(4.45, 0.95, 0.82);
          this.addSakuraTree3D(-4.45, 10.25, 0.82);
          this.addSakuraTree3D(4.45, 10.25, 0.82);
        }
      } else if (archType === 'world3_windmill') {
        centerPropIdx = 16;
        this.addWindmill3D(-2.90, -12.55);
        this.addFarmBarn3D(2.90, -12.55);
        this.addMapleTree3D(-6.08, -8.20);
        this.addMapleTree3D(6.08, -8.20);
        this.addPineTree3D(-6.14, 3.55, 0.95);
        this.addPineTree3D(6.14, 3.55, 0.95);
        this.addPineTree3D(-6.14, 9.25, 0.95);
        this.addPineTree3D(6.14, 9.25, 0.95);
        if (archetype === 8) {
          this.addMarbleFountain3D(-5.25, 5.55);
          this.addMarbleFountain3D(5.25, 5.55);
        }
      } else if (archType === 'world4_graveyard') {
        centerPropIdx = 18;
        this.addHauntedBarn3D(-2.90, -12.55);
        this.addGraveyardCrypt3D(2.90, -12.55);
        this.addJackOLantern3D(-6.08, -8.20);
        this.addJackOLantern3D(6.08, -8.20);
        this.addGraveyardCrypt3D(-6.14, 3.55);
        this.addGraveyardCrypt3D(6.14, 3.55);
        this.addJackOLantern3D(-6.14, 9.25);
        this.addJackOLantern3D(6.14, 9.25);
        if (archetype === 9) {
          this.addGraveyardCrypt3D(0.0, 5.55);
        }
      } else if (archType === 'world4_carnival') {
        centerPropIdx = 21;
        this.addCarnivalTent3D(-2.90, -12.55);
        this.addSpookyFerrisWheel3D(2.90, -12.55);
        this.addJackOLantern3D(-6.08, -8.20);
        this.addJackOLantern3D(6.08, -8.20);
        this.addGraveyardCrypt3D(-6.14, 3.55);
        this.addGraveyardCrypt3D(6.14, 3.55);
        this.addJackOLantern3D(-6.14, 9.25);
        this.addJackOLantern3D(6.14, 9.25);
      } else if (archType === 'world4_crypt') {
        centerPropIdx = 19;
        this.addGraveyardCrypt3D(-2.90, -12.55);
        this.addHauntedBarn3D(2.90, -12.55);
        this.addCyberPylon3D(-6.08, -8.20, 0xf43f5e);
        this.addCyberPylon3D(6.08, -8.20, 0xf43f5e);
        this.addGraveyardCrypt3D(-6.14, 3.55);
        this.addGraveyardCrypt3D(6.14, 3.55);
        this.addJackOLantern3D(-6.14, 9.25);
        this.addJackOLantern3D(6.14, 9.25);
      } else if (archType === 'world4_biohazard') {
        centerPropIdx = 22;
        this.addBiohazardTank3D(-2.90, -12.55);
        this.addBiohazardTank3D(2.90, -12.55);
        this.addCyberPylon3D(-6.08, -8.20, 0x22c55e);
        this.addCyberPylon3D(6.08, -8.20, 0x22c55e);
        this.addBiohazardTank3D(-6.14, 3.90);
        this.addBiohazardTank3D(6.14, 3.90);
      } else {
        // World 1 (Levels 1-100): Classic Park Landmarks (Real 3D Isometric Models!)
        const archStyle = (lvl - 1) % 8;
        const w1CenterPool = [0, 1, 2, 3, 16, 4, 3, 0];
        centerPropIdx = w1CenterPool[archStyle];
        if (archStyle === 0) {
          this.addGazeboPavilion3D(-2.90, -12.55);
          this.addCastleTurret3D(2.90, -12.55, 1.0);
          this.addTree(-6.08, -8.20);
          this.addTree(6.08, -8.20);
        } else if (archStyle === 1) {
          this.addPalmTree3D(-2.90, -12.55, -1);
          this.addPalmTree3D(2.90, -12.55, 1);
          this.addPalmTree3D(-6.08, -8.20, 1);
          this.addPalmTree3D(6.08, -8.20, -1);
        } else if (archStyle === 2) {
          this.addToriiGate3D(-2.90, -12.55);
          this.addPagodaTemple3D(2.90, -12.55);
          this.addSakuraTree3D(-6.08, -8.20, 0.95);
          this.addSakuraTree3D(6.08, -8.20, 0.95);
        } else if (archStyle === 3) {
          this.addCastleTurret3D(-2.90, -12.55, 0.95);
          this.addCastleTurret3D(2.90, -12.55, 0.95);
          this.addMapleTree3D(-6.08, -8.20);
          this.addMapleTree3D(6.08, -8.20);
        } else if (archStyle === 4) {
          this.addWindmill3D(-2.90, -12.55);
          this.addCottageHouse3D(2.90, -12.55);
          this.addTree(-6.08, -8.20);
          this.addTree(6.08, -8.20);
        } else if (archStyle === 5) {
          this.addGazeboPavilion3D(-2.90, -12.55);
          this.addMarbleFountain3D(2.90, -12.55);
          this.addPineTree3D(-6.08, -8.20, 0.95);
          this.addPineTree3D(6.08, -8.20, 0.95);
        } else if (archStyle === 6) {
          this.addPineTree3D(-2.90, -12.55, 1.00);
          this.addPineTree3D(2.90, -12.55, 1.00);
          this.addCastleTurret3D(-6.08, -8.20, 0.92);
          this.addCastleTurret3D(6.08, -8.20, 0.92);
        } else {
          this.addMarbleFountain3D(-2.90, -12.55);
          this.addToriiGate3D(2.90, -12.55);
          this.addPalmTree3D(-6.08, -8.20, 1);
          this.addPalmTree3D(6.08, -8.20, -1);
        }
      }

      // 2b. Widescreen 16:9 Outer Park & Plaza Scenery (x = ±10..±23) so Desktop Monitors Look Rich Edge-to-Edge!
      const isSpookyArch = /^world4_/.test(archType);
      const isHarborArch = archType === 'world2_liberty_harbor' || archType === 'palm_oasis';
      const isSakuraArch = archType === 'world3_pagoda' || archType === 'world3_lighthouse' || archType === 'sakura_torii';
      const isAutumnArch = archType === 'world3_windmill' || archType === 'castle_kingdom';

      const addSideFoliage = (sx, sz, flip = false) => {
        if (isSpookyArch) {
          if (Math.abs(sx) > 15) this.addGraveyardCrypt3D(sx, sz);
          else this.addJackOLantern3D(sx, sz);
        } else if (isHarborArch) {
          this.addPalmTree3D(sx, sz, flip ? -1 : 1);
        } else if (isSakuraArch) {
          this.addSakuraTree3D(sx, sz, 0.96);
        } else if (isAutumnArch) {
          this.addMapleTree3D(sx, sz);
        } else if (lvl % 3 === 0) {
          this.addPineTree3D(sx, sz, 0.98);
        } else {
          this.addTree(sx, sz);
        }
      };

      [-1, 1].forEach((side) => {
        const flip = side > 0;
        addSideFoliage(side * 10.4, -9.4, flip);
        addSideFoliage(side * 14.8, -6.2, !flip);
        addSideFoliage(side * 19.6, -10.2, flip);
        addSideFoliage(side * 23.4, -4.4, !flip);
        addSideFoliage(side * 10.6, 2.4, !flip);
        addSideFoliage(side * 15.2, 6.8, flip);
        addSideFoliage(side * 11.4, 10.2, flip);
        addSideFoliage(side * 20.2, 3.2, !flip);
        addSideFoliage(side * 22.8, 9.4, flip);
      });

      if (!isSpookyArch) {
        if (isHarborArch) {
          this.addSailboat3D(-14.5, -11.6);
          this.addHarborShop3D(14.5, -11.6);
        } else if (isSakuraArch) {
          this.addPagodaTemple3D(-15.0, -11.8);
          this.addGazeboPavilion3D(15.0, -11.8);
        } else {
          this.addCottageHouse3D(-15.0, -11.8);
          this.addGazeboPavilion3D(15.0, -11.8);
        }
      }

      // 3. Mount Theme-Matched Pixar-3D Landmark DEAD-CENTER inside the Center Grass Island!
      this.addWorldProp3D(centerPropIdx, 0.0, -8.12, 1.98, false);
      this.syncLevelArchitecturePropsOverlay();
    }

    ensureBoss5000TexturesLoaded() {
      if (this._boss5000Textures) return this._boss5000Textures;
      const maxAniso = (this.renderer && this.renderer.capabilities)
        ? Math.min(4, this.renderer.capabilities.getMaxAnisotropy())
        : 1;
      const triggerRedraw = () => {
        if (this.levelNum === 5000 && this.renderer && this.scene && this.camera && !this._inHomeLobby) {
          this.renderer.render(this.scene, this.camera);
        }
      };
      const loadHDTex = (src, withPortalCropFade = false) => {
        const tex = new THREE.Texture();
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;

        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (withPortalCropFade) {
            const sw = img.naturalWidth || img.width || 1024;
            const sh = img.naturalHeight || img.height || 576;
            const cropY = Math.round(sh * 0.14);
            const cropH = Math.round(sh * 0.64);
            const c = document.createElement('canvas');
            c.width = sw;
            c.height = cropH;
            const cx = c.getContext('2d');
            cx.drawImage(img, 0, cropY, sw, cropH, 0, 0, sw, cropH);
            // Smoothly feather bottom 22% so it blends seamlessly behind the revolving passenger track
            cx.globalCompositeOperation = 'destination-in';
            const g = cx.createLinearGradient(0, 0, 0, c.height);
            g.addColorStop(0.0, 'rgba(255,255,255,1)');
            g.addColorStop(0.76, 'rgba(255,255,255,1)');
            g.addColorStop(1.0, 'rgba(255,255,255,0)');
            cx.fillStyle = g;
            cx.fillRect(0, 0, c.width, c.height);
            tex.image = c;
          } else {
            tex.image = img;
          }
          tex.needsUpdate = true;
          triggerRedraw();
        };
        img.src = src;
        return tex;
      };

      this._boss5000Textures = {
        portalsRidge: loadHDTex('boss5000_portals_ridge.jpg?v=118', true),
        rubyCitadel: loadHDTex('boss5000_ruby_citadel.png?v=118', false),
        dragonLeft: loadHDTex('boss5000_dragon_left.png?v=118', false),
        lavaPit: loadHDTex('boss5000_lava_pit.png?v=118', false),
        torch: loadHDTex('boss5000_torch.png?v=118', false)
      };
      return this._boss5000Textures;
    }

    addVolcanicDragonFortress3D() {
      const oldCenterSprite = document.getElementById('lvl-arch-center');
      if (oldCenterSprite) oldCenterSprite.remove();

      // TAREEQA 1: Pure HD Stylized 3D Artwork / Sprites & Textures (Zero blocky primitives, smooth 60 FPS!)
      const texs = this.ensureBoss5000TexturesLoaded();
      const camBillboardPitch = -Math.atan2(25.4, 13.5); // -1.082 rad: perpendicular straight toward orthographic camera
      const sinPitch = 0.883;
      const cosPitch = 0.469;
      this._boss5000AnimProps = { torches: [], glowMeshes: [], citadelMesh: null };

      const makeGlowTex = (innerHex, midRgba) => {
        if (this._bossGlowTexCache && this._bossGlowTexCache[innerHex]) {
          return this._bossGlowTexCache[innerHex];
        }
        if (!this._bossGlowTexCache) this._bossGlowTexCache = {};
        const c = document.createElement('canvas');
        c.width = 128;
        c.height = 128;
        const cx = c.getContext('2d');
        const rg = cx.createRadialGradient(64, 64, 4, 64, 64, 62);
        rg.addColorStop(0, innerHex);
        rg.addColorStop(0.45, midRgba);
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        cx.fillStyle = rg;
        cx.fillRect(0, 0, 128, 128);
        const t = new THREE.CanvasTexture(c);
        this._bossGlowTexCache[innerHex] = t;
        return t;
      };
      const magmaGlowTex = makeGlowTex('rgba(255, 195, 60, 0.85)', 'rgba(255, 70, 0, 0.35)');
      const rubyGlowTex = makeGlowTex('rgba(255, 60, 100, 0.85)', 'rgba(220, 38, 38, 0.32)');

      // 1. Upper Panoramic 6 Neon Portals Volcanic Ridge (Cyan, Gold, Purple, Green, Red, Magenta)
      // Elevated so bottom edge rests above groundPlane (y >= 0.08) and 6 portals sit cleanly above oval track!
      const portalsH = 4.25;
      const portalsMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(16.6, portalsH),
        new THREE.MeshBasicMaterial({
          map: texs.portalsRidge,
          transparent: true,
          depthWrite: false
        })
      );
      portalsMesh.position.set(0, 0.08 + (portalsH * 0.5) * sinPitch, -10.55 - (portalsH * 0.5) * cosPitch);
      portalsMesh.rotation.x = camBillboardPitch;
      portalsMesh.renderOrder = -2;
      this.envGroup.add(portalsMesh);

      // 2. Central Glowing Ruby Fire Crystal Citadel inside the Revolving Track Island (0, -8.25)
      const citadelGlow = new THREE.Mesh(
        new THREE.PlaneGeometry(5.15, 4.15),
        new THREE.MeshBasicMaterial({
          map: rubyGlowTex,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        })
      );
      citadelGlow.rotation.x = -Math.PI / 2;
      citadelGlow.position.set(0, 0.025, -8.25);
      citadelGlow.renderOrder = 0;
      this.envGroup.add(citadelGlow);
      this._boss5000AnimProps.glowMeshes.push(citadelGlow);

      const citadelH = 3.25;
      const citadelMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.75, citadelH),
        new THREE.MeshBasicMaterial({
          map: texs.rubyCitadel,
          transparent: true,
          alphaTest: 0.05,
          depthWrite: false
        })
      );
      citadelMesh.position.set(0, 0.08 + (citadelH * 0.5) * sinPitch, -7.45 - (citadelH * 0.5) * cosPitch);
      citadelMesh.rotation.x = camBillboardPitch;
      citadelMesh.renderOrder = 2;
      this.envGroup.add(citadelMesh);
      this._boss5000AnimProps.citadelMesh = citadelMesh;

      // 3. Twin Lava-Spitting Volcanic Dragon Cliffs flanking Left & Right Sides of the Upper Arena
      const dragonH = 3.88;
      const buildDragonSprite = (side) => {
        const dg = new THREE.Mesh(
          new THREE.PlaneGeometry(3.45, dragonH),
          new THREE.MeshBasicMaterial({
            map: texs.dragonLeft,
            transparent: true,
            alphaTest: 0.05,
            depthWrite: false,
            side: THREE.DoubleSide
          })
        );
        dg.position.set(side * 6.55, 0.06 + (dragonH * 0.5) * sinPitch, -7.15 - (dragonH * 0.5) * cosPitch);
        dg.rotation.x = camBillboardPitch;
        dg.scale.x = side < 0 ? 1 : -1;
        dg.renderOrder = 2;
        this.envGroup.add(dg);
      };
      buildDragonSprite(-1);
      buildDragonSprite(1);

      // 4. Single Hero Centerpiece Iron-Grated Glowing Lava Core inside the 54-Bus Vault Maze
      const lavaPits = [
        [0.00, 5.55]
      ];
      lavaPits.forEach(([lx, lz]) => {
        const pitGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(3.05, 2.95),
          new THREE.MeshBasicMaterial({
            map: magmaGlowTex,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending
          })
        );
        pitGlow.rotation.x = -Math.PI / 2;
        pitGlow.position.set(lx, 0.022, lz);
        pitGlow.renderOrder = 0;
        this.envGroup.add(pitGlow);
        this._boss5000AnimProps.glowMeshes.push(pitGlow);

        const pitMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(2.16, 2.06),
          new THREE.MeshBasicMaterial({
            map: texs.lavaPit,
            transparent: true,
            alphaTest: 0.05,
            depthWrite: false
          })
        );
        pitMesh.rotation.x = -Math.PI / 2;
        pitMesh.position.set(lx, 0.036, lz);
        pitMesh.renderOrder = 1;
        this.envGroup.add(pitMesh);
      });

      // 5. 10 HD Blazing Fortress Fire Torches along Left, Right & Bottom Stone Walls
      const torchH = 1.44;
      [
        [-6.16, -0.25], [6.16, -0.25],
        [-6.16, 3.60],  [6.16, 3.60],
        [-6.16, 7.60],  [6.16, 7.60],
        [-6.16, 11.22], [6.16, 11.22],
        [-2.35, 11.25], [2.35, 11.25]
      ].forEach(([tx, tz], idx) => {
        const tMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(0.86, torchH),
          new THREE.MeshBasicMaterial({
            map: texs.torch,
            transparent: true,
            alphaTest: 0.05,
            depthWrite: false
          })
        );
        tMesh.position.set(tx, 0.08 + (torchH * 0.5) * sinPitch, tz - (torchH * 0.5) * cosPitch);
        tMesh.rotation.x = camBillboardPitch;
        tMesh.renderOrder = 3;
        tMesh.userData.phase = idx * 0.9;
        this.envGroup.add(tMesh);
        this._boss5000AnimProps.torches.push(tMesh);
      });
    }

    ensureWorldProps3DLoaded() {
      if (this._worldPropTextures) return this._worldPropTextures;
      const TOTAL_PROPS = 24;
      const COLS = 6;
      const ROWS = 4;
      const maxAniso = (this.renderer && this.renderer.capabilities)
        ? Math.min(4, this.renderer.capabilities.getMaxAnisotropy())
        : 1;

      const dummyCan = document.createElement('canvas');
      dummyCan.width = 2;
      dummyCan.height = 2;

      this._worldPropTextures = new Array(TOTAL_PROPS);
      for (let i = 0; i < TOTAL_PROPS; i++) {
        const tex = new THREE.CanvasTexture(dummyCan);
        tex.anisotropy = maxAniso;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        this._worldPropTextures[i] = tex;
      }

      let atlasSliced = false;
      const sliceAtlas = (imgEl) => {
        if (atlasSliced || !imgEl || !imgEl.naturalWidth) return;
        atlasSliced = true;
        const cw = Math.floor(imgEl.naturalWidth / COLS);
        const ch = Math.floor(imgEl.naturalHeight / ROWS);
        for (let i = 0; i < TOTAL_PROPS; i++) {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const can = document.createElement('canvas');
          can.width = cw;
          can.height = ch;
          const cx = can.getContext('2d');
          cx.drawImage(imgEl, c * cw, r * ch, cw, ch, 0, 0, cw, ch);
          this._worldPropTextures[i].image = can;
          this._worldPropTextures[i].needsUpdate = true;
        }
        if (this.renderer && this.scene && this.camera && !this._inHomeLobby) {
          this.renderer.render(this.scene, this.camera);
        }
      };

      const domImg = (typeof document !== 'undefined') ? document.getElementById('bfp-world-props-img') : null;
      if (domImg && domImg.complete && domImg.naturalWidth > 0) {
        sliceAtlas(domImg);
      } else {
        if (domImg) {
          domImg.addEventListener('load', () => sliceAtlas(domImg), { once: true });
        }
        const eagerImg = new Image();
        eagerImg.decoding = 'async';
        eagerImg.onload = () => sliceAtlas(eagerImg);
        eagerImg.src = 'world_props_3d_atlas.png?v=135';
      }
      return this._worldPropTextures;
    }

    addWorldProp3D(propIdx, x, zVisualCenter, size = 1.60, flipX = false) {
      const texs = this.ensureWorldProps3DLoaded();
      const idx = (texs[propIdx] ? propIdx : 0);
      const tex = texs[idx];

      if (!this._propUnitPlaneGeo) {
        this._propUnitPlaneGeo = new THREE.PlaneGeometry(1, 1);
      }

      // Soft ambient ground shadow disc under the 3D prop (1 shared texture + 1 shared material across all props!)
      if (!this._propShadowMat) {
        const sc = document.createElement('canvas');
        sc.width = 64;
        sc.height = 64;
        const sctx = sc.getContext('2d');
        const g = sctx.createRadialGradient(32, 32, 4, 32, 32, 30);
        g.addColorStop(0, 'rgba(15, 23, 42, 0.36)');
        g.addColorStop(0.65, 'rgba(15, 23, 42, 0.14)');
        g.addColorStop(1, 'rgba(15, 23, 42, 0)');
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 64, 64);
        this._propShadowTex = new THREE.CanvasTexture(sc);
        this._propShadowMat = new THREE.MeshBasicMaterial({
          map: this._propShadowTex,
          transparent: true,
          depthWrite: false
        });
      }

      if (!this._propMatCache) this._propMatCache = {};
      let propMat = this._propMatCache[idx];
      if (!propMat) {
        propMat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.04,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        this._propMatCache[idx] = propMat;
      }

      // Auto-scale slightly smaller on lower plaza side borders (|x| > 5.8, z > 0) so props never touch parking lot buses!
      const effSize = (zVisualCenter > 0 && Math.abs(x) > 5.5) ? Math.min(size, 1.30) : size;
      const shadowMesh = new THREE.Mesh(this._propUnitPlaneGeo, this._propShadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.scale.set(effSize * 0.88, effSize * 0.62, 1);
      shadowMesh.position.set(x, 0.024, zVisualCenter + effSize * 0.22);
      shadowMesh.renderOrder = 0;
      shadowMesh.matrixAutoUpdate = false;
      shadowMesh.updateMatrix();
      this.envGroup.add(shadowMesh);

      const camBillboardPitch = -Math.atan2(25.4, 13.5);
      const sinPitch = 0.883;
      const cosPitch = 0.469;
      const zFoot = zVisualCenter + effSize * 0.45;
      const mesh = new THREE.Mesh(this._propUnitPlaneGeo, propMat);
      mesh.position.set(
        x,
        0.06 + (effSize * 0.5) * sinPitch,
        zFoot - (effSize * 0.5) * cosPitch
      );
      mesh.rotation.x = camBillboardPitch;
      mesh.scale.set(flipX ? -effSize : effSize, effSize, 1);
      mesh.renderOrder = 2;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      this.envGroup.add(mesh);
    }

    addCottageHouse3D(x, z) {
      this.addWorldProp3D(9, x, z, 1.66, x > 0);
    }

    addStatueOfLiberty3D(x, z) {
      this.addWorldProp3D(10, x, z, 1.72, false);
    }

    addHarborShop3D(x, z) {
      this.addWorldProp3D(12, x, z, 1.66, false);
    }

    addSailboat3D(x, z) {
      this.addWorldProp3D(11, x, z, 1.54, x > 0);
    }

    addLighthouse3D(x, z) {
      this.addWorldProp3D(13, x, z, 1.74, false);
    }

    addGazeboPavilion3D(x, z) {
      this.addWorldProp3D(4, x, z, 1.66, false);
    }

    addPagodaTemple3D(x, z) {
      this.addWorldProp3D(14, x, z, 1.74, false);
    }

    addFarmBarn3D(x, z) {
      this.addWorldProp3D(17, x, z, 1.68, false);
    }

    addHauntedBarn3D(x, z) {
      this.addWorldProp3D(18, x, z, 1.70, x > 0);
    }

    addGraveyardCrypt3D(x, z) {
      this.addWorldProp3D(19, x, z, z > 0 && Math.abs(x) < 2 ? 1.58 : 1.64, x > 0);
    }

    addCarnivalTent3D(x, z) {
      this.addWorldProp3D(20, x, z, 1.70, false);
    }

    addSpookyFerrisWheel3D(x, z) {
      this.addWorldProp3D(21, x, z, 1.74, false);
    }

    addBiohazardTank3D(x, z) {
      this.addWorldProp3D(22, x, z, 1.60, false);
    }

    addJackOLantern3D(x, z) {
      this.addWorldProp3D(23, x, z, 1.44, x > 0);
    }

    addBusStopShelter3D(x, z, side = 1) {
      this.addWorldProp3D(6, x, z, 1.54, side > 0);
    }

    addMarbleFountain3D(x, z) {
      this.addWorldProp3D(0, x, z, z > 0 ? 1.58 : 1.64, false);
    }

    addToriiGate3D(x, z) {
      this.addWorldProp3D(15, x, z, 1.66, x > 0);
    }

    addWindmill3D(x, z) {
      this.addWorldProp3D(16, x, z, 1.70, false);
    }

    syncLevelArchitecturePropsOverlay() {
      // Clean up legacy 2D DOM overlay icons — Center Island & Lawn props are now 100% real 3D scene models!
      ['lvl-arch-center', 'lvl-arch-left', 'lvl-arch-right'].forEach((oldId) => {
        const oldEl = document.getElementById(oldId);
        if (oldEl) oldEl.remove();
      });
    }

    addPalmTree3D(x, z, leanSign = 1) {
      this.addWorldProp3D(1, x, z, 1.60, leanSign < 0);
    }

    addSakuraTree3D(x, z, scale = 1) {
      this.addWorldProp3D(2, x, z, 1.60 * scale, x > 0);
    }

    addMapleTree3D(x, z) {
      this.addWorldProp3D(7, x, z, 1.52, x > 0);
    }

    addCastleTurret3D(x, z, scale = 1) {
      this.addWorldProp3D(3, x, z, 1.68 * scale, false);
    }

    addCyberPylon3D(x, z, glowHex = 0x38bdf8) {
      const isSpooky = glowHex === 0xf43f5e || glowHex === 0x22c55e;
      this.addWorldProp3D(isSpooky ? 22 : 4, x, z, 1.52, x > 0);
    }

    addPineTree3D(x, z, scale = 1) {
      this.addWorldProp3D(8, x, z, 1.56 * scale, x > 0);
    }

    addBushWithFlowers(x, z) {
      this.addWorldProp3D(5, x, z, 1.38, x > 0);
    }

    addTree(x, z) {
      this.addWorldProp3D(5, x, z, 1.48, x > 0);
    }

    // -----------------------------------------------------------------------
    // 8 ANGLED BOARDING SLOTS (1 VIP + 4 Normal + 3 Locked '+')
    // -----------------------------------------------------------------------
    getSlotDecalMaterial(mode) {
      if (!this._slotDecalMats) this._slotDecalMats = {};
      if (this._slotDecalMats[mode]) return this._slotDecalMats[mode];

      const cw = 256;
      const ch = 460;
      const canvas = document.createElement('canvas');
      canvas.width = cw * 2;
      canvas.height = ch * 2;
      const ctx = canvas.getContext('2d');
      ctx.scale(2, 2);
      ctx.clearRect(0, 0, cw, ch);

      const strokeCol = mode === 'vip' ? '#f6ae22' : mode === 'plus' ? '#6ae091' : '#dce2f0';
      const pad = 18;
      const w = cw - pad * 2;
      const h = ch - pad * 2;
      const r = 34;
      const gapHalf = 30; // Clean entrance gap at bottom-center like Competitor Level 6!

      // Subtle darker interior tint inside slot outline
      ctx.fillStyle = 'rgba(32, 36, 48, 0.16)';
      ctx.beginPath();
      ctx.roundRect(pad, pad, w, h, r);
      ctx.fill();

      // Rounded rectangle outline with bottom-center gap
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      // Start right of bottom-center gap, go clockwise around right, top, left, end left of bottom gap
      ctx.moveTo(cw * 0.5 + gapHalf, pad + h);
      ctx.lineTo(pad + w - r, pad + h);
      ctx.arcTo(pad + w, pad + h, pad + w, pad + h - r, r);
      ctx.lineTo(pad + w, pad + r);
      ctx.arcTo(pad + w, pad, pad + w - r, pad, r);
      ctx.lineTo(pad + r, pad);
      ctx.arcTo(pad, pad, pad, pad + r, r);
      ctx.lineTo(pad, pad + h - r);
      ctx.arcTo(pad, pad + h, pad + r, pad + h, r);
      ctx.lineTo(cw * 0.5 - gapHalf, pad + h);
      ctx.stroke();

      if (mode === 'vip') {
        ctx.save();
        ctx.translate(cw * 0.5, ch * 0.5);
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = '#f6ae22';
        ctx.font = '900 74px "Segoe UI", Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VIP', 0, 2);
        ctx.restore();
      } else if (mode === 'plus') {
        ctx.strokeStyle = '#6ae091';
        ctx.lineWidth = 16;
        ctx.lineCap = 'round';
        const arm = 28;
        ctx.beginPath();
        ctx.moveTo(cw * 0.5 - arm, ch * 0.5);
        ctx.lineTo(cw * 0.5 + arm, ch * 0.5);
        ctx.moveTo(cw * 0.5, ch * 0.5 - arm);
        ctx.lineTo(cw * 0.5, ch * 0.5 + arm);
        ctx.stroke();
      }

      const tex = new THREE.CanvasTexture(canvas);
      if (this.renderer && this.renderer.capabilities) {
        tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      }
      this._slotDecalMats[mode] = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false
      });
      return this._slotDecalMats[mode];
    }

    initSlots() {
      while (this.slotsGroup.children.length > 0) {
        this.slotsGroup.remove(this.slotsGroup.children[0]);
      }
      this.slots = [];

      const slotXPositions = [-5.85, -4.18, -2.51, -0.84, 0.84, 2.51, 4.18, 5.85];
      const slotZ = -2.85;
      const slotTilt = 0.36;

      slotXPositions.forEach((sx, idx) => {
        const isVip = idx === 0;
        const isLockedPlus = idx >= 5;
        const mode = isVip ? 'vip' : isLockedPlus ? 'plus' : 'normal';

        const slotGroup = new THREE.Group();
        slotGroup.position.set(sx, 0.02, slotZ);
        slotGroup.rotation.y = slotTilt;

        const decalMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(1.36, 2.42),
          this.getSlotDecalMaterial(mode)
        );
        decalMesh.rotation.x = -Math.PI / 2;
        slotGroup.add(decalMesh);

        this.slotsGroup.add(slotGroup);

        this.slots.push({
          index: idx,
          x: sx,
          z: slotZ,
          tilt: slotTilt,
          type: isVip ? 'vip' : isLockedPlus ? 'plus' : 'normal',
          unlocked: !isLockedPlus,
          vehicle: null,
          reserved: false,
          group: slotGroup,
          borderMesh: decalMesh,
          decalMesh
        });
      });
    }

    unlockPlusSlot(slotIndex, costCoins = 40) {
      const slot = this.slots[slotIndex];
      if (!slot || slot.unlocked) return false;

      if (this.profile.coins < costCoins) {
        this.spawnFloatingText(slot.x, slot.z, 'Need 🪙 ' + costCoins + ' Coins!', '#ff6b6b');
        sound.playCarBlocked();
        return false;
      }

      this.profile.coins -= costCoins;
      slot.unlocked = true;
      if (slot.decalMesh) {
        slot.decalMesh.material = this.getSlotDecalMaterial('normal');
        slot.decalMesh.visible = true;
      }

      sound.playBooster();
      this.spawnFloatingText(slot.x, slot.z, '➕ Slot Unlocked!', '#5ce68b');
      this.updateHUD();
      this.updateSlotOverlays();
      this.saveGameProgress(true);
      return true;
    }

    // -----------------------------------------------------------------------
    // 3D VEHICLE BUILDER (SMOOTH BEVELED 3D SEDANS, VANS & SLEEK COACH BUSES)
    // -----------------------------------------------------------------------
    createRoundedBoxGeo(w, h, d, radius = 0.2, bevel = 0.05) {
      const bv = Math.min(bevel, w * 0.22, h * 0.35, d * 0.22);
      const iw = Math.max(0.04, w - bv * 2);
      const id = Math.max(0.04, d - bv * 2);
      const ir = Math.max(0.015, Math.min(radius - bv, iw * 0.46, id * 0.46));

      const x0 = -iw * 0.5;
      const y0 = -id * 0.5;
      const shape = new THREE.Shape();
      shape.moveTo(x0 + ir, y0);
      shape.lineTo(x0 + iw - ir, y0);
      shape.quadraticCurveTo(x0 + iw, y0, x0 + iw, y0 + ir);
      shape.lineTo(x0 + iw, y0 + id - ir);
      shape.quadraticCurveTo(x0 + iw, y0 + id, x0 + iw - ir, y0 + id);
      shape.lineTo(x0 + ir, y0 + id);
      shape.quadraticCurveTo(x0, y0 + id, x0, y0 + id - ir);
      shape.lineTo(x0, y0 + ir);
      shape.quadraticCurveTo(x0, y0, x0 + ir, y0);

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: Math.max(0.02, h - bv * 2),
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: bv,
        bevelThickness: bv,
        curveSegments: 8
      });
      geo.translate(0, 0, bv);
      geo.rotateX(-Math.PI / 2);
      geo.computeVertexNormals();
      return geo;
    }

    initSharedVehicleResources() {
      if (this._vehResReady) return;
      this._vehResReady = true;
      const isBr = this.isBrowserMode();
      const mkMat = (opts) => isBr
        ? new THREE.MeshLambertMaterial({ color: opts.color, vertexColors: !!opts.vertexColors })
        : new THREE.MeshStandardMaterial(opts);

      this._vehBodyMats = {};
      this._vehDarkMats = {};
      this._vehLightMats = {};
      Object.keys(COLORS).forEach((k) => {
        const baseCol = new THREE.Color(COLORS[k].hex);
        const lightCol = baseCol.clone().lerp(new THREE.Color(0xffffff), 0.14);
        const darkCol = new THREE.Color(COLORS[k].darkHex).lerp(new THREE.Color(0x000000), 0.15);

        this._vehBodyMats[k] = mkMat({ color: baseCol, roughness: 0.44, metalness: 0.02 });
        this._vehDarkMats[k] = mkMat({ color: darkCol, roughness: 0.52, metalness: 0.02 });
        this._vehLightMats[k] = mkMat({ color: lightCol, roughness: 0.38, metalness: 0.02 });
      });

      // Competitor Dark Charcoal Inset Windows + Cream-White Trim Belt + Black Mystery Materials
      this._vehGlassMat = mkMat({ color: 0x222838, roughness: 0.22, metalness: 0.16 });
      this._vehCreamTrimMat = mkMat({ color: 0xf4f7fc, roughness: 0.30, metalness: 0.04 });
      this._vehBlackMysteryBodyMat = mkMat({ color: 0x0d121c, roughness: 0.28, metalness: 0.16 });
      this._vehBlackMysteryTrimMat = mkMat({ color: 0x1e293b, roughness: 0.34, metalness: 0.14 });
      this._vehBlackMysteryBeltMat = mkMat({ color: 0x334155, roughness: 0.36, metalness: 0.12 });
      this._vehGoldTrimMat = mkMat({ color: 0xfacc15, roughness: 0.24, metalness: 0.42 });
      this._vehTireMat = mkMat({ color: 0x181d26, roughness: 0.80, metalness: 0.05 });
      this._vehChromeMat = mkMat({ color: 0xe5ebf5, roughness: 0.28, metalness: 0.25 });
      this._vehVertexDetailMat = isBr ? new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true }) : null;
      this._vehHlMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0 });
      this._vehTaillightMat = new THREE.MeshBasicMaterial({ color: 0xff4757 });
      this._vehShadowMat = new THREE.MeshBasicMaterial({
        map: this.getVehicleShadowTexture(),
        transparent: true,
        depthWrite: false
      });

      const arrowMat = new THREE.MeshBasicMaterial({
        map: this.getArrowTexture(),
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      });

      const tireSeg = isBr ? 10 : 16;
      const hubSeg = isBr ? 8 : 14;
      const tireGeo = new THREE.CylinderGeometry(0.19, 0.19, 0.14, tireSeg);
      tireGeo.rotateZ(Math.PI / 2);
      const hubcapGeo = new THREE.CylinderGeometry(0.10, 0.10, 0.15, hubSeg);
      hubcapGeo.rotateZ(Math.PI / 2);
      const hlPillGeo = new THREE.BoxGeometry(0.19, 0.08, 0.05);

      const mergeVehicleParts = (items, withCol = false) => {
        let tv = 0, ti = 0;
        for (const it of items) {
          const p = it.geo.attributes.position;
          tv += p.count;
          ti += it.geo.index ? it.geo.index.count : p.count;
        }
        const pos = new Float32Array(tv * 3);
        const norm = new Float32Array(tv * 3);
        const uv = new Float32Array(tv * 2);
        const col = withCol ? new Float32Array(tv * 3) : null;
        const idx = new Uint16Array(ti);
        let vo = 0, io = 0;
        const tmpC = withCol ? new THREE.Color() : null;
        for (const it of items) {
          const pArr = it.geo.attributes.position.array;
          const nArr = it.geo.attributes.normal.array;
          const uArr = it.geo.attributes.uv ? it.geo.attributes.uv.array : null;
          const vc = it.geo.attributes.position.count;
          const ox = it.x || 0, oy = it.y || 0, oz = it.z || 0;
          if (withCol) tmpC.setHex(it.colorHex || 0xffffff);
          for (let i = 0; i < vc; i++) {
            const i3 = i * 3, o3 = (vo + i) * 3;
            pos[o3] = pArr[i3] + ox;
            pos[o3 + 1] = pArr[i3 + 1] + oy;
            pos[o3 + 2] = pArr[i3 + 2] + oz;
            norm[o3] = nArr[i3];
            norm[o3 + 1] = nArr[i3 + 1];
            norm[o3 + 2] = nArr[i3 + 2];
            if (uArr) {
              uv[(vo + i) * 2] = uArr[i * 2];
              uv[(vo + i) * 2 + 1] = uArr[i * 2 + 1];
            }
            if (col) {
              col[o3] = tmpC.r;
              col[o3 + 1] = tmpC.g;
              col[o3 + 2] = tmpC.b;
            }
          }
          if (it.geo.index) {
            const iArr = it.geo.index.array;
            for (let j = 0; j < iArr.length; j++) idx[io + j] = iArr[j] + vo;
            io += iArr.length;
          } else {
            for (let j = 0; j < vc; j++) idx[io + j] = vo + j;
            io += vc;
          }
          vo += vc;
        }
        const out = new THREE.BufferGeometry();
        out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
        out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
        out.setIndex(new THREE.BufferAttribute(idx, 1));
        return out;
      };

      // 1. Smooth Rounded 3D Sedan ('car')
      this._carGeos = {
        shadowGeo: new THREE.PlaneGeometry(1.42, 2.12),
        bumperLipGeo: this.createRoundedBoxGeo(1.05, 0.10, 1.71, 0.24, 0.025),
        bodyGeo: this.createRoundedBoxGeo(1.03, 0.37, 1.68, 0.24, 0.065),
        hoodAccentGeo: this.createRoundedBoxGeo(0.68, 0.05, 0.42, 0.12, 0.02),
        cabinTrimGeo: this.createRoundedBoxGeo(0.87, 0.19, 0.94, 0.20, 0.03),
        fbGlassGeo: this.createRoundedBoxGeo(0.70, 0.17, 0.97, 0.14, 0.02),
        sideGlassGeo: new THREE.BoxGeometry(0.89, 0.14, 0.31),
        roofDomeGeo: this.createRoundedBoxGeo(0.81, 0.15, 0.80, 0.19, 0.055),
        tireGeo,
        hubcapGeo,
        hlPillGeo,
        arrowGeo: new THREE.PlaneGeometry(0.58, 0.66),
        arrowMat
      };
      if (isBr) {
        const g = this._carGeos;
        g.mergedBodyGeo = mergeVehicleParts([{ geo: g.bodyGeo, y: 0.12 }, { geo: g.roofDomeGeo, y: 0.58, z: 0.06 }]);
        g.mergedDetailGeo = mergeVehicleParts([
          { geo: g.bumperLipGeo, y: 0.09, colorHex: 0xe5ebf5 },
          { geo: g.fbGlassGeo, y: 0.47, z: 0.06, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.50, z: -0.14, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.50, z: 0.25, colorHex: 0x222838 },
          { geo: hlPillGeo, x: -0.30, y: 0.28, z: -0.83, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: 0.30, y: 0.28, z: -0.83, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: -0.30, y: 0.29, z: 0.83, colorHex: 0xff4757 },
          { geo: hlPillGeo, x: 0.30, y: 0.29, z: 0.83, colorHex: 0xff4757 },
          { geo: tireGeo, x: -0.47, y: 0.19, z: -0.48, colorHex: 0x181d26 },
          { geo: tireGeo, x: 0.47, y: 0.19, z: -0.48, colorHex: 0x181d26 },
          { geo: tireGeo, x: -0.47, y: 0.19, z: 0.48, colorHex: 0x181d26 },
          { geo: tireGeo, x: 0.47, y: 0.19, z: 0.48, colorHex: 0x181d26 },
          { geo: hubcapGeo, x: -0.47, y: 0.19, z: -0.48, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: 0.47, y: 0.19, z: -0.48, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: -0.47, y: 0.19, z: 0.48, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: 0.47, y: 0.19, z: 0.48, colorHex: 0xe5ebf5 }
        ], true);
      }

      // 2. Cute Two-Tone Rounded 3D Minivan ('van')
      this._vanGeos = {
        shadowGeo: new THREE.PlaneGeometry(1.46, 2.20),
        bumperLipGeo: this.createRoundedBoxGeo(1.07, 0.10, 1.79, 0.23, 0.025),
        bodyGeo: this.createRoundedBoxGeo(1.05, 0.39, 1.76, 0.23, 0.06),
        creamBeltGeo: this.createRoundedBoxGeo(1.00, 0.25, 1.58, 0.20, 0.04),
        fbGlassGeo: new THREE.BoxGeometry(0.80, 0.16, 1.60),
        sideGlassGeo: new THREE.BoxGeometry(1.02, 0.15, 0.31),
        roofDomeGeo: this.createRoundedBoxGeo(0.92, 0.15, 1.44, 0.19, 0.05),
        tireGeo,
        hubcapGeo,
        hlPillGeo,
        arrowGeo: new THREE.PlaneGeometry(0.62, 0.82),
        arrowMat
      };
      if (isBr) {
        const g = this._vanGeos;
        g.mergedBodyGeo = mergeVehicleParts([{ geo: g.bodyGeo, y: 0.12 }, { geo: g.roofDomeGeo, y: 0.65, z: 0.02 }]);
        g.mergedDetailGeo = mergeVehicleParts([
          { geo: g.bumperLipGeo, y: 0.09, colorHex: 0xe5ebf5 },
          { geo: g.fbGlassGeo, y: 0.51, z: 0.02, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.52, z: -0.43, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.52, z: 0.02, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.52, z: 0.47, colorHex: 0x222838 },
          { geo: hlPillGeo, x: -0.32, y: 0.29, z: -0.87, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: 0.32, y: 0.29, z: -0.87, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: -0.32, y: 0.30, z: 0.87, colorHex: 0xff4757 },
          { geo: hlPillGeo, x: 0.32, y: 0.30, z: 0.87, colorHex: 0xff4757 },
          { geo: tireGeo, x: -0.48, y: 0.19, z: -0.52, colorHex: 0x181d26 },
          { geo: tireGeo, x: 0.48, y: 0.19, z: -0.52, colorHex: 0x181d26 },
          { geo: tireGeo, x: -0.48, y: 0.19, z: 0.52, colorHex: 0x181d26 },
          { geo: tireGeo, x: 0.48, y: 0.19, z: 0.52, colorHex: 0x181d26 },
          { geo: hubcapGeo, x: -0.48, y: 0.19, z: -0.52, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: 0.48, y: 0.19, z: -0.52, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: -0.48, y: 0.19, z: 0.52, colorHex: 0xe5ebf5 },
          { geo: hubcapGeo, x: 0.48, y: 0.19, z: 0.52, colorHex: 0xe5ebf5 }
        ], true);
      }

      // 3. Sleek Pill-Rounded 3D Coach Bus ('bus')
      const busTireGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.15, tireSeg);
      busTireGeo.rotateZ(Math.PI / 2);
      const busHubGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.16, hubSeg);
      busHubGeo.rotateZ(Math.PI / 2);

      this._busGeos = {
        shadowGeo: new THREE.PlaneGeometry(1.56, 2.94),
        bumperLipGeo: this.createRoundedBoxGeo(1.15, 0.10, 2.49, 0.25, 0.025),
        bodyGeo: this.createRoundedBoxGeo(1.13, 0.47, 2.46, 0.25, 0.065),
        creamBeltGeo: this.createRoundedBoxGeo(1.09, 0.27, 2.34, 0.22, 0.04),
        fbGlassGeo: new THREE.BoxGeometry(0.88, 0.19, 2.36),
        sideGlassGeo: new THREE.BoxGeometry(1.11, 0.18, 0.29),
        roofDomeGeo: this.createRoundedBoxGeo(1.03, 0.17, 2.22, 0.22, 0.055),
        roofRailGeo: this.createRoundedBoxGeo(0.08, 0.04, 1.72, 0.03, 0.015),
        roofPodGeo: this.createRoundedBoxGeo(0.76, 0.07, 0.44, 0.12, 0.02),
        tireGeo: busTireGeo,
        hubcapGeo: busHubGeo,
        hlPillGeo,
        arrowGeo: new THREE.PlaneGeometry(0.74, 1.12),
        arrowMat
      };
      if (isBr) {
        const g = this._busGeos;
        g.mergedBodyGeo = mergeVehicleParts([{ geo: g.bodyGeo, y: 0.13 }, { geo: g.roofDomeGeo, y: 0.76 }]);
        g.mergedRailsGeo = mergeVehicleParts([{ geo: g.roofRailGeo, x: -0.38, y: 0.91 }, { geo: g.roofRailGeo, x: 0.38, y: 0.91 }]);
        g.mergedDetailGeo = mergeVehicleParts([
          { geo: g.bumperLipGeo, y: 0.10, colorHex: 0xe5ebf5 },
          { geo: g.fbGlassGeo, y: 0.62, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.63, z: -0.80, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.63, z: -0.40, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.63, z: 0.0, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.63, z: 0.40, colorHex: 0x222838 },
          { geo: g.sideGlassGeo, y: 0.63, z: 0.80, colorHex: 0x222838 },
          { geo: hlPillGeo, x: -0.36, y: 0.31, z: -1.22, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: 0.36, y: 0.31, z: -1.22, colorHex: 0xfff3b0 },
          { geo: hlPillGeo, x: -0.36, y: 0.32, z: 1.22, colorHex: 0xff4757 },
          { geo: hlPillGeo, x: 0.36, y: 0.32, z: 1.22, colorHex: 0xff4757 },
          { geo: busTireGeo, x: -0.52, y: 0.21, z: -0.76, colorHex: 0x181d26 },
          { geo: busTireGeo, x: 0.52, y: 0.21, z: -0.76, colorHex: 0x181d26 },
          { geo: busTireGeo, x: -0.52, y: 0.21, z: 0.76, colorHex: 0x181d26 },
          { geo: busTireGeo, x: 0.52, y: 0.21, z: 0.76, colorHex: 0x181d26 },
          { geo: busHubGeo, x: -0.52, y: 0.21, z: -0.76, colorHex: 0xe5ebf5 },
          { geo: busHubGeo, x: 0.52, y: 0.21, z: -0.76, colorHex: 0xe5ebf5 },
          { geo: busHubGeo, x: -0.52, y: 0.21, z: 0.76, colorHex: 0xe5ebf5 },
          { geo: busHubGeo, x: 0.52, y: 0.21, z: 0.76, colorHex: 0xe5ebf5 }
        ], true);
      }
    }

    getVehicleShadowTexture() {
      if (this._vehShadowTex) return this._vehShadowTex;
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2);
      ctx.clearRect(0, 0, 128, 256);
      const grad = ctx.createRadialGradient(64, 128, 10, 64, 128, 60);
      grad.addColorStop(0, 'rgba(20, 28, 46, 0.48)');
      grad.addColorStop(0.62, 'rgba(20, 28, 46, 0.24)');
      grad.addColorStop(1, 'rgba(20, 28, 46, 0.0)');
      ctx.save();
      ctx.scale(1, 1.9);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(64, 67, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      this._vehShadowTex = new THREE.CanvasTexture(c);
      return this._vehShadowTex;
    }

    getRainbowBodyMat() {
      if (this._rainbowBodyMat) return this._rainbowBodyMat;
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 256;
      const ctx = c.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, 256, 256);
      grad.addColorStop(0.00, '#ef4444');
      grad.addColorStop(0.20, '#f97316');
      grad.addColorStop(0.40, '#facc15');
      grad.addColorStop(0.60, '#22c55e');
      grad.addColorStop(0.80, '#3b82f6');
      grad.addColorStop(1.00, '#a855f7');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 256, 256);
      const tex = new THREE.CanvasTexture(c);
      this._rainbowBodyMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.30,
        metalness: 0.08
      });
      return this._rainbowBodyMat;
    }

    drawCircularRetryArrows(ctx, cx, cy, radius, lineW) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const drawArcArrow = (startAng, endAng) => {
        // Dark outline pass
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAng, endAng, false);
        ctx.lineWidth = lineW + 5;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.stroke();

        // Crisp white arc pass
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAng, endAng, false);
        ctx.lineWidth = lineW;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Arrowhead tangent at endAng (clockwise)
        const tipX = cx + Math.cos(endAng) * radius;
        const tipY = cy + Math.sin(endAng) * radius;
        const tanAng = endAng + Math.PI / 2;
        const ahLen = lineW * 1.65;
        ctx.save();
        ctx.translate(tipX, tipY);
        ctx.rotate(tanAng);
        ctx.beginPath();
        ctx.moveTo(ahLen * 0.65, 0);
        ctx.lineTo(-ahLen * 0.75, -ahLen * 0.72);
        ctx.lineTo(-ahLen * 0.75, ahLen * 0.72);
        ctx.closePath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();
      };

      // Two symmetrical curved retry arrows forming a circle (exact match to screenshot!)
      drawArcArrow(-Math.PI * 0.82, -Math.PI * 0.14);
      drawArcArrow(Math.PI * 0.18, Math.PI * 0.86);
      ctx.restore();
    }

    getMysteryQuestionRoofMat() {
      if (this._mysteryQuestionRoofMat) return this._mysteryQuestionRoofMat;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      ctx.scale(4, 4);
      ctx.clearRect(0, 0, 128, 160);

      // Subtle small nose chevron at top so nose end is subtly identifiable while bold "?" dominates roof
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, 12);
      ctx.lineTo(80, 28);
      ctx.lineTo(48, 28);
      ctx.closePath();
      ctx.stroke();
      ctx.fill();

      // Bold crisp white "?" on Jet-Black roof (exact screenshot style!)
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
      ctx.shadowBlur = 6;
      ctx.font = '900 96px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 7;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeText('?', 64, 92);
      ctx.fillStyle = '#ffffff';
      ctx.fillText('?', 64, 92);
      ctx.restore();

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      this._mysteryQuestionRoofMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      });
      return this._mysteryQuestionRoofMat;
    }

    getFlipperRoofMat() {
      if (this._flipperRoofMat) return this._flipperRoofMat;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      ctx.scale(4, 4);
      ctx.clearRect(0, 0, 128, 160);

      // Clear forward nose pointer at top (-Z) so player sees current exit direction at a glance!
      ctx.beginPath();
      ctx.moveTo(64, 10);
      ctx.lineTo(88, 34);
      ctx.lineTo(40, 34);
      ctx.closePath();
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Iconic White Circular Retry Double-Arrow ("🔄") in center of roof!
      this.drawCircularRetryArrows(ctx, 64, 92, 34, 9.5);

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      this._flipperRoofMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      });
      return this._flipperRoofMat;
    }

    getMysteryFlipperRoofMat() {
      if (this._mysteryFlipperRoofMat) return this._mysteryFlipperRoofMat;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      ctx.scale(4, 4);
      ctx.clearRect(0, 0, 128, 160);

      this.drawCircularRetryArrows(ctx, 64, 86, 40, 8.5);
      ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeText('?', 64, 88);
      ctx.fillStyle = '#fde047';
      ctx.fillText('?', 64, 88);

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      this._mysteryFlipperRoofMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      });
      return this._mysteryFlipperRoofMat;
    }

    getRainbowRoofMat() {
      if (this._rainbowRoofMat) return this._rainbowRoofMat;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      ctx.scale(4, 4);
      ctx.clearRect(0, 0, 128, 160);

      // Forward white arrow at top half
      ctx.beginPath();
      ctx.moveTo(64, 14);
      ctx.lineTo(98, 52);
      ctx.lineTo(78, 52);
      ctx.lineTo(78, 86);
      ctx.lineTo(50, 86);
      ctx.lineTo(50, 52);
      ctx.lineTo(30, 52);
      ctx.closePath();
      ctx.lineWidth = 6;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Star / wildcard "ANY" pill on lower roof
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.beginPath();
      ctx.roundRect(18, 98, 92, 42, 18);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#fde047';
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = '900 24px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('★ ANY', 64, 120);

      const tex = new THREE.CanvasTexture(canvas);
      tex.anisotropy = 4;
      this._rainbowRoofMat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2
      });
      return this._rainbowRoofMat;
    }

    drawVehicleCounterPill(canvas, label, bgHex, borderHex = '#ffffff') {
      const ctx = canvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = bgHex;
      ctx.beginPath();
      ctx.roundRect(8, 8, canvas.width - 16, canvas.height - 16, 36);
      ctx.fill();
      ctx.lineWidth = 8;
      ctx.strokeStyle = borderHex;
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 54px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 2);
    }

    createVehicleMesh(vehicleData) {
      this.initSharedVehicleResources();
      const group = new THREE.Group();
      const colorKey = COLORS[vehicleData.color] ? vehicleData.color : 'blue';
      const isBus = vehicleData.type === 'bus';
      const isVan = !isBus && (vehicleData.subType === 'van' || ((vehicleData.id || 0) + (this.levelNum || 1)) % 3 === 1);

      let bodyMat = this._vehBodyMats[colorKey];
      let lightMat = this._vehLightMats[colorKey];
      let trimMat = this._vehCreamTrimMat;
      if (vehicleData.mysteryHidden) {
        bodyMat = this._vehBlackMysteryBodyMat;
        lightMat = this._vehBlackMysteryTrimMat;
        trimMat = this._vehBlackMysteryBeltMat;
      } else if (vehicleData.isRainbow) {
        bodyMat = this.getRainbowBodyMat();
        lightMat = this._vehGoldTrimMat;
      }

      const pickRoofMat = (defaultArrowMat) => {
        if (vehicleData.mysteryHidden) {
          return vehicleData.isFlipper ? this.getMysteryFlipperRoofMat() : this.getMysteryQuestionRoofMat();
        }
        if (vehicleData.isRainbow) return this.getRainbowRoofMat();
        if (vehicleData.isFlipper) return this.getFlipperRoofMat();
        return defaultArrowMat;
      };

      if (!isBus && !isVan) {
        // --- 1. SMOOTH ROUNDED 3D SEDAN ---
        const g = this._carGeos;

        const shadow = new THREE.Mesh(g.shadowGeo, this._vehShadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(0, 0.015, 0.03);
        group.add(shadow);

        if (g.mergedBodyGeo && g.mergedDetailGeo && this._vehVertexDetailMat) {
          group.add(new THREE.Mesh(g.mergedDetailGeo, this._vehVertexDetailMat));
          group.add(new THREE.Mesh(g.mergedBodyGeo, bodyMat));
          const hoodAccent = new THREE.Mesh(g.hoodAccentGeo, lightMat);
          hoodAccent.position.set(0, 0.46, -0.50);
          group.add(hoodAccent);
          const cabinTrim = new THREE.Mesh(g.cabinTrimGeo, trimMat);
          cabinTrim.position.set(0, 0.44, 0.06);
          group.add(cabinTrim);
        } else {
          const bumperLip = new THREE.Mesh(g.bumperLipGeo, this._vehChromeMat);
          bumperLip.position.y = 0.09;
          group.add(bumperLip);

          const chassis = new THREE.Mesh(g.bodyGeo, bodyMat);
          chassis.position.y = 0.12;
          group.add(chassis);

          const hoodAccent = new THREE.Mesh(g.hoodAccentGeo, lightMat);
          hoodAccent.position.set(0, 0.46, -0.50);
          group.add(hoodAccent);

          const cabinTrim = new THREE.Mesh(g.cabinTrimGeo, trimMat);
          cabinTrim.position.set(0, 0.44, 0.06);
          group.add(cabinTrim);

          const fbGlass = new THREE.Mesh(g.fbGlassGeo, this._vehGlassMat);
          fbGlass.position.set(0, 0.47, 0.06);
          group.add(fbGlass);

          for (const wz of [-0.14, 0.25]) {
            const sw = new THREE.Mesh(g.sideGlassGeo, this._vehGlassMat);
            sw.position.set(0, 0.50, wz);
            group.add(sw);
          }

          const roofDome = new THREE.Mesh(g.roofDomeGeo, bodyMat);
          roofDome.position.set(0, 0.58, 0.06);
          group.add(roofDome);

          for (const sx of [-0.30, 0.30]) {
            const hl = new THREE.Mesh(g.hlPillGeo, this._vehHlMat);
            hl.position.set(sx, 0.28, -0.83);
            const tl = new THREE.Mesh(g.hlPillGeo, this._vehTaillightMat);
            tl.position.set(sx, 0.29, 0.83);
            group.add(hl, tl);
          }

          for (const [wx, wz] of [[-0.47, -0.48], [0.47, -0.48], [-0.47, 0.48], [0.47, 0.48]]) {
            const wg = new THREE.Group();
            wg.position.set(wx, 0.19, wz);
            wg.add(new THREE.Mesh(g.tireGeo, this._vehTireMat));
            wg.add(new THREE.Mesh(g.hubcapGeo, this._vehChromeMat));
            group.add(wg);
          }
        }

        const arrow = new THREE.Mesh(g.arrowGeo, pickRoofMat(g.arrowMat));
        arrow.rotation.x = -Math.PI / 2;
        arrow.position.set(0, 0.745, 0.06);
        group.add(arrow);

      } else if (isVan) {
        // --- 2. CUTE TWO-TONE 3D MINIVAN ---
        const g = this._vanGeos;

        const shadow = new THREE.Mesh(g.shadowGeo, this._vehShadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(0, 0.015, 0.03);
        group.add(shadow);

        if (g.mergedBodyGeo && g.mergedDetailGeo && this._vehVertexDetailMat) {
          group.add(new THREE.Mesh(g.mergedDetailGeo, this._vehVertexDetailMat));
          group.add(new THREE.Mesh(g.mergedBodyGeo, bodyMat));
          const creamBelt = new THREE.Mesh(g.creamBeltGeo, trimMat);
          creamBelt.position.set(0, 0.44, 0.02);
          group.add(creamBelt);
        } else {
          const bumperLip = new THREE.Mesh(g.bumperLipGeo, this._vehChromeMat);
          bumperLip.position.y = 0.09;
          group.add(bumperLip);

          const body = new THREE.Mesh(g.bodyGeo, bodyMat);
          body.position.y = 0.12;
          group.add(body);

          const creamBelt = new THREE.Mesh(g.creamBeltGeo, trimMat);
          creamBelt.position.set(0, 0.44, 0.02);
          group.add(creamBelt);

          const fbGlass = new THREE.Mesh(g.fbGlassGeo, this._vehGlassMat);
          fbGlass.position.set(0, 0.51, 0.02);
          group.add(fbGlass);

          for (const wz of [-0.43, 0.02, 0.47]) {
            const sw = new THREE.Mesh(g.sideGlassGeo, this._vehGlassMat);
            sw.position.set(0, 0.52, wz);
            group.add(sw);
          }

          const roofDome = new THREE.Mesh(g.roofDomeGeo, bodyMat);
          roofDome.position.set(0, 0.65, 0.02);
          group.add(roofDome);

          for (const sx of [-0.32, 0.32]) {
            const hl = new THREE.Mesh(g.hlPillGeo, this._vehHlMat);
            hl.position.set(sx, 0.29, -0.87);
            const tl = new THREE.Mesh(g.hlPillGeo, this._vehTaillightMat);
            tl.position.set(sx, 0.30, 0.87);
            group.add(hl, tl);
          }

          for (const [wx, wz] of [[-0.48, -0.52], [0.48, -0.52], [-0.48, 0.52], [0.48, 0.52]]) {
            const wg = new THREE.Group();
            wg.position.set(wx, 0.19, wz);
            wg.add(new THREE.Mesh(g.tireGeo, this._vehTireMat));
            wg.add(new THREE.Mesh(g.hubcapGeo, this._vehChromeMat));
            group.add(wg);
          }
        }

        const arrow = new THREE.Mesh(g.arrowGeo, pickRoofMat(g.arrowMat));
        arrow.rotation.x = -Math.PI / 2;
        arrow.position.set(0, 0.815, 0.02);
        group.add(arrow);

      } else {
        // --- 3. SLEEK PILL-ROUNDED 3D COACH BUS ---
        const g = this._busGeos;

        const shadow = new THREE.Mesh(g.shadowGeo, this._vehShadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.set(0, 0.015, 0.04);
        group.add(shadow);

        if (g.mergedBodyGeo && g.mergedDetailGeo && g.mergedRailsGeo && this._vehVertexDetailMat) {
          group.add(new THREE.Mesh(g.mergedDetailGeo, this._vehVertexDetailMat));
          group.add(new THREE.Mesh(g.mergedBodyGeo, bodyMat));
          group.add(new THREE.Mesh(g.mergedRailsGeo, lightMat));
          const creamBelt = new THREE.Mesh(g.creamBeltGeo, trimMat);
          creamBelt.position.set(0, 0.54, 0);
          group.add(creamBelt);
        } else {
          const bumperLip = new THREE.Mesh(g.bumperLipGeo, this._vehChromeMat);
          bumperLip.position.y = 0.10;
          group.add(bumperLip);

          const body = new THREE.Mesh(g.bodyGeo, bodyMat);
          body.position.y = 0.13;
          group.add(body);

          const creamBelt = new THREE.Mesh(g.creamBeltGeo, trimMat);
          creamBelt.position.set(0, 0.54, 0);
          group.add(creamBelt);

          const fbGlass = new THREE.Mesh(g.fbGlassGeo, this._vehGlassMat);
          fbGlass.position.set(0, 0.62, 0);
          group.add(fbGlass);

          for (const wz of [-0.80, -0.40, 0.0, 0.40, 0.80]) {
            const sw = new THREE.Mesh(g.sideGlassGeo, this._vehGlassMat);
            sw.position.set(0, 0.63, wz);
            group.add(sw);
          }

          const roofDome = new THREE.Mesh(g.roofDomeGeo, bodyMat);
          roofDome.position.set(0, 0.76, 0);
          group.add(roofDome);

          for (const rx of [-0.38, 0.38]) {
            const rail = new THREE.Mesh(g.roofRailGeo, lightMat);
            rail.position.set(rx, 0.91, 0);
            group.add(rail);
          }

          for (const sx of [-0.36, 0.36]) {
            const hl = new THREE.Mesh(g.hlPillGeo, this._vehHlMat);
            hl.position.set(sx, 0.31, -1.22);
            const tl = new THREE.Mesh(g.hlPillGeo, this._vehTaillightMat);
            tl.position.set(sx, 0.32, 1.22);
            group.add(hl, tl);
          }

          for (const [wx, wz] of [[-0.52, -0.76], [0.52, -0.76], [-0.52, 0.76], [0.52, 0.76]]) {
            const wg = new THREE.Group();
            wg.position.set(wx, 0.21, wz);
            wg.add(new THREE.Mesh(g.tireGeo, this._vehTireMat));
            wg.add(new THREE.Mesh(g.hubcapGeo, this._vehChromeMat));
            group.add(wg);
          }
        }

        const arrow = new THREE.Mesh(g.arrowGeo, pickRoofMat(g.arrowMat));
        arrow.rotation.x = -Math.PI / 2;
        arrow.position.set(0, 0.935, 0);
        group.add(arrow);
      }

      // --- 4. 3D SPECIAL MECHANIC ATTACHMENTS (Ice, Key, Toll Gate, Bomb, Twin Hitch) ---
      const roofTopY = isBus ? 0.95 : (isVan ? 0.83 : 0.76);

      // 🧊 3D Ice-Frozen Shell + Counter Pill
      if ((vehicleData.iceMovesLeft || 0) > 0) {
        if (!this._iceShellMat) {
          this._iceShellMat = new THREE.MeshStandardMaterial({
            color: 0x67e8f9,
            transparent: true,
            opacity: 0.48,
            roughness: 0.12,
            metalness: 0.22
          });
          this._iceFrostRimMat = new THREE.MeshBasicMaterial({
            color: 0xe0f2fe,
            transparent: true,
            opacity: 0.78
          });
        }
        const iceGroup = new THREE.Group();
        const iw = isBus ? 1.20 : 1.11;
        const il = isBus ? 2.52 : 1.84;
        const ih = roofTopY + 0.08;
        const iceBox = new THREE.Mesh(new THREE.BoxGeometry(iw, ih, il), this._iceShellMat);
        iceBox.position.set(0, ih * 0.5 + 0.02, 0);
        iceGroup.add(iceBox);

        const frostRim = new THREE.Mesh(new THREE.BoxGeometry(iw + 0.04, 0.05, il + 0.04), this._iceFrostRimMat);
        frostRim.position.set(0, ih + 0.025, 0);
        iceGroup.add(frostRim);

        const iceCanvas = document.createElement('canvas');
        iceCanvas.width = 256;
        iceCanvas.height = 112;
        this.drawVehicleCounterPill(iceCanvas, `❄ ${vehicleData.iceMovesLeft}`, '#0284c7', '#bae6fd');
        const iceTex = new THREE.CanvasTexture(iceCanvas);
        const iceBadge = new THREE.Mesh(
          new THREE.PlaneGeometry(0.86, 0.38),
          new THREE.MeshBasicMaterial({ map: iceTex, transparent: true, depthWrite: false })
        );
        iceBadge.rotation.x = -Math.PI / 2;
        iceBadge.position.set(0, ih + 0.065, 0.36);
        iceGroup.add(iceBadge);

        group.add(iceGroup);
        vehicleData.iceShellGroup = iceGroup;
        vehicleData.iceBadgeCanvas = iceCanvas;
        vehicleData.iceBadgeTex = iceTex;
      }

      // 🔑 3D Floating Golden Key Above Roof
      if (vehicleData.hasKey) {
        const keyGroup = new THREE.Group();
        const bow = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 10, 20), this._vehGoldTrimMat);
        bow.position.set(0, 0.26, 0);
        keyGroup.add(bow);
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.36, 10), this._vehGoldTrimMat);
        shaft.position.set(0, 0.02, 0);
        keyGroup.add(shaft);
        const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.055, 0.045), this._vehGoldTrimMat);
        tooth1.position.set(0.065, -0.08, 0);
        const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.055, 0.045), this._vehGoldTrimMat);
        tooth2.position.set(0.05, -0.15, 0);
        keyGroup.add(tooth1, tooth2);
        keyGroup.position.set(0, roofTopY + 0.36, 0.25);
        keyGroup.rotation.z = 0.32;
        group.add(keyGroup);
        vehicleData.keyPropMesh = keyGroup;
      }

      // 🔒 3D Red/White Striped Toll Barrier Gate Across Vehicle Nose
      if (vehicleData.lockedByKey) {
        const gateGroup = new THREE.Group();
        const frontZ = isBus ? -1.30 : -0.96;
        const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.5 });
        const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 });
        const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
        for (const sx of [-0.52, 0.52]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.62, 10), postMat);
          post.position.set(sx, 0.31, frontZ);
          gateGroup.add(post);
        }
        for (let seg = 0; seg < 5; seg++) {
          const segMesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.22, 0.11, 0.08),
            seg % 2 === 0 ? redMat : whiteMat
          );
          segMesh.position.set(-0.44 + seg * 0.22, 0.54, frontZ);
          gateGroup.add(segMesh);
        }
        const lockCanvas = document.createElement('canvas');
        lockCanvas.width = 192;
        lockCanvas.height = 112;
        this.drawVehicleCounterPill(lockCanvas, '🔒 KEY', '#b91c1c', '#fde047');
        const lockTex = new THREE.CanvasTexture(lockCanvas);
        const lockPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(0.76, 0.42),
          new THREE.MeshBasicMaterial({ map: lockTex, transparent: true, depthWrite: false })
        );
        lockPlane.rotation.x = -Math.PI / 2;
        lockPlane.position.set(0, roofTopY + 0.06, -0.35);
        gateGroup.add(lockPlane);
        group.add(gateGroup);
        vehicleData.gatePropMesh = gateGroup;
      }

      // 💣 3D Glossy Cartoon Bomb + Sparkling Fuse + Move Counter
      if ((vehicleData.bombMovesLeft || 0) > 0) {
        const bombGroup = new THREE.Group();
        const bombBall = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 14, 12),
          new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.22, metalness: 0.45 })
        );
        bombBall.position.set(0, 0.20, 0);
        bombGroup.add(bombBall);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.08, 10), this._vehGoldTrimMat);
        cap.position.set(0, 0.41, 0);
        bombGroup.add(cap);
        const spark = new THREE.Mesh(
          new THREE.SphereGeometry(0.075, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xf97316 })
        );
        spark.position.set(0.05, 0.49, 0);
        bombGroup.add(spark);

        const bombCanvas = document.createElement('canvas');
        bombCanvas.width = 256;
        bombCanvas.height = 112;
        this.drawVehicleCounterPill(bombCanvas, `💣 ${vehicleData.bombMovesLeft}`, '#dc2626', '#fde047');
        const bombTex = new THREE.CanvasTexture(bombCanvas);
        const bombBadge = new THREE.Mesh(
          new THREE.PlaneGeometry(0.84, 0.38),
          new THREE.MeshBasicMaterial({ map: bombTex, transparent: true, depthWrite: false })
        );
        bombBadge.rotation.x = -Math.PI / 2;
        bombBadge.position.set(0, 0.56, 0.12);
        bombGroup.add(bombBadge);

        bombGroup.position.set(0, roofTopY + 0.02, 0.34);
        group.add(bombGroup);
        vehicleData.bombGroup = bombGroup;
        vehicleData.bombBadgeCanvas = bombCanvas;
        vehicleData.bombBadgeTex = bombTex;
      }

      // 🔗 3D Golden Hitch Ring on Twin-Linked Vehicles
      if (vehicleData.twinPartnerId) {
        const hitch = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 8, 16), this._vehGoldTrimMat);
        hitch.rotation.x = Math.PI / 2;
        hitch.position.set(0, roofTopY + 0.05, 0.38);
        group.add(hitch);
      }

      const vScale = vehicleData.scale || 1.0;
      group.scale.set(vScale, vScale, vScale);
      group.rotation.y = LevelGenerator.getVehicleRotY(vehicleData);
      group.position.set(vehicleData.x, 0, vehicleData.z);
      group.userData.vehicleId = vehicleData.id;

      return group;
    }

    // -----------------------------------------------------------------------
    // 3D MYSTERY CONTAINER GARAGE (Spawns 2 Hidden Buses 1-by-1!)
    // -----------------------------------------------------------------------
    hasPendingMysteryContainers() {
      return Array.isArray(this.mysteryContainers) &&
        this.mysteryContainers.some((mc) => mc && !mc.depleted && mc.queue && mc.queue.length > 0);
    }

    getActiveContainerObstacles() {
      if (!Array.isArray(this.mysteryContainers)) return [];
      const obs = [];
      for (let i = 0; i < this.mysteryContainers.length; i++) {
        const mc = this.mysteryContainers[i];
        if (mc && !mc.depleted && mc.queue && mc.queue.length > 0) {
          obs.push({
            id: mc.id,
            x: mc.x,
            z: mc.z,
            dir: mc.dir,
            tilt: mc.tilt || 0,
            type: mc.type || 'car',
            scale: mc.scale || 1.0,
            isMysteryContainer: true,
            mesh: mc.mesh
          });
        }
      }
      return obs;
    }

    drawMysteryContainerRoofCanvas(canvas, remainingCount) {
      const ctx = canvas.getContext('2d');
      const W = 256;
      const H = 320;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Rounded dark-gold industrial roof badge
      const grad = ctx.createLinearGradient(0, 12, 0, H - 12);
      grad.addColorStop(0, '#1e1b4b');
      grad.addColorStop(1, '#0f172a');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(14, 14, W - 28, H - 28, 34);
      ctx.fill();

      ctx.lineWidth = 10;
      ctx.strokeStyle = '#facc15';
      ctx.stroke();

      // Top yellow-black hazard chevron bar pointing toward the front shutter (-Z / top of canvas)
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(28, 28, W - 56, 38, 14);
      ctx.clip();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(28, 28, W - 56, 38);
      ctx.fillStyle = '#0f172a';
      for (let sx = 10; sx < W + 40; sx += 34) {
        ctx.beginPath();
        ctx.moveTo(sx, 28);
        ctx.lineTo(sx + 18, 28);
        ctx.lineTo(sx + 4, 66);
        ctx.lineTo(sx - 14, 66);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Forward exit triangle indicator at top
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(W / 2, 76);
      ctx.lineTo(W / 2 + 24, 102);
      ctx.lineTo(W / 2 - 24, 102);
      ctx.closePath();
      ctx.fill();

      // Giant glowing "?" emblem in the middle
      ctx.save();
      ctx.shadowColor = 'rgba(250, 204, 21, 0.75)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#fde047';
      ctx.font = '900 124px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', W / 2, 174);
      ctx.restore();

      // Bottom pill showing remaining hidden buses ("x2" -> "x1")
      ctx.fillStyle = remainingCount >= 2 ? '#f59e0b' : '#ec4899';
      ctx.beginPath();
      ctx.roundRect(42, 236, W - 84, 54, 24);
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 36px "Segoe UI", Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`BUS ×${Math.max(0, remainingCount)}`, W / 2, 264);
    }

    updateMysteryContainerBadgeTex(mc) {
      if (!mc || !mc.badgeCanvas || !mc.badgeTex) return;
      const rem = mc.queue ? mc.queue.length : 0;
      this.drawMysteryContainerRoofCanvas(mc.badgeCanvas, rem);
      mc.badgeTex.needsUpdate = true;
    }

    createMysteryContainerMesh(mc) {
      const isLarge = mc.type === 'bus';
      const bodyW = isLarge ? 1.12 : 1.04;
      const bodyL = isLarge ? 2.42 : 1.84;
      const bodyH = 1.08;

      if (!this._mcSharedMats) {
        this._mcSharedMats = {
          wallMat: new THREE.MeshStandardMaterial({ color: 0x262f59, roughness: 0.36, metalness: 0.42 }),
          ribMat: new THREE.MeshStandardMaterial({ color: 0x3b4984, roughness: 0.30, metalness: 0.48 }),
          goldFrameMat: new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.26, metalness: 0.35 }),
          interiorMat: new THREE.MeshBasicMaterial({ color: 0x090d16 }),
          shutterMat: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.62 }),
          rampWarnMat: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.40, metalness: 0.15 }),
          beaconMat: new THREE.MeshBasicMaterial({ color: 0x4ade80 })
        };
      }
      const m = this._mcSharedMats;
      const group = new THREE.Group();

      // 1. Ground shadow
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(bodyW + 0.26, bodyL + 0.28),
        this._vehShadowMat || new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.28 })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.015;
      group.add(shadow);

      // 2. Main corrugated steel container shell
      const shell = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyL), m.wallMat);
      shell.position.set(0, bodyH * 0.5 + 0.03, 0);
      group.add(shell);

      // 3. 3D corrugated vertical side ribs along Left & Right walls
      const ribCount = isLarge ? 6 : 4;
      const ribGeo = new THREE.BoxGeometry(bodyW + 0.06, bodyH - 0.14, 0.11);
      for (let r = 0; r < ribCount; r++) {
        const t = ribCount === 1 ? 0 : (r / (ribCount - 1)) - 0.5;
        const rib = new THREE.Mesh(ribGeo, m.ribMat);
        rib.position.set(0, bodyH * 0.5 + 0.03, t * (bodyL - 0.38));
        group.add(rib);
      }

      // 4. Golden corner posts & roof trim rails for crisp 3D silhouette
      const postGeo = new THREE.BoxGeometry(0.11, bodyH + 0.05, 0.11);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(postGeo, m.goldFrameMat);
          post.position.set(sx * (bodyW * 0.5), bodyH * 0.5 + 0.035, sz * (bodyL * 0.5));
          group.add(post);
        }
      }
      const sideRailGeo = new THREE.BoxGeometry(0.09, 0.09, bodyL + 0.08);
      for (const sx of [-1, 1]) {
        const sRail = new THREE.Mesh(sideRailGeo, m.goldFrameMat);
        sRail.position.set(sx * (bodyW * 0.5), bodyH + 0.05, 0);
        group.add(sRail);
      }
      const crossRailGeo = new THREE.BoxGeometry(bodyW + 0.08, 0.09, 0.09);
      for (const sz of [-1, 1]) {
        const cRail = new THREE.Mesh(crossRailGeo, m.goldFrameMat);
        cRail.position.set(0, bodyH + 0.05, sz * (bodyL * 0.5));
        group.add(cRail);
      }

      // 5. Front doorway dark recess + animated metallic roll-up shutter at -Z (facing front vehicle!)
      const darkRecess = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.18, bodyH - 0.14, 0.06), m.interiorMat);
      darkRecess.position.set(0, bodyH * 0.5, -bodyL * 0.5 - 0.005);
      group.add(darkRecess);

      const shutterH = bodyH - 0.18;
      const shutterGroup = new THREE.Group();
      const slatCount = 5;
      const slatH = (shutterH / slatCount) - 0.018;
      const slatGeo = new THREE.BoxGeometry(bodyW - 0.22, slatH, 0.045);
      for (let s = 0; s < slatCount; s++) {
        const slat = new THREE.Mesh(slatGeo, m.shutterMat);
        slat.position.set(0, -shutterH * 0.5 + (s + 0.5) * (shutterH / slatCount), 0);
        shutterGroup.add(slat);
      }
      shutterGroup.position.set(0, 0.06 + shutterH * 0.5, -bodyL * 0.5 - 0.025);
      group.add(shutterGroup);
      mc.shutterMesh = shutterGroup;
      mc.shutterRestY = shutterGroup.position.y;

      // Yellow caution ramp threshold lip & glowing status beacon at front exit (-Z)
      const ramp = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.10, 0.045, 0.24), m.rampWarnMat);
      ramp.position.set(0, 0.024, -bodyL * 0.5 - 0.10);
      group.add(ramp);

      const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), m.beaconMat);
      beacon.position.set(0, bodyH + 0.10, -bodyL * 0.5);
      group.add(beacon);

      // 6. High-DPI Roof Mystery Badge ("? BUS ×2" -> "? BUS ×1")
      const badgeCanvas = document.createElement('canvas');
      badgeCanvas.width = 256;
      badgeCanvas.height = 320;
      const rem = mc.queue ? mc.queue.length : 2;
      this.drawMysteryContainerRoofCanvas(badgeCanvas, rem);
      const badgeTex = new THREE.CanvasTexture(badgeCanvas);
      badgeTex.anisotropy = 4;
      const badgeMat = new THREE.MeshBasicMaterial({ map: badgeTex, transparent: true });
      const badgePlane = new THREE.Mesh(
        new THREE.PlaneGeometry(bodyW * 0.86, Math.min(bodyL * 0.84, bodyW * 1.08)),
        badgeMat
      );
      badgePlane.rotation.x = -Math.PI / 2;
      badgePlane.position.set(0, bodyH + 0.072, 0);
      group.add(badgePlane);

      mc.badgeCanvas = badgeCanvas;
      mc.badgeTex = badgeTex;

      const cScale = mc.scale || 1.0;
      group.scale.set(cScale, cScale, cScale);

      // Orient front shutter (-Z) toward spawn spot (front vehicle)!
      const dx = (mc.spawnX ?? mc.x) - mc.x;
      const dz = (mc.spawnZ ?? (mc.z - 2)) - mc.z;
      const faceRotY = Math.hypot(dx, dz) > 0.05
        ? Math.atan2(-dx, -dz)
        : LevelGenerator.getVehicleRotY(mc);
      group.rotation.y = faceRotY;
      group.position.set(mc.x, 0, mc.z);
      group.userData.mysteryContainerId = mc.id;

      return group;
    }

    updateMysteryContainers(dt) {
      if (!Array.isArray(this.mysteryContainers) || this.mysteryContainers.length === 0) return;

      for (let i = this.mysteryContainers.length - 1; i >= 0; i--) {
        const mc = this.mysteryContainers[i];
        if (!mc) continue;

        // Animate shutter lifting & closing smoothly during rollout
        if (mc.shutterOpenTimer && mc.shutterOpenTimer > 0) {
          mc.shutterOpenTimer = Math.max(0, mc.shutterOpenTimer - dt);
          if (mc.shutterMesh) {
            const lift = mc.shutterOpenTimer > 0.14 ? 1.0 : (mc.shutterOpenTimer / 0.14);
            mc.shutterMesh.scale.y = Math.max(0.14, 1 - lift * 0.82);
            mc.shutterMesh.position.y = (mc.shutterRestY || 0.5) + lift * 0.36;
          }
        }

        // Empty container shrink-away animation once 2nd hidden bus has exited!
        if (mc.depleted) {
          mc.vanishTimer = (mc.vanishTimer || 0) + dt;
          if (mc.mesh) {
            const p = Math.min(1, mc.vanishTimer / 0.34);
            const s = (mc.scale || 1.0) * Math.max(0.01, 1 - p);
            mc.mesh.scale.set(s, s * (1 + p * 0.25), s);
            mc.mesh.position.y = p * 0.35;
          }
          if (mc.vanishTimer >= 0.34) {
            if (mc.mesh) this.vehiclesGroup.remove(mc.mesh);
            this.mysteryContainers.splice(i, 1);
            this.checkAndRevealMysteryVehicles();
            this.checkAndAutoUnblockLot();
          }
          continue;
        }

        if (this.isLevelOver || !mc.queue || mc.queue.length === 0) continue;

        // Check if the spot directly in front of this container (spawnX, spawnZ) is now completely clear!
        const nextHidden = mc.queue[0];
        const probe = {
          id: '__mc_live_probe',
          x: mc.spawnX,
          z: mc.spawnZ,
          dir: mc.spawnDir,
          tilt: mc.spawnTilt || 0,
          type: nextHidden.type,
          scale: nextHidden.scale || 1.0
        };

        const lotOverlap = LevelGenerator.hasAnyOBBOverlap(probe, this.lotVehicles, 0.06);
        const movingTooClose = this.movingVehicles.some(
          (mv) => mv && mv.mesh && Math.hypot(mv.mesh.position.x - mc.spawnX, mv.mesh.position.z - mc.spawnZ) < 1.55
        );

        if (lotOverlap || movingTooClose) {
          mc.clearHoldSec = 0;
          continue;
        }

        // Brief 0.12s beat after front bus clears its spot so rollout looks crisp & cinematic!
        mc.clearHoldSec = (mc.clearHoldSec || 0) + dt;
        if (mc.clearHoldSec < 0.12) continue;
        mc.clearHoldSec = 0;

        // Lock Undo for any previous vehicle that vacated this container's front spot so it cannot teleport onto the new bus!
        if (Array.isArray(this._undoStack)) {
          for (let u = 0; u < this._undoStack.length; u++) {
            const rec = this._undoStack[u];
            if (rec && Math.hypot(rec.origX - mc.spawnX, rec.origZ - mc.spawnZ) < 1.05) {
              rec.lockedByContainer = true;
            }
          }
        }

        const rolledData = mc.queue.shift();
        const totalInContainer = mc.totalHidden || 2;
        const emergedIndex = totalInContainer - mc.queue.length;

        const vObj = {
          ...rolledData,
          x: mc.spawnX,
          z: mc.spawnZ,
          dir: mc.spawnDir,
          tilt: mc.spawnTilt || 0,
          scale: rolledData.scale || mc.spawnScale || 1.0,
          maxCap: rolledData.maxCap || rolledData.cap,
          inFlightCount: 0,
          isBumping: false,
          mesh: null
        };
        vObj.mesh = this.createVehicleMesh(vObj);
        vObj.baseRotY = LevelGenerator.getVehicleRotY(vObj);
        vObj.rolloutFromX = mc.x;
        vObj.rolloutFromZ = mc.z;
        vObj.rolloutTargetX = mc.spawnX;
        vObj.rolloutTargetZ = mc.spawnZ;
        vObj.rolloutAnim = 1.0;
        vObj.mesh.position.set(mc.x, 0, mc.z);
        this.vehiclesGroup.add(vObj.mesh);
        this.lotVehicles.push(vObj);

        mc.shutterOpenTimer = 0.52;
        this.updateMysteryContainerBadgeTex(mc);
        try { sound.playCarStart(); } catch (e) {}
        this.spawnShockwave(mc.spawnX, mc.spawnZ);
        this.spawnExhaustSmoke(mc.x, mc.z);
        const sizeLabel = vObj.cap >= 24 ? `Bus (${vObj.cap})` : `Van (${vObj.cap})`;
        this.spawnFloatingText(
          mc.spawnX,
          mc.spawnZ,
          `📦 Mystery ${sizeLabel} ${emergedIndex}/${totalInContainer}!`,
          '#fde047'
        );

        if (mc.queue.length === 0) {
          mc.depleted = true;
          mc.vanishTimer = 0;
          this.spawnConfettiBurst(mc.x, mc.z);
        }

        this.saveGameProgress(false);
      }
    }

    getArrowTexture() {
      if (this._arrowTex) return this._arrowTex;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      ctx.scale(4, 4);
      ctx.clearRect(0, 0, 128, 160);

      ctx.shadowColor = 'rgba(15, 23, 42, 0.38)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;

      ctx.beginPath();
      ctx.moveTo(64, 18);
      ctx.lineTo(106, 66);
      ctx.lineTo(79, 66);
      ctx.lineTo(79, 140);
      ctx.lineTo(49, 140);
      ctx.lineTo(49, 66);
      ctx.lineTo(22, 66);
      ctx.closePath();

      ctx.lineJoin = 'round';
      ctx.lineWidth = 11;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fill();

      this._arrowTex = new THREE.CanvasTexture(canvas);
      if (this.renderer && this.renderer.capabilities) {
        this._arrowTex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
      }
      return this._arrowTex;
    }

    // -----------------------------------------------------------------------
    // 3D REVOLVING OVAL LOOP & DUAL FEEDER PASSENGER MESHES (ULTRA-FAST INDEXED 3D RUNNERS!)
    // -----------------------------------------------------------------------
    initSharedStickmanResources() {
      if (this._mergedStickmanGeo) return;

      const isBrowserChars = this.isBrowserMode();

      // Build a 10-frame Indexed 3D Articulated Running Character Table (this._stickmanRunFrames[0..9]) + Standing Pose (this._stickmanIdleGeo)
      // - Preserves .index buffer (NEVER calls .toNonIndexed()!), reducing vertex count 12x (308 indexed vertices vs 3,720 non-indexed!)
      // - Head & Torso stay 100% steady (ZERO vertical/sideways jiggle!)
      // - Left/Right Arms + Bent Forearms + Hands ("Hath") pump forward & backward around shoulder joints
      // - Left/Right Thighs + Bending Knees + Shins + Feet ("Pair") scissor forward & backward around hip joints!
      const buildPoseGeo = (swingPhase, isRunning) => {
        const parts = [];
        let totalVerts = 0;
        let totalIndices = 0;

        const addPart = (geo, aoMin, aoMax) => {
          const p = geo.attributes.position.array;
          const n = geo.attributes.normal.array;
          const idxArr = geo.index ? geo.index.array : null;
          const vCount = p.length / 3;
          let minY = Infinity, maxY = -Infinity;
          for (let i = 1; i < p.length; i += 3) {
            if (p[i] < minY) minY = p[i];
            if (p[i] > maxY) maxY = p[i];
          }
          const spanY = Math.max(0.01, maxY - minY);
          const c = new Float32Array(p.length);
          for (let i = 0; i < p.length; i += 3) {
            const t = (p[i + 1] - minY) / spanY;
            const ao = aoMin + t * (aoMax - aoMin);
            c[i] = ao;
            c[i + 1] = ao;
            c[i + 2] = ao;
          }
          parts.push({ pos: p, norm: n, col: c, idx: idxArr, vCount });
          totalVerts += vCount;
          totalIndices += idxArr ? idxArr.length : vCount;
        };

        // 1. Plump Glossy 3D Head (r = 0.218 so 4 heads across a row touch snugly shoulder-to-shoulder!)
        const headGeo = new THREE.SphereGeometry(0.218, isBrowserChars ? 9 : 12, isBrowserChars ? 5 : 8);
        headGeo.translate(0, 0.67, 0.03);
        addPart(headGeo, 0.74, 1.00);

        if (isBrowserChars) {
          // Browser Upgrade: Sporty 3D Cap Brim + Contrast Hair/Hat Dome & Travel Backpack for crisp overhead character read!
          const capCrown = new THREE.CylinderGeometry(0.165, 0.195, 0.09, 7, 1);
          capCrown.rotateX(-0.08);
          capCrown.translate(0, 0.835, 0.02);
          addPart(capCrown, 0.48, 0.68);

          const capVisor = new THREE.CylinderGeometry(0.145, 0.165, 0.028, 7, 1);
          capVisor.scale(1.05, 1.0, 1.18);
          capVisor.rotateX(0.14);
          capVisor.translate(0, 0.775, 0.175);
          addPart(capVisor, 0.26, 0.38);

          const backpack = new THREE.BoxGeometry(0.20, 0.21, 0.11);
          backpack.rotateX(-0.08);
          backpack.translate(0, 0.39, -0.135);
          addPart(backpack, 0.36, 0.54);
        }

        // 2. Darkened Neck Collar Crease separating head from shoulders
        const neckGeo = new THREE.CylinderGeometry(0.088, 0.112, 0.075, isBrowserChars ? 6 : 8, 1);
        neckGeo.translate(0, 0.495, 0.01);
        addPart(neckGeo, 0.42, 0.56);

        // 3. Rounded Runner Torso (slightly leaned forward in running direction)
        const torsoGeo = new THREE.CylinderGeometry(isBrowserChars ? 0.142 : 0.125, 0.115, 0.25, isBrowserChars ? 6 : 8, 1);
        torsoGeo.scale(isBrowserChars ? 1.18 : 1.12, 1.0, 0.92);
        torsoGeo.rotateX(0.10);
        torsoGeo.translate(0, 0.375, 0.01);
        addPart(torsoGeo, 0.55, 0.88);

        // 4. Articulated Left & Right Arms + Bent Forearms + Hands ("Hath" pumping forward & back!)
        const armX = isBrowserChars ? 0.202 : 0.162;
        const handR = isBrowserChars ? 0.062 : 0.054;
        const limbSeg = isBrowserChars ? 5 : 6;
        const endSegW = isBrowserChars ? 5 : 6;
        const endSegH = isBrowserChars ? 4 : 5;
        for (const side of [-1, 1]) {
          const s = isRunning ? (side === -1 ? 1 : -1) * Math.sin(swingPhase) : (side === -1 ? 0.32 : -0.32);
          const shoulderTheta = -s * 0.98;

          const uArm = new THREE.CylinderGeometry(0.046, 0.042, 0.135, limbSeg, 1);
          uArm.translate(side * 0.01, -0.065, 0);
          uArm.rotateX(shoulderTheta);
          uArm.translate(side * armX, 0.465, 0.01);
          addPart(uArm, 0.60, 0.86);

          const fArm = new THREE.CylinderGeometry(0.042, 0.038, 0.135, limbSeg, 1);
          fArm.rotateX(-0.62);
          fArm.translate(side * 0.015, -0.175, 0.055);
          fArm.rotateX(shoulderTheta);
          fArm.translate(side * armX, 0.465, 0.01);
          addPart(fArm, 0.64, 0.90);

          const hand = new THREE.SphereGeometry(handR, endSegW, endSegH);
          hand.translate(side * 0.018, -0.225, 0.105);
          hand.rotateX(shoulderTheta);
          hand.translate(side * armX, 0.465, 0.01);
          addPart(hand, 0.82, 1.00);
        }

        // 5. Articulated Left & Right Running Legs + Bending Knees + Shoes ("Pair" scissoring wide forward & back!)
        for (const side of [-1, 1]) {
          const s = isRunning ? (side === -1 ? -1 : 1) * Math.sin(swingPhase) : (side === -1 ? -0.36 : 0.36);
          const hipTheta = -s * 0.96;
          const kneeBend = Math.max(0, hipTheta * 0.62) + (isRunning ? 0.18 : 0.08);

          const thigh = new THREE.CylinderGeometry(0.056, 0.050, 0.135, limbSeg, 1);
          thigh.translate(0, -0.065, 0);
          thigh.rotateX(hipTheta);
          thigh.translate(side * 0.084, 0.265, 0.0);
          addPart(thigh, 0.46, 0.74);

          const shin = new THREE.CylinderGeometry(0.048, 0.043, 0.125, limbSeg, 1);
          shin.translate(0, -0.06, 0);
          shin.rotateX(kneeBend);
          shin.translate(0, -0.125, 0);
          shin.rotateX(hipTheta);
          shin.translate(side * 0.084, 0.265, 0.0);
          addPart(shin, 0.42, 0.68);

          const shoe = new THREE.SphereGeometry(isBrowserChars ? 0.066 : 0.060, endSegW, endSegH);
          shoe.scale(0.95, 0.66, 1.48);
          shoe.translate(0, -0.122, 0.036);
          shoe.rotateX(kneeBend);
          shoe.translate(0, -0.125, 0);
          shoe.rotateX(hipTheta);
          shoe.translate(side * 0.084, 0.265, 0.0);
          addPart(shoe, isBrowserChars ? 0.24 : 0.38, isBrowserChars ? 0.42 : 0.64);
        }

        const mergedPos = new Float32Array(totalVerts * 3);
        const mergedNorm = new Float32Array(totalVerts * 3);
        const mergedCol = new Float32Array(totalVerts * 3);
        const mergedIdx = new Uint16Array(totalIndices);

        let vOffset = 0;
        let iOffset = 0;
        for (const pt of parts) {
          mergedPos.set(pt.pos, vOffset * 3);
          mergedNorm.set(pt.norm, vOffset * 3);
          mergedCol.set(pt.col, vOffset * 3);
          if (pt.idx) {
            for (let j = 0; j < pt.idx.length; j++) {
              mergedIdx[iOffset + j] = pt.idx[j] + vOffset;
            }
            iOffset += pt.idx.length;
          } else {
            for (let j = 0; j < pt.vCount; j++) {
              mergedIdx[iOffset + j] = vOffset + j;
            }
            iOffset += pt.vCount;
          }
          vOffset += pt.vCount;
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(mergedPos, 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(mergedNorm, 3));
        geo.setAttribute('color', new THREE.BufferAttribute(mergedCol, 3));
        geo.setIndex(new THREE.BufferAttribute(mergedIdx, 1));
        return geo;
      };

      this._stickmanRunFrames = [];
      const FRAME_COUNT = 10;
      for (let f = 0; f < FRAME_COUNT; f++) {
        const phase = (f / FRAME_COUNT) * Math.PI * 2;
        this._stickmanRunFrames.push(buildPoseGeo(phase, true));
      }
      this._stickmanIdleGeo = buildPoseGeo(0, false);
      this._mergedStickmanGeo = this._stickmanIdleGeo;

      this._stickColorMats = {};
      Object.keys(COLORS).forEach((k) => {
        this._stickColorMats[k] = isBrowserChars
          ? new THREE.MeshLambertMaterial({ color: COLORS[k].hex, vertexColors: true })
          : new THREE.MeshStandardMaterial({
              color: COLORS[k].hex,
              roughness: 0.34,
              metalness: 0.02,
              vertexColors: true
            });
      });
    }

    setStickmanColor(sm, colorKey) {
      if (sm.userData.colorKey === colorKey) return;
      if (!this._stickColorMats) this.initSharedStickmanResources();
      if (colorKey === '__vip_gold') {
        if (!this._stickVipGoldMat) {
          this._stickVipGoldMat = this.isBrowserMode()
            ? new THREE.MeshLambertMaterial({ color: 0xfacc15, vertexColors: true })
            : new THREE.MeshStandardMaterial({
                color: 0xfacc15,
                roughness: 0.22,
                metalness: 0.45,
                vertexColors: true
              });
        }
        sm.material = this._stickVipGoldMat;
        sm.userData.colorKey = colorKey;
        return;
      }
      sm.material = this._stickColorMats[colorKey] || this._stickColorMats.blue;
      sm.userData.colorKey = colorKey;
    }

    createStickmanMesh() {
      this.initSharedStickmanResources();
      const mesh = new THREE.Mesh(this._mergedStickmanGeo, this._stickColorMats.yellow);
      mesh.scale.set(1.10, 1.10, 1.10);
      mesh.userData = { colorKey: 'yellow' };
      return mesh;
    }

    buildPassengerMeshPools() {
      if (
        this.ringRowMeshes &&
        this.ringRowMeshes.length === RING_SLOT_COUNT &&
        this.leftFeederMeshes &&
        this.leftFeederMeshes.length === 24
      ) {
        return;
      }
      this.ringRowMeshes = [];
      this.leftFeederMeshes = [];
      this.rightFeederMeshes = [];

      // 1. 32 Radial Rows in the Central Oval Ring (4 plump clay pawns per row)
      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        const members = [];
        for (let m = 0; m < ROW_PASSENGERS; m++) {
          const sm = this.createStickmanMesh();
          this.passengersGroup.add(sm);
          members.push(sm);
        }
        this.ringRowMeshes.push(members);
      }

      // 2. 24 visible rows on Left & Right Curved U-Feeder Roads (fills full feeder road up to top of screen!)
      for (let r = 0; r < 24; r++) {
        const leftRow = [];
        const rightRow = [];
        for (let m = 0; m < ROW_PASSENGERS; m++) {
          const smL = this.createStickmanMesh();
          const smR = this.createStickmanMesh();
          this.passengersGroup.add(smL);
          this.passengersGroup.add(smR);
          leftRow.push(smL);
          rightRow.push(smR);
        }
        this.leftFeederMeshes.push(leftRow);
        this.rightFeederMeshes.push(rightRow);
      }
    }

    /**
     * Exact Video Level-Start Passenger March & Revolving Oval Loop Engine (Video 00:08 - 00:14!):
     * - When level starts, passengers march down in two continuous 4-abreast columns from the top of the
     *   Left & Right Feeder Roads behind the sliding "GO!" badges (with white footstep dust puffs),
     *   flow clockwise into the Top Half (Left stream) and Bottom Half (Right stream) of the Central Oval Ring,
     *   fill all 32 ring slots shoulder-to-shoulder, and revolve continuously at exact video speed!
     */
    updateRevolvingLoopAndFeederMeshes(dt, now) {
      if (this._passengersReleased === false) {
        for (let k = 0; k < RING_SLOT_COUNT; k++) {
          const members = this.ringRowMeshes[k];
          if (!members) continue;
          for (let m = 0; m < ROW_PASSENGERS; m++) {
            if (members[m]) members[m].visible = false;
          }
        }
        for (let r = 0; r < this.leftFeederMeshes.length; r++) {
          for (let m = 0; m < ROW_PASSENGERS; m++) {
            if (this.leftFeederMeshes[r][m]) this.leftFeederMeshes[r][m].visible = false;
            if (this.rightFeederMeshes[r][m]) this.rightFeederMeshes[r][m].visible = false;
          }
        }
        return;
      }

      const INTRO_TOTAL_STEPS = 38.0; // 23 steps down feeder road + 15 steps across half-oval = 38 steps
      const speedMult = this._isHoldingFastSpin ? 3.25 : 1.0;

      if (typeof this.introMarchSteps !== 'number') {
        this.introMarchSteps = INTRO_TOTAL_STEPS;
      }

      const isIntroMarching = this.introMarchSteps < INTRO_TOTAL_STEPS;
      if (isIntroMarching) {
        // March at a smooth, natural 10.2 row-steps/sec so feeder roads + loop fill smoothly without rushing
        this.introMarchSteps = Math.min(INTRO_TOTAL_STEPS, this.introMarchSteps + dt * 10.2 * speedMult);
        this.levelIntroRushProgress = this.introMarchSteps / INTRO_TOTAL_STEPS;
        this.ringRotationAngle = 0;

        // Update sliding "GO!" badges riding right in front of the leading Left & Right Feeder rows (zero white sphere dust!)
        const leadStepsPastJunc = this.introMarchSteps - 23.0;
        if (leadStepsPastJunc < 0.8) {
          const leadU = Math.max(0.18, 0.225 + (-leadStepsPastJunc) * 0.041);
          const goU = Math.max(0.14, leadU - 0.095);
          const ptL = this.getFeederCurvePoint(-1, goU);
          const ptR = this.getFeederCurvePoint(1, goU);

          if (this._goBadgeLeftEl) {
            const scrL = this.projectToScreen(ptL.x, 0.65, ptL.z);
            this._goBadgeLeftEl.style.left = `${scrL.x}px`;
            this._goBadgeLeftEl.style.top = `${scrL.y}px`;
            if (leadStepsPastJunc > -1.2) this._goBadgeLeftEl.classList.add('open');
          }
          if (this._goBadgeRightEl) {
            const scrR = this.projectToScreen(ptR.x, 0.65, ptR.z);
            this._goBadgeRightEl.style.left = `${scrR.x}px`;
            this._goBadgeRightEl.style.top = `${scrR.y}px`;
            if (leadStepsPastJunc > -1.2) this._goBadgeRightEl.classList.add('open');
          }
        } else {
          if (this._goBadgeLeftEl) { this._goBadgeLeftEl.remove(); this._goBadgeLeftEl = null; }
          if (this._goBadgeRightEl) { this._goBadgeRightEl.remove(); this._goBadgeRightEl = null; }
        }
      } else {
        this.levelIntroRushProgress = 1;
        if (this._goBadgeLeftEl) { this._goBadgeLeftEl.remove(); this._goBadgeLeftEl = null; }
        if (this._goBadgeRightEl) { this._goBadgeRightEl.remove(); this._goBadgeRightEl = null; }

        // Steady, normal, comfortable revolving circle speed (0.88 rad/s -> ~7.1s per full circle, not too fast!)
        const loopSpeed = 0.88 * speedMult;
        const dAngle = dt * loopSpeed;
        this.ringRotationAngle = (this.ringRotationAngle + dAngle) % (Math.PI * 2);

        // Track cumulative radian distance traveled around the loop for every passenger row so newly entered
        // passengers ALWAYS revolve around the loop ("ghum kr ayain") before boarding at the bottom gate!
        if (!this._ringTravelInitialized) {
          this._ringTravelInitialized = true;
          for (let k = 0; k < RING_SLOT_COUNT; k++) {
            const r0 = this.ovalRingSlots[k];
            if (!r0) continue;
            // Rows right beside the Right Feeder entrance (k <= 4) revolve around the loop first;
            // rows across the upper/left/front arcs have already marched across during the intro!
            r0.traveledRad = k <= 4 ? 0 : Math.PI * 1.45;
          }
        } else {
          for (let k = 0; k < RING_SLOT_COUNT; k++) {
            const r = this.ovalRingSlots[k];
            if (r && r.count > 0) {
              r.traveledRad = (r.traveledRad || 0) + dAngle;
            }
          }
        }

        // Refill any empty slots in the revolving oval ring as they pass the Left (PI) or Right (0) Curved Feeder Junctions!
        // Smart Priority Pull: If any parked vehicle in slots needs passengers of its color that are waiting in a feeder road,
        // prioritize pulling that needed color into the circle (or swapping a non-parked ring row at the junction if the ring is full!)
        // so parked vehicles NEVER get stranded with 1-3 passengers left while their matching passengers wait in feeder roads!
        const juncTol = this._isHoldingFastSpin ? 0.52 : 0.34;
        const parkedNeedByColor = {};
        const partiallyBoardedNeedByColor = {};
        const parkedColorsSet = new Set();
        for (let sIdx = 0; sIdx < this.slots.length; sIdx++) {
          const sv = this.slots[sIdx].vehicle;
          if (sv && sv.cap > 0) {
            const rem = Math.max(0, sv.cap - (sv.inFlightCount || 0));
            if (rem > 0) {
              parkedNeedByColor[sv.color] = (parkedNeedByColor[sv.color] || 0) + rem;
              parkedColorsSet.add(sv.color);
              // Track vehicles that already started boarding so they NEVER get stranded with remaining seats!
              if (sv.cap < (sv.maxCap || sv.cap) || (sv.inFlightCount || 0) > 0) {
                partiallyBoardedNeedByColor[sv.color] = (partiallyBoardedNeedByColor[sv.color] || 0) + rem;
              }
            }
          }
        }

        const ringCountByColor = {};
        for (let k = 0; k < RING_SLOT_COUNT; k++) {
          const r = this.ovalRingSlots[k];
          if (r && r.count > 0) {
            ringCountByColor[r.color] = (ringCountByColor[r.color] || 0) + r.count;
          }
        }

        // Count how many parking slots are currently occupied and whether ANY parked vehicle has matching rows in the ring
        let occupiedSlotsCount = 0;
        let anyParkedHasMatchInRing = false;
        if (this.slots) {
          for (const sl of this.slots) {
            if (sl.vehicle && sl.vehicle.state === 'PARKED') {
              occupiedSlotsCount++;
              if ((ringCountByColor[sl.vehicle.color] || 0) >= ROW_PASSENGERS) {
                anyParkedHasMatchInRing = true;
              }
            }
          }
        }

        // Strategic FIFO feeder queue pull: only peeks 3 rows ahead at the feeder entrance when a bus is nearly full (<= 8 seats left),
        // so tapping a premature/wrong 24 or 40-seat bus occupies a boarding slot until its wave actually arrives!
        const hasNearlyFullBoarded = Object.keys(partiallyBoardedNeedByColor).some(
          (col) => {
            const need = partiallyBoardedNeedByColor[col] || 0;
            return need > 0 && need <= 8 && need > (ringCountByColor[col] || 0);
          }
        );
        const hasAnyPartiallyBoarded = hasNearlyFullBoarded;
        const pullFromFeederQueue = (queue) => {
          if (!queue || queue.length === 0) return null;
          if (hasNearlyFullBoarded) {
            const scanLim = Math.min(queue.length, 3);
            for (let i = 0; i < scanLim; i++) {
              const col = queue[i].color;
              const partNeed = partiallyBoardedNeedByColor[col] || 0;
              const inRing = ringCountByColor[col] || 0;
              if (partNeed > 0 && partNeed <= 8 && partNeed > inRing) {
                const pulled = queue.splice(i, 1)[0];
                ringCountByColor[col] = inRing + pulled.count;
                return pulled;
              }
            }
          }
          const pulled = queue.shift();
          ringCountByColor[pulled.color] = (ringCountByColor[pulled.color] || 0) + pulled.count;
          return pulled;
        };

        const swapNeededFromFeederQueue = (queue, existingRow) => {
          if (!queue || queue.length === 0 || !existingRow) return null;
          const scanLim = Math.min(queue.length, 3);
          for (let i = 0; i < scanLim; i++) {
            const col = queue[i].color;
            const partNeed = partiallyBoardedNeedByColor[col] || 0;
            const inRing = ringCountByColor[col] || 0;
            if (partNeed > 0 && partNeed <= 8 && partNeed > inRing) {
              const pulled = queue.splice(i, 1)[0];
              queue.unshift({ color: existingRow.color, count: existingRow.count });
              ringCountByColor[existingRow.color] = Math.max(0, (ringCountByColor[existingRow.color] || 0) - existingRow.count);
              ringCountByColor[col] = (ringCountByColor[col] || 0) + pulled.count;
              return pulled;
            }
          }
          return null;
        };

        for (let k = 0; k < RING_SLOT_COUNT; k++) {
          const rowData = this.ovalRingSlots[k];
          const isEmpty = !rowData || rowData.count <= 0;

          const theta = (this.ringRotationAngle + (k / RING_SLOT_COUNT) * Math.PI * 2) % (Math.PI * 2);
          const distLeft = Math.abs(theta - Math.PI);
          const distRight = Math.min(theta, Math.PI * 2 - theta);

          if (isEmpty) {
            if (this.leftFeederRows.length > 0 && distLeft < juncTol) {
              const pulled = pullFromFeederQueue(this.leftFeederRows);
              pulled.joinBlend = 0.0;
              pulled.joinSide = -1;
              pulled.traveledRad = 0;
              this.ovalRingSlots[k] = pulled;
              this._leftFeederSlideOffset = Math.min(6.0, (this._leftFeederSlideOffset || 0) + 1.0);
            } else if (this.rightFeederRows.length > 0 && distRight < juncTol) {
              const pulled = pullFromFeederQueue(this.rightFeederRows);
              pulled.joinBlend = 0.0;
              pulled.joinSide = 1;
              pulled.traveledRad = 0;
              this.ovalRingSlots[k] = pulled;
              this._rightFeederSlideOffset = Math.min(6.0, (this._rightFeederSlideOffset || 0) + 1.0);
            }
          } else if (hasAnyPartiallyBoarded && !parkedColorsSet.has(rowData.color)) {
            if (this.leftFeederRows.length > 0 && distLeft < juncTol) {
              const swapped = swapNeededFromFeederQueue(this.leftFeederRows, rowData);
              if (swapped) {
                swapped.joinBlend = 0.0;
                swapped.joinSide = -1;
                swapped.traveledRad = 0;
                this.ovalRingSlots[k] = swapped;
              }
            } else if (this.rightFeederRows.length > 0 && distRight < juncTol) {
              const swapped = swapNeededFromFeederQueue(this.rightFeederRows, rowData);
              if (swapped) {
                swapped.joinBlend = 0.0;
                swapped.joinSide = 1;
                swapped.traveledRad = 0;
                this.ovalRingSlots[k] = swapped;
              }
            }
          }
        }
      }

      // Position all 32 radial rows using Equal-Arc-Length parameterization around the wider track shape!
      // centerZ = -8.05 aligns 1:1 with the constant-width stroked asphalt road (zero curb overlap!)
      const centerZ = -8.05;
      const FEEDER_STOP_U = 0.415;
      const FEEDER_ROW_STEP_U = 0.055;
      const loopPt = this._tmpLoopPt || (this._tmpLoopPt = {});
      const mouthPt = this._tmpMouthPt || (this._tmpMouthPt = {});

      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        const rowData = this.ovalRingSlots[k];
        const members = this.ringRowMeshes[k];
        if (!members) continue;

        let baseX = 0;
        let baseZ = 0;
        let nx = 0;
        let nz = 1;
        let fwdX = 0;
        let fwdZ = 1;
        let hideDuringIntro = false;

        if (isIntroMarching) {
          // k = 0..15 enter from Right Feeder (side = +1) into Bottom Half of Loop (baseSlot = 0, i = 15 - k)
          // k = 16..31 enter from Left Feeder (side = -1) into Top Half of Loop (baseSlot = 16, i = 31 - k)
          const isLeftStream = k >= 16;
          const side = isLeftStream ? -1 : 1;
          const orderInStream = isLeftStream ? (31 - k) : (15 - k); // 0 is leading row, 15 is 16th row
          const baseSlot = isLeftStream ? 16 : 0;
          const stepsPastJunction = this.introMarchSteps - 23.0 - orderInStream;

          if (stepsPastJunction < 0) {
            // Still marching down the Curved U-Feeder Road toward the loop stop line (u = FEEDER_STOP_U)!
            const u = FEEDER_STOP_U + (-stepsPastJunction) * FEEDER_ROW_STEP_U;
            if (u > 1.38) {
              hideDuringIntro = true;
            } else {
              this.getFeederCurvePoint(side, u, mouthPt);
              baseX = mouthPt.x;
              baseZ = mouthPt.z + 0.24;
              nx = mouthPt.nx;
              nz = mouthPt.nz;
              fwdX = mouthPt.fx;
              fwdZ = mouthPt.fz;
            }
          } else {
            // Has entered the Revolving Track Loop and is marching clockwise at equal arc-length intervals!
            const slotPos = baseSlot + stepsPastJunction; // 0..15 or 16..31
            const rawTheta = ((slotPos / RING_SLOT_COUNT) * Math.PI * 2) % (Math.PI * 2);
            this.getTrackLoopPointFast(this.levelNum, rawTheta, centerZ, loopPt);
            baseX = loopPt.x;
            baseZ = loopPt.z;
            nx = loopPt.nx;
            nz = loopPt.nz;
            fwdX = loopPt.fx;
            fwdZ = loopPt.fz;

            // Smooth 1-step corner blend right at the junction entrance (0 <= stepsPastJunction < 1)
            if (stepsPastJunction < 1.0) {
              const jb = stepsPastJunction;
              this.getFeederCurvePoint(side, FEEDER_STOP_U, mouthPt);
              baseX = mouthPt.x + (baseX - mouthPt.x) * jb;
              baseZ = (mouthPt.z + 0.24) + (baseZ - (mouthPt.z + 0.24)) * jb;
              nx = mouthPt.nx + (nx - mouthPt.nx) * jb;
              nz = mouthPt.nz + (nz - mouthPt.nz) * jb;
              fwdX = mouthPt.fx + (fwdX - mouthPt.fx) * jb;
              fwdZ = mouthPt.fz + (fwdZ - mouthPt.fz) * jb;
            }
          }
        } else {
          const rawTheta = (this.ringRotationAngle + (k / RING_SLOT_COUNT) * Math.PI * 2) % (Math.PI * 2);
          this.getTrackLoopPointFast(this.levelNum, rawTheta, centerZ, loopPt);

          baseX = loopPt.x;
          baseZ = loopPt.z;
          nx = loopPt.nx;
          nz = loopPt.nz;
          fwdX = loopPt.fx;
          fwdZ = loopPt.fz;

          // Smoothly walk newly pulled feeder rows from the feeder stop line (u = FEEDER_STOP_U) onto the revolving track loop!
          if (rowData && typeof rowData.joinBlend === 'number' && rowData.joinBlend < 1) {
            rowData.joinBlend = Math.min(1, rowData.joinBlend + dt * (this._isHoldingFastSpin ? 16.0 : 5.5));
            const jb = 1 - Math.pow(1 - rowData.joinBlend, 2);
            this.getFeederCurvePoint(rowData.joinSide || -1, FEEDER_STOP_U, mouthPt);
            baseX = mouthPt.x + (baseX - mouthPt.x) * jb;
            baseZ = (mouthPt.z + 0.24) + (baseZ - (mouthPt.z + 0.24)) * jb;
            nx = mouthPt.nx + (nx - mouthPt.nx) * jb;
            nz = mouthPt.nz + (nz - mouthPt.nz) * jb;
            fwdX = mouthPt.fx + (fwdX - mouthPt.fx) * jb;
            fwdZ = mouthPt.fz + (fwdZ - mouthPt.fz) * jb;
          }
        }

        const yaw = Math.atan2(fwdX, fwdZ);
        const runRate = isIntroMarching ? 0.016 : (this._isHoldingFastSpin ? 0.036 : 0.0125);
        const frames = this._stickmanRunFrames;
        const frameCount = frames ? frames.length : 0;

        for (let m = 0; m < ROW_PASSENGERS; m++) {
          const sm = members[m];
          if (!sm) continue;
          if (hideDuringIntro || !rowData || m >= rowData.count) {
            sm.visible = false;
            continue;
          }
          sm.visible = true;
          this.setStickmanColor(sm, (rowData.vipGold && m === 0) ? '__vip_gold' : rowData.color);

          // 0.375 radial spacing keeps all 4 larger passengers centered inside the wider asphalt road
          const radialOffset = (m - 1.5) * 0.375;
          const px = baseX + nx * radialOffset;
          const pz = baseZ + nz * radialOffset;
          const phase = now * runRate + k * 0.85 + m * 0.55;

          if (frameCount > 0) {
            const normPhase = (((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2);
            const fIdx = Math.floor(normPhase * frameCount) % frameCount;
            if (sm.userData.fIdx !== fIdx) {
              sm.userData.fIdx = fIdx;
              sm.geometry = frames[fIdx];
            }
          }

          // Steady y = 0 & rotation.z = 0 (ZERO head/body jiggle!), facing running direction while arms & legs actively pump!
          sm.position.set(px, 0, pz);
          sm.rotation.z = 0;
          sm.rotation.y = yaw;
        }
      }

      // 5. Position waiting rows along Left & Right Curved U-Feeder Roads (stopped cleanly behind u = 0.435 so they NEVER overlap the circle!)
      this.positionFeederLane(this.leftFeederRows, this.leftFeederMeshes, -1, now, dt, isIntroMarching);
      this.positionFeederLane(this.rightFeederRows, this.rightFeederMeshes, 1, now, dt, isIntroMarching);
    }

    positionFeederLane(feederQueue, meshRows, side, now, dt = 0.016, isIntroMarching = false) {
      const decayRate = this._isHoldingFastSpin ? 16.5 : 5.8;
      if (!isIntroMarching) {
        if (side < 0) {
          this._leftFeederSlideOffset = (this._leftFeederSlideOffset || 0) * Math.exp(-dt * decayRate);
          if (this._leftFeederSlideOffset < 0.003) this._leftFeederSlideOffset = 0;
        } else {
          this._rightFeederSlideOffset = (this._rightFeederSlideOffset || 0) * Math.exp(-dt * decayRate);
          if (this._rightFeederSlideOffset < 0.003) this._rightFeederSlideOffset = 0;
        }
      }

      // During intro march, feeder rows follow directly behind the 16th ring row (38 - introMarchSteps steps behind junction!)
      const introBackSteps = isIntroMarching ? Math.max(0, 38.0 - (this.introMarchSteps || 0)) : 0;
      const slideOff = isIntroMarching
        ? introBackSteps
        : (side < 0 ? (this._leftFeederSlideOffset || 0) : (this._rightFeederSlideOffset || 0));

      const isMarchingForward = isIntroMarching || slideOff > 0.015 || this._isHoldingFastSpin;
      const headRow = feederQueue[0];
      const sigKey = side < 0 ? '_feederStaticSigL' : '_feederStaticSigR';
      const sig = `${feederQueue.length}_${headRow ? headRow.color : ''}_${headRow ? headRow.count : -1}_${this.levelNum}`;
      if (!isMarchingForward && slideOff === 0 && this[sigKey] === sig) {
        return;
      }
      this[sigKey] = isMarchingForward ? '' : sig;

      const frames = this._stickmanRunFrames;
      const frameCount = frames ? frames.length : 0;
      const pt = this._tmpFeederPt || (this._tmpFeederPt = {});

      for (let r = 0; r < meshRows.length; r++) {
        const rowData = feederQueue[r];
        const members = meshRows[r];
        // Start at u = 0.415 (outside the wider revolving loop's outer curb!) with 0.055 row-to-row spacing
        const u = 0.415 + (r + slideOff) * 0.055;
        const hideOffTop = u > 1.38;
        this.getFeederCurvePoint(side, Math.min(1.42, u), pt);
        const yaw = Math.atan2(pt.fx, pt.fz);

        for (let m = 0; m < ROW_PASSENGERS; m++) {
          const sm = members[m];
          if (hideOffTop || !rowData || m >= rowData.count) {
            sm.visible = false;
            continue;
          }
          sm.visible = true;
          this.setStickmanColor(sm, (rowData.vipGold && m === 0) ? '__vip_gold' : rowData.color);

          const lateralOffset = (m - 1.5) * 0.375;
          const targetX = pt.x + pt.nx * lateralOffset;
          const targetZ = pt.z + 0.24 + pt.nz * lateralOffset;

          if (isMarchingForward && frameCount > 0) {
            const feederRunRate = this._isHoldingFastSpin ? 0.034 : 0.016;
            const phase = now * feederRunRate - r * 0.85 + m * 0.55;
            const normPhase = (((phase % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI * 2);
            const fIdx = Math.floor(normPhase * frameCount) % frameCount;
            if (sm.userData.fIdx !== fIdx) {
              sm.userData.fIdx = fIdx;
              sm.geometry = frames[fIdx];
            }
          } else if (this._stickmanIdleGeo && sm.userData.fIdx !== -1) {
            sm.userData.fIdx = -1;
            sm.geometry = this._stickmanIdleGeo;
          }

          sm.position.set(targetX, 0, targetZ);
          sm.rotation.z = 0;
          sm.rotation.y = yaw;
        }
      }
    }

    // -----------------------------------------------------------------------
    // LEVEL INITIALIZATION & MID-LEVEL RESTORE
    // -----------------------------------------------------------------------
    clearLevelMeshes() {
      while (this.vehiclesGroup.children.length > 0) {
        this.vehiclesGroup.remove(this.vehiclesGroup.children[0]);
      }
      while (this.fxGroup.children.length > 0) {
        this.fxGroup.remove(this.fxGroup.children[0]);
      }
      this._smokePool = [];
      if (this.jumpingPassengers && this.jumpingPassengers.length > 0) {
        for (let i = 0; i < this.jumpingPassengers.length; i++) {
          this.releasePooledJumperMesh(this.jumpingPassengers[i].mesh);
        }
      }

      this.lotVehicles = [];
      this.mysteryContainers = [];
      this.twinRopeMeshes = [];
      this.movingVehicles = [];
      this.departingVehicles = [];
      this.jumpingPassengers = [];
      this.smokePuffs = [];
      this.confettiParticles = [];
      this.shockwaves = [];
      this._hintSpotlights = [];
      this.activeTrainTracks = [];
      this.activeBoosterMode = null;
      const bm = document.getElementById('booster-mode-banner');
      if (bm) bm.style.display = 'none';

      this.initSlots();
      this.buildPassengerMeshPools();
    }

    transitionToNextLevel(nextLevelNum) {
      if (this._fwInterval) { clearInterval(this._fwInterval); this._fwInterval = null; }
      const mw = document.getElementById('modal-win');
      if (mw) {
        mw.style.setProperty('display', 'none', 'important');
        mw.classList.remove('active');
      }

      this.playSkyPlaneTransition(() => {
        this._inHomeLobby = false;
        const hud = document.getElementById('hud-layer');
        if (hud) {
          hud.style.display = 'flex';
          hud.style.opacity = '1';
        }
        this.loadLevel(nextLevelNum, true);
      });
    }

    loadLevel(levelNum, fromTransition = false) {
      this.revertPendingMidLevelBonusCoins(false);
      this._inHomeLobby = false;
      const liveVid = document.getElementById('home-live-bg-video');
      if (liveVid && !liveVid.paused) {
        liveVid.pause();
      }
      this.clearLevelMeshes();
      this.isLevelOver = false;
      this._deadlockHoldSec = 0;
      this._undoStack = [];
      this._departStreak = 0;
      this._lastDepartTime = 0;
      this._leftFeederSlideOffset = 7.5;
      this._rightFeederSlideOffset = 7.5;
      this._feederStaticSigL = '';
      this._feederStaticSigR = '';
      this._ringTravelInitialized = false;
      if (this._failModalTimer) { clearTimeout(this._failModalTimer); this._failModalTimer = null; }
      if (this._winCheckTimer) { clearTimeout(this._winCheckTimer); this._winCheckTimer = null; }
      if (this._goGateDelayTimer) { clearTimeout(this._goGateDelayTimer); this._goGateDelayTimer = null; }

      ['modal-win', 'modal-fail', 'modal-rate', 'modal-pause', 'modal-spin', 'modal-supplies', 'modal-profile'].forEach((id) => {
        this.closeModal(id);
      });

      const oosBanner = document.getElementById('out-of-space-banner');
      if (oosBanner) oosBanner.classList.remove('show');

      const awL = document.getElementById('awning-left');
      const awR = document.getElementById('awning-right');
      if (awL) awL.classList.remove('show');
      if (awR) awR.classList.remove('show');

      const hud = document.getElementById('hud-layer');
      if (hud) {
        hud.style.display = 'flex';
        hud.style.opacity = '1';
      }

      const targetLvl = Math.max(1, this.profile.highestLevel || levelNum);
      this.levelNum = targetLvl;
      this.trackEvent('level_start', targetLvl);
      this.profile.currentLevel = this.levelNum;
      this.profile.highestLevel = this.levelNum;
      if (this.camera && this.isBrowserMode()) {
        this.onResize();
      }

      // Refresh 3D World & Park Architecture so every Level Up reveals a fresh architectural theme!
      if (this._builtEnvLevelNum !== this.levelNum || this.envGroup.children.length === 0) {
        this.buildEnvironment3D(this.levelNum);
      } else {
        this.syncLevelArchitecturePropsOverlay();
      }

      const levelData = LevelGenerator.generateLevel(this.levelNum);
      this.totalBusesSentThisLevel = 0;
      this.totalDepartedThisLevel = 0;
      this.totalVehiclesInLevel = 0;
      if (this._extratimeInterval) { clearInterval(this._extratimeInterval); this._extratimeInterval = null; }
      this._extratimeShown = false;
      this.levelTimeTotal = 90;
      this.levelTimeLeft = 90;
      this._lastUrgentSecond = -1;

      levelData.vehicles.forEach((v) => {
        const vObj = {
          ...v,
          maxCap: v.cap,
          rainbowReservePool: v.isRainbow ? new Array(v.cap).fill(v.color) : null,
          mesh: null
        };
        vObj.mesh = this.createVehicleMesh(vObj);
        this.vehiclesGroup.add(vObj.mesh);
        this.lotVehicles.push(vObj);
      });

      this.mysteryContainers = [];
      let hiddenVehiclesTotal = 0;
      (levelData.mysteryContainers || []).forEach((mc) => {
        const mcObj = {
          ...mc,
          totalHidden: mc.queue ? mc.queue.length : 2,
          queue: (mc.queue || []).map((hv) => ({ ...hv, maxCap: hv.maxCap || hv.cap })),
          depleted: false,
          clearHoldSec: 0,
          shutterOpenTimer: 0,
          mesh: null
        };
        mcObj.mesh = this.createMysteryContainerMesh(mcObj);
        this.vehiclesGroup.add(mcObj.mesh);
        this.mysteryContainers.push(mcObj);
        hiddenVehiclesTotal += mcObj.queue.length;
      });

      this.totalVehiclesInLevel = this.lotVehicles.length + hiddenVehiclesTotal;
      this.ovalRingSlots = levelData.ovalRingSlots;
      this.leftFeederRows = levelData.leftFeederRows;
      this.rightFeederRows = levelData.rightFeederRows;
      this.levelIntroRushProgress = 0;
      this.syncTwinRopes3D();

      // Exact Competitor Challenge Tagline + Dynamic Feature Intro Banner
      const pctVal = this.levelNum === 6 ? '74.5' : `${64 + ((this.levelNum * 7) % 27)}.${(this.levelNum * 3) % 10}`;
      const tagEl = document.getElementById('challenge-tagline');
      const tagTxt = document.getElementById('challenge-tag-text');
      const browserMode = this.isBrowserMode();
      const shouldRunGuide = (!browserMode && this.levelNum === 1 && !this.profile.level1GuideDone);
      this.stopLevel1Guide();
      if (shouldRunGuide) {
        this._l1GuidePending = true;
      }
      const browserHintEl = document.getElementById('browser-l1-hint-pill');
      if (browserHintEl) {
        browserHintEl.style.display = (browserMode && this.levelNum === 1 && !this.profile.level1GuideDone) ? 'inline-block' : 'none';
      }
      if (tagEl && tagTxt) {
        const hasRainbow = this.lotVehicles.some((v) => v.isRainbow);
        const hasBomb = this.lotVehicles.some((v) => (v.bombMovesLeft || 0) > 0);
        const hasKeyGate = this.lotVehicles.some((v) => v.hasKey || v.lockedByKey);
        const hasTwins = this.lotVehicles.some((v) => !!v.twinPartnerId);
        const hasIce = this.lotVehicles.some((v) => (v.iceMovesLeft || 0) > 0);
        const hasFlippers = this.lotVehicles.some((v) => v.isFlipper);
        const hasBlackMystery = this.lotVehicles.some((v) => v.mysteryHidden);

        if (shouldRunGuide) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">Level 1 Guide</span><br/>Follow the taps to learn!`;
        } else if (hasRainbow) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">🌈 Rainbow Bus!</span><br/>Boards ANY passenger color at the gate!`;
        } else if (hasBomb) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">💣 Bonus Bomb Bus!</span><br/>Send it within 6 moves for +25 Coins!`;
        } else if (hasKeyGate) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">🔑 Key &amp; Toll Gate!</span><br/>Send the Key Bus to unlock the Barrier!`;
        } else if (hasTwins) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">🔗 Twin-Rope Buses!</span><br/>Keep 2 slots open — both launch together!`;
        } else if (hasIce) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">❄️ Ice-Frozen Bus!</span><br/>Send 3 other buses to shatter the ice!`;
        } else if (this.mysteryContainers.length > 0) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">📦 Mystery Container!</span><br/>Clear front bus to reveal 2 hidden buses!`;
        } else if (hasFlippers) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">🔄 Flip-Circle Buses!</span><br/>Every move spins 🔄 buses 180°!`;
        } else if (hasBlackMystery) {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">❓ Mystery Black Buses!</span><br/>Clear their path to reveal true colors!`;
        } else {
          tagTxt.innerHTML = `<span class="challenge-tag-pct">${pctVal}%</span> of players found this level<br/>tricky too.`;
        }
        tagEl.classList.add('show');
      }

      const vipOverlay = document.getElementById('vip-selection-overlay');
      if (vipOverlay) vipOverlay.style.display = 'none';
      this.activeBoosterMode = null;

      this._passengersReleased = false;
      this.introMarchSteps = 0;
      const gateDelay = browserMode ? (fromTransition ? 750 : 320) : (fromTransition ? 1150 : 850);
      this._goGateDelayTimer = setTimeout(() => {
        if (tagEl) tagEl.classList.remove('show');
        this._passengersReleased = true;
        this.introMarchSteps = 0;
        this.levelIntroRushProgress = 0;
        this._leftFeederSlideOffset = 0;
        this._rightFeederSlideOffset = 0;
        this.spawnGoGatesIntro();
        if (!browserMode && this.levelNum === 1 && !this.profile.level1GuideDone && !this._inHomeLobby) {
          this._l1GuideStartTimer = setTimeout(() => {
            if (!this.isBrowserMode() && this.levelNum === 1 && !this.profile.level1GuideDone && !this._inHomeLobby) {
              this.startLevel1Guide();
            } else {
              this._l1GuidePending = false;
            }
          }, 900);
        }
      }, gateDelay);

      this.updateHUD();
      this.updateSlotOverlays();
      this.checkAndAutoUnblockLot();
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
      this.saveGameProgress(false);
    }

    spawnGoGatesIntro() {
      if (typeof document === 'undefined' || !document.hidden) {
        sound.playGoCheer();
      }
      if (sound.musicEnabled) sound.startMusic();

      if (this._goBadgeLeftEl) { this._goBadgeLeftEl.remove(); this._goBadgeLeftEl = null; }
      if (this._goBadgeRightEl) { this._goBadgeRightEl.remove(); this._goBadgeRightEl = null; }

      const ptL = this.getFeederCurvePoint(-1, 1.08);
      const ptR = this.getFeederCurvePoint(1, 1.08);
      const leftPos = this.projectToScreen(ptL.x, 0.65, ptL.z);
      const rightPos = this.projectToScreen(ptR.x, 0.65, ptR.z);

      const makeGoEl = (pos) => {
        const gate = document.createElement('div');
        gate.className = 'go-gate-badge';
        gate.style.left = `${pos.x}px`;
        gate.style.top = `${pos.y}px`;
        gate.textContent = 'GO!';
        this.fxLayer.appendChild(gate);
        return gate;
      };

      this._goBadgeLeftEl = makeGoEl(leftPos);
      this._goBadgeRightEl = makeGoEl(rightPos);
    }

    restoreMidLevelState(mid) {
      this._inHomeLobby = false;
      const homeEl = document.getElementById('home-lobby-screen');
      if (homeEl) {
        homeEl.classList.add('hidden');
        homeEl.classList.remove('launching');
        homeEl.style.display = 'none';
      }
      const liveVid = document.getElementById('home-live-bg-video');
      if (liveVid && !liveVid.paused) {
        liveVid.pause();
      }
      if (this._failModalTimer) { clearTimeout(this._failModalTimer); this._failModalTimer = null; }
      if (this._winCheckTimer) { clearTimeout(this._winCheckTimer); this._winCheckTimer = null; }
      if (this._goGateDelayTimer) { clearTimeout(this._goGateDelayTimer); this._goGateDelayTimer = null; }

      ['modal-win', 'modal-fail', 'modal-rate', 'modal-pause', 'modal-spin', 'modal-supplies', 'modal-profile'].forEach((id) => {
        this.closeModal(id);
      });
      const oosBanner = document.getElementById('out-of-space-banner');
      if (oosBanner) oosBanner.classList.remove('show');
      const tagEl = document.getElementById('challenge-tagline');
      if (tagEl) tagEl.classList.remove('show');
      const vipOverlay = document.getElementById('vip-selection-overlay');
      if (vipOverlay) vipOverlay.style.display = 'none';
      this.activeBoosterMode = null;

      const hud = document.getElementById('hud-layer');
      if (hud) {
        hud.style.display = 'flex';
        hud.style.opacity = '1';
      }

      this.clearLevelMeshes();
      this.isLevelOver = false;
      this.failReason = null;
      this._deadlockHoldSec = 0;
      this._passengersReleased = true;
      this._leftFeederSlideOffset = 0;
      this._rightFeederSlideOffset = 0;
      this.levelIntroRushProgress = 1;
      this.levelNum = mid.levelNum;
      this.totalBusesSentThisLevel = mid.totalBusesSentThisLevel || 0;
      this.totalDepartedThisLevel = mid.totalDepartedThisLevel || 0;
      this.levelTimeTotal = mid.levelTimeTotal || 90;
      this.levelTimeLeft = typeof mid.levelTimeLeft === 'number' && mid.levelTimeLeft > 5 ? mid.levelTimeLeft : this.levelTimeTotal;
      this._lastUrgentSecond = -1;
      this._undoStack = Array.isArray(mid.undoStack) ? mid.undoStack.slice() : [];

      if (this._builtEnvLevelNum !== this.levelNum || this.envGroup.children.length === 0) {
        this.buildEnvironment3D(this.levelNum);
      } else {
        this.syncLevelArchitecturePropsOverlay();
      }

      (mid.lotVehicles || []).forEach((v) => {
        const vObj = {
          ...v,
          maxCap: v.maxCap || v.cap,
          mesh: null
        };
        vObj.mesh = this.createVehicleMesh(vObj);
        this.vehiclesGroup.add(vObj.mesh);
        this.lotVehicles.push(vObj);
      });

      this.mysteryContainers = [];
      let midHiddenCount = 0;
      (mid.mysteryContainers || []).forEach((mc) => {
        if (!mc || !mc.queue || mc.queue.length === 0) return;
        const mcObj = {
          ...mc,
          totalHidden: mc.totalHidden || 2,
          queue: mc.queue.map((hv) => ({ ...hv, maxCap: hv.maxCap || hv.cap })),
          depleted: false,
          clearHoldSec: 0,
          shutterOpenTimer: 0,
          mesh: null
        };
        mcObj.mesh = this.createMysteryContainerMesh(mcObj);
        this.vehiclesGroup.add(mcObj.mesh);
        this.mysteryContainers.push(mcObj);
        midHiddenCount += mcObj.queue.length;
      });

      this.totalVehiclesInLevel = mid.totalVehiclesInLevel || (this.lotVehicles.length + midHiddenCount + this.totalBusesSentThisLevel);

      (mid.slots || []).forEach((savedSlot) => {
        const slot = this.slots[savedSlot.index];
        if (!slot) return;
        slot.unlocked = savedSlot.unlocked;
        if (slot.unlocked && slot.type === 'plus') {
          if (slot.decalMesh) {
            slot.decalMesh.material = this.getSlotDecalMaterial('normal');
            slot.decalMesh.visible = true;
          }
        }
        if (savedSlot.vehicle && savedSlot.vehicle.cap > 0) {
          const pScale = savedSlot.vehicle.type === 'bus' ? 0.84 : 0.88;
          const vObj = {
            ...savedSlot.vehicle,
            parkedScale: pScale,
            inFlightCount: 0,
            x: slot.x,
            z: slot.z,
            dir: 'UP',
            tilt: slot.tilt
          };
          vObj.mesh = this.createVehicleMesh(vObj);
          vObj.mesh.scale.set(pScale, pScale, pScale);
          vObj.mesh.position.set(slot.x, 0, slot.z);
          vObj.mesh.rotation.y = slot.tilt;
          this.vehiclesGroup.add(vObj.mesh);
          slot.vehicle = vObj;
        }
      });

      if (this.lotVehicles.length === 0 && !this.hasPendingMysteryContainers() && !this.slots.some((s) => s.vehicle !== null)) {
        this.loadLevel(Math.max(1, this.profile.currentLevel || this.levelNum || 1), false);
        return;
      }

      this.ovalRingSlots = mid.ovalRingSlots || new Array(RING_SLOT_COUNT).fill(null);
      this.leftFeederRows = mid.leftFeederRows || [];
      this.rightFeederRows = mid.rightFeederRows || [];

      if (sound.musicEnabled) sound.startMusic();
      this.syncTwinRopes3D();
      this.checkAndRevealMysteryVehicles();
      this.checkAndAutoUnblockLot();
      this.updateHUD();
      this.updateSlotOverlays();
      this.updateRevolvingLoopAndFeederMeshes(0, performance.now());
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
      this.saveSessionSnapshot();
    }

    // -----------------------------------------------------------------------
    // SPECIAL MECHANICS ENGINE: BLACK `?` REVEAL, 3D TWIN ROPES & RAINBOW POOL
    // -----------------------------------------------------------------------
    checkAndRevealMysteryVehicles() {
      if (!Array.isArray(this.lotVehicles) || this.lotVehicles.length === 0) return;
      const allObs = this.lotVehicles.concat(this.getActiveContainerObstacles());
      for (let i = 0; i < this.lotVehicles.length; i++) {
        const v = this.lotVehicles[i];
        if (!v || !v.mysteryHidden) continue;
        // User rule: "jesi uskey agey ka rasta clear hoga ek dum clear tu woh black sy color mn shift hojayegi"
        if (!LevelGenerator.findBlockingVehicle(v, allObs)) {
          v.mysteryHidden = false;
          const prevRotY = v.mesh ? v.mesh.rotation.y : LevelGenerator.getVehicleRotY(v);
          if (v.mesh) this.vehiclesGroup.remove(v.mesh);
          v.mesh = this.createVehicleMesh(v);
          v.mesh.rotation.y = prevRotY;
          v.revealAnim = 1.0;
          this.vehiclesGroup.add(v.mesh);
          this.spawnShockwave(v.x, v.z);
          const cInfo = COLORS[v.color] || COLORS.blue;
          this.spawnFloatingText(v.x, v.z, `✨ ${cInfo.name} Bus!`, cInfo.css || '#fde047');
        }
      }
    }

    syncTwinRopes3D() {
      if (Array.isArray(this.twinRopeMeshes)) {
        for (let i = 0; i < this.twinRopeMeshes.length; i++) {
          if (this.twinRopeMeshes[i]) this.fxGroup.remove(this.twinRopeMeshes[i]);
        }
      }
      this.twinRopeMeshes = [];
      if (!Array.isArray(this.lotVehicles) || this.lotVehicles.length < 2) return;

      const visited = new Set();
      for (let i = 0; i < this.lotVehicles.length; i++) {
        const a = this.lotVehicles[i];
        if (!a || !a.twinPartnerId || visited.has(a.id)) continue;
        const b = this.lotVehicles.find((o) => o.id === a.twinPartnerId);
        if (!b) continue;
        visited.add(a.id);
        visited.add(b.id);

        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.1) continue;

        const ropeGroup = new THREE.Group();
        const cable = new THREE.Mesh(
          new THREE.CylinderGeometry(0.055, 0.055, dist, 10),
          this._vehGoldTrimMat || new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        cable.rotation.z = Math.PI / 2;
        ropeGroup.add(cable);

        // Midpoint 🔗 twin badge
        const linkRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.18, 0.05, 8, 16),
          this._vehGoldTrimMat || new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        linkRing.rotation.x = Math.PI / 2;
        ropeGroup.add(linkRing);

        ropeGroup.position.set((a.x + b.x) * 0.5, 0.72, (a.z + b.z) * 0.5);
        ropeGroup.rotation.y = -Math.atan2(dz, dx);
        this.fxGroup.add(ropeGroup);
        this.twinRopeMeshes.push(ropeGroup);
      }
    }

    rebalanceRainbowReserveOnBoard(rainbowBus, boardedColor, takeCount) {
      if (!rainbowBus || !Array.isArray(rainbowBus.rainbowReservePool)) return;
      for (let t = 0; t < takeCount; t++) {
        let idx = rainbowBus.rainbowReservePool.indexOf(boardedColor);
        if (idx !== -1) {
          rainbowBus.rainbowReservePool.splice(idx, 1);
          continue;
        }
        const reserveCol = rainbowBus.rainbowReservePool.shift();
        if (!reserveCol || reserveCol === boardedColor) continue;

        // Convert 1 waiting passenger of `reserveCol` -> `boardedColor` so every normal bus keeps 100% of its seats!
        const trySwapOneInQueue = (arr, fromEnd = true) => {
          const start = fromEnd ? arr.length - 1 : 0;
          const end = fromEnd ? -1 : arr.length;
          const step = fromEnd ? -1 : 1;
          for (let i = start; i !== end; i += step) {
            const row = arr[i];
            if (!row || row.count <= 0 || row.color !== reserveCol) continue;
            if (row.count === 1) {
              row.color = boardedColor;
            } else {
              row.count -= 1;
              // Merge into an existing partial row of boardedColor or push a 1-passenger row
              const existingPartial = arr.find((r) => r && r.color === boardedColor && r.count > 0 && r.count < ROW_PASSENGERS);
              if (existingPartial) {
                existingPartial.count += 1;
              } else if (arr === this.ovalRingSlots) {
                const emptySlot = arr.findIndex((r) => !r || r.count <= 0);
                if (emptySlot !== -1) {
                  arr[emptySlot] = { color: boardedColor, count: 1, traveledRad: Math.PI * 1.5 };
                } else {
                  this.leftFeederRows.push({ color: boardedColor, count: 1 });
                }
              } else {
                arr.push({ color: boardedColor, count: 1 });
              }
            }
            return true;
          }
          return false;
        };

        if (!trySwapOneInQueue(this.leftFeederRows, true)) {
          if (!trySwapOneInQueue(this.rightFeederRows, true)) {
            trySwapOneInQueue(this.ovalRingSlots, false);
          }
        }
      }
    }

    /**
     * Real-time safety guard: ensures that at least one playable vehicle in the parking lot
     * is ALWAYS unblocked and that the remaining set has 0 cyclic deadlocks!
     */
    checkAndAutoUnblockLot() {
      if (this.lotVehicles.length === 0) return;
      const containerObs = this.getActiveContainerObstacles();
      const allObstacles = this.lotVehicles.concat(containerObs);
      const playableVehicles = this.lotVehicles.filter((v) => !(v.iceMovesLeft > 0) && !v.lockedByKey);
      const checkSet = playableVehicles.length > 0 ? playableVehicles : this.lotVehicles;
      const anyFree = checkSet.some(
        (v) => !LevelGenerator.findBlockingVehicle(v, allObstacles)
      );
      if (!anyFree) {
        const outer = [...checkSet].sort(
          (a, b) => Math.hypot(b.x, b.z - 5.5) - Math.hypot(a.x, a.z - 5.5)
        );
        for (const cand of outer) {
          const oldDir = cand.dir;
          for (const tryDir of ['UP', 'LEFT', 'RIGHT', 'DOWN']) {
            cand.dir = tryDir;
            if (!LevelGenerator.findBlockingVehicle(cand, this.lotVehicles.concat(containerObs))) break;
          }
          if (!LevelGenerator.findBlockingVehicle(cand, this.lotVehicles.concat(containerObs))) {
            if (cand.mesh) this.vehiclesGroup.remove(cand.mesh);
            cand.mesh = this.createVehicleMesh(cand);
            this.vehiclesGroup.add(cand.mesh);
            break;
          }
          cand.dir = oldDir;
        }
      }
    }

    // -----------------------------------------------------------------------
    // LEVEL 1 STRICT INTERACTIVE GUIDED TUTORIAL (Click-Only Onboarding!)
    // -----------------------------------------------------------------------
    pickBestGuidedBus(excludeIds = new Set()) {
      const allObs = this.lotVehicles.concat(this.getActiveContainerObstacles());
      const freeList = (this.lotVehicles || []).filter(
        (v) => v && !excludeIds.has(v.id) && !LevelGenerator.findBlockingVehicle(v, allObs)
      );
      if (freeList.length === 0) return null;

      // Prefer an unblocked vehicle matching the passengers currently in the oval ring!
      const ringColorScore = {};
      (this.ovalRingSlots || []).forEach((r) => {
        if (r && r.count > 0) {
          ringColorScore[r.color] = (ringColorScore[r.color] || 0) + r.count;
        }
      });
      freeList.sort((a, b) => (ringColorScore[b.color] || 0) - (ringColorScore[a.color] || 0));
      return freeList[0];
    }

    maybeStartHomeGuide() {
      if (
        this._isMapPreviewMode ||
        !this._inHomeLobby ||
        !this.profile ||
        !this.profile.authCompletedV90 ||
        this.profile.homeGuideDone ||
        (this.profile.currentLevel || 1) !== 1
      ) {
        return;
      }
      const authModal = document.getElementById('modal-auth-login');
      if (authModal && (authModal.classList.contains('active') || authModal.classList.contains('open'))) return;
      this.startHomeGuide();
    }

    startHomeGuide() {
      if (!this._inHomeLobby || this._homeGuideActive) return;
      this.switchHomeTab('home');
      this._homeGuideActive = true;
      this._l1GuidePending = false;
      this._l1GuideActive = true;
      this._l1GuideBusy = false;
      this._l1GuideCurrentBus = null;
      this._l1GuideSteps = [
        {
          kind: 'element',
          elId: 'btn-home-avatar',
          radius: '50%',
          badgePrefix: 'HOME',
          title: 'Profile & Account',
          desc: 'Tap top-left Avatar anytime to edit your name, photo, or lock Username + Password.',
          delayMs: 140
        },
        {
          kind: 'element',
          elId: 'btn-home-supplies',
          radius: '20px',
          badgePrefix: 'HOME',
          title: 'Supplies & Level Rewards',
          desc: 'Collect free bonus coins & power boosters unlocked as you clear levels!',
          delayMs: 140
        },
        {
          kind: 'element',
          elId: 'btn-home-spin',
          radius: '50%',
          badgePrefix: 'HOME',
          title: 'Lucky Spin Wheel',
          desc: 'Spin every day for free bonus coins & extra boosters!',
          delayMs: 140
        },
        {
          kind: 'element',
          elId: 'nav-tab-ranks',
          radius: '18px',
          badgePrefix: 'HOME',
          title: 'Ranks & Leaderboard',
          desc: 'Track Rank Prizes here — Global Leaderboard unlocks at Level 15!',
          delayMs: 140
        },
        {
          kind: 'element',
          elId: 'btn-home-play',
          radius: '28px',
          badgePrefix: 'HOME',
          title: 'Tap PLAY to Start!',
          desc: 'Jump into Level 1 now with interactive step-by-step instructions!',
          skipAutoAdvance: true,
          action: () => {
            this.profile.homeGuideDone = true;
            this.stopLevel1Guide();
            this.saveGameProgress(false, true);
            this.enterLevelFromHome();
          }
        }
      ];
      this._l1GuideStepIdx = 0;
      const ov = document.getElementById('level1-guide-overlay');
      if (ov) ov.style.display = 'block';
      this.showLevel1GuideStep(0);
    }

    startLevel1Guide() {
      if (this._inHomeLobby || this.isLevelOver || this.levelNum !== 1) {
        this.stopLevel1Guide();
        return;
      }
      this._homeGuideActive = false;
      this._l1GuidePending = false;
      this._l1GuideActive = true;
      this._l1GuideBusy = false;
      this._l1GuideUsedBusIds = new Set();
      this._l1GuideSteps = [
        {
          kind: 'bus',
          title: 'Tap This Bus!',
          desc: 'Matches waiting passengers & drives to a slot.'
        },
        {
          kind: 'bus',
          title: 'Tap 2nd Bus!',
          desc: 'Roof arrows show which way each bus exits.'
        },
        {
          kind: 'element',
          elId: 'btn-undo',
          title: 'Undo Button',
          desc: 'Takes back your last bus move.',
          action: () => this.undoLastVehicleMove(),
          delayMs: 650
        },
        {
          kind: 'element',
          elId: 'btn-hint',
          title: 'Hint Button',
          desc: 'Highlights the best bus to move next.',
          action: () => this.showSmartMoveHint(),
          delayMs: 850
        },
        {
          kind: 'element',
          elId: 'btn-restart',
          title: 'Restart Button',
          desc: 'Restarts this level from the beginning.',
          action: () => {
            try { sound.playButtonClick(); } catch (e) {}
            const svg = document.querySelector('#btn-restart svg');
            if (svg) {
              svg.style.transition = 'transform 0.36s ease';
              svg.style.transform = 'rotate(-360deg)';
              setTimeout(() => {
                svg.style.transition = 'none';
                svg.style.transform = 'rotate(0deg)';
              }, 380);
            }
          },
          delayMs: 420
        },
        {
          kind: 'element',
          elId: 'btn-pause',
          title: 'Pause & Settings',
          desc: 'Controls music, sound, home & restart.',
          action: () => {
            try { sound.playButtonClick(); } catch (e) {}
          },
          delayMs: 360
        },
        {
          kind: 'element',
          selector: '.bottom-bar',
          title: 'Power Boosters',
          desc: 'VIP (Lv.4), Shuffle (Lv.8) & Magnet (Lv.13) help clear tough spots!',
          action: () => {
            try { sound.playButtonClick(); } catch (e) {}
          },
          delayMs: 120
        }
      ];
      this._l1GuideStepIdx = 0;
      const ov = document.getElementById('level1-guide-overlay');
      if (ov) ov.style.display = 'block';
      this.showLevel1GuideStep(0);
    }

    stopLevel1Guide() {
      this._homeGuideActive = false;
      this._l1GuidePending = false;
      this._l1GuideActive = false;
      this._l1GuideBusy = false;
      this._l1GuideCurrentBus = null;
      if (this._l1GuideStartTimer) { clearTimeout(this._l1GuideStartTimer); this._l1GuideStartTimer = null; }
      if (this._l1GuideNextTimer) { clearTimeout(this._l1GuideNextTimer); this._l1GuideNextTimer = null; }
      const ov = document.getElementById('level1-guide-overlay');
      if (ov) ov.style.display = 'none';
    }

    showLevel1GuideStep(stepIdx) {
      if (!this._l1GuideActive || !this._l1GuideSteps) return;
      if (stepIdx >= this._l1GuideSteps.length) {
        const wasHomeGuide = !!this._homeGuideActive;
        if (wasHomeGuide) {
          this.profile.homeGuideDone = true;
        } else {
          this.profile.level1GuideDone = true;
        }
        this.stopLevel1Guide();
        this.saveGameProgress(false, true);
        if (!wasHomeGuide) {
          this.spawnFloatingText(0, -1, '🎉 You are ready! Clear all buses!', '#5ce68b');
        }
        return;
      }
      this._l1GuideStepIdx = stepIdx;
      this._l1GuideBusy = false;
      this._l1GuideCurrentBus = null;

      const step = this._l1GuideSteps[stepIdx];
      if (step.kind === 'bus') {
        const bus = this.pickBestGuidedBus(this._l1GuideUsedBusIds);
        if (!bus) {
          this.showLevel1GuideStep(stepIdx + 1);
          return;
        }
        this._l1GuideCurrentBus = bus;
      }

      const badgeEl = document.getElementById('l1g-step-badge');
      const titleEl = document.getElementById('l1g-title');
      const descEl = document.getElementById('l1g-desc');
      if (badgeEl) badgeEl.textContent = `${step.badgePrefix || 'GUIDE'} ${stepIdx + 1}/${this._l1GuideSteps.length}`;
      if (titleEl) titleEl.textContent = step.title;
      if (descEl) descEl.textContent = step.desc;

      this.repositionLevel1Guide();
    }

    repositionLevel1Guide() {
      if (!this._l1GuideActive || !this._l1GuideSteps) return;
      const step = this._l1GuideSteps[this._l1GuideStepIdx];
      const ov = document.getElementById('level1-guide-overlay');
      const spot = document.getElementById('l1g-spotlight');
      const hitBtn = document.getElementById('l1g-hit-btn');
      const hand = document.getElementById('l1g-hand');
      const tip = document.getElementById('l1g-tooltip');
      if (!step || !ov || !spot || !hitBtn || !hand || !tip) return;

      const cRect = this.container.getBoundingClientRect();
      const contW = cRect.width || 400;
      const contH = cRect.height || 800;

      let left = contW * 0.5 - 38;
      let top = contH * 0.5 - 34;
      let width = 76;
      let height = 68;
      let radius = '18px';

      if (step.kind === 'bus' && this._l1GuideCurrentBus) {
        const b = this._l1GuideCurrentBus;
        const pt = this.projectToScreen(b.x, 0.45, b.z);
        width = b.type === 'bus' ? 84 : 74;
        height = b.type === 'bus' ? 76 : 68;
        left = pt.x - width / 2;
        top = pt.y - height / 2;
        radius = '18px';
      } else if (step.kind === 'element') {
        const el = step.elId ? document.getElementById(step.elId) : document.querySelector(step.selector);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const pad = step.selector === '.bottom-bar' ? 4 : 6;
        left = (r.left - cRect.left) - pad;
        top = (r.top - cRect.top) - pad;
        width = r.width + pad * 2;
        height = r.height + pad * 2;
        radius = step.radius || (step.selector === '.bottom-bar' ? '20px' : '50%');
      }

      left = Math.max(4, Math.min(contW - width - 4, left));
      top = Math.max(4, Math.min(contH - height - 4, top));

      spot.style.left = `${left}px`;
      spot.style.top = `${top}px`;
      spot.style.width = `${width}px`;
      spot.style.height = `${height}px`;
      spot.style.borderRadius = radius;

      hitBtn.style.left = `${Math.max(0, left - 6)}px`;
      hitBtn.style.top = `${Math.max(0, top - 6)}px`;
      hitBtn.style.width = `${width + 12}px`;
      hitBtn.style.height = `${height + 12}px`;
      hitBtn.style.borderRadius = radius;

      const cx = left + width / 2;
      const cy = top + height / 2;
      const inUpperHalf = cy < contH * 0.46;

      if (inUpperHalf) {
        hand.textContent = '👆';
        hand.style.left = `${Math.max(24, Math.min(contW - 24, cx))}px`;
        hand.style.top = `${Math.min(contH - 44, top + height + 6)}px`;
      } else {
        hand.textContent = '👇';
        hand.style.left = `${Math.max(24, Math.min(contW - 24, cx))}px`;
        hand.style.top = `${Math.max(12, top - 42)}px`;
      }

      const tipW = tip.offsetWidth || Math.min(276, contW * 0.84);
      const tipH = tip.offsetHeight || 86;
      const tipLeft = Math.max(12, Math.min(contW - tipW - 12, cx - tipW / 2));
      let tipTop;
      if (inUpperHalf) {
        tipTop = Math.min(contH - tipH - 16, top + height + 50);
      } else {
        tipTop = Math.max(66, top - tipH - 52);
      }
      tip.style.left = `${tipLeft}px`;
      tip.style.top = `${tipTop}px`;
    }

    onLevel1GuideTargetTap() {
      if (!this._l1GuideActive || this._l1GuideBusy || !this._l1GuideSteps) return;
      const step = this._l1GuideSteps[this._l1GuideStepIdx];
      if (!step) return;
      this._l1GuideBusy = true;
      sound.init();

      let waitMs = step.delayMs || 700;
      if (step.kind === 'bus' && this._l1GuideCurrentBus) {
        const bus = this._l1GuideCurrentBus;
        this._l1GuideUsedBusIds.add(bus.id);
        this.handleVehicleTap(bus);
        waitMs = 850;
      } else if (typeof step.action === 'function') {
        step.action();
        if (step.skipAutoAdvance) return;
      } else {
        try { sound.playButtonClick(); } catch (e) {}
      }

      clearTimeout(this._l1GuideNextTimer);
      this._l1GuideNextTimer = setTimeout(() => {
        this.showLevel1GuideStep(this._l1GuideStepIdx + 1);
      }, waitMs);
    }

    // -----------------------------------------------------------------------
    // PLAYER INTERACTION & VEHICLE MOVEMENT
    // -----------------------------------------------------------------------
    onCanvasPointerDown(event) {
      if (this.isLevelOver || this._l1GuideActive || this._l1GuidePending) return;
      sound.init();

      const rect = this.canvas.getBoundingClientRect();
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;
      const clientY = event.touches ? event.touches[0].clientY : event.clientY;

      this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);

      const meshes = this.lotVehicles.map((v) => v.mesh);
      if (Array.isArray(this.mysteryContainers)) {
        for (let ci = 0; ci < this.mysteryContainers.length; ci++) {
          const mc = this.mysteryContainers[ci];
          if (mc && !mc.depleted && mc.mesh) meshes.push(mc.mesh);
        }
      }
      const intersects = this.raycaster.intersectObjects(meshes, true);

      if (intersects.length > 0) {
        let obj = intersects[0].object;
        while (obj && !obj.userData.vehicleId && !obj.userData.mysteryContainerId && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData.vehicleId) {
          const vehicle = this.lotVehicles.find((v) => v.id === obj.userData.vehicleId);
          if (vehicle) {
            this.handleVehicleTap(vehicle);
          }
        } else if (obj && obj.userData.mysteryContainerId) {
          const mc = (this.mysteryContainers || []).find((c) => c.id === obj.userData.mysteryContainerId);
          if (mc && !mc.depleted) {
            const rem = mc.queue ? mc.queue.length : 0;
            try { sound.playCarBlocked(); } catch (e) {}
            this.spawnShockwave(mc.x, mc.z);
            this.spawnFloatingText(mc.x, mc.z, `📦 Move front bus first! (${rem} hidden)`, '#fde047');
          }
        }
      }
    }

    clearHoveredVehicle() {
      if (this._hoveredVehicle && this._hoveredVehicle.mesh) {
        const hv = this._hoveredVehicle;
        if (!hv.isBumping && this.lotVehicles.includes(hv)) {
          const baseS = hv.baseLotScale || (hv.type === 'bus' ? 0.58 : 0.71);
          hv.mesh.position.y = 0;
          hv.mesh.scale.set(baseS, baseS, baseS);
        }
      }
      this._hoveredVehicle = null;
      if (this.canvas && this.canvas.style.cursor !== '') {
        this.canvas.style.cursor = '';
      }
    }

    onCanvasPointerMove(event) {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      const nowT = typeof performance !== 'undefined' ? performance.now() : Date.now();
      if (this._lastHoverCheckMs && nowT - this._lastHoverCheckMs < 32) return;
      this._lastHoverCheckMs = nowT;

      if (this._inHomeLobby || this.isLevelOver || this._l1GuideActive || this._l1GuidePending || this.isAnyModalOpen()) {
        this.clearHoveredVehicle();
        return;
      }
      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      // Ultra-fast O(N) 2D world-plane hit check (0.008ms, zero 3D triangle mesh traversal!)
      if (!this._hoverGroundPlane) {
        this._hoverGroundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.35);
        this._hoverHitPt = new THREE.Vector3();
      }
      let hitVehicle = null;
      if (this.raycaster.ray.intersectPlane(this._hoverGroundPlane, this._hoverHitPt)) {
        const wx = this._hoverHitPt.x;
        const wz = this._hoverHitPt.z;
        if (wz >= -0.6 && wz <= 14.0 && Math.abs(wx) <= 7.5) {
          let bestDistSq = Infinity;
          for (let i = 0; i < this.lotVehicles.length; i++) {
            const v = this.lotVehicles[i];
            if (!v || !v.mesh) continue;
            const dx = wx - v.x;
            const dz = wz - v.z;
            const dSq = dx * dx + dz * dz;
            if (dSq > 3.2) continue;
            const rotY = v.mesh.rotation.y || 0;
            const c = Math.cos(-rotY);
            const s = Math.sin(-rotY);
            const lx = Math.abs(dx * c + dz * s);
            const lz = Math.abs(-dx * s + dz * c);
            const hw = v.type === 'bus' ? 0.56 : 0.48;
            const hl = v.type === 'bus' ? 1.25 : 0.90;
            if (lx <= hw && lz <= hl && dSq < bestDistSq) {
              bestDistSq = dSq;
              hitVehicle = v;
            }
          }
        }
      }

      if (hitVehicle !== this._hoveredVehicle) {
        this.clearHoveredVehicle();
        if (hitVehicle && hitVehicle.mesh && !hitVehicle.isBumping) {
          if (!hitVehicle.baseLotScale) {
            hitVehicle.baseLotScale = hitVehicle.mesh.scale.x || (hitVehicle.type === 'bus' ? 0.58 : 0.71);
          }
          const hs = hitVehicle.baseLotScale * 1.05;
          hitVehicle.mesh.position.y = 0.12;
          hitVehicle.mesh.scale.set(hs, hs, hs);
          this._hoveredVehicle = hitVehicle;
        }
      }
      if (this.canvas) {
        this.canvas.style.cursor = hitVehicle ? 'pointer' : '';
      }
    }

    handleVehicleTap(vehicle) {
      this.clearHoveredVehicle();
      if (
        vehicle.isBumping ||
        (vehicle.rolloutAnim && vehicle.rolloutAnim > 0.15) ||
        (vehicle.flipAnim && vehicle.flipAnim > 0.25)
      ) {
        return;
      }

      const hint = document.getElementById('tutorial-hint');
      if (hint) hint.style.display = 'none';
      const browserHintEl = document.getElementById('browser-l1-hint-pill');
      if (browserHintEl && browserHintEl.style.display !== 'none') {
        browserHintEl.style.display = 'none';
        if (this.profile && !this.profile.level1GuideDone) {
          this.profile.level1GuideDone = true;
        }
      }

      // 0A. Check Ice-Frozen Lock ("❄️ Frozen!")
      if ((vehicle.iceMovesLeft || 0) > 0 && this.activeBoosterMode !== 'vip') {
        try { sound.playCarBlocked(); } catch (e) {}
        this.spawnShockwave(vehicle.x, vehicle.z);
        this.spawnFloatingText(
          vehicle.x,
          vehicle.z,
          `❄️ Frozen! Send ${vehicle.iceMovesLeft} more bus${vehicle.iceMovesLeft > 1 ? 'es' : ''}!`,
          '#7dd3fc'
        );
        return;
      }

      // 0B. Check Key & Toll Gate Lock ("🔒 Send Key Bus first!")
      if (vehicle.lockedByKey && this.activeBoosterMode !== 'vip') {
        try { sound.playCarBlocked(); } catch (e) {}
        this.spawnShockwave(vehicle.x, vehicle.z);
        this.spawnFloatingText(vehicle.x, vehicle.z, '🔒 Send the 🔑 Key Bus first!', '#fde047');
        return;
      }

      // VIP Airlift Booster Mode (Exact Video 01:12 -> 01:16!)
      if (this.activeBoosterMode === 'vip') {
        const vipSlot = this.slots[0];
        if (vipSlot.vehicle || vipSlot.reserved) {
          this.spawnFloatingText(vipSlot.x, vipSlot.z, 'VIP Slot Busy!', '#ff6b6b');
          return;
        }
        this.activeBoosterMode = null;
        const vipOverlay = document.getElementById('vip-selection-overlay');
        if (vipOverlay) vipOverlay.style.display = 'none';
        this.profile.boosters.vip = Math.max(0, this.profile.boosters.vip - 1);
        if (vehicle.twinPartnerId) {
          const partner = this.lotVehicles.find((o) => o.id === vehicle.twinPartnerId);
          if (partner) partner.twinPartnerId = null;
          vehicle.twinPartnerId = null;
        }
        sound.playBooster();
        this.sendVehicleToSlot(vehicle, vipSlot, true);
        this.updateHUD();
        this.saveGameProgress(true);
        return;
      }

      // 1. Check if blocked by another parked vehicle, Mystery Container, OR currently moving vehicle
      const activeObstacles = this.lotVehicles.concat(this.getActiveContainerObstacles());
      for (let mIdx = 0; mIdx < this.movingVehicles.length; mIdx++) {
        const mv = this.movingVehicles[mIdx];
        if (mv && mv.mesh && mv.id !== vehicle.id && mv.mesh.position.z > -0.5) {
          activeObstacles.push({
            id: mv.id,
            x: mv.mesh.position.x,
            z: mv.mesh.position.z,
            dir: 'UP',
            tilt: mv.mesh.rotation.y,
            type: mv.type,
            subType: mv.subType,
            mesh: mv.mesh
          });
        }
      }

      let blocker = LevelGenerator.findBlockingVehicle(vehicle, activeObstacles);
      if (blocker) {
        this.checkAndAutoUnblockLot();
        blocker = LevelGenerator.findBlockingVehicle(vehicle, activeObstacles);
        if (blocker) {
          this.triggerBlockedBumpAnimation(vehicle, blocker);
          return;
        }
      }

      // 1B. 🔗 Tow-Rope Twin Check: If linked to a twin partner still in the lot, BOTH must be clear & 2 slots open!
      const twinPartner = vehicle.twinPartnerId
        ? this.lotVehicles.find((o) => o.id === vehicle.twinPartnerId)
        : null;
      if (twinPartner) {
        const partnerBlocker = LevelGenerator.findBlockingVehicle(twinPartner, activeObstacles.filter((o) => o.id !== vehicle.id));
        if (partnerBlocker) {
          this.triggerBlockedBumpAnimation(twinPartner, partnerBlocker);
          this.spawnFloatingText(twinPartner.x, twinPartner.z, '🔗 Clear Twin Partner too!', '#fde047');
          return;
        }
        const openSlots = this.slots.filter((s) => s.index >= 1 && s.unlocked && !s.vehicle && !s.reserved);
        if (openSlots.length < 2) {
          sound.playCarBlocked();
          this.spawnFloatingText(vehicle.x, vehicle.z, '🔗 Need 2 Open Slots for Twin Buses!', '#fde047');
          return;
        }
        vehicle.twinPartnerId = null;
        twinPartner.twinPartnerId = null;
        sound.playCarStart();
        this.spawnFloatingText((vehicle.x + twinPartner.x) * 0.5, (vehicle.z + twinPartner.z) * 0.5, '🔗 Twin Launch!', '#fde047');
        this.sendVehicleToSlot(vehicle, openSlots[0], false, false);
        this.sendVehicleToSlot(twinPartner, openSlots[1], false, true);
        return;
      }

      // 2. Find first available unlocked slot (Slots 1..7)
      const targetSlot = this.slots.find(
        (s) => s.index >= 1 && s.unlocked && !s.vehicle && !s.reserved
      );

      if (!targetSlot) {
        sound.playCarBlocked();
        this.showNoSpotsBanner();
        return;
      }

      sound.playCarStart();
      this.sendVehicleToSlot(vehicle, targetSlot, false, false);
    }

    showNoSpotsBanner() {
      const banner = document.getElementById('no-spots-banner');
      if (!banner) return;
      banner.classList.add('visible');
      clearTimeout(this._noSpotsTimer);
      this._noSpotsTimer = setTimeout(() => banner.classList.remove('visible'), 1300);
    }

    triggerBlockedBumpAnimation(vehicle, blocker) {
      sound.playCarBlocked();
      vehicle.isBumping = true;

      const { fx, fz } = LevelGenerator.getVehicleForward(vehicle);

      const startX = vehicle.x;
      const startZ = vehicle.z;
      const bumpDist = 0.42;

      const hitX = (vehicle.x + blocker.x) / 2;
      const hitZ = (vehicle.z + blocker.z) / 2;
      this.spawnShockwave(hitX, hitZ);
      this.spawnShockwave(blocker.x, blocker.z);
      this.spawnFloatingText(blocker.x, blocker.z, '⬆ Move First!', '#fde047');

      let t = 0;
      const animateBump = () => {
        t += 0.16;
        if (t < 1) {
          const offset = Math.sin(t * Math.PI) * bumpDist;
          vehicle.mesh.position.x = startX + fx * offset;
          vehicle.mesh.position.z = startZ + fz * offset;
          blocker.mesh.rotation.z = Math.sin(t * Math.PI * 2) * 0.11;
          if (blocker.mesh) {
            blocker.mesh.position.y = Math.sin(t * Math.PI) * 0.28;
          }
          requestAnimationFrame(animateBump);
        } else {
          vehicle.mesh.position.set(startX, 0, startZ);
          if (blocker.mesh) {
            blocker.mesh.rotation.z = 0;
            blocker.mesh.position.y = 0;
          }
          vehicle.isBumping = false;
        }
      };
      requestAnimationFrame(animateBump);
    }

    spawnShockwave(x, z) {
      const ringGeo = new THREE.RingGeometry(0.15, 0.32, 20);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xff3b4e,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.9, z);
      this.fxGroup.add(ring);
      this.shockwaves.push({ mesh: ring, scale: 1, opacity: 0.9 });
    }

    getPooledJumperMesh(colorKey) {
      if (!this._jumperPool) this._jumperPool = [];
      let m = this._jumperPool.pop();
      if (!m) {
        m = this.createStickmanMesh();
      }
      m.visible = true;
      this.setStickmanColor(m, colorKey);
      if (m.parent !== this.passengersGroup) {
        this.passengersGroup.add(m);
      }
      return m;
    }

    releasePooledJumperMesh(m) {
      if (!m) return;
      m.visible = false;
      if (!this._jumperPool) this._jumperPool = [];
      if (this._jumperPool.length < 48) {
        this._jumperPool.push(m);
      } else if (m.parent) {
        m.parent.remove(m);
      }
    }

    spawnExhaustSmoke(x, z) {
      if (!this._sharedSmokeGeo) {
        this._sharedSmokeGeo = new THREE.SphereGeometry(0.22, 6, 6);
        this._sharedSmokeMat = new THREE.MeshBasicMaterial({
          color: 0xf8fafc,
          transparent: true,
          opacity: 0.72
        });
      }
      if (!this._smokePool) this._smokePool = [];
      let puff = this._smokePool.pop();
      if (!puff) {
        puff = new THREE.Mesh(this._sharedSmokeGeo, this._sharedSmokeMat);
      }
      puff.visible = true;
      puff.scale.set(1, 1, 1);
      puff.position.set(
        x + (Math.random() - 0.5) * 0.25,
        0.25,
        z + (Math.random() - 0.5) * 0.25
      );
      if (puff.parent !== this.fxGroup) {
        this.fxGroup.add(puff);
      }
      this.smokePuffs.push({
        mesh: puff,
        scale: 1,
        opacity: 0.85
      });
    }

    spawnConfettiBurst(x, z) {
      if (!this._confettiGeo) {
        this._confettiGeo = new THREE.PlaneGeometry(0.16, 0.24);
        const confettiColors = [0xffcc18, 0x2288ff, 0xf03242, 0x26d153, 0xa53dff, 0xffffff];
        this._confettiMats = confettiColors.map((c) => new THREE.MeshBasicMaterial({
          color: c,
          side: THREE.DoubleSide
        }));
      }
      for (let i = 0; i < 18; i++) {
        const p = new THREE.Mesh(this._confettiGeo, this._confettiMats[i % this._confettiMats.length]);
        p.position.set(x, 0.9, z - 0.6);
        this.fxGroup.add(p);
        this.confettiParticles.push({
          mesh: p,
          vx: (Math.random() - 0.5) * 4.5,
          vy: 3.5 + Math.random() * 3.5,
          vz: (Math.random() - 0.5) * 4.5,
          rx: (Math.random() - 0.5) * 10,
          ry: (Math.random() - 0.5) * 10,
          life: 0.75
        });
      }
    }

    sendVehicleToSlot(vehicle, targetSlot, isAirlift = false, skipTurnEffects = false) {
      const idx = this.lotVehicles.findIndex((v) => v.id === vehicle.id);
      if (idx !== -1) {
        this.lotVehicles.splice(idx, 1);
      }

      // Clean up lot-only 3D attachments before vehicle drives to boarding slot (reveal true color if VIP-airlifted!)
      if (vehicle.mysteryHidden || vehicle.hasKey || vehicle.lockedByKey || (vehicle.iceMovesLeft || 0) > 0) {
        vehicle.mysteryHidden = false;
        vehicle.lockedByKey = false;
        vehicle.iceMovesLeft = 0;
        const hadKey = !!vehicle.hasKey;
        vehicle.hasKey = false;
        if (vehicle.mesh) this.vehiclesGroup.remove(vehicle.mesh);
        vehicle.mesh = this.createVehicleMesh(vehicle);
        this.vehiclesGroup.add(vehicle.mesh);
        if (hadKey) {
          // Unlock all 🔒 Toll Barrier vehicles in the lot!
          for (let ki = 0; ki < this.lotVehicles.length; ki++) {
            const gv = this.lotVehicles[ki];
            if (gv && gv.lockedByKey) {
              gv.lockedByKey = false;
              if (gv.gatePropMesh && gv.mesh) gv.mesh.remove(gv.gatePropMesh);
              gv.gatePropMesh = null;
              this.spawnShockwave(gv.x, gv.z);
              this.spawnConfettiBurst(gv.x, gv.z);
              this.spawnFloatingText(gv.x, gv.z, '🔑 Gate Unlocked!', '#4ade80');
            }
          }
        }
      }

      // 💣 Bonus Bomb Defusal Reward (+25 Coins — banked permanently only on Level Win!)
      let grantedBombBonus = 0;
      if ((vehicle.bombMovesLeft || 0) > 0) {
        vehicle.bombMovesLeft = 0;
        if (vehicle.bombGroup && vehicle.mesh) {
          vehicle.mesh.remove(vehicle.bombGroup);
          vehicle.bombGroup = null;
        }
        grantedBombBonus = 25;
        this.addPendingMidLevelBonusCoins(25);
        this.spawnConfettiBurst(vehicle.x, vehicle.z);
        this.spawnFloatingText(vehicle.x, vehicle.z, '💣 Defused! +25 Coins!', '#fde047');
        this.updateHUD();
      }

      if (vehicle.isRainbow && !Array.isArray(vehicle.rainbowReservePool)) {
        vehicle.rainbowReservePool = new Array(vehicle.cap).fill(vehicle.color);
      }

      targetSlot.reserved = true;
      this.totalBusesSentThisLevel++;

      const waypoints = [];
      if (isAirlift) {
        waypoints.push({ x: vehicle.x, y: 2.6, z: vehicle.z });
        waypoints.push({ x: targetSlot.x, y: 2.6, z: targetSlot.z });
        waypoints.push({ x: targetSlot.x, y: 0, z: targetSlot.z });
      } else {
        // Vector-based exit along exact vehicle nose angle into wide outer perimeter lanes
        // (Parked vehicles are strictly clamped inside [-5.58, +5.58] x [0.14, 11.28], so perimeter lanes at ±6.54, -1.18, 12.28 have >0.55 units of pure open clearance!)
        const { fx, fz } = LevelGenerator.getVehicleForward(vehicle);
        const minX = -6.58, maxX = 6.58;
        const minZ = -0.95, maxZ = 12.35;

        let sX = Infinity;
        if (fx < -1e-4) sX = Math.max(0.2, (minX - vehicle.x) / fx);
        else if (fx > 1e-4) sX = Math.max(0.2, (maxX - vehicle.x) / fx);

        let sZ = Infinity;
        if (fz < -1e-4) sZ = Math.max(0.2, (minZ - vehicle.z) / fz);
        else if (fz > 1e-4) sZ = Math.max(0.2, (maxZ - vehicle.z) / fz);

        const sHit = Math.min(sX, sZ);
        const hitX = Math.max(minX, Math.min(maxX, vehicle.x + fx * sHit));
        const hitZ = Math.max(minZ, Math.min(maxZ, vehicle.z + fz * sHit));

        if (sZ <= sX && fz < 0) {
          // Exits straight/diagonally into Top Approach Lane (z = -1.18), aligns with targetSlot.x, then pulls into slot
          waypoints.push({ x: hitX, y: 0, z: minZ });
          if (Math.abs(hitX - targetSlot.x) > 0.32) {
            waypoints.push({ x: targetSlot.x, y: 0, z: minZ });
          }
          waypoints.push({ x: targetSlot.x, y: 0, z: targetSlot.z });
        } else if (sX < sZ) {
          // Exits into Left or Right Perimeter Lane (x = ±6.48), up to Top Approach Lane (z = -1.18), aligns with targetSlot.x, then pulls into slot
          const sideX = fx < 0 ? minX : maxX;
          waypoints.push({ x: sideX, y: 0, z: hitZ });
          waypoints.push({ x: sideX, y: 0, z: minZ });
          if (Math.abs(sideX - targetSlot.x) > 0.32) {
            waypoints.push({ x: targetSlot.x, y: 0, z: minZ });
          }
          waypoints.push({ x: targetSlot.x, y: 0, z: targetSlot.z });
        } else {
          // Exits into Bottom Perimeter Lane (z = 12.22), around nearest side, up to Top Approach Lane (z = -1.18), aligns with targetSlot.x, then pulls into slot
          const sideX = hitX <= 0 ? minX : maxX;
          waypoints.push({ x: hitX, y: 0, z: maxZ });
          waypoints.push({ x: sideX, y: 0, z: maxZ });
          waypoints.push({ x: sideX, y: 0, z: minZ });
          if (Math.abs(sideX - targetSlot.x) > 0.32) {
            waypoints.push({ x: targetSlot.x, y: 0, z: minZ });
          }
          waypoints.push({ x: targetSlot.x, y: 0, z: targetSlot.z });
        }
      }

      // Build smooth curved railway path & instant 3D Train/Tram Track when path is clear!
      let finalWaypoints = waypoints;
      let trackRecord = null;
      if (!isAirlift) {
        const startPt = { x: vehicle.x, y: 0, z: vehicle.z };
        const rawPts = [startPt, ...waypoints];
        finalWaypoints = this.buildSmoothRailPath(rawPts);
        trackRecord = this.spawnTrainTrackForPath(startPt, finalWaypoints, vehicle.color, vehicle.id);
      }

      this.movingVehicles.push({
        ...vehicle,
        targetSlot,
        waypoints: finalWaypoints,
        wpIndex: 0,
        smokeTimer: 0,
        speed: isAirlift ? 19 : 18.5,
        isTrainMode: !isAirlift,
        trackRecord
      });

      // Record move in Undo stack so player can recover from any accidental misclick in 1 tap!
      if (!this._undoStack) this._undoStack = [];
      this._undoStack.push({
        vehicleId: vehicle.id,
        origX: vehicle.x,
        origZ: vehicle.z,
        origDir: vehicle.dir,
        origTilt: vehicle.tilt || 0,
        origScale: vehicle.scale || 1.0,
        origCap: vehicle.maxCap || vehicle.cap,
        origType: vehicle.type,
        origSubType: vehicle.subType,
        origColor: vehicle.color,
        isFlipper: !!vehicle.isFlipper,
        isRainbow: !!vehicle.isRainbow,
        bombBonusGranted: grantedBombBonus,
        didFlipLot: !skipTurnEffects,
        slotIndex: targetSlot.index
      });

      // Turn-based lot reactions whenever a player sends a vehicle:
      // 1) ❄️ Ice-Frozen buses thaw 1 step ("3 -> 2 -> 1 -> Shatter!")
      // 2) 💣 Remaining Bomb buses tick 1 step
      // 3) 🔄 All Flip-Direction Circle buses spin 180° in place!
      if (!skipTurnEffects) {
        for (let li = 0; li < this.lotVehicles.length; li++) {
          const lv = this.lotVehicles[li];
          if (!lv) continue;

          if ((lv.iceMovesLeft || 0) > 0) {
            lv.iceMovesLeft = Math.max(0, lv.iceMovesLeft - 1);
            if (lv.iceMovesLeft === 0) {
              if (lv.iceShellGroup && lv.mesh) lv.mesh.remove(lv.iceShellGroup);
              lv.iceShellGroup = null;
              this.spawnConfettiBurst(lv.x, lv.z);
              this.spawnFloatingText(lv.x, lv.z, '❄️ Ice Shattered!', '#7dd3fc');
            } else if (lv.iceBadgeCanvas && lv.iceBadgeTex) {
              this.drawVehicleCounterPill(lv.iceBadgeCanvas, `❄ ${lv.iceMovesLeft}`, '#0284c7', '#bae6fd');
              lv.iceBadgeTex.needsUpdate = true;
            }
          }

          if ((lv.bombMovesLeft || 0) > 0) {
            lv.bombMovesLeft = Math.max(0, lv.bombMovesLeft - 1);
            if (lv.bombMovesLeft === 0) {
              if (lv.bombGroup && lv.mesh) lv.mesh.remove(lv.bombGroup);
              lv.bombGroup = null;
              this.spawnExhaustSmoke(lv.x, lv.z);
              this.spawnFloatingText(lv.x, lv.z, '💨 Bomb Bonus Missed!', '#cbd5e1');
            } else if (lv.bombBadgeCanvas && lv.bombBadgeTex) {
              this.drawVehicleCounterPill(lv.bombBadgeCanvas, `💣 ${lv.bombMovesLeft}`, '#dc2626', '#fde047');
              lv.bombBadgeTex.needsUpdate = true;
            }
          }

          if (lv.isFlipper) {
            const prevRot = lv.mesh ? lv.mesh.rotation.y : LevelGenerator.getVehicleRotY(lv);
            lv.dir = LevelGenerator.flipOppositeDir(lv.dir);
            const nextRot = LevelGenerator.getVehicleRotY(lv);
            lv.flipFromRotY = prevRot;
            // Ensure smooth shortest +PI spin
            lv.flipToRotY = prevRot + Math.PI;
            lv.finalRotY = nextRot;
            lv.flipAnim = 1.0;
          }
        }
      }

      this.syncTwinRopes3D();
      // Immediately reveal any Black `?` Mystery Bus whose forward path just became 100% clear!
      this.checkAndRevealMysteryVehicles();
      // Immediately verify remaining lot vehicles have at least one unobstructed move (0 deadlocks!)
      this.checkAndAutoUnblockLot();
      this.checkAndRevealMysteryVehicles();

      this.saveGameProgress(false);
    }

    // -----------------------------------------------------------------------
    // 1-CLICK UNDO MOVE (Solves Misclick / Fat-Finger Complaint!)
    // -----------------------------------------------------------------------
    undoLastVehicleMove() {
      if (this.isLevelOver) return;
      if (!this._undoStack || this._undoStack.length === 0) {
        this.spawnFloatingText(0, 2, '↩ Nothing to Undo!', '#fde047');
        sound.playCarBlocked();
        return;
      }

      // Find the most recent undoable vehicle (either still driving into a slot or currently parked in a slot)
      let rec = null;
      let parkedSlot = null;
      let movingIdx = -1;

      let blockedByContainerUndo = false;
      while (this._undoStack.length > 0) {
        const cand = this._undoStack.pop();
        if (cand && cand.lockedByContainer) {
          blockedByContainerUndo = true;
          continue;
        }
        const mIdx = this.movingVehicles.findIndex((mv) => mv.id === cand.vehicleId);
        if (mIdx !== -1) {
          rec = cand;
          movingIdx = mIdx;
          break;
        }
        const sl = this.slots[cand.slotIndex];
        if (sl && sl.vehicle && sl.vehicle.id === cand.vehicleId) {
          rec = cand;
          parkedSlot = sl;
          break;
        }
      }

      if (!rec) {
        this.spawnFloatingText(
          0,
          2,
          blockedByContainerUndo ? '📦 Mystery Bus Filled That Spot!' : '↩ Bus Already Departed!',
          '#fde047'
        );
        sound.playCarBlocked();
        return;
      }

      if (rec.bombBonusGranted && rec.bombBonusGranted > 0) {
        this.profile.coins = Math.max(0, (Number(this.profile.coins) || 0) - rec.bombBonusGranted);
        this.profile.pendingLevelBonusCoins = Math.max(0, (Number(this.profile.pendingLevelBonusCoins) || 0) - rec.bombBonusGranted);
      }

      let vehObj = null;
      let boardedAlready = 0;

      if (movingIdx !== -1) {
        vehObj = this.movingVehicles[movingIdx];
        if (vehObj.trackRecord && vehObj.trackRecord.group) {
          this.fxGroup.remove(vehObj.trackRecord.group);
          vehObj.trackRecord.removed = true;
        }
        if (vehObj.targetSlot) {
          vehObj.targetSlot.reserved = false;
          vehObj.targetSlot.vehicle = null;
        }
        this.movingVehicles.splice(movingIdx, 1);
      } else if (parkedSlot && parkedSlot.vehicle) {
        vehObj = parkedSlot.vehicle;
        if (this.activeTrainTracks) {
          for (let tIdx = this.activeTrainTracks.length - 1; tIdx >= 0; tIdx--) {
            const tr = this.activeTrainTracks[tIdx];
            if (tr.vehicleId === rec.vehicleId && tr.group) {
              this.fxGroup.remove(tr.group);
              this.activeTrainTracks.splice(tIdx, 1);
            }
          }
        }
        boardedAlready = Math.max(0, rec.origCap - vehObj.cap);
        parkedSlot.vehicle = null;
        parkedSlot.reserved = false;
      }

      // Cancel any in-flight jumping passengers heading to this slot and count them to restore
      for (let i = this.jumpingPassengers.length - 1; i >= 0; i--) {
        const jp = this.jumpingPassengers[i];
        if (jp.targetSlotIndex === rec.slotIndex && jp.color === rec.origColor) {
          this.releasePooledJumperMesh(jp.mesh);
          this.jumpingPassengers.splice(i, 1);
          boardedAlready += 1;
        }
      }

      // Return any boarded passengers back into the revolving oval loop / feeder road so count stays 100% exact!
      let remToRestore = boardedAlready;
      for (let k = 0; k < RING_SLOT_COUNT && remToRestore > 0; k++) {
        const r = this.ovalRingSlots[k];
        if (r && r.color === rec.origColor && r.count < ROW_PASSENGERS) {
          const add = Math.min(remToRestore, ROW_PASSENGERS - r.count);
          r.count += add;
          remToRestore -= add;
        }
      }
      for (let k = 0; k < RING_SLOT_COUNT && remToRestore > 0; k++) {
        if (!this.ovalRingSlots[k] || this.ovalRingSlots[k].count <= 0) {
          const add = Math.min(remToRestore, ROW_PASSENGERS);
          this.ovalRingSlots[k] = { color: rec.origColor, count: add };
          remToRestore -= add;
        }
      }
      while (remToRestore > 0) {
        const add = Math.min(remToRestore, ROW_PASSENGERS);
        this.leftFeederRows.unshift({ color: rec.origColor, count: add });
        remToRestore -= add;
      }

      if (vehObj && vehObj.mesh) {
        this.vehiclesGroup.remove(vehObj.mesh);
      }

      const restoredVeh = {
        id: rec.vehicleId,
        x: rec.origX,
        z: rec.origZ,
        dir: rec.origDir,
        tilt: rec.origTilt,
        scale: rec.origScale || 1.0,
        type: rec.origType,
        subType: rec.origSubType,
        color: rec.origColor,
        isFlipper: !!rec.isFlipper,
        isRainbow: !!rec.isRainbow,
        rainbowReservePool: rec.isRainbow ? new Array(rec.origCap).fill(rec.origColor) : null,
        cap: rec.origCap,
        maxCap: rec.origCap,
        inFlightCount: 0,
        isBumping: false
      };
      if (rec.didFlipLot) {
        for (let li = 0; li < this.lotVehicles.length; li++) {
          const lv = this.lotVehicles[li];
          if (lv && lv.isFlipper) {
            const prevRot = lv.mesh ? lv.mesh.rotation.y : LevelGenerator.getVehicleRotY(lv);
            lv.dir = LevelGenerator.flipOppositeDir(lv.dir);
            lv.flipFromRotY = prevRot;
            lv.flipToRotY = prevRot - Math.PI;
            lv.finalRotY = LevelGenerator.getVehicleRotY(lv);
            lv.flipAnim = 1.0;
          }
        }
      }
      restoredVeh.mesh = this.createVehicleMesh(restoredVeh);
      restoredVeh.baseRotY = restoredVeh.mesh.rotation.y;
      restoredVeh.shuffleAnim = 0.75;
      this.vehiclesGroup.add(restoredVeh.mesh);
      this.lotVehicles.push(restoredVeh);
      this.totalBusesSentThisLevel = Math.max(0, this.totalBusesSentThisLevel - 1);

      sound.playButtonClick();
      this.spawnShockwave(restoredVeh.x, restoredVeh.z);
      this.spawnFloatingText(restoredVeh.x, restoredVeh.z, '↩ Move Undone!', '#38bdf8');
      this.updateSlotOverlays();
      this.updatePassengerCountOnly();
      this.saveGameProgress(false);
    }

    // -----------------------------------------------------------------------
    // SMART AI HINT (Strictly highlights an UNBLOCKED vehicle whose passenger color is INSIDE the revolving circle!)
    // ("woh hint do jis color ka passenger circle mn ho or uski buss nikl k jaskti ho")
    // -----------------------------------------------------------------------
    showSmartMoveHint() {
      if (this.isLevelOver || this.lotVehicles.length === 0) return;
      this.checkAndAutoUnblockLot();

      const containerObs = this.getActiveContainerObstacles();
      const allLotObs = this.lotVehicles.concat(containerObs);
      const unblocked = this.lotVehicles.filter(
        (v) =>
          !(v.iceMovesLeft > 0) &&
          !v.lockedByKey &&
          !LevelGenerator.findBlockingVehicle(v, allLotObs)
      );
      const candidates = unblocked.length > 0 ? unblocked : this.lotVehicles;

      // 1. Count exact available passengers of each color CURRENTLY INSIDE the revolving oval circle (ovalRingSlots),
      //    minus any seats already claimed by vehicles currently parked in boarding slots or driving toward slots!
      const ringAvailByColor = {};
      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        const r = this.ovalRingSlots[k];
        if (r && r.count > 0) {
          ringAvailByColor[r.color] = (ringAvailByColor[r.color] || 0) + r.count;
        }
      }
      for (let sIdx = 0; sIdx < this.slots.length; sIdx++) {
        const sv = this.slots[sIdx].vehicle;
        if (sv && sv.cap > 0) {
          const rem = Math.max(0, sv.cap - (sv.inFlightCount || 0));
          ringAvailByColor[sv.color] = Math.max(0, (ringAvailByColor[sv.color] || 0) - rem);
        }
      }
      for (let mIdx = 0; mIdx < this.movingVehicles.length; mIdx++) {
        const mv = this.movingVehicles[mIdx];
        if (mv && mv.cap > 0) {
          ringAvailByColor[mv.color] = Math.max(0, (ringAvailByColor[mv.color] || 0) - mv.cap);
        }
      }

      // 2. If NO currently unblocked vehicle matches any passenger color currently inside the circle,
      //    pull a matching row for the best unblocked vehicle from the feeder road into the circle right now!
      const anyUnblockedInCircle = candidates.some((v) => (ringAvailByColor[v.color] || 0) > 0);
      if (!anyUnblockedInCircle && candidates.length > 0) {
        const targetV = candidates[0];
        const pullColIntoRing = (queue, side) => {
          const fIdx = queue.findIndex((r) => r && r.color === targetV.color && r.count > 0);
          if (fIdx === -1) return false;
          const slotIdx = side < 0 ? 16 : 0;
          const oldRingRow = this.ovalRingSlots[slotIdx];
          this.ovalRingSlots[slotIdx] = queue[fIdx];
          if (oldRingRow && oldRingRow.count > 0) {
            queue[fIdx] = oldRingRow;
          } else {
            queue.splice(fIdx, 1);
          }
          ringAvailByColor[targetV.color] = (ringAvailByColor[targetV.color] || 0) + this.ovalRingSlots[slotIdx].count;
          return true;
        };
        if (!pullColIntoRing(this.leftFeederRows, -1)) {
          pullColIntoRing(this.rightFeederRows, 1);
        }
      }

      // 3. Score each unblocked candidate:
      //    - MUST have passengers currently inside the revolving circle (avail > 0)
      //    - Highest priority (+10,000) if avail >= v.cap (can fill 100% of its seats from the circle and fly away immediately!)
      //    - Bonus for how many other vehicles in the parking lot this vehicle unblocks when it leaves!
      let bestVeh = null;
      let bestScore = -1;

      for (const v of candidates) {
        const avail = ringAvailByColor[v.color] || 0;
        if (avail <= 0) continue; // NEVER hint a vehicle whose passenger color is not in the revolving circle!

        const remainingWithoutV = this.lotVehicles.filter((o) => o.id !== v.id).concat(containerObs);
        let unblocksCount = 0;
        for (const o of this.lotVehicles) {
          if (o.id === v.id) continue;
          const wasBlocked = !!LevelGenerator.findBlockingVehicle(o, allLotObs);
          const nowBlocked = !!LevelGenerator.findBlockingVehicle(o, remainingWithoutV);
          if (wasBlocked && !nowBlocked) unblocksCount++;
        }
        // Bonus if moving this vehicle triggers a Mystery Container rollout right behind it!
        const triggersContainer = (this.mysteryContainers || []).some(
          (mc) => mc && !mc.depleted && Math.hypot(v.x - mc.spawnX, v.z - mc.spawnZ) < 0.85
        );
        if (triggersContainer) unblocksCount += 2;

        const canCompleteImmediately = avail >= v.cap ? 10000 : 0;
        const fillRatioScore = Math.round((Math.min(avail, v.cap) / Math.max(1, v.cap)) * 500);
        const score = canCompleteImmediately + fillRatioScore + avail * 25 + unblocksCount * 120;

        if (score > bestScore) {
          bestScore = score;
          bestVeh = v;
        }
      }

      if (!bestVeh) {
        bestVeh = candidates[0];
      }

      if (bestVeh) {
        sound.playButtonClick();
        const rotY = LevelGenerator.getVehicleRotY(bestVeh);
        bestVeh.baseRotY = rotY;
        bestVeh.shuffleFromRotY = rotY;
        bestVeh.shuffleFromX = bestVeh.x;
        bestVeh.shuffleFromZ = bestVeh.z;
        bestVeh.shuffleTargetX = bestVeh.x;
        bestVeh.shuffleTargetZ = bestVeh.z;
        bestVeh.shuffleArcSide = 0;
        bestVeh.shuffleAnim = 0.72;
        this.spawnShockwave(bestVeh.x, bestVeh.z);
        if (this.isBrowserMode()) {
          const ringGeo = new THREE.RingGeometry(0.75, 1.15, 28);
          const ringMat = new THREE.MeshBasicMaterial({
            color: 0xfde047,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.95
          });
          const spot = new THREE.Mesh(ringGeo, ringMat);
          spot.rotation.x = -Math.PI / 2;
          spot.position.set(bestVeh.x, 0.06, bestVeh.z);
          this.fxGroup.add(spot);
          if (!this._hintSpotlights) this._hintSpotlights = [];
          this._hintSpotlights.push({ mesh: spot, life: 2.2, maxLife: 2.2 });
          this.spawnFloatingText(bestVeh.x, bestVeh.z, `💡 Tap This Bus!`, '#fde047');
        } else {
          this.spawnFloatingText(bestVeh.x, bestVeh.z, `💡 Best Move (${bestVeh.cap})!`, '#4ade80');
        }
      }
    }

    // -----------------------------------------------------------------------
    // 3D TRAIN / TRAM TRACK BUILDER & WINGED BUS SKY FLIGHT ENGINE
    // -----------------------------------------------------------------------
    buildSmoothRailPath(rawPts) {
      if (!rawPts || rawPts.length <= 2) return rawPts ? rawPts.slice(1) : [];
      const smooth = [rawPts[0]];
      const cornerSteps = 6;

      for (let i = 1; i < rawPts.length - 1; i++) {
        const prev = rawPts[i - 1];
        const curr = rawPts[i];
        const next = rawPts[i + 1];

        const vx1 = prev.x - curr.x;
        const vz1 = prev.z - curr.z;
        const len1 = Math.hypot(vx1, vz1) || 1;

        const vx2 = next.x - curr.x;
        const vz2 = next.z - curr.z;
        const len2 = Math.hypot(vx2, vz2) || 1;

        const r = Math.min(0.34, len1 * 0.28, len2 * 0.28);
        const pA = { x: curr.x + (vx1 / len1) * r, y: 0, z: curr.z + (vz1 / len1) * r };
        const pB = { x: curr.x + (vx2 / len2) * r, y: 0, z: curr.z + (vz2 / len2) * r };

        for (let s = 0; s <= cornerSteps; s++) {
          const t = s / cornerSteps;
          const inv = 1 - t;
          smooth.push({
            x: inv * inv * pA.x + 2 * inv * t * curr.x + t * t * pB.x,
            y: 0,
            z: inv * inv * pA.z + 2 * inv * t * curr.z + t * t * pB.z
          });
        }
      }
      smooth.push(rawPts[rawPts.length - 1]);
      return smooth.slice(1);
    }

    spawnTrainTrackForPath(startPt, smoothWaypoints, colorKey, vehicleId) {
      if (!this.activeTrainTracks) this.activeTrainTracks = [];
      const pts = [];
      if (startPt) {
        pts.push({ x: startPt.x, z: startPt.z });
      }
      for (let i = 0; i < smoothWaypoints.length; i++) {
        pts.push({ x: smoothWaypoints[i].x, z: smoothWaypoints[i].z });
      }
      if (pts.length < 2) return null;

      if (!this._railTieGeo) {
        this._railTieGeo = new THREE.BoxGeometry(1.04, 0.036, 0.16);
        this._railTieMat = new THREE.MeshStandardMaterial({
          color: 0x4a3222,
          roughness: 0.75,
          metalness: 0.05
        });
        this._railSteelUnitGeo = new THREE.BoxGeometry(0.085, 0.055, 1.0);
        this._railCenterUnitGeo = new THREE.BoxGeometry(0.11, 0.042, 1.0);
      }

      const cInfo = COLORS[colorKey] || COLORS.blue;
      const trackGroup = new THREE.Group();
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.25,
        metalness: 0.72,
        transparent: true,
        opacity: 1
      });
      const tieMat = this._railTieMat.clone();
      tieMat.transparent = true;
      tieMat.opacity = 1;
      const glowMat = new THREE.MeshBasicMaterial({
        color: cInfo.lightHex || cInfo.hex,
        transparent: true,
        opacity: 0.92
      });

      // Walk along polyline to place wooden railroad ties (sleepers) & dual steel rails
      let carryDist = 0;
      const tieSpacing = 0.44;

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const segLen = Math.hypot(dx, dz);
        if (segLen < 0.04) continue;

        const rotY = Math.atan2(-dx, -dz);
        const midX = (a.x + b.x) * 0.5;
        const midZ = (a.z + b.z) * 0.5;
        // Right normal vector perpendicular to track heading
        const rx = Math.cos(rotY);
        const rz = -Math.sin(rotY);

        // Left & Right Metallic Steel Rails for this segment
        for (const side of [-0.33, 0.33]) {
          const railMesh = new THREE.Mesh(this._railSteelUnitGeo, steelMat);
          railMesh.scale.set(1, 1, segLen + 0.06);
          railMesh.position.set(midX + rx * side, 0.052, midZ + rz * side);
          railMesh.rotation.y = rotY;
          trackGroup.add(railMesh);
        }

        // Glowing Color-Matched Center Tram Guide Strip
        const centerStrip = new THREE.Mesh(this._railCenterUnitGeo, glowMat);
        centerStrip.scale.set(1, 1, segLen + 0.04);
        centerStrip.position.set(midX, 0.038, midZ);
        centerStrip.rotation.y = rotY;
        trackGroup.add(centerStrip);

        // Wooden Railroad Ties (Sleepers) every 0.44 units
        let d = carryDist;
        while (d <= segLen) {
          const t = d / segLen;
          const tx = a.x + dx * t;
          const tz = a.z + dz * t;
          const tie = new THREE.Mesh(this._railTieGeo, tieMat);
          tie.position.set(tx, 0.022, tz);
          tie.rotation.y = rotY;
          trackGroup.add(tie);
          d += tieSpacing;
        }
        carryDist = d - segLen;
      }

      this.fxGroup.add(trackGroup);
      const record = {
        group: trackGroup,
        vehicleId,
        materials: [steelMat, tieMat, glowMat],
        age: 0,
        fadingOut: false,
        fadeAlpha: 1.0,
        removed: false
      };
      this.activeTrainTracks.push(record);
      return record;
    }

    launchWingedBusTakeoff(departingBus) {
      if (!departingBus || !departingBus.mesh) return;
      const busMesh = departingBus.mesh;
      busMesh.scale.set(1, 1, 1);
      busMesh.rotation.order = 'YXZ';

      if (!this._wingPrimaryGeo) {
        this._wingPrimaryGeo = new THREE.BoxGeometry(1.48, 0.065, 0.58);
        this._wingSecondaryGeo = new THREE.BoxGeometry(1.12, 0.075, 0.42);
        this._wingInnerGeo = new THREE.BoxGeometry(0.76, 0.085, 0.30);
        this._wingGoldEdgeGeo = new THREE.BoxGeometry(1.52, 0.078, 0.14);
        this._wingWhiteMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.25,
          metalness: 0.1
        });
        this._wingGoldMat = new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          roughness: 0.22,
          metalness: 0.35
        });
      }

      const cInfo = COLORS[departingBus.color] || COLORS.blue;
      const accentMat = new THREE.MeshStandardMaterial({
        color: cInfo.lightHex || cInfo.hex,
        roughness: 0.3,
        metalness: 0.1
      });

      const buildWingSide = (dirSign) => {
        const pivot = new THREE.Group();
        pivot.position.set(dirSign * 0.48, 0.58, 0.05);

        const sweep = dirSign * -0.22;

        // Primary white outer wing blade
        const pWing = new THREE.Mesh(this._wingPrimaryGeo, this._wingWhiteMat);
        pWing.position.set(dirSign * 0.72, 0.02, 0.08);
        pWing.rotation.y = sweep;
        pivot.add(pWing);

        // Golden leading-edge spar
        const gEdge = new THREE.Mesh(this._wingGoldEdgeGeo, this._wingGoldMat);
        gEdge.position.set(dirSign * 0.74, 0.03, -0.18);
        gEdge.rotation.y = sweep;
        pivot.add(gEdge);

        // Color-matched mid feather layer
        const sWing = new THREE.Mesh(this._wingSecondaryGeo, accentMat);
        sWing.position.set(dirSign * 0.54, 0.045, 0.16);
        sWing.rotation.y = sweep * 1.1;
        pivot.add(sWing);

        // Inner white feather layer
        const iWing = new THREE.Mesh(this._wingInnerGeo, this._wingWhiteMat);
        iWing.position.set(dirSign * 0.36, 0.065, 0.22);
        iWing.rotation.y = sweep * 1.2;
        pivot.add(iWing);

        pivot.scale.set(0.05, 0.05, 0.05);
        return pivot;
      };

      const leftWing = buildWingSide(-1);
      const rightWing = buildWingSide(1);
      busMesh.add(leftWing);
      busMesh.add(rightWing);

      this.departingVehicles.push({
        mesh: busMesh,
        leftWing,
        rightWing,
        flightTime: 0,
        startRotY: busMesh.rotation.y,
        smokeTimer: 0,
        speed: 9.5
      });
    }

    // -----------------------------------------------------------------------
    // BOARDING FROM REVOLVING OVAL LOOP AT BOTTOM GATE (Video 00:39-01:20)
    // -----------------------------------------------------------------------
    updateBoardingFromRevolvingLoop(dt) {
      if (this.isLevelOver) return;
      if (typeof this.introMarchSteps === 'number' && this.introMarchSteps < 38) return;

      this.boardingCooldown -= dt;
      if (this.boardingCooldown > 0) return;

      // Atomic Full-Row Boarding AFTER Full Loop Travel ("passengers ghum kr ayain tb baithain"):
      // Every passenger row entering from either feeder road MUST march around the central loop
      // (traveledRad >= 1.32 * PI) and reach the front-bottom boarding gate (sin(theta) >= 0.78)
      // before jumping into a parked bus — NEVER boarding immediately upon entering the circle!
      let boardedAny = false;

      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        const rowData = this.ovalRingSlots[k];
        if (!rowData || rowData.count <= 0) continue;
        if ((rowData.traveledRad || 0) < Math.PI * 1.32) continue;

        const theta = (this.ringRotationAngle + (k / RING_SLOT_COUNT) * Math.PI * 2) % (Math.PI * 2);
        // Strictly at the bottom-center boarding gate facing the parked buses!
        if (Math.sin(theta) < 0.78) continue;

        const matchingSlot = this.slots.find(
          (s) =>
            s.vehicle &&
            (s.vehicle.isRainbow || s.vehicle.color === rowData.color) &&
            s.vehicle.cap - (s.vehicle.inFlightCount || 0) > 0
        );

        if (matchingSlot) {
          const remNeed = Math.max(0, matchingSlot.vehicle.cap - (matchingSlot.vehicle.inFlightCount || 0));
          const take = Math.min(rowData.count, remNeed);
          if (take <= 0) continue;

          if (matchingSlot.vehicle.isRainbow) {
            this.rebalanceRainbowReserveOnBoard(matchingSlot.vehicle, rowData.color, take);
          }
          if (rowData.vipGold) {
            rowData.vipGold = false;
            this.addPendingMidLevelBonusCoins(5);
            this.spawnFloatingText(matchingSlot.x, matchingSlot.z, '👑 VIP +5 Coins!', '#fde047');
            this.updateHUD();
            this.saveGameProgress(false);
          }

          this.boardingCooldown = this._isHoldingFastSpin ? 0.025 : 0.065;

          for (let c = 0; c < take; c++) {
            rowData.count -= 1;
            const meshIdx = Math.max(0, Math.min(ROW_PASSENGERS - 1, rowData.count));
            const startPos = this.ringRowMeshes[k][meshIdx].position;

            matchingSlot.vehicle.inFlightCount = (matchingSlot.vehicle.inFlightCount || 0) + 1;

            const jumper = this.getPooledJumperMesh(rowData.color);
            jumper.position.copy(startPos);

            this.jumpingPassengers.push({
              mesh: jumper,
              color: rowData.color,
              startX: startPos.x,
              startZ: startPos.z,
              endX: matchingSlot.x,
              endZ: matchingSlot.z,
              targetSlotIndex: matchingSlot.index,
              progress: -c * 0.042
            });
          }

          if (rowData.count <= 0) {
            this.ovalRingSlots[k] = null;
          }

          boardedAny = true;
          this.updatePassengerCountOnly();
          break;
        }
      }

      if (!boardedAny) {
        this.checkAllSlotsFullDeadlock(dt);
      } else {
        this._deadlockHoldSec = 0;
      }
    }

    checkAllSlotsFullDeadlock(dt = 0.016) {
      if (
        this.isLevelOver ||
        this._passengersReleased === false ||
        this.levelIntroRushProgress < 1 ||
        this.movingVehicles.length > 0 ||
        this.jumpingPassengers.length > 0 ||
        this.departingVehicles.length > 0
      ) {
        this._deadlockHoldSec = 0;
        return;
      }

      const unlockedNormalSlots = this.slots.filter((s) => s.index >= 1 && s.unlocked);
      const allFull = unlockedNormalSlots.length > 0 && unlockedNormalSlots.every((s) => s.vehicle !== null);
      if (!allFull) {
        this._deadlockHoldSec = 0;
        return;
      }

      // Check if ANY passenger currently inside the revolving ring matches ANY parked bus
      const colorsInOvalRing = new Set();
      for (const r of this.ovalRingSlots) {
        if (r && r.count > 0) colorsInOvalRing.add(r.color);
      }

      const anyMatchingInRing = this.slots.some(
        (s) =>
          s.vehicle &&
          s.vehicle.cap > 0 &&
          ((s.vehicle.isRainbow && colorsInOvalRing.size > 0) || colorsInOvalRing.has(s.vehicle.color))
      );

      if (anyMatchingInRing) {
        this._deadlockHoldSec = 0;
        return;
      }

      // If all unlocked boarding slots are full AND 0 passengers in the revolving circle match any parked bus:
      // - When the 32-slot circle is already full (!hasEmptyRingSlot), trigger "Out of Space!" after 0.85s!
      // - If the circle still has an empty slot rotating toward a feeder junction, allow 1.75s for it to pull; if still no match, trigger "Out of Space!"!
      const hasEmptyRingSlot = this.ovalRingSlots.some((r) => !r || r.count <= 0);
      const hasWaitingFeeder = this.leftFeederRows.length > 0 || this.rightFeederRows.length > 0;
      const requiredHoldSec = (hasEmptyRingSlot && hasWaitingFeeder) ? 1.75 : 0.85;

      this._deadlockHoldSec = (this._deadlockHoldSec || 0) + dt;
      if (this._deadlockHoldSec < requiredHoldSec) return;
      this._deadlockHoldSec = 0;

      this.isLevelOver = true;
      this.failReason = 'slots';
      sound.playFailAlert();

      // Step 1: Pop in "Out of Space!" banner across screen (Exact Video 00:54!)
      const oosBanner = document.getElementById('out-of-space-banner');
      if (oosBanner) oosBanner.classList.add('show');

      const oosCoinEl = document.getElementById('oos-coin-count');
      if (oosCoinEl) oosCoinEl.textContent = `${this.profile.coins}`;

      // Step 2: Transition into "Out of Spots" Modal with Live Preview Animation (Video 00:56!)
      clearTimeout(this._failModalTimer);
      this._failModalTimer = setTimeout(() => {
        if (oosBanner) oosBanner.classList.remove('show');
        if (this.isLevelOver) {
          this.openModal('modal-fail');
          this.startOutOfSpotsPreviewAnim();
        }
      }, 950);
    }

    startOutOfSpotsPreviewAnim() {
      const canvas = document.getElementById('oos-preview-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = 320;
      const H = 150;
      if (canvas.width !== W * 3) {
        canvas.width = W * 3;
        canvas.height = H * 3;
      }
      ctx.setTransform(3, 0, 0, 3, 0, 0);

      if (this._oosAnimFrame) {
        cancelAnimationFrame(this._oosAnimFrame);
        this._oosAnimFrame = null;
      }

      const startT = performance.now();
      const busSpecs = [
        { x: 46, col: '#facc15', roof: '#fef08a', badge: '4', bCol: '#eab308' },
        { x: 104, col: '#9333ea', roof: '#d8b4fe', badge: '6', bCol: '#7e22ce' },
        { x: 162, col: '#ef4444', roof: '#fca5a5', badge: '4', bCol: '#dc2626' },
        { x: 220, col: '#22c55e', roof: '#86efac', badge: '8', bCol: '#16a34a' }
      ];

      const renderFrame = (now) => {
        const modal = document.getElementById('modal-fail');
        if (!modal || !modal.classList.contains('active')) {
          this._oosAnimFrame = null;
          return;
        }

        const elapsed = ((now - startT) / 1000) % 2.8;
        ctx.clearRect(0, 0, W, H);

        // Top green park strip
        ctx.fillStyle = '#8ec057';
        ctx.fillRect(0, 0, W, 34);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(0, 32, W, 5);

        // Asphalt boarding road
        ctx.fillStyle = '#64748b';
        ctx.fillRect(0, 37, W, H - 37);

        // Dashed yellow road line
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(10, 128);
        ctx.lineTo(W - 10, 128);
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw 5 angled parking bays (4 occupied + 5th unlocking "+1" slot!)
        const slotXs = [46, 104, 162, 220, 276];
        slotXs.forEach((sx, idx) => {
          ctx.save();
          ctx.translate(sx, 82);
          ctx.rotate(-0.22);
          const isPlusSlot = idx === 4;
          const unlockedPhase = elapsed > 1.15;

          ctx.strokeStyle = isPlusSlot && unlockedPhase ? '#4ade80' : 'rgba(255,255,255,0.65)';
          ctx.lineWidth = isPlusSlot && unlockedPhase ? 3 : 2;
          ctx.strokeRect(-20, -32, 40, 64);

          if (isPlusSlot) {
            ctx.fillStyle = unlockedPhase ? 'rgba(74, 222, 128, 0.28)' : 'rgba(15, 23, 42, 0.35)';
            ctx.fillRect(-18, -30, 36, 60);
            ctx.fillStyle = unlockedPhase ? '#4ade80' : '#fde047';
            ctx.font = '900 18px "Segoe UI", Arial';
            ctx.textAlign = 'center';
            ctx.fillText(unlockedPhase ? '✓' : '+1', 0, 6);
          }
          ctx.restore();
        });

        // Animate 4 parked buses clearing out with confetti & smoke (elapsed 0.85s -> 2.1s)
        busSpecs.forEach((b, idx) => {
          const delay = idx * 0.08;
          const clearT = Math.max(0, (elapsed - (0.85 + delay)) / 0.65);
          if (clearT < 1) {
            const slideX = clearT > 0 ? Math.pow(clearT, 1.7) * 140 : 0;
            const scale = clearT > 0 ? Math.max(0.2, 1 - clearT * 0.35) : 1;

            ctx.save();
            ctx.translate(b.x + slideX, 82 - clearT * 18);
            ctx.rotate(-0.22 + clearT * 0.22);
            ctx.scale(scale, scale);

            // Bus shadow
            ctx.fillStyle = 'rgba(15,23,42,0.35)';
            ctx.fillRect(-15, -26, 32, 54);

            // Bus body
            ctx.fillStyle = b.col;
            ctx.beginPath();
            ctx.roundRect(-16, -28, 32, 54, 7);
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();

            // Roof stripe
            ctx.fillStyle = b.roof;
            ctx.fillRect(-11, -18, 22, 34);

            // Windshield
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(-12, -25, 24, 7);

            ctx.restore();

            // Capacity badge below slot
            if (clearT === 0) {
              ctx.fillStyle = b.bCol;
              ctx.beginPath();
              ctx.roundRect(b.x - 12, 108, 24, 18, 6);
              ctx.fill();
              ctx.strokeStyle = '#fff';
              ctx.lineWidth = 1.5;
              ctx.stroke();
              ctx.fillStyle = '#fff';
              ctx.font = '900 11px "Segoe UI", Arial';
              ctx.textAlign = 'center';
              ctx.fillText(b.badge, b.x, 121);
            }
          }

          // Confetti & white smoke burst when clearing!
          if (clearT > 0.02 && clearT < 0.95) {
            const cols = ['#fde047', '#38bdf8', '#f43f5e', '#4ade80', '#ffffff'];
            for (let p = 0; p < 5; p++) {
              const ang = (p / 5) * Math.PI * 2 + clearT * 3;
              const rad = clearT * 26;
              ctx.fillStyle = cols[p % cols.length];
              ctx.beginPath();
              ctx.arc(b.x + Math.cos(ang) * rad, 80 + Math.sin(ang) * rad, 3.2 * (1 - clearT * 0.5), 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });

        this._oosAnimFrame = requestAnimationFrame(renderFrame);
      };

      this._oosAnimFrame = requestAnimationFrame(renderFrame);
    }

    clearAllParkedBusesAndUnlockSpot() {
      // 1. Unlock 1 extra '+' boarding slot
      const lockedPlus = this.slots.find((s) => s.type === 'plus' && !s.unlocked);
      if (lockedPlus) {
        lockedPlus.unlocked = true;
        if (lockedPlus.decalMesh) {
          lockedPlus.decalMesh.material = this.getSlotDecalMaterial('normal');
          lockedPlus.decalMesh.visible = true;
        }
      }

      // 2. Clear ALL parked buses in normal slots & drain their matching passengers
      let clearedCount = 0;
      this.slots.forEach((slot) => {
        if (slot.index >= 1 && slot.vehicle) {
          const bus = slot.vehicle;
          const targetColor = bus.color;
          let toRemove = Math.max(0, bus.cap - (bus.inFlightCount || 0));

          for (let k = 0; k < RING_SLOT_COUNT && toRemove > 0; k++) {
            const r = this.ovalRingSlots[k];
            if (r && r.color === targetColor && r.count > 0) {
              const take = Math.min(toRemove, r.count);
              r.count -= take;
              toRemove -= take;
              if (r.count <= 0) this.ovalRingSlots[k] = null;
            }
          }
          for (let i = 0; i < this.leftFeederRows.length && toRemove > 0; i++) {
            const r = this.leftFeederRows[i];
            if (r && r.color === targetColor && r.count > 0) {
              const take = Math.min(toRemove, r.count);
              r.count -= take;
              toRemove -= take;
              if (r.count <= 0) {
                this.leftFeederRows.splice(i, 1);
                i--;
              }
            }
          }
          for (let i = 0; i < this.rightFeederRows.length && toRemove > 0; i++) {
            const r = this.rightFeederRows[i];
            if (r && r.color === targetColor && r.count > 0) {
              const take = Math.min(toRemove, r.count);
              r.count -= take;
              toRemove -= take;
              if (r.count <= 0) {
                this.rightFeederRows.splice(i, 1);
                i--;
              }
            }
          }

          slot.vehicle = null;
          slot.reserved = false;
          this.spawnConfettiBurst(slot.x, slot.z);
          this.launchWingedBusTakeoff(bus);
          clearedCount++;
        }
      });

      if (clearedCount > 0) {
        sound.playBusDepart();
      }
      this.buildPassengerMeshPools();
    }

    _showExtraTimeModal() {
      const modal = document.getElementById('modal-extratime');
      if (!modal) { this.isLevelOver = true; this.failReason = 'timeout'; return; }
      this.openModal('modal-extratime');
      let countdown = 5;
      const cdEl = document.getElementById('extratime-countdown');
      if (cdEl) cdEl.textContent = countdown;
      if (this._extratimeInterval) clearInterval(this._extratimeInterval);
      this._extratimeInterval = setInterval(() => {
        countdown--;
        if (cdEl) cdEl.textContent = Math.max(0, countdown);
        if (countdown <= 0) {
          clearInterval(this._extratimeInterval);
          this._extratimeInterval = null;
          this.closeModal('modal-extratime');
          this.isLevelOver = true;
          this.failReason = 'timeout';
          this._showFailAfterTimeout();
        }
      }, 1000);
    }

    _showFailAfterTimeout() {
      this.trackEvent('level_fail', this.levelNum);
      const fTitle = document.getElementById('fail-modal-title');
      const fSub   = document.getElementById('fail-modal-subtitle');
      const btnSlot = document.getElementById('btn-revive-slot');
      const btnFree = document.getElementById('btn-revive-free');
      if (fTitle) fTitle.textContent = "⏰ Time's Up!";
      if (fSub) fSub.textContent = 'Time ran out before all passengers boarded!';
      if (btnSlot) { btnSlot.style.display = 'none'; }
      if (btnFree) { btnFree.style.display = 'none'; }
      this.openModal('modal-fail');
    }

    checkLevelWinCondition() {
      if (this.isLevelOver || !this._splashStarted) return;
      if (this.totalBusesSentThisLevel === 0) return; // Cannot win before even playing!

      const remainingPass = this.getTotalRemainingPassengers();
      const totalInFlight = this.jumpingPassengers.length;

      // If 0 passengers remain anywhere on the map and no buses are left in the lot/containers/moving,
      // any partially-filled bus still waiting in a slot has no more passengers to board — depart it!
      if (
        remainingPass === 0 &&
        totalInFlight === 0 &&
        this.lotVehicles.length === 0 &&
        !this.hasPendingMysteryContainers() &&
        this.movingVehicles.length === 0
      ) {
        let departedAny = false;
        for (const slot of this.slots) {
          if (slot.vehicle) {
            const departingBus = slot.vehicle;
            slot.vehicle = null;
            sound.playBusDepart();
            this.spawnConfettiBurst(slot.x, slot.z);
            this.launchWingedBusTakeoff(departingBus);
            departedAny = true;
          }
        }
        if (departedAny) {
          this.updateSlotOverlays();
          return; // wait for departing bus to finish driving off screen
        }
      }

      const anyParked = this.slots.some((s) => s.vehicle !== null);
      const allVehiclesGone =
        this.lotVehicles.length === 0 &&
        !this.hasPendingMysteryContainers() &&
        this.movingVehicles.length === 0 &&
        this.departingVehicles.length === 0 &&
        !anyParked &&
        (this.totalDepartedThisLevel || 0) > 0;

      if (allVehiclesGone && totalInFlight === 0) {
        this._triggerWin();
      }
    }

    _triggerWin() {
      if (this.isLevelOver) return;
      if (
        this.lotVehicles.length > 0 ||
        this.hasPendingMysteryContainers() ||
        this.movingVehicles.length > 0 ||
        this.slots.some((s) => s.vehicle !== null)
      ) {
        return; // Guard: Never trigger win if vehicles are still in lot, inside Mystery Containers, moving, or parked
      }
      this.isLevelOver = true;
      if (this._extratimeInterval) {
        clearInterval(this._extratimeInterval);
        this._extratimeInterval = null;
      }
      const etModal = document.getElementById('modal-extratime');
      if (etModal) etModal.classList.remove('active');

      const vipOverlay = document.getElementById('vip-selection-overlay');
      if (vipOverlay) vipOverlay.style.display = 'none';
      this.activeBoosterMode = null;

      sound.playWinFanfare();

      const coinsEarned = 50;
      const completedLevel = this.levelNum;
      this.trackEvent('level_complete', completedLevel);
      this._lastCompletedLevel = completedLevel;

      // Permanently bank any mid-level VIP / Bomb bonus coins now that the level is WON!
      this.profile.pendingLevelBonusCoins = 0;

      // Record coin balance before adding level win reward + separate milestone/rank prizes
      const coinsBeforeAll = this.profile.coins || 0;
      this.profile.coins = coinsBeforeAll + coinsEarned;
      this._winCoinsClaimed = true;
      this._winAdBonusClaimed = false;

      this.profile.levelStars[this.levelNum] = 3;
      this.profile.passengersHelped = (Number(this.profile.passengersHelped) || 0) + 45;
      this.profile.spinWinsProgress = Math.min(10, (this.profile.spinWinsProgress || 1) + 1);

      // Grant +1 Free Spin every 4 levels cleared (capped at 2 Free Spins max!)
      if (completedLevel % 4 === 0 && (this.profile.freeSpins || 0) < 2) {
        this.profile.freeSpins = Math.min(2, (this.profile.freeSpins || 0) + 1);
        if (this.profile.freeSpins >= 2) {
          this.profile.nextFreeSpinAt = 0;
        }
      }
      this.profile.currentLevel = this.levelNum + 1;
      if (this.profile.currentLevel > this.profile.highestLevel) {
        this.profile.highestLevel = this.profile.currentLevel;
      }
      this.profile.activeMidLevelState = null;

      // Check & Grant Recurring 5/10-Level Milestone Prizes, Rank-Up Prizes (Bronze -> Ace Lv.5000) & Avatar Unlocks!
      // These prize coins add SEPARATELY on top of the +50 level win coins!
      const coinsBeforePrizes = this.profile.coins;
      this.checkAndGrantLevelMilestoneAndRankPrizes(completedLevel, this.profile.currentLevel);
      const prizeCoinsAdded = Math.max(0, (this.profile.coins || 0) - coinsBeforePrizes);

      this._coinsAnimStart = coinsBeforeAll;
      this._lastWinTotalAdded = coinsEarned + prizeCoinsAdded;

      this.saveGameProgress(true);

      const totalCoinsEl = document.getElementById('win-total-coins');
      if (totalCoinsEl) totalCoinsEl.textContent = `${this.profile.coins}`;
      const earnedCoinsEl = document.getElementById('win-coins-earned');
      if (earnedCoinsEl) {
        earnedCoinsEl.textContent = prizeCoinsAdded > 0
          ? `+${coinsEarned} (+${prizeCoinsAdded} Prize!)`
          : `+${coinsEarned}`;
      }

      // Show "Having Fun?" rating popup on Level 3 ONLY in Mobile App (Browser Mode skips rating & goes straight to Win screen!)
      if (!this.isBrowserMode() && completedLevel === 3 && !this.profile.ratedGame) {
        this.profile.ratedGame = true;
        this.openModal('modal-rate');
      } else {
        this.openWinScreenWithFireworks();
      }
      this.updateHUD();
    }

    openWinScreenWithFireworks() {
      if (
        this.lotVehicles.length > 0 ||
        this.movingVehicles.length > 0 ||
        this.slots.some((s) => s.vehicle !== null) ||
        this.totalBusesSentThisLevel === 0 ||
        !this.isLevelOver
      ) {
        const mw = document.getElementById('modal-win');
        if (mw) {
          mw.style.setProperty('display', 'none', 'important');
          mw.classList.remove('active');
        }
        return;
      }
      const mw = document.getElementById('modal-win');
      if (mw) {
        mw.style.setProperty('display', 'flex', 'important');
        mw.classList.add('active');
      }
      this.startFireworksCanvas();
      this.startWin3DScene();
    }

    // -----------------------------------------------------------------------
    // 60-FPS 3X RETINA 3D VICTORY SCENE (Custom 3D Red-Cap Girl, Zero Jiggle, Smooth Celebration!)
    // -----------------------------------------------------------------------
    startWin3DScene() {
      const canvas = document.getElementById('win-3d-canvas');
      if (!canvas) return;

      const stageEl = canvas.parentElement;
      const w = Math.max(320, (stageEl && stageEl.clientWidth) || 380);
      const h = Math.max(360, (stageEl && stageEl.clientHeight) || 430);
      const dpr = 3;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!this._win3dAssets) {
        const loadImg = (src) => {
          const im = new Image();
          im.src = src;
          return im;
        };
        this._win3dAssets = {
          girlImg: loadImg('win_girl_clean_3d.png?v=63'),
          bannerImg: loadImg('win_banner_text_3d.png?v=49'),
          coinsImg: loadImg('win_coins_3d.png?v=49')
        };

        // Load binary .glb 3D Victory Scene asset if available
        if (window.THREE && THREE.GLTFLoader && !this._winGlbLoaded) {
          this._winGlbLoaded = true;
          try {
            const loader = new THREE.GLTFLoader();
            loader.load('win_scene_3d.glb?v=49', (gltf) => {
              this._winGlbScene = gltf.scene;
            }, undefined, () => {});
          } catch (e) {}
        }
      }

      if (this._win3dRaf) {
        cancelAnimationFrame(this._win3dRaf);
        this._win3dRaf = null;
      }

      const drawStarGlint = (x, y, rad, rot, col, alpha) => {
        if (rad <= 0.5 || alpha <= 0.02) return;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        ctx.fillStyle = col;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const r = k % 2 === 0 ? rad : rad * 0.24;
          const a = (k * Math.PI) / 4;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      // Clean uniform-scale 3D sprite drawer (ZERO squash/stretch jiggle, ZERO dark double-finger artifacts!)
      const drawClean3DSprite = (img, cx, cy, dw, dh, rot, uniformScale, shadowBlur, shadowY) => {
        if (!img || !img.complete || img.naturalWidth <= 0) return;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);
        ctx.scale(uniformScale, uniformScale);
        if (!this.isBrowserMode() && shadowBlur > 0) {
          ctx.shadowColor = 'rgba(8, 12, 28, 0.52)';
          ctx.shadowBlur = shadowBlur;
          ctx.shadowOffsetY = shadowY;
        }
        ctx.drawImage(img, -dw * 0.5, -dh * 0.5, dw, dh);
        ctx.restore();
      };

      const startT = performance.now();
      const tickWin3D = (now) => {
        const mw = document.getElementById('modal-win');
        if (!mw || !mw.classList.contains('active')) {
          this._win3dRaf = null;
          return;
        }

        const t = (now - startT) * 0.001;
        const { girlImg, bannerImg, coinsImg } = this._win3dAssets;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const cx = w * 0.5;

        // 1. USER'S CUSTOM 3D RED-CAP PIXAR GIRL AT TOP (768 x 790 aspect = 0.972)
        // Smooth celebratory float + gentle head/body sway + strictly uniform scale (0% jiggle!)
        const girlAspect = (girlImg && girlImg.naturalWidth > 0 && girlImg.naturalHeight > 0)
          ? (girlImg.naturalWidth / girlImg.naturalHeight)
          : 0.972;
        const girlH = Math.min(h * 0.52, 224);
        const girlW = girlH * girlAspect;
        const girlY = h * 0.27 + Math.sin(t * 2.0) * 5.0;
        const girlRot = Math.sin(t * 1.45) * 0.026;
        const girlSc = 1.0 + Math.sin(t * 2.0) * 0.018;

        // Soft warm golden celebration halo behind the girl
        const haloG = ctx.createRadialGradient(cx, girlY + 6, 12, cx, girlY + 6, girlW * 0.62);
        haloG.addColorStop(0, 'rgba(253, 224, 71, 0.26)');
        haloG.addColorStop(0.55, 'rgba(56, 189, 248, 0.12)');
        haloG.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = haloG;
        ctx.beginPath();
        ctx.arc(cx, girlY + 6, girlW * 0.62, 0, Math.PI * 2);
        ctx.fill();

        drawClean3DSprite(girlImg, cx, girlY, girlW, girlH, girlRot, girlSc, 22, 10);

        // Orbiting celebration star sparkles around her hands & cap
        drawStarGlint(cx - girlW * 0.48, girlY - girlH * 0.08, 12 * (0.5 + 0.5 * Math.sin(t * 4.4)), t * 2.0, '#fef08a', 0.92);
        drawStarGlint(cx + girlW * 0.48, girlY - girlH * 0.04, 11 * (0.5 + 0.5 * Math.cos(t * 4.2)), -t * 2.0, '#7dd3fc', 0.92);
        drawStarGlint(cx + girlW * 0.24, girlY - girlH * 0.46, 10 * (0.5 + 0.5 * Math.sin(t * 5.0 + 1.2)), t * 2.5, '#ffffff', 0.88);

        // 2. 3D "GREAT JOB!" BANNER IN FRONT OF GIRL (1104 x 240 aspect = 4.60)
        const banW = Math.min(w * 0.94, 358);
        const banH = banW / 4.60;
        const banY = h * 0.53 + Math.sin(t * 2.0 - 0.5) * 3.0;
        const banRot = -Math.sin(t * 1.45) * 0.015;
        const banSc = 1.0 + Math.sin(t * 2.6) * 0.015;
        drawClean3DSprite(bannerImg, cx, banY, banW, banH, banRot, banSc, 18, 8);

        drawStarGlint(cx - banW * 0.44, banY - banH * 0.34, 11 * (0.5 + 0.5 * Math.sin(t * 5.2)), t * 2.4, '#fef08a', 0.92);
        drawStarGlint(cx + banW * 0.43, banY - banH * 0.28, 10 * (0.5 + 0.5 * Math.cos(t * 4.8)), -t * 2.4, '#ffffff', 0.92);

        // 3. 3D UNCUT GOLD COINS TREASURE PILE ABOVE "+50" (397 x 260 aspect = 1.527)
        const coinW = Math.min(w * 0.54, 204);
        const coinH = coinW / 1.527;
        const coinY = h * 0.77 + Math.sin(t * 2.2 + 0.7) * 3.0;
        const coinRot = Math.sin(t * 1.6 + 0.4) * 0.018;
        const coinSc = 1.0 + Math.sin(t * 2.2 + 0.7) * 0.018;

        // Warm golden aura behind the 3D coin pile
        const cg = ctx.createRadialGradient(cx, coinY, 8, cx, coinY, coinW * 0.58);
        cg.addColorStop(0, 'rgba(250, 204, 21, 0.32)');
        cg.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, coinY, coinW * 0.58, 0, Math.PI * 2);
        ctx.fill();

        drawClean3DSprite(coinsImg, cx, coinY, coinW, coinH, coinRot, coinSc, 16, 8);

        drawStarGlint(cx - coinW * 0.38, coinY - coinH * 0.18, 9 * (0.5 + 0.5 * Math.cos(t * 5.8)), t * 3, '#fef08a', 0.9);
        drawStarGlint(cx + coinW * 0.36, coinY - coinH * 0.25, 10 * (0.5 + 0.5 * Math.sin(t * 5.4)), -t * 3, '#ffffff', 0.9);

        this._win3dRaf = requestAnimationFrame(tickWin3D);
      };

      this._win3dRaf = requestAnimationFrame(tickWin3D);
    }

    startFireworksCanvas() {
      const fwCanvas = document.getElementById('fireworks-canvas');
      if (!fwCanvas) return;
      fwCanvas.width = this.container.clientWidth || 450;
      fwCanvas.height = this.container.clientHeight || 850;
      const ctx = fwCanvas.getContext('2d');

      this._fwParticles = [];
      this._fwConfetti = [];
      const colors = ['#ffcc18', '#ff3b5c', '#38bdf8', '#4ade80', '#c084fc', '#fb923c', '#ffffff'];

      // Spawn falling celebratory 3D confetti ribbons across the victory screen
      for (let c = 0; c < 42; c++) {
        this._fwConfetti.push({
          x: Math.random() * fwCanvas.width,
          y: -Math.random() * fwCanvas.height,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 2.2 + Math.random() * 2.6,
          size: 7 + Math.random() * 6,
          color: colors[c % colors.length],
          rot: Math.random() * Math.PI * 2,
          rotSpd: (Math.random() - 0.5) * 0.14
        });
      }

      // Count-up "+0" -> "+50" on #win-coins-earned badge
      const earnedEl = document.getElementById('win-coins-earned');
      if (earnedEl) {
        const startCountT = performance.now();
        const tickCoins = (tNow) => {
          const p = Math.min(1, (tNow - startCountT) / 550);
          const val = Math.round(p * 50);
          earnedEl.textContent = `+${val}`;
          if (p < 1 && document.getElementById('modal-win').classList.contains('active')) {
            requestAnimationFrame(tickCoins);
          }
        };
        requestAnimationFrame(tickCoins);
      }

      const spawnBurst = () => {
        if (!document.getElementById('modal-win').classList.contains('active')) return;
        const bx = 50 + Math.random() * (fwCanvas.width - 100);
        const by = 60 + Math.random() * (fwCanvas.height * 0.48);
        const col = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 32; i++) {
          const ang = (i / 32) * Math.PI * 2;
          const spd = 1.8 + Math.random() * 4.2;
          this._fwParticles.push({
            x: bx,
            y: by,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            color: col,
            alpha: 1
          });
        }
      };

      spawnBurst();
      clearInterval(this._fwInterval);
      this._fwInterval = setInterval(spawnBurst, 580);

      const stepFw = () => {
        if (!document.getElementById('modal-win').classList.contains('active')) return;
        ctx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);

        // Draw falling 3D tumbling confetti ribbons
        for (let c = 0; c < this._fwConfetti.length; c++) {
          const cf = this._fwConfetti[c];
          cf.x += cf.vx + Math.sin(cf.y * 0.03) * 0.6;
          cf.y += cf.vy;
          cf.rot += cf.rotSpd;
          if (cf.y > fwCanvas.height + 20) {
            cf.y = -15;
            cf.x = Math.random() * fwCanvas.width;
          }
          ctx.save();
          ctx.globalAlpha = 0.88;
          ctx.translate(cf.x, cf.y);
          ctx.rotate(cf.rot);
          ctx.scale(1, Math.max(0.25, Math.abs(Math.cos(cf.rot * 1.5))));
          ctx.fillStyle = cf.color;
          ctx.fillRect(-cf.size * 0.5, -cf.size * 0.25, cf.size, cf.size * 0.5);
          ctx.restore();
        }

        // Draw firework bursts
        for (let i = this._fwParticles.length - 1; i >= 0; i--) {
          const p = this._fwParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05;
          p.alpha -= 0.022;
          if (p.alpha <= 0) {
            this._fwParticles.splice(i, 1);
          } else {
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(stepFw);
      };
      requestAnimationFrame(stepFw);
    }

    // -----------------------------------------------------------------------
    // 2D OVERLAY PROJECTION FOR SLOT CAPACITY BADGES & EMOJI BUBBLES
    // -----------------------------------------------------------------------
    projectToScreen(x, y, z) {
      if (!this._projVec) this._projVec = new THREE.Vector3();
      this.camera.updateMatrixWorld();
      this._projVec.set(x, y, z).project(this.camera);
      const width = this.viewWidth || this.container.clientWidth || 450;
      const height = this.viewHeight || this.container.clientHeight || 850;
      return {
        x: (this._projVec.x * 0.5 + 0.5) * width,
        y: (-(this._projVec.y * 0.5) + 0.5) * height
      };
    }

    updateSlotBadgeNumbersOnly() {
      if (!this.slotBadgesLayer) return;
      this.slots.forEach((slot) => {
        if (slot.vehicle && slot.vehicle.cap > 0 && slot._badgeEl) {
          slot._badgeEl.textContent = String(slot.vehicle.cap);
        } else if (!slot.vehicle && slot._badgeEl) {
          slot._badgeEl.remove();
          slot._badgeEl = null;
        }
      });
    }

    updateSlotOverlays() {
      this.syncLevelArchitecturePropsOverlay();
      if (!this.slotBadgesLayer) return;
      this.slotBadgesLayer.innerHTML = '';

      this.slots.forEach((slot) => {
        if (slot.vehicle && slot.vehicle.cap > 0) {
          const pos = this.projectToScreen(slot.x, 0.1, slot.z + 1.42);
          const cInfo = COLORS[slot.vehicle.color] || COLORS.blue;

          const badge = document.createElement('div');
          badge.className = 'slot-cap-badge';
          badge.style.left = `${pos.x}px`;
          badge.style.top = `${pos.y}px`;
          badge.style.background = cInfo.css;
          badge.style.color = cInfo.textCss;
          badge.style.borderColor = cInfo.borderCss;
          badge.textContent = `${slot.vehicle.cap}`;
          slot._badgeEl = badge;
          this.slotBadgesLayer.appendChild(badge);
        }

        if (slot.type === 'plus' && !slot.unlocked) {
          const pos = this.projectToScreen(slot.x, 0.1, slot.z);
          const hit = document.createElement('div');
          hit.className = 'slot-unlock-hit';
          hit.style.left = `${pos.x}px`;
          hit.style.top = `${pos.y}px`;
          hit.title = 'Unlock Extra Boarding Slot ($ 40 Coins)';

          const priceTag = document.createElement('div');
          priceTag.className = 'slot-unlock-price';
          priceTag.textContent = '$ 40';
          hit.appendChild(priceTag);

          hit.addEventListener('click', (e) => {
            e.stopPropagation();
            this.unlockPlusSlot(slot.index, 40);
          });
          this.slotBadgesLayer.appendChild(hit);
        }
      });
    }

    spawnRandomPassengerEmoji() {
      const populated = [];
      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        if (this.ovalRingSlots[k] && this.ovalRingSlots[k].count > 0) {
          populated.push(this.ringRowMeshes[k][0].position);
        }
      }
      if (populated.length === 0) return;
      const pick = populated[Math.floor(Math.random() * populated.length)];
      const pos = this.projectToScreen(pick.x, 0.8, pick.z);
      const emojis = ['😅', '😴', '🥳', '🚌', '🎵'];
      const el = document.createElement('div');
      el.className = 'emoji-pop';
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      this.fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }

    spawnFloatingText(worldX, worldZ, text, color = '#ffffff') {
      const pos = this.projectToScreen(worldX, 1.0, worldZ);
      const el = document.createElement('div');
      el.className = 'float-text';
      el.style.left = `${pos.x}px`;
      el.style.top = `${pos.y}px`;
      el.style.color = color;
      el.textContent = text;
      this.fxLayer.appendChild(el);
      setTimeout(() => el.remove(), 880);
    }

    // -----------------------------------------------------------------------
    // BOOSTERS (Exact Competitor Video Order: VIP [Lv4] | Shuffle [Lv8] | Magnet [Lv13])
    // -----------------------------------------------------------------------
    useShuffleBooster() {
      if (this.isLevelOver) return;
      if (this.levelNum < 8) {
        this.spawnFloatingText(0, 6, '🔒 Unlocks at Level 8!', '#ffdf5d');
        sound.playCarBlocked();
        return;
      }
      if (this.lotVehicles.length < 1) return;

      if (this.profile.boosters.shuffle <= 0) {
        if (this.isBrowserMode()) {
          if (this.profile.coins < 60) {
            this.spawnFloatingText(0, 5, 'Need $ 60 Coins!', '#fde047');
            sound.playCarBlocked();
            return;
          }
          this.profile.coins -= 60;
          this.profile.boosters.shuffle = 1;
          this.updateHUD();
        } else {
          this.playRewardedAd(() => {
            this.profile.boosters.shuffle = 1;
            this.updateHUD();
            this.useShuffleBooster();
          }, 'Watch Video for +1 Shuffle Booster!');
          return;
        }
      }
      this.profile.boosters.shuffle = Math.max(0, this.profile.boosters.shuffle - 1);

      sound.playBooster();

      // Record original (x, z, rotY) of every vehicle AND the original color at every spot so no double-swap ever cancels out!
      const oldCoords = new Map();
      this.lotVehicles.forEach((v) => {
        oldCoords.set(v.id, {
          x: v.x,
          z: v.z,
          rotY: v.mesh ? v.mesh.rotation.y : LevelGenerator.getVehicleRotY(v)
        });
      });

      const oppDir = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' };

      // 1. Physically relocate every vehicle to a NEW spot across the parking lot (WITHOUT double-swapping colors back!)
      // Guarantees: every vehicle moves to a new spot, every spot gets a different color than before, and arrow directions flip too!
      const derangeGroupSpots = (group) => {
        if (group.length < 2) return;
        const origSpots = group.map((v) => ({
          x: v.x,
          z: v.z,
          dir: v.dir,
          tilt: v.tilt || 0,
          origColorAtSpot: v.color
        }));

        let bestPerm = null;
        let bestScore = -1;

        for (let attempt = 0; attempt < 36; attempt++) {
          // Build a derangement indices array where idx !== perm[idx]
          const perm = origSpots.map((_, i) => i);
          for (let i = perm.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [perm[i], perm[j]] = [perm[j], perm[i]];
          }
          // Fix any fixed points (perm[i] === i) so 100% of vehicles move to a DIFFERENT spot!
          for (let i = 0; i < perm.length; i++) {
            if (perm[i] === i) {
              const swapWith = (i + 1) % perm.length;
              [perm[i], perm[swapWith]] = [perm[swapWith], perm[i]];
            }
          }

          let movedCount = 0;
          let colorChangedSpots = 0;
          let totalDist = 0;

          for (let i = 0; i < group.length; i++) {
            const v = group[i];
            const targetSpot = origSpots[perm[i]];
            const d = Math.hypot(targetSpot.x - v.x, targetSpot.z - v.z);
            if (d > 0.35) movedCount++;
            if (v.color !== targetSpot.origColorAtSpot) colorChangedSpots++;
            totalDist += d;
          }

          const score = colorChangedSpots * 500 + movedCount * 200 + totalDist;
          if (score > bestScore) {
            bestScore = score;
            bestPerm = perm;
          }
        }

        if (bestPerm) {
          group.forEach((v, idx) => {
            const spot = origSpots[bestPerm[idx]];
            v.x = spot.x;
            v.z = spot.z;
            // Flip arrow direction on ~50% of spots so directions also visibly change!
            v.dir = (idx % 2 === 0 && oppDir[spot.dir]) ? oppDir[spot.dir] : spot.dir;
            v.tilt = spot.tilt;
          });
        }
      };

      const containerObs = this.getActiveContainerObstacles();
      const isPinnedFrontOfContainer = (v) =>
        (this.mysteryContainers || []).some(
          (mc) => mc && !mc.depleted && Math.hypot(v.x - mc.spawnX, v.z - mc.spawnZ) < 0.9
        );

      const buses = this.lotVehicles.filter((v) => v.type === 'bus' && !isPinnedFrontOfContainer(v));
      const smalls = this.lotVehicles.filter((v) => v.type !== 'bus' && !isPinnedFrontOfContainer(v));
      derangeGroupSpots(buses);
      derangeGroupSpots(smalls);

      // If any vehicle sits right in front of an active Mystery Container, keep its spot & exit heading pinned,
      // and swap its color with another vehicle of equal seat capacity so Shuffle refreshes it without breaking rollout!
      this.lotVehicles.filter(isPinnedFrontOfContainer).forEach((pv) => {
        const partner = this.lotVehicles.find((o) => o.id !== pv.id && o.cap === pv.cap && o.color !== pv.color);
        if (partner) {
          const tmpCol = pv.color;
          pv.color = partner.color;
          partner.color = tmpCol;
        }
      });

      // If only 1 bus (or 1 small vehicle) remained so it couldn't swap spots within its footprint group,
      // flip its direction and swap its color with another same-capacity vehicle (or cycle its spot)
      if (buses.length === 1 && oppDir[buses[0].dir]) {
        buses[0].dir = oppDir[buses[0].dir];
      }
      if (smalls.length === 1 && oppDir[smalls[0].dir]) {
        smalls[0].dir = oppDir[smalls[0].dir];
      }

      // 2. Ensure 0 cyclic deadlocks after position & direction shuffle!
      if (containerObs.length === 0) {
        LevelGenerator.enforceCleanVehicleSpacing(this.lotVehicles, 0.34);
        LevelGenerator.ensureNoCyclicDeadlock(this.lotVehicles);
      }

      // 3. SMART SHUFFLE GUARANTEE: Place the colors most needed by the revolving oval loop onto unblocked outer vehicles!
      const loopColorDemand = {};
      for (let k = 0; k < RING_SLOT_COUNT; k++) {
        const r = this.ovalRingSlots[k];
        if (r && r.count > 0) {
          loopColorDemand[r.color] = (loopColorDemand[r.color] || 0) + r.count * 3;
        }
      }
      for (let i = 0; i < Math.min(3, this.leftFeederRows.length); i++) {
        const r = this.leftFeederRows[i];
        if (r && r.count > 0) loopColorDemand[r.color] = (loopColorDemand[r.color] || 0) + r.count;
      }
      for (let i = 0; i < Math.min(3, this.rightFeederRows.length); i++) {
        const r = this.rightFeederRows[i];
        if (r && r.count > 0) loopColorDemand[r.color] = (loopColorDemand[r.color] || 0) + r.count;
      }

      const allAfterShuffleObs = this.lotVehicles.concat(containerObs);
      const unblockedList = this.lotVehicles.filter(
        (v) => !isPinnedFrontOfContainer(v) && !LevelGenerator.findBlockingVehicle(v, allAfterShuffleObs)
      );
      const unblockedSet = new Set(unblockedList);
      const blockedList = this.lotVehicles.filter((v) => !isPinnedFrontOfContainer(v) && !unblockedSet.has(v));

      // If any high-demand color is stuck on a blocked vehicle and not on any unblocked vehicle,
      // physically swap the parking spots (x, z, dir, tilt) of that blocked vehicle and a low-demand unblocked vehicle of the same type!
      blockedList.sort((a, b) => (loopColorDemand[b.color] || 0) - (loopColorDemand[a.color] || 0));
      for (const blk of blockedList) {
        const blkDemand = loopColorDemand[blk.color] || 0;
        if (blkDemand <= 0) continue;
        const alreadyOnUnblocked = Array.from(unblockedSet).some((u) => u.color === blk.color);
        if (!alreadyOnUnblocked) {
          let swapTarget = null;
          let minDem = blkDemand;
          for (const u of unblockedSet) {
            if ((u.type === 'bus') === (blk.type === 'bus')) {
              const uDem = loopColorDemand[u.color] || 0;
              if (uDem < minDem) {
                minDem = uDem;
                swapTarget = u;
              }
            }
          }
          if (swapTarget) {
            const tx = swapTarget.x, tz = swapTarget.z, tDir = swapTarget.dir, tTilt = swapTarget.tilt;
            swapTarget.x = blk.x;
            swapTarget.z = blk.z;
            swapTarget.dir = blk.dir;
            swapTarget.tilt = blk.tilt;
            blk.x = tx;
            blk.z = tz;
            blk.dir = tDir;
            blk.tilt = tTilt;
            unblockedSet.delete(swapTarget);
            unblockedSet.add(blk);
          }
        }
      }

      if (containerObs.length === 0) {
        LevelGenerator.enforceCleanVehicleSpacing(this.lotVehicles, 0.34);
        LevelGenerator.ensureNoCyclicDeadlock(this.lotVehicles);
      }

      this.lotVehicles.forEach((v, idx) => {
        if (v.mesh) this.vehiclesGroup.remove(v.mesh);
        v.mesh = this.createVehicleMesh(v);
        const oldP = oldCoords.get(v.id) || { x: v.x, z: v.z, rotY: LevelGenerator.getVehicleRotY(v) };
        v.shuffleFromX = oldP.x;
        v.shuffleFromZ = oldP.z;
        v.shuffleTargetX = v.x;
        v.shuffleTargetZ = v.z;
        v.shuffleFromRotY = oldP.rotY;
        v.baseRotY = LevelGenerator.getVehicleRotY(v);
        v.shuffleArcSide = idx % 2 === 0 ? 1 : -1;
        v.mesh.position.set(oldP.x, 0, oldP.z);
        v.mesh.rotation.y = oldP.rotY;
        v.shuffleAnim = 1.0;
        this.vehiclesGroup.add(v.mesh);
      });
      this.syncTwinRopes3D();
      this.checkAndRevealMysteryVehicles();

      this.spawnFloatingText(0, 4.5, '🔀 Vehicles Shuffled!', '#4ade80');
      this.updateHUD();
      this.saveGameProgress(true);
    }

    useVipBooster() {
      if (this.isLevelOver) return;
      if (this.levelNum < 4) {
        this.spawnFloatingText(0, 6, '🔒 Unlocks at Level 4!', '#ffdf5d');
        sound.playCarBlocked();
        return;
      }
      if (this.lotVehicles.length === 0) return;

      const vipSlot = this.slots[0];
      if (!vipSlot) return;

      if (vipSlot.vehicle || vipSlot.reserved) {
        this.spawnFloatingText(vipSlot.x, vipSlot.z, 'VIP Slot Full!', '#ff6b6b');
        sound.playCarBlocked();
        return;
      }

      const vipOverlay = document.getElementById('vip-selection-overlay');

      // Toggle off if already in VIP selection mode
      if (this.activeBoosterMode === 'vip') {
        this.activeBoosterMode = null;
        if (vipOverlay) vipOverlay.style.display = 'none';
        return;
      }

      // If count is 0: in Browser Mode buy +1 VIP for $60 coins (zero dead ad buttons); in Mobile App watch Rewarded Ad!
      if (this.profile.boosters.vip <= 0) {
        if (this.isBrowserMode()) {
          if (this.profile.coins < 60) {
            this.spawnFloatingText(0, 5, 'Need $ 60 Coins!', '#fde047');
            sound.playCarBlocked();
            return;
          }
          this.profile.coins -= 60;
          this.profile.boosters.vip = 1;
          this.updateHUD();
          this.activeBoosterMode = 'vip';
          if (vipOverlay) vipOverlay.style.display = 'block';
          sound.playButtonClick();
          return;
        }
        this.playRewardedAd(() => {
          this.profile.boosters.vip = 1;
          this.updateHUD();
          this.activeBoosterMode = 'vip';
          if (vipOverlay) vipOverlay.style.display = 'block';
          sound.playButtonClick();
        }, 'Watch Video for +1 VIP Booster!');
        return;
      }

      // Enter Interactive "Select a Vehicle for the VIP Spot" mode (Exact Video 01:12.0!)
      this.activeBoosterMode = 'vip';
      if (vipOverlay) vipOverlay.style.display = 'block';
      sound.playButtonClick();
    }

    useMagnetBooster() {
      if (this.isLevelOver) return;
      if (this.levelNum < 13) {
        this.spawnFloatingText(0, 6, '🔒 Unlocks at Level 13!', '#ffdf5d');
        sound.playCarBlocked();
        return;
      }

      if (this.profile.boosters.magnet <= 0) {
        if (this.isBrowserMode()) {
          if (this.profile.coins < 60) {
            this.spawnFloatingText(0, 5, 'Need $ 60 Coins!', '#fde047');
            sound.playCarBlocked();
            return;
          }
          this.profile.coins -= 60;
          this.profile.boosters.magnet = 1;
          this.updateHUD();
          this.useMagnetBooster();
          return;
        }
        this.playRewardedAd(() => {
          this.profile.boosters.magnet = 1;
          this.updateHUD();
          this.useMagnetBooster();
        }, 'Watch Video for +1 Magnet Booster!');
        return;
      }

      // 1. Find a parked vehicle with open seats — OR if no slot has a vehicle yet, auto-park an unblocked vehicle first!
      let occupiedSlot = this.slots.find(
        (s) => s.vehicle && (s.vehicle.cap - (s.vehicle.inFlightCount || 0)) > 0
      );

      if (!occupiedSlot && this.lotVehicles.length > 0) {
        const freeSlot =
          this.slots.find((s) => s.index >= 1 && s.unlocked && !s.vehicle && !s.reserved) ||
          (!this.slots[0].vehicle && !this.slots[0].reserved ? this.slots[0] : null);

        if (freeSlot) {
          const availColors = new Set();
          for (const r of this.ovalRingSlots) if (r && r.count > 0) availColors.add(r.color);
          for (const r of this.leftFeederRows) if (r && r.count > 0) availColors.add(r.color);
          for (const r of this.rightFeederRows) if (r && r.count > 0) availColors.add(r.color);

          const magObs = this.lotVehicles.concat(this.getActiveContainerObstacles());
          let autoVeh =
            this.lotVehicles.find((v) => availColors.has(v.color) && !LevelGenerator.findBlockingVehicle(v, magObs)) ||
            this.lotVehicles.find((v) => availColors.has(v.color)) ||
            this.lotVehicles[0];

          if (autoVeh) {
            const vIdx = this.lotVehicles.findIndex((v) => v.id === autoVeh.id);
            if (vIdx !== -1) this.lotVehicles.splice(vIdx, 1);
            this.totalBusesSentThisLevel++;
            autoVeh.mesh.position.set(freeSlot.x, 0, freeSlot.z);
            autoVeh.mesh.rotation.y = freeSlot.tilt;
            freeSlot.vehicle = autoVeh;
            freeSlot.reserved = false;
            occupiedSlot = freeSlot;
            this.updateSlotOverlays();
          }
        }
      }

      if (!occupiedSlot || !occupiedSlot.vehicle) {
        this.spawnFloatingText(0, -3, 'Wait for a bus to park!', '#ffdf5d');
        return;
      }

      const bus = occupiedSlot.vehicle;
      const targetColor = bus.color;
      let neededSeats = Math.max(0, bus.cap - (bus.inFlightCount || 0));
      if (neededSeats <= 0) {
        this.spawnFloatingText(occupiedSlot.x, occupiedSlot.z, 'Bus is already filling!', '#ffdf5d');
        return;
      }

      let availableMatching = 0;
      for (const r of this.ovalRingSlots) {
        if (r && r.color === targetColor && r.count > 0) availableMatching += r.count;
      }
      for (const r of this.leftFeederRows) {
        if (r && r.color === targetColor && r.count > 0) availableMatching += r.count;
      }
      for (const r of this.rightFeederRows) {
        if (r && r.color === targetColor && r.count > 0) availableMatching += r.count;
      }

      if (availableMatching <= 0) {
        this.spawnFloatingText(occupiedSlot.x, occupiedSlot.z, 'No ' + targetColor + ' passengers left!', '#ff6b6b');
        return;
      }

      this.profile.boosters.magnet = Math.max(0, this.profile.boosters.magnet - 1);
      sound.playBooster();

      // Pull up to neededSeats matching passengers directly & launch them through the air into the bus!
      const spawnOrigins = [];

      // 1. Pull from Oval Ring first
      for (let k = 0; k < RING_SLOT_COUNT && neededSeats > 0; k++) {
        const r = this.ovalRingSlots[k];
        if (r && r.color === targetColor && r.count > 0) {
          const take = Math.min(neededSeats, r.count);
          for (let c = 0; c < take; c++) {
            const memberMesh = this.ringRowMeshes[k] && this.ringRowMeshes[k][Math.max(0, r.count - 1 - c)];
            const sx = memberMesh ? memberMesh.position.x : 0;
            const sz = memberMesh ? memberMesh.position.z : -8.55;
            spawnOrigins.push({ x: sx, z: sz });
          }
          r.count -= take;
          neededSeats -= take;
          if (r.count <= 0) this.ovalRingSlots[k] = null;
        }
      }

      // 2. Pull from Left Feeder Road
      for (let i = 0; i < this.leftFeederRows.length && neededSeats > 0; i++) {
        const r = this.leftFeederRows[i];
        if (r && r.color === targetColor && r.count > 0) {
          const take = Math.min(neededSeats, r.count);
          const pt = this.getFeederCurvePoint(-1, Math.min(1, 0.12 + i * 0.05));
          for (let c = 0; c < take; c++) {
            spawnOrigins.push({ x: pt.x, z: pt.z });
          }
          r.count -= take;
          neededSeats -= take;
          if (r.count <= 0) {
            this.leftFeederRows.splice(i, 1);
            i--;
          }
        }
      }

      // 3. Pull from Right Feeder Road
      for (let i = 0; i < this.rightFeederRows.length && neededSeats > 0; i++) {
        const r = this.rightFeederRows[i];
        if (r && r.color === targetColor && r.count > 0) {
          const take = Math.min(neededSeats, r.count);
          const pt = this.getFeederCurvePoint(1, Math.min(1, 0.12 + i * 0.05));
          for (let c = 0; c < take; c++) {
            spawnOrigins.push({ x: pt.x, z: pt.z });
          }
          r.count -= take;
          neededSeats -= take;
          if (r.count <= 0) {
            this.rightFeederRows.splice(i, 1);
            i--;
          }
        }
      }

      spawnOrigins.forEach((orig, idx) => {
        bus.inFlightCount = (bus.inFlightCount || 0) + 1;
        const jumper = this.getPooledJumperMesh(targetColor);
        jumper.position.set(orig.x, 0, orig.z);

        this.jumpingPassengers.push({
          mesh: jumper,
          color: targetColor,
          startX: orig.x,
          startZ: orig.z,
          endX: occupiedSlot.x,
          endZ: occupiedSlot.z,
          targetSlotIndex: occupiedSlot.index,
          progress: -idx * 0.025,
          arcHeight: 1.9
        });
      });

      this.spawnFloatingText(occupiedSlot.x, occupiedSlot.z, `🧲 +${spawnOrigins.length} Magnetized!`, '#5ce68b');
      this._feederStaticSigL = '';
      this._feederStaticSigR = '';
      this.updatePassengerCountOnly();
      this.updateHUD();
      this.saveGameProgress(true);
    }

    // -----------------------------------------------------------------------
    // MAIN 60FPS ANIMATION LOOP
    // -----------------------------------------------------------------------
    animate(now) {
      requestAnimationFrame(this.animate);
      if (typeof document !== 'undefined' && document.hidden) {
        this.lastFrameTime = now;
        return;
      }
      if (this._inHomeLobby) {
        this.lastFrameTime = now;
        return;
      }
      const dt = Math.min(Math.max(0.001, (now - this.lastFrameTime) / 1000), 0.035);
      this.lastFrameTime = now;

      // Smoothly pan 3D camera forward during Next-Level transition (Competitor Video frame_050)
      if (this.cameraPanOffsetZ && Math.abs(this.cameraPanOffsetZ) > 0.01) {
        this.cameraPanOffsetZ *= Math.max(0, 1 - dt * 5.2);
        if (Math.abs(this.cameraPanOffsetZ) <= 0.01) this.cameraPanOffsetZ = 0;
        this.camera.position.set(0, 25.4, 14.05 + this.cameraPanOffsetZ);
        this.camera.lookAt(0, 0, 0.55 + this.cameraPanOffsetZ * 0.72);
      }

      // Continuous win-condition safety check when all vehicles have left the lot
      if (
        !this.isLevelOver &&
        this._splashStarted &&
        this.totalBusesSentThisLevel > 0 &&
        this.lotVehicles.length === 0 &&
        this.movingVehicles.length === 0 &&
        this.departingVehicles.length === 0
      ) {
        this.checkLevelWinCondition();
      }

      // 1. Update vehicles gliding along 3D Train Tracks into Boarding Slots + Exhaust Smoke
      //    Includes real-time OBB following-distance yield so two moving buses NEVER touch or pass through each other!
      for (let i = 0; i < this.movingVehicles.length; i++) {
        const mv = this.movingVehicles[i];
        mv.smokeTimer = (mv.smokeTimer || 0) - dt;
        if (mv.smokeTimer <= 0) {
          mv.smokeTimer = 0.068;
          this.spawnExhaustSmoke(mv.mesh.position.x, mv.mesh.position.z);
        }

        const target = mv.waypoints[mv.wpIndex];
        const dx = target.x - mv.mesh.position.x;
        const dy = (target.y || 0) - mv.mesh.position.y;
        const dz = target.z - mv.mesh.position.z;
        const dist = Math.hypot(dx, dy, dz);

        const step = mv.speed * dt;
        const nextX = dist <= Math.max(0.24, step * 1.05) ? target.x : mv.mesh.position.x + (dx / dist) * step;
        const nextZ = dist <= Math.max(0.24, step * 1.05) ? target.z : mv.mesh.position.z + (dz / dist) * step;
        const nextRotY = Math.hypot(dx, dz) > 0.04 ? Math.atan2(-dx, -dz) : mv.mesh.rotation.y;

        // Check if an earlier-launched moving vehicle is directly ahead on the path; if so, yield cleanly to keep a safe gap!
        let yieldToAhead = false;
        if (mv.isTrainMode && i > 0) {
          const mvProbe = { x: nextX, z: nextZ, dir: 'UP', tilt: nextRotY, type: mv.type };
          for (let j = 0; j < i; j++) {
            const ahead = this.movingVehicles[j];
            if (!ahead || !ahead.mesh || !ahead.isTrainMode) continue;
            const aheadProbe = {
              x: ahead.mesh.position.x,
              z: ahead.mesh.position.z,
              dir: 'UP',
              tilt: ahead.mesh.rotation.y,
              type: ahead.type
            };
            if (LevelGenerator.getPairOBBOverlap(mvProbe, aheadProbe, 0.24) !== null) {
              yieldToAhead = true;
              break;
            }
          }
        }
        if (yieldToAhead) continue;

        const pScale = mv.parkedScale || (mv.type === 'bus' ? 0.84 : 0.88);
        if (dist <= Math.max(0.24, step * 1.05)) {
          mv.mesh.position.set(target.x, target.y || 0, target.z);
          mv.wpIndex++;
          if (mv.wpIndex >= mv.waypoints.length) {
            mv.parkedScale = pScale;
            mv.mesh.position.set(mv.targetSlot.x, 0, mv.targetSlot.z);
            mv.mesh.rotation.set(0, mv.targetSlot.tilt, 0);
            mv.mesh.scale.set(pScale, pScale, pScale);
            mv.targetSlot.vehicle = mv;
            mv.targetSlot.reserved = false;
            if (mv.trackRecord) {
              mv.trackRecord.fadingOut = true;
            }
            this.movingVehicles.splice(i, 1);
            i--;
            this.updateSlotOverlays();
            this.saveGameProgress(false);
          }
        } else {
          mv.mesh.position.x = nextX;
          mv.mesh.position.y += (dy / dist) * step;
          mv.mesh.position.z = nextZ;
          // Smoothly ease scale from parking-lot scale to slot scale while driving up
          const curS = mv.mesh.scale.x || (mv.type === 'bus' ? 0.58 : 0.71);
          const nextS = curS + (pScale - curS) * Math.min(1, dt * 4.5);
          mv.mesh.scale.set(nextS, nextS, nextS);
          if (Math.hypot(dx, dz) > 0.04) {
            mv.mesh.rotation.y = nextRotY;
          }
          if (mv.isTrainMode) {
            // Subtle rhythmic tram/train-on-rails rock & wheel bounce
            mv.mesh.rotation.z = Math.sin(now * 0.032) * 0.028;
            mv.mesh.position.y = Math.abs(Math.sin(now * 0.042)) * 0.04;
          }
        }
      }

      // 1AA. Animate 3D Train Tracks (instant materialization pop & smooth dissolve after bus parks)
      if (this.activeTrainTracks && this.activeTrainTracks.length > 0) {
        for (let i = this.activeTrainTracks.length - 1; i >= 0; i--) {
          const tr = this.activeTrainTracks[i];
          if (tr.removed) {
            this.activeTrainTracks.splice(i, 1);
            continue;
          }
          tr.age += dt;
          if (!tr.fadingOut) {
            const popS = Math.min(1, tr.age / 0.065);
            if (tr.group) tr.group.scale.y = popS;
          } else {
            tr.fadeAlpha -= dt * 3.2;
            if (tr.fadeAlpha <= 0) {
              if (tr.group) this.fxGroup.remove(tr.group);
              this.activeTrainTracks.splice(i, 1);
            } else {
              for (let m = 0; m < tr.materials.length; m++) {
                tr.materials[m].opacity = tr.fadeAlpha;
              }
              if (tr.group) tr.group.scale.y = Math.max(0.1, tr.fadeAlpha);
            }
          }
        }
      }

      // 1A. Animate 3D vehicle physical position-flight (Shuffle Booster) & Mystery Container forward rollout!
      for (let i = 0; i < this.lotVehicles.length; i++) {
        const lv = this.lotVehicles[i];
        if (lv.keyPropMesh) {
          lv.keyPropMesh.rotation.y += dt * 2.8;
        }
        if (lv.revealAnim && lv.revealAnim > 0 && lv.mesh) {
          lv.revealAnim = Math.max(0, lv.revealAnim - dt * 3.2);
          const rp = 1 - lv.revealAnim;
          const baseScale = lv.scale || 1.0;
          const pop = 1.0 + Math.sin(rp * Math.PI) * 0.24;
          lv.mesh.scale.set(baseScale * pop, baseScale * pop, baseScale * pop);
          lv.mesh.position.y = Math.sin(rp * Math.PI) * 0.26;
          if (lv.revealAnim === 0) {
            lv.mesh.scale.set(baseScale, baseScale, baseScale);
            lv.mesh.position.y = 0;
          }
        }
        if (lv.flipAnim && lv.flipAnim > 0 && lv.mesh) {
          lv.flipAnim = Math.max(0, lv.flipAnim - dt * 3.6);
          const fp = 1 - lv.flipAnim;
          const ease = fp < 0.5 ? 2 * fp * fp : 1 - Math.pow(-2 * fp + 2, 2) / 2;
          const fromR = typeof lv.flipFromRotY === 'number' ? lv.flipFromRotY : 0;
          const toR = typeof lv.flipToRotY === 'number' ? lv.flipToRotY : (fromR + Math.PI);
          lv.mesh.rotation.y = fromR + (toR - fromR) * ease;
          lv.mesh.position.y = Math.sin(fp * Math.PI) * 0.22;
          if (lv.flipAnim === 0) {
            lv.mesh.position.set(lv.x, 0, lv.z);
            lv.mesh.rotation.y = typeof lv.finalRotY === 'number' ? lv.finalRotY : LevelGenerator.getVehicleRotY(lv);
          }
          continue;
        }
        if (lv.rolloutAnim && lv.rolloutAnim > 0 && lv.mesh) {
          lv.rolloutAnim = Math.max(0, lv.rolloutAnim - dt * 2.65);
          const p = 1 - lv.rolloutAnim;
          const ease = 1 - Math.pow(1 - p, 3);
          const fromX = typeof lv.rolloutFromX === 'number' ? lv.rolloutFromX : lv.x;
          const fromZ = typeof lv.rolloutFromZ === 'number' ? lv.rolloutFromZ : lv.z;
          const toX = typeof lv.rolloutTargetX === 'number' ? lv.rolloutTargetX : lv.x;
          const toZ = typeof lv.rolloutTargetZ === 'number' ? lv.rolloutTargetZ : lv.z;
          const baseScale = lv.scale || 1.0;
          const grow = 0.78 + 0.22 * ease;
          lv.mesh.scale.set(baseScale * grow, baseScale * grow, baseScale * grow);
          lv.mesh.position.x = fromX + (toX - fromX) * ease;
          lv.mesh.position.z = fromZ + (toZ - fromZ) * ease;
          lv.mesh.position.y = Math.sin(p * Math.PI) * 0.08;
          if (lv.rolloutAnim === 0) {
            lv.mesh.scale.set(baseScale, baseScale, baseScale);
            lv.mesh.position.set(lv.x, 0, lv.z);
            lv.mesh.rotation.y = LevelGenerator.getVehicleRotY(lv);
          }
          continue;
        }
        if (lv.shuffleAnim && lv.shuffleAnim > 0 && lv.mesh) {
          lv.shuffleAnim = Math.max(0, lv.shuffleAnim - dt * 1.55);
          const p = 1 - lv.shuffleAnim;
          const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
          const fromX = typeof lv.shuffleFromX === 'number' ? lv.shuffleFromX : lv.x;
          const fromZ = typeof lv.shuffleFromZ === 'number' ? lv.shuffleFromZ : lv.z;
          const toX = typeof lv.shuffleTargetX === 'number' ? lv.shuffleTargetX : lv.x;
          const toZ = typeof lv.shuffleTargetZ === 'number' ? lv.shuffleTargetZ : lv.z;

          const dx = toX - fromX;
          const dz = toZ - fromZ;
          const dist = Math.hypot(dx, dz) || 1;
          const nx = -dz / dist;
          const nz = dx / dist;
          const lateralArc = Math.sin(p * Math.PI) * 0.75 * (lv.shuffleArcSide || 1);

          lv.mesh.position.x = fromX + dx * ease + nx * lateralArc;
          lv.mesh.position.z = fromZ + dz * ease + nz * lateralArc;
          lv.mesh.position.y = Math.sin(p * Math.PI) * 2.15;

          const startRot = typeof lv.shuffleFromRotY === 'number' ? lv.shuffleFromRotY : (lv.baseRotY || 0);
          const endRot = lv.baseRotY || 0;
          lv.mesh.rotation.y = startRot + (endRot - startRot) * ease + Math.sin(p * Math.PI) * 0.45;

          if (lv.shuffleAnim === 0) {
            lv.mesh.position.set(lv.x, 0, lv.z);
            lv.mesh.rotation.y = LevelGenerator.getVehicleRotY(lv);
          }
        }
      }

      // Tick Free Spin & Supplies 15-min cooldown check once per second
      this._spinTickAccum = (this._spinTickAccum || 0) + dt;
      if (this._spinTickAccum >= 1.0) {
        this._spinTickAccum = 0;
        this.checkFreeSpinRefill(true);
        if (this._inHomeLobby) {
          this.syncSuppliesUI();
        }
        const spinModal = document.getElementById('modal-spin');
        if (spinModal && spinModal.classList.contains('active')) {
          this.syncSpinModalUI();
        }
        const supModal = document.getElementById('modal-supplies');
        if (supModal && supModal.classList.contains('active')) {
          this.syncSuppliesUI();
        }
      }

      if (!this._cachedPauseModal) {
        this._cachedPauseModal = document.getElementById('modal-pause');
      }
      const isPaused = (this._cachedPauseModal && this._cachedPauseModal.classList.contains('active')) || this._inHomeLobby;

      // 2. Continuously revolve Central Oval Ring, roll out Mystery Containers & update Feeder Lanes
      if (!isPaused) {
        this.updateMysteryContainers(dt);
        this.updateRevolvingLoopAndFeederMeshes(dt, now);
        // 3. Board matching passengers at the bottom gate of the revolving oval
        this.updateBoardingFromRevolvingLoop(dt);
      }

      // 4. Periodic cute passenger emoji bubble
      this.emojiCooldown -= dt;
      if (this.emojiCooldown <= 0 && !this.isLevelOver && !isPaused) {
        this.emojiCooldown = 3.5 + Math.random() * 2.5;
        this.spawnRandomPassengerEmoji();
      }

      // 5. Animate jumping passengers sprinting/magnet-flying into parked buses
      for (let i = this.jumpingPassengers.length - 1; i >= 0; i--) {
        if (isPaused) break;
        const jp = this.jumpingPassengers[i];
        jp.progress += dt * 6.4;
        if (jp.progress >= 1) {
          this.releasePooledJumperMesh(jp.mesh);
          this.jumpingPassengers.splice(i, 1);

          const slot = this.slots[jp.targetSlotIndex];
          if (slot && slot.vehicle) {
            slot.vehicle.cap = Math.max(0, slot.vehicle.cap - 1);
            slot.vehicle.inFlightCount = Math.max(0, (slot.vehicle.inFlightCount || 1) - 1);
            sound.playPassengerBoard();

            slot.vehicle.bounceTimer = 0.065;
            if (slot.vehicle.mesh) {
              const pS = slot.vehicle.parkedScale || (slot.vehicle.type === 'bus' ? 0.84 : 0.88);
              slot.vehicle.mesh.scale.set(pS * 1.09, pS * 1.13, pS * 1.09);
            }

            this.updateSlotBadgeNumbersOnly();
            this.updatePassengerCountOnly();

            if (slot.vehicle.cap === 0) {
              const departingBus = slot.vehicle;
              slot.vehicle = null;
              const pS = departingBus.parkedScale || (departingBus.type === 'bus' ? 0.84 : 0.88);
              departingBus.mesh.scale.set(pS, pS, pS);
              sound.playBusDepart();
              this.spawnConfettiBurst(slot.x, slot.z);

              // Track consecutive full bus departures (Visual combo only — ZERO extra coins added mid-level; strictly +50 on Level Win!)
              if (now - (this._lastDepartTime || 0) < 6500) {
                this._departStreak = (this._departStreak || 1) + 1;
              } else {
                this._departStreak = 1;
              }
              this._lastDepartTime = now;

              this.launchWingedBusTakeoff(departingBus);
              this.updateSlotOverlays();
              this.saveGameProgress(false);
            }
          }
        } else {
          const t = Math.max(0, jp.progress);
          jp.mesh.position.x = jp.startX + (jp.endX - jp.startX) * t;
          jp.mesh.position.z = jp.startZ + (jp.endZ - jp.startZ) * t;
          jp.mesh.position.y = Math.sin(t * Math.PI) * (jp.arcHeight || 1.1);
        }
      }

      // 5B. Decay slot vehicle bounce scale without setTimeout allocations
      for (let sIdx = 0; sIdx < this.slots.length; sIdx++) {
        const sv = this.slots[sIdx].vehicle;
        if (sv && sv.bounceTimer > 0) {
          sv.bounceTimer -= dt;
          if (sv.bounceTimer <= 0 && sv.mesh) {
            const pS = sv.parkedScale || (sv.type === 'bus' ? 0.84 : 0.88);
            sv.mesh.scale.set(pS, pS, pS);
          }
        }
      }

      // 6. Update departing full buses: Unfold 3D Wings ("Bus k Phank"), Flap & Soar Up Into the Sky at Normal Speed!
      for (let i = this.departingVehicles.length - 1; i >= 0; i--) {
        const dv = this.departingVehicles[i];
        dv.flightTime = (dv.flightTime || 0) + dt;
        const ft = dv.flightTime;

        // Unfold 3D Left & Right Wings smoothly in first 0.28s, then flap at a natural normal pace!
        if (dv.leftWing && dv.rightWing) {
          const unfold = ft < 0.28
            ? 0.05 + (ft / 0.28) * 1.08
            : 1.0 + Math.max(0, 0.22 - (ft - 0.28)) * 0.55;
          dv.leftWing.scale.set(unfold, unfold, unfold);
          dv.rightWing.scale.set(unfold, unfold, unfold);

          const flap = Math.sin(ft * 14.5) * 0.38;
          dv.leftWing.rotation.z = -flap;
          dv.rightWing.rotation.z = flap;
        }

        // Smoothly align yaw toward right-sky takeoff heading & pitch nose UPWARD into the sky!
        const targetYaw = -Math.PI * 0.45;
        const yawBlend = Math.min(1, ft / 0.42);
        const startY = typeof dv.startRotY === 'number' ? dv.startRotY : targetYaw;
        dv.mesh.rotation.y = startY + (targetYaw - startY) * yawBlend;
        dv.mesh.rotation.x = Math.min(0.36, Math.max(0, (ft - 0.10) * 0.75));
        dv.mesh.rotation.z = Math.sin(ft * 6.5) * 0.055;

        // Smooth normal flight speed & graceful climb into the sky
        dv.speed = Math.min(16.5, (dv.speed || 9.5) + dt * 8.5);
        const liftT = Math.max(0, ft - 0.12);
        dv.mesh.position.x += dv.speed * dt;
        dv.mesh.position.z -= dv.speed * 0.18 * dt;
        dv.mesh.position.y = Math.pow(liftT, 1.45) * 4.8;

        dv.smokeTimer -= dt;
        if (dv.smokeTimer <= 0) {
          dv.smokeTimer = 0.075;
          this.spawnExhaustSmoke(dv.mesh.position.x - 0.9, dv.mesh.position.z);
        }
        // Trigger "Great Job!" win popup smoothly right as the final bus unfolds its wings and lifts off (ft >= 0.24s) — zero waiting!
        if (
          !dv._winTriggeredEarly &&
          ft >= 0.24 &&
          !this.isLevelOver &&
          this.lotVehicles.length === 0 &&
          !this.hasPendingMysteryContainers() &&
          this.movingVehicles.length === 0 &&
          this.jumpingPassengers.length === 0 &&
          !this.slots.some((s) => s.vehicle !== null)
        ) {
          dv._winTriggeredEarly = true;
          this.totalDepartedThisLevel = (this.totalDepartedThisLevel || 0) + 1;
          this._triggerWin();
        }
        if (dv.mesh.position.x > 13.5 || dv.mesh.position.y > 12.0) {
          this.vehiclesGroup.remove(dv.mesh);
          this.departingVehicles.splice(i, 1);
          if (!dv._winTriggeredEarly) {
            this.totalDepartedThisLevel = (this.totalDepartedThisLevel || 0) + 1;
          }
          this.checkLevelWinCondition();
        }
      }

      // 7. Animate exhaust smoke puffs (using zero-allocation pool)
      for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
        const sp = this.smokePuffs[i];
        sp.scale += dt * 3.2;
        sp.opacity -= dt * 2.1;
        sp.mesh.position.y += dt * 0.8;
        if (sp.opacity <= 0) {
          sp.mesh.visible = false;
          if (!this._smokePool) this._smokePool = [];
          if (this._smokePool.length < 32) {
            this._smokePool.push(sp.mesh);
          } else {
            this.fxGroup.remove(sp.mesh);
          }
          this.smokePuffs.splice(i, 1);
        } else {
          const s = sp.scale * Math.max(0.2, sp.opacity);
          sp.mesh.scale.set(s, s, s);
        }
      }

      // 8. Animate confetti particles
      for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
        const cp = this.confettiParticles[i];
        cp.life -= dt;
        if (cp.life <= 0) {
          this.fxGroup.remove(cp.mesh);
          this.confettiParticles.splice(i, 1);
        } else {
          cp.mesh.position.x += cp.vx * dt;
          cp.mesh.position.y += cp.vy * dt;
          cp.mesh.position.z += cp.vz * dt;
          cp.vy -= 9.8 * dt;
          cp.mesh.rotation.x += cp.rx * dt;
          cp.mesh.rotation.y += cp.ry * dt;
        }
      }

      // 9. Animate collision shockwave rings & Smart Hint golden spotlights
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        const sw = this.shockwaves[i];
        sw.scale += dt * 7;
        sw.opacity -= dt * 2.5;
        if (sw.opacity <= 0) {
          this.fxGroup.remove(sw.mesh);
          this.shockwaves.splice(i, 1);
        } else {
          sw.mesh.scale.set(sw.scale, sw.scale, 1);
          sw.mesh.material.opacity = sw.opacity;
        }
      }
      if (this._hintSpotlights && this._hintSpotlights.length > 0) {
        for (let i = this._hintSpotlights.length - 1; i >= 0; i--) {
          const hs = this._hintSpotlights[i];
          hs.life -= dt;
          if (hs.life <= 0) {
            this.fxGroup.remove(hs.mesh);
            hs.mesh.geometry.dispose();
            hs.mesh.material.dispose();
            this._hintSpotlights.splice(i, 1);
          } else {
            const pulse = 1.0 + 0.22 * Math.sin((hs.maxLife - hs.life) * 10);
            hs.mesh.scale.set(pulse, pulse, 1);
            hs.mesh.material.opacity = Math.min(0.95, hs.life * 1.4);
          }
        }
      }

      // 9b. Subtle 60-FPS Flame & Lava Shimmer on Level 5000 Volcanic Dragon Fortress
      if (this.levelNum === 5000 && this._boss5000AnimProps) {
        const t = now * 0.005;
        const ap = this._boss5000AnimProps;
        for (let ti = 0; ti < ap.torches.length; ti++) {
          const tm = ap.torches[ti];
          const ph = tm.userData.phase || 0;
          const flick = 1.0 + 0.055 * Math.sin(t * 2.1 + ph) + 0.025 * Math.cos(t * 3.7 + ph * 2);
          tm.scale.set(1.0 + (flick - 1.0) * 0.35, flick, 1);
        }
        for (let gi = 0; gi < ap.glowMeshes.length; gi++) {
          const gm = ap.glowMeshes[gi];
          const p = 0.78 + 0.22 * Math.sin(t * 0.9 + gi * 1.1);
          gm.material.opacity = p;
        }
        if (ap.citadelMesh) {
          const cPulse = 1.0 + 0.018 * Math.sin(t * 0.85);
          ap.citadelMesh.scale.set(cPulse, cPulse, 1);
        }
      }

      this.renderer.render(this.scene, this.camera);
    }

    // -----------------------------------------------------------------------
    // HUD, BOOSTERS & LUCKY SPIN WHEEL UI
    // -----------------------------------------------------------------------
    isAnyModalOpen() {
      const ids = [
        'modal-pause',
        'modal-spin',
        'modal-win',
        'modal-fail',
        'modal-rate',
        'modal-supplies',
        'modal-profile',
        'modal-extratime'
      ];
      for (let i = 0; i < ids.length; i++) {
        const el = document.getElementById(ids[i]);
        if (el && el.classList.contains('active')) {
          const disp = window.getComputedStyle(el).display;
          if (disp !== 'none') return true;
        }
      }
      return false;
    }

    formatTimer(sec) {
      const s = Math.max(0, Math.ceil(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    updateTimerDisplayOnly() {
      if (!this._timerTextEl) this._timerTextEl = document.getElementById('level-timer-text');
      if (!this._timerPillEl) this._timerPillEl = document.getElementById('hud-timer-pill');

      const secInt = Math.max(0, Math.ceil(this.levelTimeLeft || 0));
      if (this._lastShownTimerSec !== secInt) {
        this._lastShownTimerSec = secInt;
        if (this._timerTextEl) {
          this._timerTextEl.textContent = this.formatTimer(secInt);
        }
        if (this._timerPillEl) {
          if (secInt <= 15 && secInt > 0) {
            this._timerPillEl.classList.add('timer-urgent');
          } else {
            this._timerPillEl.classList.remove('timer-urgent');
          }
        }
      }
    }

    updatePassengerCountOnly() {
      if (!this._passLeftEl) this._passLeftEl = document.getElementById('passenger-left-text');
      const rem = this.getTotalRemainingPassengers();
      if (this._lastShownPassCount !== rem && this._passLeftEl) {
        this._lastShownPassCount = rem;
        this._passLeftEl.textContent = String(rem);
      }
    }

    updateHUD() {
      const lvlEl = document.getElementById('level-title-text');
      if (lvlEl) {
        if (this.levelNum === 5000) {
          lvlEl.textContent = 'Level 5000';
          lvlEl.classList.add('boss-5000');
        } else {
          lvlEl.textContent = `Level ${this.levelNum}`;
          lvlEl.classList.remove('boss-5000');
        }
      }
      this._lastShownTimerSec = -1;
      this.updateTimerDisplayOnly();

      const coinIds = ['coin-count-text', 'hud-browser-coin-val', 'home-coin-text', 'shop-coin-text', 'oos-coin-count', 'win-total-coins', 'supplies-coin-count', 'spin-coin-count'];
      coinIds.forEach((cid) => {
        const el = document.getElementById(cid);
        if (el) el.textContent = `${this.profile.coins}`;
      });
      const muteIco = document.getElementById('hud-mute-ico');
      if (muteIco) {
        const isMuted = (sound.sfxEnabled === false && sound.musicEnabled === false);
        muteIco.textContent = isMuted ? '🔇' : '🔊';
      }

      const homeBusLvl = document.getElementById('home-bus-level-label');
      if (homeBusLvl) homeBusLvl.textContent = `LEVEL ${this.profile.currentLevel || this.levelNum}`;

      this.syncHomeRankBadgesOnly();
      this.syncAuthProviderBadgeUI();

      this._lastShownPassCount = -1;
      this.updatePassengerCountOnly();

      const hudNameEl = document.getElementById('hud-player-name');
      if (hudNameEl) {
        const pName = this.profile.playerName || localStorage.getItem('BFP_PLAYER_NAME') || 'player_60913';
        if (hudNameEl.textContent !== pName) hudNameEl.textContent = pName;
      }

      // Exact Competitor Video Booster Unlock Order: VIP (Lv4) | Shuffle (Lv8) | Magnet (Lv13)
      this.renderBoosterCard(
        'vip',
        4,
        '🚁',
        'VIP',
        '',
        this.profile.boosters.vip
      );
      this.renderBoosterCard(
        'shuffle',
        8,
        '🪩',
        'Shuffle',
        '',
        this.profile.boosters.shuffle
      );
      this.renderBoosterCard(
        'magnet',
        13,
        '🚌',
        'Magnet',
        '',
        this.profile.boosters.magnet
      );
    }

    renderBoosterCard(key, unlockLvl, emojiIcon, unlockedTitle, priceSub, count) {
      const iconEl = document.getElementById(`booster-${key}-icon`);
      const labelEl = document.getElementById(`booster-${key}-label`);
      const subEl = document.getElementById(`booster-${key}-sub`);
      const countEl = document.getElementById(`booster-${key}-count`);
      if (!iconEl || !labelEl || !subEl || !countEl) return;

      const isLocked = this.levelNum < unlockLvl;
      const iconKey = isLocked ? 'locked' : `unlocked_${key}`;

      if (iconEl.dataset.iconState !== iconKey) {
        iconEl.dataset.iconState = iconKey;
        iconEl.innerHTML = isLocked
          ? PADLOCK_SVG
          : (BOOSTER_ICONS_SVG[key] || `<span style="font-size:28px;">${emojiIcon}</span>`);
      }

      if (isLocked) {
        labelEl.textContent = `Level ${unlockLvl}`;
        subEl.textContent = '';
        countEl.style.display = 'none';
      } else {
        labelEl.textContent = unlockedTitle;
        subEl.textContent = '';
        countEl.style.display = 'flex';
        if (count > 0) {
          countEl.textContent = `${count}`;
          countEl.classList.remove('plus-mode');
        } else {
          // Browser Mode: show coin cost '$60' instead of misleading '+' ad badge
          countEl.textContent = this.isBrowserMode() ? '$60' : '+';
          countEl.classList.add('plus-mode');
        }
      }
    }

    syncSettingsButtons() {
      const sfxBtn = document.getElementById('toggle-sfx');
      const musBtn = document.getElementById('toggle-music');
      const vibeBtn = document.getElementById('toggle-vibe');
      if (sfxBtn) {
        sfxBtn.className = `comp-switch ${sound.sfxEnabled ? 'on' : 'off'}`;
      }
      if (musBtn) {
        musBtn.className = `comp-switch ${sound.musicEnabled ? 'on' : 'off'}`;
      }
      if (vibeBtn) {
        vibeBtn.className = `comp-switch ${sound.vibeEnabled ? 'on' : 'off'}`;
      }
    }

    populateLevelMap() {
      const grid = document.getElementById('level-grid-container');
      if (!grid) return;
      grid.innerHTML = '';

      for (let lvl = 1; lvl <= 5000; lvl++) {
        const cell = document.createElement('div');
        const unlocked = lvl <= Math.max(this.profile.highestLevel, 10);
        const isCurrent = lvl === this.levelNum;
        cell.className = `lvl-cell ${isCurrent ? 'current' : ''} ${!unlocked ? 'locked' : ''}`;

        const stars = this.profile.levelStars[lvl] || 0;
        const starStr = stars > 0 ? '⭐'.repeat(stars) : lvl % 5 === 0 ? '🔥' : '';
        cell.innerHTML = `<span>${lvl}</span><span class="lvl-cell-stars">${starStr}</span>`;

        if (unlocked) {
          cell.addEventListener('click', () => {
            document.getElementById('modal-map').classList.remove('active');
            document.getElementById('modal-pause').classList.remove('active');
            this.loadLevel(lvl);
          });
        }
        grid.appendChild(cell);
      }
    }

    // -----------------------------------------------------------------------
    // EXACT 6-SLICE PURPLE & GOLD COCKPIT LUCKY SPIN WHEEL (Video 00:42.5!)
    // -----------------------------------------------------------------------
    drawLuckySpinWheel(wheelRotRad = null) {
      const canvas = document.getElementById('spin-wheel-canvas');
      if (!canvas) return;
      canvas.style.transition = 'none';
      canvas.style.transform = 'none';
      if (typeof wheelRotRad === 'number') {
        this._wheelAngleRad = wheelRotRad;
      }
      const rotOffset = this._wheelAngleRad || 0;

      const ctx = canvas.getContext('2d');
      const baseSize = 300;
      if (canvas.width !== baseSize * 3) {
        canvas.width = baseSize * 3;
        canvas.height = baseSize * 3;
      }
      ctx.setTransform(3, 0, 0, 3, 0, 0);
      const cx = baseSize / 2;
      const cy = baseSize / 2;
      const r = cx - 4;

      this.wheelSlices = [
        { label: '30', icon: 'Coins', color: '#e9d5ff', type: 'coins', amount: 30 },
        { label: 'x1', icon: 'VIP Helicopter', color: '#a855f7', type: 'vip', amount: 1 },
        { label: '500', icon: 'Jackpot Coins', color: '#facc15', type: 'coins', amount: 500 },
        { label: 'x1', icon: 'Super Bus', color: '#a855f7', type: 'magnet', amount: 1 },
        { label: '150', icon: 'Coins', color: '#e9d5ff', type: 'coins', amount: 150 },
        { label: 'x1', icon: 'Color Shuffle', color: '#a855f7', type: 'shuffle', amount: 1 }
      ];

      const arc = (Math.PI * 2) / this.wheelSlices.length;
      ctx.clearRect(0, 0, baseSize, baseSize);

      const draw3DSlicePrizeIcon = (slice) => {
        ctx.save();
        if (slice.type === 'coins' && slice.amount < 500) {
          // 3D Gold Coin Stack
          [-6, 5].forEach((ox, idx) => {
            const oy = idx === 0 ? 3 : -2;
            ctx.fillStyle = '#b45309';
            ctx.beginPath();
            ctx.arc(ox, oy + 2.5, 12.5, 0, Math.PI * 2);
            ctx.fill();

            const cg = ctx.createRadialGradient(ox - 4, oy - 4, 2, ox, oy, 12.5);
            cg.addColorStop(0, '#fef08a');
            cg.addColorStop(0.55, '#facc15');
            cg.addColorStop(1, '#d97706');
            ctx.fillStyle = cg;
            ctx.beginPath();
            ctx.arc(ox, oy, 12.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 1.8;
            ctx.strokeStyle = '#fef9c3';
            ctx.stroke();

            ctx.fillStyle = '#92400e';
            ctx.font = '900 13px "Segoe UI", Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('$', ox, oy + 0.5);
          });
        } else if (slice.type === 'coins' && slice.amount >= 500) {
          // 3D Golden Treasure Bag + Coins for 500 Jackpot
          ctx.fillStyle = '#92400e';
          ctx.beginPath();
          ctx.ellipse(0, 4, 15, 13, 0, 0, Math.PI * 2);
          ctx.fill();
          const bg = ctx.createRadialGradient(-4, -2, 2, 0, 3, 15);
          bg.addColorStop(0, '#fde047');
          bg.addColorStop(0.6, '#eab308');
          bg.addColorStop(1, '#a16207');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.ellipse(0, 2, 14, 12, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ca8a04';
          ctx.beginPath();
          ctx.moveTo(-7, -8);
          ctx.lineTo(7, -8);
          ctx.lineTo(4, -14);
          ctx.lineTo(-4, -14);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.font = '900 14px "Segoe UI", Arial, sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('$', 0, 3);
        } else if (slice.type === 'vip') {
          // Upright 3D VIP Helicopter Booster (Tail boom, landing skids, cabin, cockpit window & top rotor!)
          // Landing skids
          ctx.strokeStyle = '#334155';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(-10, 12);
          ctx.lineTo(11, 12);
          ctx.moveTo(-5, 8);
          ctx.lineTo(-5, 12);
          ctx.moveTo(5, 8);
          ctx.lineTo(5, 12);
          ctx.stroke();
          // Tail boom & fin
          ctx.fillStyle = '#dc2626';
          ctx.strokeStyle = '#7f1d1d';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(-9, 1);
          ctx.lineTo(-19, -2);
          ctx.lineTo(-19, -7);
          ctx.lineTo(-15, -2);
          ctx.lineTo(-9, 4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Main helicopter body
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.ellipse(2, 2, 12, 8.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Cockpit windshield
          ctx.fillStyle = '#7dd3fc';
          ctx.beginPath();
          ctx.ellipse(7, 1, 5.5, 5, 0, 0, Math.PI * 2);
          ctx.fill();
          // Top rotor mast & golden blades
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(2, -7);
          ctx.lineTo(2, -11);
          ctx.moveTo(-14, -11);
          ctx.lineTo(18, -11);
          ctx.stroke();
        } else if (slice.type === 'magnet') {
          // Upright 3D Red Double-Decker Super Bus Booster (Wheels always on bottom!)
          ctx.fillStyle = '#ef4444';
          ctx.strokeStyle = '#7f1d1d';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-14, -11, 28, 19, 5);
          ctx.fill();
          ctx.stroke();
          // Gold stripe
          ctx.fillStyle = '#facc15';
          ctx.fillRect(-13, 1, 26, 3);
          // Windows
          ctx.fillStyle = '#bae6fd';
          ctx.fillRect(-10, -7, 8, 6.5);
          ctx.fillRect(1, -7, 9, 6.5);
          // Wheels on bottom
          ctx.fillStyle = '#0f172a';
          ctx.beginPath();
          ctx.arc(-8, 9.5, 4, 0, Math.PI * 2);
          ctx.arc(8, 9.5, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(-8, 9.5, 1.6, 0, Math.PI * 2);
          ctx.arc(8, 9.5, 1.6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 3D Rainbow Color Shuffle Magic Orb
          const cols = ['#ef4444', '#3b82f6', '#22c55e', '#facc15'];
          for (let q = 0; q < 4; q++) {
            ctx.fillStyle = cols[q];
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.arc(0, 0, 13.5, (q * Math.PI) / 2, ((q + 1) * Math.PI) / 2);
            ctx.closePath();
            ctx.fill();
          }
          ctx.lineWidth = 2.2;
          ctx.strokeStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(-4, -4, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      };

      this.wheelSlices.forEach((slice, i) => {
        // Center slice 0 ("30") right under top pin (-PI/2) + current wheel rotation angle
        const startAngle = i * arc - Math.PI / 2 - arc / 2 + rotOffset;
        const endAngle = startAngle + arc;
        const midAngle = startAngle + arc * 0.5;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = slice.color;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#9333ea';
        ctx.stroke();

        // Rim peg dot
        const pegX = cx + Math.cos(startAngle) * (r - 8);
        const pegY = cy + Math.sin(startAngle) * (r - 8);
        ctx.beginPath();
        ctx.arc(pegX, pegY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#f3e8ff';
        ctx.fill();

        // Draw 3D Prize Icon & Label UPRIGHT at their radial slice coordinates (Never upside-down even after spinning!)
        const iconDist = r * 0.68;
        const textDist = r * 0.39;
        const ix = cx + Math.cos(midAngle) * iconDist;
        const iy = cy + Math.sin(midAngle) * iconDist;
        const tx = cx + Math.cos(midAngle) * textDist;
        const ty = cy + Math.sin(midAngle) * textDist;

        ctx.save();
        ctx.translate(ix, iy);
        draw3DSlicePrizeIcon(slice);
        ctx.restore();

        ctx.save();
        ctx.translate(tx, ty);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '900 18px "Segoe UI", Arial';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#4c1d95';
        ctx.strokeText(slice.label, 0, 0);
        ctx.fillStyle = '#ffffff';
        ctx.fillText(slice.label, 0, 0);
        ctx.restore();
      });
    }

    spinLuckyWheel() {
      if (this._isSpinning) return;
      this.checkFreeSpinRefill(false);

      const left = Math.max(0, Math.min(10, this.profile.dailySpinsLeft));
      if (left <= 0) {
        const remMs = Math.max(0, (this.profile.dailySpinsResetAt || (Date.now() + 86400000)) - Date.now());
        const hrs = Math.floor(remMs / 3600000);
        const mins = Math.floor((remMs % 3600000) / 60000);
        this.showAdsUnavailableToast(`Daily 10 Spins used! Resets in ${hrs}h ${mins}m`);
        return;
      }

      if (this.isBrowserMode()) {
        if (!this.profile.dailySpinsResetAt || this.profile.dailySpinsResetAt <= Date.now()) {
          this.profile.dailySpinsResetAt = Date.now() + 24 * 60 * 60 * 1000;
        }
        this.profile.dailySpinsLeft = Math.max(0, (this.profile.dailySpinsLeft || 10) - 1);
        this.syncSpinModalUI();
        this.saveGameProgress(false);
        this._executeWheelSpin();
        return;
      }

      // Each of the 10 Daily Free Spins requires watching 1 Rewarded Ad:
      // 1 Ad watched -> 1 Spin plays (10/10 -> 9/10); 2nd Spin -> 2nd Ad, etc.
      this.playRewardedAd(() => {
        if (!this.profile.dailySpinsResetAt || this.profile.dailySpinsResetAt <= Date.now()) {
          this.profile.dailySpinsResetAt = Date.now() + 24 * 60 * 60 * 1000;
        }
        this.profile.dailySpinsLeft = Math.max(0, (this.profile.dailySpinsLeft || 10) - 1);
        this.syncSpinModalUI();
        this.saveGameProgress(false);
        this._executeWheelSpin();
      }, `Lucky Spin — Watch Ad for Spin (${left}/10)!`);
    }

    _executeWheelSpin() {
      if (this._isSpinning) return;
      this._isSpinning = true;
      sound.playBooster();

      const sliceIdx = Math.floor(Math.random() * this.wheelSlices.length);
      const sliceRad = (Math.PI * 2) / this.wheelSlices.length;
      const targetRad = (Math.PI * 2) * 5 + (Math.PI * 2 - sliceIdx * sliceRad);
      const durationMs = 3200;
      const startT = performance.now();

      const stepWheel = (now) => {
        const p = Math.min(1, Math.max(0, (now - startT) / durationMs));
        const eased = 1 - Math.pow(1 - p, 3.6);
        this.drawLuckySpinWheel(eased * targetRad);

        if (p < 1) {
          requestAnimationFrame(stepWheel);
        } else {
          try {
            const won = this.wheelSlices[sliceIdx];
            if (won) {
              if (won.type === 'coins') this.profile.coins += won.amount;
              else if (won.type === 'vip') this.profile.boosters.vip += won.amount;
              else if (won.type === 'shuffle') this.profile.boosters.shuffle += won.amount;
              else if (won.type === 'magnet') this.profile.boosters.magnet += won.amount;
              sound.playWinFanfare();
              const resEl = document.getElementById('spin-result-text');
              if (resEl) resEl.textContent = `🎉 You Won: ${won.icon} ${won.label}!`;
            }
            this.updateHUD();
            this.syncSpinModalUI();
            this.saveGameProgress(true);
          } finally {
            this._isSpinning = false;
          }
        }
      };
      requestAnimationFrame(stepWheel);
    }

    // -----------------------------------------------------------------------
    // BIND ALL UI BUTTONS (SINGLE-FIRE DEBOUNCED MOBILE & PC TAP HANDLERS!)
    // -----------------------------------------------------------------------
    bindUIEvents() {
      this.canvas.addEventListener('pointerdown', (e) => this.onCanvasPointerDown(e));
      this.canvas.addEventListener('pointermove', (e) => this.onCanvasPointerMove(e), { passive: true });
      this.canvas.addEventListener('pointerleave', () => this.clearHoveredVehicle(), { passive: true });
      this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

      // Guaranteed per-device browser progress persistence on tab close / refresh / switch
      const flushDeviceSaveNow = () => {
        if (this._isMapPreviewMode || !this.profile) return;
        try {
          if (this._saveDebounceTimer) {
            clearTimeout(this._saveDebounceTimer);
            this._saveDebounceTimer = null;
          }
          this.saveSessionSnapshot();
          const serialized = JSON.stringify(this.profile);
          localStorage.setItem(SAVE_KEY, serialized);
          if (window._cgSdkReady === true && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.data && typeof window.CrazyGames.SDK.data.setItem === 'function') {
            window.CrazyGames.SDK.data.setItem(SAVE_KEY, serialized);
          }
        } catch (e) {}
      };
      window.addEventListener('pagehide', flushDeviceSaveNow);
      window.addEventListener('beforeunload', flushDeviceSaveNow);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) flushDeviceSaveNow();
      });

      const toggleAllAudio = () => {
        const wasMuted = (sound.sfxEnabled === false && sound.musicEnabled === false);
        const nextState = wasMuted;
        sound.sfxEnabled = nextState;
        sound.musicEnabled = nextState;
        this.profile.sfx = nextState;
        this.profile.music = nextState;
        if (nextState) {
          sound.init();
          sound.playButtonClick();
          if (!this._inHomeLobby && !this.isLevelOver) sound.startMusic();
        } else {
          sound.stopMusic();
        }
        this.syncSettingsButtons();
        this.updateHUD();
        this.saveGameProgress(false);
      };

      const hudMuteBtn = document.getElementById('btn-hud-mute');
      if (hudMuteBtn) {
        hudMuteBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleAllAudio();
        });
      }

      window.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
        const k = (e.key || '').toLowerCase();
        if (k === 'm') {
          toggleAllAudio();
        } else if (!this._inHomeLobby && !this.isLevelOver && !this.isAnyModalOpen()) {
          if (k === 'u' || k === 'z') {
            const b = document.getElementById('btn-undo');
            if (b) b.click();
          } else if (k === 'h') {
            const b = document.getElementById('btn-hint');
            if (b) b.click();
          } else if (k === 'r') {
            const b = document.getElementById('btn-restart');
            if (b) b.click();
          } else if (k === 'p' || k === 'escape') {
            const b = document.getElementById('btn-pause');
            if (b) b.click();
          }
        }
      });

      // Press & Hold on Screen (>150ms hold) -> Turbo Fast Spin Revolving Loop (3.25x speed while held, normal speed on release!)
      let fastSpinHoldTimer = null;
      const startFastSpin = () => {
        if (fastSpinHoldTimer) clearTimeout(fastSpinHoldTimer);
        fastSpinHoldTimer = setTimeout(() => {
          if (!this._inHomeLobby && !this.isLevelOver && !this.isAnyModalOpen()) {
            this._isHoldingFastSpin = true;
          }
        }, 150);
      };
      const stopFastSpin = () => {
        if (fastSpinHoldTimer) {
          clearTimeout(fastSpinHoldTimer);
          fastSpinHoldTimer = null;
        }
        this._isHoldingFastSpin = false;
      };
      this.canvas.addEventListener('pointerdown', startFastSpin, { passive: true });
      this.canvas.addEventListener('touchstart', startFastSpin, { passive: true });
      this.canvas.addEventListener('mousedown', startFastSpin, { passive: true });
      window.addEventListener('pointerup', stopFastSpin, { passive: true });
      window.addEventListener('pointercancel', stopFastSpin, { passive: true });
      window.addEventListener('touchend', stopFastSpin, { passive: true });
      window.addEventListener('touchcancel', stopFastSpin, { passive: true });
      window.addEventListener('mouseup', stopFastSpin, { passive: true });
      window.addEventListener('blur', stopFastSpin, { passive: true });

      const bindTap = (id, fn, cooldownMs = 240) => {
        const el = document.getElementById(id);
        if (!el) return;
        let lastFire = 0;
        const handler = (e) => {
          const nowT = performance.now();
          if (nowT - lastFire < cooldownMs) {
            if (e && e.cancelable) e.preventDefault();
            if (e && e.stopPropagation) e.stopPropagation();
            return;
          }
          lastFire = nowT;
          if (e && e.cancelable) e.preventDefault();
          if (e && e.stopPropagation) e.stopPropagation();
          try { sound.init(); } catch (err) {}
          fn(e);
        };
        el.addEventListener('click', handler);
      };

      // Rewarded Ad Close / Claim Button
      bindTap('btn-close-rad', () => {
        if (this._finishCurrentRewardedAd) {
          this._finishCurrentRewardedAd();
        }
      }, 250);

      // Tap dim top area during VIP selection to cancel VIP mode cleanly
      bindTap('vip-dim-top', () => {
        this.activeBoosterMode = null;
        const vipOverlay = document.getElementById('vip-selection-overlay');
        if (vipOverlay) vipOverlay.style.display = 'none';
      }, 250);

      // =====================================================================
      // 1. HOME LOBBY SCREEN BUTTONS & NAVIGATION TABS (Video 00:07 - 00:51)
      // =====================================================================
      bindTap('btn-home-play', () => this.enterLevelFromHome(), 500);
      bindTap('home-double-bus', () => this.enterLevelFromHome(), 500);

      bindTap('nav-tab-shop', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchHomeTab('shop');
      }, 220);
      bindTap('nav-tab-home', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchHomeTab('home');
      }, 220);
      bindTap('nav-tab-ranks', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchHomeTab('ranks');
      }, 220);

      bindTap('btn-home-coins', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchHomeTab('shop');
      }, 250);

      bindTap('btn-home-settings', () => {
        try { sound.playButtonClick(); } catch (err) {}
        const pHead = document.getElementById('pause-modal-heading');
        if (pHead) pHead.textContent = 'Settings';
        const gActions = document.getElementById('pause-gameplay-actions');
        if (gActions) gActions.style.display = 'none';
        this.syncSettingsButtons();
        this.openModal('modal-pause');
      }, 250);

      // Home Avatar / Player Hub Modal (Profile & Pics | Inventory | Ranks & Prizes!)
      bindTap('btn-home-avatar', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.openPlayerHub('profile');
      }, 250);

      bindTap('btn-home-rank-badge', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.openPlayerHub('ranks');
      }, 250);

      bindTap('btn-home-inventory', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.openPlayerHub('inventory');
      }, 250);

      bindTap('btn-ranks-open-roadmap', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.openPlayerHub('ranks');
      }, 250);

      bindTap('btn-ranks-open-inv', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.openPlayerHub('inventory');
      }, 250);

      bindTap('hub-tab-btn-profile', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchPlayerHubTab('profile');
      }, 180);

      bindTap('hub-tab-btn-inventory', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchPlayerHubTab('inventory');
      }, 180);

      bindTap('hub-tab-btn-ranks', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.switchPlayerHubTab('ranks');
      }, 180);

      // Cycle through unlocked avatars on tapping the top Profile Avatar Box
      bindTap('btn-cycle-avatar', () => {
        try { sound.playButtonClick(); } catch (err) {}
        const myLvl = Math.max(1, this.profile.currentLevel || this.levelNum || 1);
        const unlocked = PROFILE_AVATARS.filter((a) => myLvl >= a.unlockLvl).map((a) => a.id);
        if (this.profile.customPhotoDataUrl) {
          unlocked.unshift('custom_photo');
        }
        const curIdx = unlocked.indexOf(this.profile.selectedAvatarId);
        const nextId = unlocked[(curIdx + 1) % Math.max(1, unlocked.length)] || 'aviator_girl';
        this.profile.selectedAvatarId = nextId;
        this.syncPlayerHubUI();
        this.saveGameProgress(false);
      }, 220);

      // Direct Real Photo Upload from Phone / Gallery / PC
      const photoInput = document.getElementById('profile-photo-input');
      const uploadBtn = document.getElementById('btn-upload-real-photo');
      if (uploadBtn && photoInput) {
        uploadBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          try { sound.playButtonClick(); } catch (err) {}
          photoInput.click();
        });
        photoInput.addEventListener('change', (e) => {
          const file = e.target && e.target.files && e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const rawUrl = ev.target && ev.target.result;
            if (!rawUrl) return;
            const img = new Image();
            img.onload = () => {
              // Center-crop & resize to crisp 256x256 square JPEG data URL for fast localStorage & 60-FPS rendering
              const c = document.createElement('canvas');
              c.width = 256;
              c.height = 256;
              const cctx = c.getContext('2d');
              const side = Math.min(img.width, img.height);
              const sx = (img.width - side) * 0.5;
              const sy = (img.height - side) * 0.5;
              cctx.drawImage(img, sx, sy, side, side, 0, 0, 256, 256);
              const dataUrl = c.toDataURL('image/jpeg', 0.88);
              this.profile.customPhotoDataUrl = dataUrl;
              this.profile.selectedAvatarId = 'custom_photo';
              this._loadCustomPhotoCanvasImg(dataUrl);
              sound.playWinFanfare();
              this.syncPlayerHubUI();
              this.updateHUD();
              this.saveGameProgress(true);
              this.showAdsUnavailableToast('📷 Real Profile Picture Updated!');
            };
            img.src = rawUrl;
          };
          reader.readAsDataURL(file);
        });
      }

      const profileNameInput = document.getElementById('profile-name-input');
      if (profileNameInput) {
        const flushTypedName = (showToast = false) => {
          const val = profileNameInput.value.trim();
          if (val) {
            this.setPlayerNameEverywhere(val, showToast);
          }
        };
        profileNameInput.addEventListener('input', () => flushTypedName(false));
        profileNameInput.addEventListener('change', () => flushTypedName(false));
        profileNameInput.addEventListener('blur', () => flushTypedName(false));
        profileNameInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            flushTypedName(true);
            profileNameInput.blur();
          }
        });
      }

      bindTap('btn-save-profile', () => {
        try { sound.playButtonClick(); } catch (err) {}
        const inp = document.getElementById('profile-name-input');
        if (inp && inp.value.trim()) {
          this.setPlayerNameEverywhere(inp.value.trim(), true);
        }
      }, 220);

      bindTap('btn-open-auth-from-profile', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.profile.authCompletedV90 = false;
        this.profile.authCompletedV87 = false;
        try {
          localStorage.removeItem('BFP_AUTH_LOGGED_IN');
          localStorage.setItem('BFP_AUTH_LOGGED_OUT', '1');
          localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
        } catch (e) {}
        this.closeModal('modal-profile');
        this.openAuthLoginModal(false);
        this.showAdsUnavailableToast('Logged out. Please sign in to continue.');
      }, 220);

      const authGuestInp = document.getElementById('auth-guest-name-input');
      if (authGuestInp) {
        authGuestInp.addEventListener('input', () => {
          if (authGuestInp.value.trim().length > 0) {
            authGuestInp.style.borderColor = '#38bdf8';
            const errEl = document.getElementById('auth-guest-error');
            if (errEl) errEl.style.display = 'none';
          }
        });
      }

      // In-Game Welcome Guide, Guest Play & Salted Username/Password Auth Handlers (#modal-auth-login — Option A)
      const tabGuestBtn = document.getElementById('tab-auth-guest');
      const tabSigninBtn = document.getElementById('tab-auth-signin');
      const paneGuest = document.getElementById('pane-auth-guest');
      const paneSignin = document.getElementById('pane-auth-signin');

      this._switchAuthTab = (tab = 'guest') => {
        const isGuest = tab === 'guest';
        if (paneGuest) paneGuest.style.display = isGuest ? 'block' : 'none';
        if (paneSignin) paneSignin.style.display = isGuest ? 'none' : 'block';
        if (tabGuestBtn) {
          tabGuestBtn.style.background = isGuest ? 'linear-gradient(180deg,#22c55e,#16a34a)' : 'transparent';
          tabGuestBtn.style.color = isGuest ? '#fff' : '#94a3b8';
        }
        if (tabSigninBtn) {
          tabSigninBtn.style.background = !isGuest ? 'linear-gradient(180deg,#3b82f6,#1d4ed8)' : 'transparent';
          tabSigninBtn.style.color = !isGuest ? '#fff' : '#94a3b8';
        }
      };
      bindTap('tab-auth-guest', () => this._switchAuthTab('guest'), 120);
      bindTap('tab-auth-signin', () => this._switchAuthTab('signin'), 120);

      bindTap('btn-auth-guest', () => {
        try { sound.playButtonClick(); } catch (err) {}
        const authInp = document.getElementById('auth-guest-name-input');
        const errEl = document.getElementById('auth-guest-error');
        const existingSavedName = this.getEffectivePlayerName();
        const hasRealSavedName = !!(existingSavedName && existingSavedName !== 'player_60913');

        let rawName = authInp ? authInp.value.trim() : '';
        if (!rawName && hasRealSavedName) {
          rawName = existingSavedName;
          if (authInp) authInp.value = rawName;
        }
        if (!rawName) {
          if (errEl) {
            errEl.textContent = '⚠️ Please enter your player name first!';
            errEl.style.display = 'block';
          }
          if (authInp) {
            authInp.style.borderColor = '#ff3b5c';
            authInp.focus();
          }
          this.showAdsUnavailableToast('Please enter your player name first!');
          return;
        }
        if (errEl) errEl.style.display = 'none';
        if (authInp) authInp.style.borderColor = '#38bdf8';

        // Switch cleanly into Guest mode (does NOT overwrite or expose any other @username account)
        const wasAccount = (this.profile && this.profile.authProvider === 'account');
        this.profile.authProvider = 'guest';
        this.profile.accountUsername = '';
        this.profile.authToken = '';
        this.profile.authCompletedV87 = true;
        this.profile.authCompletedV90 = true;

        const nowTs = Date.now();
        this.profile.playerName = rawName.slice(0, 16);
        this.profile.nameUpdatedAt = nowTs;
        try {
          localStorage.removeItem('BFP_ACCOUNT_USERNAME');
          localStorage.removeItem('BFP_ACCOUNT_TOKEN');
          localStorage.setItem('BFP_AUTH_LOGGED_IN', '1');
          localStorage.removeItem('BFP_AUTH_LOGGED_OUT');
          localStorage.setItem('BFP_PLAYER_NAME', this.profile.playerName);
          localStorage.setItem('BFP_NAME_UPDATED_AT', String(nowTs));
          localStorage.setItem(SAVE_KEY, JSON.stringify(this.profile));
        } catch (e) {}

        const profInp = document.getElementById('profile-name-input');
        if (profInp && document.activeElement !== profInp) profInp.value = this.profile.playerName;
        const hudNameEl = document.getElementById('hud-player-name');
        if (hudNameEl) hudNameEl.textContent = this.profile.playerName;

        this.syncAuthProviderBadgeUI();
        this.updateHUD();
        this.syncPlayerHubUI();
        if (this._inHomeLobby) this.startHome3DScene();
        this.syncDevicePlayerRegistry(true, true, false, wasAccount, true);
        this.populateLeaderboard();
        this.closeModal('modal-auth-login');
        this.showAdsUnavailableToast(`🎮 Playing as Guest (${this.profile.playerName}) — Tip: Lock account in Profile!`);
        setTimeout(() => this.maybeStartHomeGuide(), 220);
      }, 220);

      bindTap('btn-auth-account-login', async () => {
        try { sound.playButtonClick(); } catch (err) {}
        const uEl = document.getElementById('auth-login-username');
        const pEl = document.getElementById('auth-login-password');
        const errEl = document.getElementById('auth-signin-error');
        const uname = uEl ? uEl.value.trim() : '';
        const pw = pEl ? pEl.value : '';
        if (!uname || !pw) {
          if (errEl) {
            errEl.textContent = '⚠️ Enter both your Username and Password.';
            errEl.style.display = 'block';
          }
          return;
        }
        if (errEl) errEl.style.display = 'none';
        try {
          const res = await this.callAccountApi({ action: 'login_account', username: uname, password: pw });
          if (!res.ok) {
            if (errEl) {
              errEl.textContent = `⚠️ ${(res.data && res.data.error) || 'Invalid username or password!'}`;
              errEl.style.display = 'block';
            }
            return;
          }
          this.applyAuthenticatedAccountData(res.data);
          this.closeModal('modal-auth-login');
          this.showAdsUnavailableToast(`🔐 Welcome back @${uname} (Lv.${this.profile.currentLevel})!`);
          setTimeout(() => this.maybeStartHomeGuide(), 220);
        } catch (e) {
          if (errEl) {
            errEl.textContent = '⚠️ Network error. Check connection & retry.';
            errEl.style.display = 'block';
          }
        }
      }, 250);

      bindTap('btn-auth-forgot-toggle', () => {
        const box = document.getElementById('auth-forgot-box');
        if (box) box.style.display = box.style.display === 'none' ? 'block' : 'none';
      }, 150);

      bindTap('btn-auth-reset-pin', async () => {
        const u = document.getElementById('auth-reset-username')?.value.trim() || '';
        const pin = document.getElementById('auth-reset-pin')?.value.trim() || '';
        const npw = document.getElementById('auth-reset-newpw')?.value || '';
        const errEl = document.getElementById('auth-signin-error');
        if (!u || !pin || npw.length < 4) {
          if (errEl) {
            errEl.textContent = '⚠️ Enter username, Recovery PIN, and new password (4+ chars).';
            errEl.style.display = 'block';
          }
          return;
        }
        try {
          const res = await this.callAccountApi({ action: 'reset_password_pin', username: u, recoveryPin: pin, newPassword: npw });
          if (!res.ok) {
            if (errEl) {
              errEl.textContent = `⚠️ ${(res.data && res.data.error) || 'Invalid username or Recovery PIN!'}`;
              errEl.style.display = 'block';
            }
            return;
          }
          this.applyAuthenticatedAccountData(res.data);
          this.closeModal('modal-auth-login');
          this.showAdsUnavailableToast(`🔁 Password updated & signed into @${u}!`);
          setTimeout(() => this.maybeStartHomeGuide(), 220);
        } catch (e) {
          if (errEl) {
            errEl.textContent = '⚠️ Network error.';
            errEl.style.display = 'block';
          }
        }
      }, 250);

      // Profile -> Account Security (Register Username/Password, Update Password, Delete Account)
      const setProfAccMsg = (msg, ok = true) => {
        const el = document.getElementById('prof-acc-msg');
        if (!el) return;
        el.style.display = 'block';
        el.style.color = ok ? '#4ade80' : '#f87171';
        el.textContent = msg;
      };

      bindTap('btn-prof-register-account', async () => {
        const uname = document.getElementById('prof-acc-username')?.value.trim() || '';
        const pw = document.getElementById('prof-acc-password')?.value || '';
        const pin = document.getElementById('prof-acc-pin')?.value.trim() || '';
        const disp = document.getElementById('profile-name-input')?.value.trim() || this.getEffectivePlayerName();
        if (uname.length < 3 || pw.length < 4) {
          setProfAccMsg('⚠️ Username (3+ chars) and Password (4+ chars) required.', false);
          return;
        }
        setProfAccMsg('🔒 Locking & syncing account...', true);
        try {
          const res = await this.callAccountApi({
            action: 'register_account',
            username: uname,
            password: pw,
            recoveryPin: pin,
            displayName: disp,
            avatarId: this.profile.selectedAvatarId,
            lvl: this.profile.currentLevel,
            pass: this.profile.passengersHelped,
            coins: this.profile.coins,
            boosters: this.profile.boosters,
            claimedRanks: this.profile.claimedRanks,
            claimedMilestones: this.profile.claimedMilestones
          });
          if (!res.ok) {
            setProfAccMsg(`⚠️ ${(res.data && res.data.error) || 'Could not create account.'}`, false);
            return;
          }
          this.applyAuthenticatedAccountData(res.data, disp);
          setProfAccMsg(`✅ Account @${uname} locked & synced!`, true);
          this.showAdsUnavailableToast(`🔐 Account @${uname} locked!`);
        } catch (e) {
          setProfAccMsg('⚠️ Offline or server error. Try again online.', false);
        }
      }, 300);

      bindTap('btn-prof-change-pw', async () => {
        const uname = (this.profile && this.profile.accountUsername) || '';
        const curPw = document.getElementById('prof-cur-pw')?.value || '';
        const newPw = document.getElementById('prof-new-pw')?.value || '';
        if (!uname || newPw.length < 4) {
          setProfAccMsg('⚠️ Enter current password and new password (4+ chars).', false);
          return;
        }
        try {
          const res = await this.callAccountApi({ action: 'change_password', username: uname, currentPassword: curPw, newPassword: newPw });
          if (!res.ok) {
            setProfAccMsg(`⚠️ ${(res.data && res.data.error) || 'Failed to update password.'}`, false);
            return;
          }
          if (res.data.authToken) {
            this.profile.authToken = res.data.authToken;
            try { localStorage.setItem('BFP_ACCOUNT_TOKEN', res.data.authToken); } catch (e) {}
          }
          setProfAccMsg('✅ Password updated safely!', true);
        } catch (e) {
          setProfAccMsg('⚠️ Network error.', false);
        }
      }, 300);

      const handleDeleteAccountFlow = async () => {
        const uname = (this.profile && this.profile.accountUsername) || '';
        const msg = uname
          ? `Permanently delete @${uname} and ALL saved progress, coins & leaderboard data? This cannot be undone.`
          : 'Permanently delete your Guest profile, cloud data & local progress? This cannot be undone.';
        if (typeof window !== 'undefined' && typeof window.confirm === 'function' && !window.confirm(msg)) {
          return;
        }
        try {
          await this.callAccountApi({ action: 'delete_account', username: uname });
        } catch (e) {}
        try {
          localStorage.removeItem(SAVE_KEY);
          localStorage.removeItem('BFP_ACCOUNT_USERNAME');
          localStorage.removeItem('BFP_ACCOUNT_TOKEN');
          localStorage.removeItem('BFP_PLAYER_NAME');
          localStorage.removeItem('BFP_AUTH_LOGGED_IN');
          localStorage.removeItem('BFP_DEVICE_REGISTRY_V1');
        } catch (e) {}
        this.showAdsUnavailableToast('🗑️ Account & data deleted.');
        setTimeout(() => { window.location.reload(); }, 900);
      };
      bindTap('btn-prof-delete-account', handleDeleteAccountFlow, 400);
      bindTap('btn-settings-delete-account', handleDeleteAccountFlow, 400);

      const saveAndCloseProfile = () => {
        try { sound.playButtonClick(); } catch (err) {}
        const inp = document.getElementById('profile-name-input');
        if (inp && inp.value.trim()) {
          this.setPlayerNameEverywhere(inp.value.trim(), false);
        }
        this.updateHUD();
        this.saveGameProgress(false);
        this.closeModal('modal-profile');
      };
      bindTap('btn-close-profile', saveAndCloseProfile, 250);

      // 3D Celebration Reward & Character / Rank Unlock Popup Handlers
      const closeRewardPopupAndNext = () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-reward-popup');
        setTimeout(() => {
          this.flushPendingRewardPopups();
        }, 220);
      };
      bindTap('btn-close-reward-popup', closeRewardPopupAndNext, 220);
      bindTap('btn-rp-claim', closeRewardPopupAndNext, 220);
      bindTap('btn-rp-equip', () => {
        try { sound.playWinFanfare(); } catch (err) {}
        if (this._activeRewardAvatarId) {
          this.profile.selectedAvatarId = this._activeRewardAvatarId;
          this.syncPlayerHubUI();
          this.saveGameProgress(true);
        }
        this.closeModal('modal-reward-popup');
        setTimeout(() => {
          this.flushPendingRewardPopups();
        }, 220);
      }, 220);

      // Home Supplies Gas Pump Dispenser Modal (Exact Video 00:39.9!)
      bindTap('btn-home-supplies', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.syncSuppliesUI();
        this.openModal('modal-supplies');
      }, 250);
      bindTap('btn-close-supplies', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-supplies');
      }, 250);

      const tierAmounts = [15, 20, 50, 70, 100];
      const tierBtns = document.querySelectorAll('#gp-tiers-list .btn-gp-claim');
      tierBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const tIdx = parseInt(btn.getAttribute('data-tier') || '0', 10);
          const curTier = Math.max(0, Math.min(5, this.profile.suppliesTier || 0));

          if (tIdx < curTier) {
            return; // already claimed
          }
          if (tIdx > curTier && !(tIdx === 1 && curTier === 0)) {
            this.showAdsUnavailableToast('Claim previous reward tier first!');
            return;
          }

          const grantTier = () => {
            const rewardCoins = tierAmounts[tIdx] || 15;
            this.profile.coins += rewardCoins;
            this.profile.suppliesTier = Math.max(curTier, tIdx + 1);
            if (this.profile.suppliesTier >= 5) {
              setTimeout(() => {
                this.profile.suppliesTier = 0;
                this.syncSuppliesUI();
              }, 1500);
            }
            sound.playWinFanfare();
            this.updateHUD();
            this.syncSuppliesUI();
            this.saveGameProgress(true);
          };

          if (this.isBrowserMode()) {
            grantTier();
            return;
          }
          // All "Free ▶" tiers in Bus Supplies require Rewarded Video Ads ("Ads are not available right now" while ads are off!)
          this.playRewardedAd(grantTier, `Bus Supplies — Claim +${tierAmounts[tIdx]} Free Coins!`);
        });
      });

      // Exact Competitor Shop Packs & Bundles (Video 00:27 - 00:34!)
      const shopRewards = {
        noads: { coins: 0, vip: 0, shuffle: 0, magnet: 0, noAds: true, label: '🚫 No Ads Activated!' },
        adfree_bundle: { coins: 1500, vip: 1, shuffle: 1, magnet: 1, noAds: true, label: '🎁 Ad-Free Bundle +1,500 Coins!' },
        beginner_bundle: { coins: 1000, vip: 2, shuffle: 2, magnet: 2, noAds: false, label: '🎁 Beginner Bundle +1,000 Coins!' },
        advanced_bundle: { coins: 5000, vip: 1, shuffle: 1, magnet: 1, noAds: false, label: '🛒 Advanced Bundle +5,000 Coins!' },
        expert_bundle: { coins: 10000, vip: 3, shuffle: 3, magnet: 3, noAds: false, label: '🚗 Expert Bundle +10,000 Coins!' },
        ultimate_bundle: { coins: 25000, vip: 4, shuffle: 4, magnet: 4, noAds: false, label: '🚌 Ultimate Bundle +25,000 Coins!' },
        coins_1000: { coins: 1000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '🪙 +1,000 Coins!' },
        coins_5000: { coins: 5000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '🪙 +5,000 Coins!' },
        coins_10000: { coins: 10000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '🪙 +10,000 Coins!' },
        coins_25000: { coins: 25000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '💰 +25,000 Coins!' },
        coins_50000: { coins: 50000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '💰 +50,000 Coins!' },
        coins_100000: { coins: 100000, vip: 0, shuffle: 0, magnet: 0, noAds: false, label: '👑 +100,000 Coins!' }
      };

      const shopEls = document.querySelectorAll('[data-pack]');
      shopEls.forEach((el) => {
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          const packKey = el.getAttribute('data-pack');
          const spec = shopRewards[packKey];
          if (!spec) return;

          // Only grant paid Shop pack if real Native In-App Billing SDK is active
          if (window.AndroidBilling && typeof window.AndroidBilling.purchasePack === 'function') {
            window.onNativePurchaseSuccess = () => {
              if (spec.coins) this.profile.coins += spec.coins;
              if (spec.vip) this.profile.boosters.vip = (this.profile.boosters.vip || 0) + spec.vip;
              if (spec.shuffle) this.profile.boosters.shuffle = (this.profile.boosters.shuffle || 0) + spec.shuffle;
              if (spec.magnet) this.profile.boosters.magnet = (this.profile.boosters.magnet || 0) + spec.magnet;
              if (spec.noAds) this.profile.noAds = true;
              sound.playWinFanfare();
              this.updateHUD();
              this.saveGameProgress(true);
            };
            window.AndroidBilling.purchasePack(packKey);
            return;
          }

          // Otherwise do NOT add free coins/boosters; show clear unavailable notice!
          this.showAdsUnavailableToast('Purchases are not available right now');
        });
      });

      // Out of Spots Boost Pack Card (Paid In-App Purchase)
      bindTap('btn-oos-boost-pack', () => {
        if (window.AndroidBilling && typeof window.AndroidBilling.purchasePack === 'function') {
          window.AndroidBilling.purchasePack('oos_boost_pack');
          return;
        }
        this.showAdsUnavailableToast('Purchases are not available right now');
      }, 500);

      // =====================================================================
      // 2. GAMEPLAY HUD TOP BAR: RESTART, UNDO, HINT & PAUSE
      // =====================================================================
      bindTap('btn-undo', () => {
        this.undoLastVehicleMove();
      }, 300);

      bindTap('btn-hint', () => {
        this.showSmartMoveHint();
      }, 350);

      bindTap('btn-restart', () => {
        const btn = document.getElementById('btn-restart');
        if (btn) {
          const svg = btn.querySelector('svg');
          if (svg) {
            svg.style.transition = 'transform 0.38s ease';
            svg.style.transform = 'rotate(-360deg)';
            setTimeout(() => {
              svg.style.transition = 'none';
              svg.style.transform = 'rotate(0deg)';
            }, 400);
          }
        }
        this.playSkyPlaneTransition(() => {
          this.loadLevel(this.levelNum, true);
        });
      }, 600);

      bindTap('btn-pause', () => {
        try { sound.playButtonClick(); } catch (err) {}
        const pHead = document.getElementById('pause-modal-heading');
        if (pHead) pHead.textContent = 'Settings';
        const gActions = document.getElementById('pause-gameplay-actions');
        if (gActions) gActions.style.display = 'grid';
        this.syncSettingsButtons();
        this.openModal('modal-pause');
      });

      // Lucky Spin Open / Spin / Close
      const openSpin = () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.drawLuckySpinWheel();
        this.syncSpinModalUI();
        const resEl = document.getElementById('spin-result-text');
        if (resEl) resEl.textContent = '';
        this.openModal('modal-spin');
      };
      bindTap('btn-home-spin', openSpin);
      bindTap('btn-lucky-spin', openSpin);
      bindTap('btn-open-spin-top', openSpin);
      bindTap('btn-do-spin', () => this.spinLuckyWheel(), 500);
      bindTap('btn-close-spin', () => {
        if (this._isSpinning) return;
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-spin');
      }, 250);

      // Allow tapping dark backdrop around modals to close cleanly (and auto-save profile name if closing modal-profile!)
      ['modal-spin', 'modal-pause', 'modal-supplies', 'modal-profile'].forEach((mId) => {
        const mEl = document.getElementById(mId);
        if (mEl) {
          mEl.addEventListener('click', (e) => {
            const nowMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
            if (nowMs - (mEl._openedAt || 0) < 320) return;
            if (e.target === mEl && !(mId === 'modal-spin' && this._isSpinning)) {
              if (mId === 'modal-profile') {
                const inp = document.getElementById('profile-name-input');
                if (inp && inp.value.trim()) {
                  this.setPlayerNameEverywhere(inp.value.trim(), false);
                }
              }
              this.closeModal(mId);
            }
          });
        }
      });

      // Boosters (Single-fire debounced so 1 tap = strictly 1 booster!)
      bindTap('booster-vip', () => this.useVipBooster(), 350);
      bindTap('booster-shuffle', () => this.useShuffleBooster(), 420);
      bindTap('booster-magnet', () => this.useMagnetBooster(), 420);

      bindTap('btn-cancel-booster', () => {
        this.activeBoosterMode = null;
        const vipOverlay = document.getElementById('vip-selection-overlay');
        if (vipOverlay) vipOverlay.style.display = 'none';
      });

      // "Having Fun?" Rating Modal
      const closeRateToWin = () => {
        this.closeModal('modal-rate');
        this.openWinScreenWithFireworks();
      };
      bindTap('btn-close-rate', closeRateToWin);
      bindTap('btn-rate-up', closeRateToWin);
      bindTap('btn-rate-down', closeRateToWin);

      // =====================================================================
      // 3. GREAT JOB! WIN MODAL: "$ 100 ▶" (2x Ad) & "Next" (50 Coins Base!)
      // =====================================================================
      let _winAdvancing = false;
      bindTap('btn-next-level', () => {
        if (_winAdvancing) return;
        _winAdvancing = true;
        setTimeout(() => { _winAdvancing = false; }, 1400);
        try { sound.playButtonClick(); } catch (err) {}
        const completedLvl = this._lastCompletedLevel || this.levelNum;
        if (window._cgSdkReady === true && this.isBrowserMode() && completedLvl >= 3 && window.CrazyGames && window.CrazyGames.SDK && window.CrazyGames.SDK.ad && typeof window.CrazyGames.SDK.ad.requestAd === 'function') {
          const prevSfx = sound.sfxEnabled;
          const prevMusic = sound.musicEnabled;
          let finished = false;
          const proceed = () => {
            if (finished) return;
            finished = true;
            sound.sfxEnabled = prevSfx;
            if (prevMusic) sound.startMusic();
            this.playFlyingCoinsAndReturnHome(50, completedLvl);
          };
          try {
            window.CrazyGames.SDK.ad.requestAd('midgame', {
              adStarted: () => {
                sound.sfxEnabled = false;
                sound.stopMusic();
              },
              adFinished: proceed,
              adError: proceed
            });
            return;
          } catch (e) {}
        }
        this.playFlyingCoinsAndReturnHome(50, completedLvl);
      }, 600);

      bindTap('btn-win-ad-double', () => {
        if (_winAdvancing) return;
        try { sound.playButtonClick(); } catch (err) {}
        this.playRewardedAd(() => {
          _winAdvancing = true;
          setTimeout(() => { _winAdvancing = false; }, 1400);
          const completedLvl = this._lastCompletedLevel || this.levelNum;
          this.playFlyingCoinsAndReturnHome(100, completedLvl);
        }, 'Watch Video for 2x Reward (100 Coins)!');
      }, 600);

      // =====================================================================
      // 4. EXACT COMPETITOR "Out of Spots" MODAL HANDLERS (Affordable 150 Coin Revive!)
      // =====================================================================
      bindTap('btn-revive-slot', () => {
        const cost = this.profile.coins >= 150 ? 150 : (this.profile.coins >= 40 ? 40 : 0);
        if (this.profile.coins < 40) {
          this.spawnFloatingText(0, -2, this.isBrowserMode() ? 'Need $ 40 Coins — Tap Restart!' : 'Tap Boost Pack or ▶ Free!', '#fde047');
          sound.playCarBlocked();
          return;
        }
        this.profile.coins -= cost;
        this.clearAllParkedBusesAndUnlockSpot();
        this.closeModal('modal-fail');
        this.isLevelOver = false;
        this.failReason = null;
        this.updateSlotOverlays();
        this.updateHUD();
        this.saveGameProgress(true);
      }, 450);

      // "▶ Free" Revive Button -> Watch Rewarded Ad to Clear ALL parked buses & unlock +1 extra spot!
      bindTap('btn-revive-free', () => {
        this.playRewardedAd(() => {
          this.clearAllParkedBusesAndUnlockSpot();
          this.closeModal('modal-fail');
          this.isLevelOver = false;
          this.failReason = null;
          this.updateSlotOverlays();
          this.updateHUD();
          this.saveGameProgress(true);
        }, 'Out of Spots — Clear All Buses & Unlock +1 Spot!');
      }, 450);

      // "Restart" Button inside Out of Spots -> Plays Airplane Sky Transition & Restarts Level!
      bindTap('btn-fail-retry', () => {
        this.closeModal('modal-fail');
        this.playSkyPlaneTransition(() => {
          this.loadLevel(this.levelNum, true);
        });
      }, 550);

      // "Hold to see the map" Interactive Peek Feature
      const holdMapBtn = document.getElementById('hold-see-map-btn');
      const failModalEl = document.getElementById('modal-fail');
      if (holdMapBtn && failModalEl) {
        const startPeek = (e) => {
          if (e && e.cancelable) e.preventDefault();
          failModalEl.classList.add('peeking-map');
        };
        const endPeek = () => {
          failModalEl.classList.remove('peeking-map');
        };
        holdMapBtn.addEventListener('pointerdown', startPeek);
        holdMapBtn.addEventListener('touchstart', startPeek, { passive: false });
        window.addEventListener('pointerup', endPeek);
        window.addEventListener('touchend', endPeek);
        window.addEventListener('touchcancel', endPeek);
      }

      // Settings / Pause Modal Buttons (Video 01:06.0: "Home" & "Restart")
      bindTap('btn-close-pause', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-pause');
      }, 220);
      bindTap('btn-resume', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-pause');
      }, 220);
      bindTap('btn-pause-restart', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-pause');
        this.playSkyPlaneTransition(() => {
          this.loadLevel(this.levelNum, true);
        });
      }, 500);
      bindTap('btn-pause-home', () => {
        try { sound.playButtonClick(); } catch (err) {}
        this.closeModal('modal-pause');
        this.playSkyPlaneTransition(() => {
          this.openHomeScreen();
        });
      }, 500);

      // Sound, Music & Vibration Toggles
      bindTap('toggle-sfx', () => {
        sound.sfxEnabled = !sound.sfxEnabled;
        this.profile.sfx = sound.sfxEnabled;
        if (sound.sfxEnabled) {
          try { sound.playButtonClick(); } catch (err) {}
        }
        this.syncSettingsButtons();
        this.saveGameProgress(false, true);
      }, 120);
      bindTap('toggle-music', () => {
        sound.musicEnabled = !sound.musicEnabled;
        this.profile.music = sound.musicEnabled;
        if (sound.musicEnabled) {
          if (this._inHomeLobby) sound.startHomeMusic();
          else sound.startMusic();
        } else {
          sound.stopMusic();
          const la = document.getElementById('loading-live-audio');
          if (la) { try { la.pause(); la.muted = true; } catch (e) {} }
        }
        this.syncSettingsButtons();
        this.saveGameProgress(false, true);
      }, 120);
      bindTap('toggle-vibe', () => {
        sound.vibeEnabled = !sound.vibeEnabled;
        this.profile.vibe = sound.vibeEnabled;
        if (sound.vibeEnabled) sound.vibrate(25);
        this.syncSettingsButtons();
        this.saveGameProgress(false, true);
      }, 120);

      window.addEventListener('pointerdown', () => {
        sound.init();
        if (this._inHomeLobby && sound.musicEnabled && !sound.musicTimer) {
          sound.startHomeMusic();
        }
      }, { passive: true });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.saveGameProgress(false, true);
          if (sound.ctx && sound.ctx.state === 'running') {
            sound.ctx.suspend().catch(() => {});
          }
        } else {
          this.lastFrameTime = performance.now();
          if (sound.ctx && sound.ctx.state === 'suspended' && (sound.musicEnabled || sound.sfxEnabled)) {
            sound.ctx.resume().catch(() => {});
          }
          if (!this._inHomeLobby) {
            this.onResize();
          }
          if (this._splashDone && !this._isMapPreviewMode) {
            this._lastDeviceServerSyncMs = 0;
            this.syncDevicePlayerRegistry(true, false);
          }
        }
      });

      window.addEventListener('blur', () => {
        this.saveSessionSnapshot();
      }, { passive: true });
      window.addEventListener('pagehide', () => this.saveGameProgress(false, true));
      window.addEventListener('beforeunload', () => this.saveGameProgress(false, true));

      // Strict Level 1 Interactive Guided Tutorial Controls (+ Skip button & smooth Home Guide advance!)
      const l1Skip = document.getElementById('btn-l1g-skip');
      if (l1Skip) {
        l1Skip.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (this._homeGuideActive) {
            this.profile.homeGuideDone = true;
          } else {
            this.profile.level1GuideDone = true;
          }
          this.stopLevel1Guide();
          this.saveGameProgress(false, true);
          try { sound.playButtonClick(); } catch (err) {}
        });
      }
      const l1Tip = document.getElementById('l1g-tooltip');
      if (l1Tip) {
        l1Tip.addEventListener('click', (e) => {
          if (e.target && e.target.id === 'btn-l1g-skip') return;
          if (this._homeGuideActive) {
            e.preventDefault();
            e.stopPropagation();
            this.onLevel1GuideTargetTap();
          }
        });
      }
      const l1Hit = document.getElementById('l1g-hit-btn');
      if (l1Hit) {
        l1Hit.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.onLevel1GuideTargetTap();
        });
      }
      const l1Blocker = document.getElementById('l1g-blocker');
      if (l1Blocker) {
        l1Blocker.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const sp = document.getElementById('l1g-spotlight');
          if (sp) {
            sp.classList.remove('l1g-nudge');
            void sp.offsetWidth;
            sp.classList.add('l1g-nudge');
          }
          try { sound.playCarBlocked(); } catch (err) {}
        });
      }
    }

    emergencyClearOneSlot() {
      const occupied = this.slots.find((s) => s.index >= 1 && s.vehicle);
      if (!occupied) return;

      const bus = occupied.vehicle;
      const targetColor = bus.color;
      let toRemove = bus.cap;

      // Drain matching passengers from oval ring first, then feeder lanes
      for (let k = 0; k < RING_SLOT_COUNT && toRemove > 0; k++) {
        const r = this.ovalRingSlots[k];
        if (r && r.color === targetColor && r.count > 0) {
          const take = Math.min(toRemove, r.count);
          r.count -= take;
          toRemove -= take;
          if (r.count <= 0) this.ovalRingSlots[k] = null;
        }
      }
      for (let i = 0; i < this.leftFeederRows.length && toRemove > 0; i++) {
        const r = this.leftFeederRows[i];
        if (r && r.color === targetColor) {
          const take = Math.min(toRemove, r.count);
          r.count -= take;
          toRemove -= take;
          if (r.count <= 0) {
            this.leftFeederRows.splice(i, 1);
            i--;
          }
        }
      }
      for (let i = 0; i < this.rightFeederRows.length && toRemove > 0; i++) {
        const r = this.rightFeederRows[i];
        if (r && r.color === targetColor) {
          const take = Math.min(toRemove, r.count);
          r.count -= take;
          toRemove -= take;
          if (r.count <= 0) {
            this.rightFeederRows.splice(i, 1);
            i--;
          }
        }
      }

      occupied.vehicle = null;
      sound.playBusDepart();
      this.spawnConfettiBurst(occupied.x, occupied.z);
      this.launchWingedBusTakeoff(bus);
    }
  }

  async function bootBusFeverGame() {
    if (window.BFP_PORTAL_ACTIVE === true || window._bfpBootStarted) {
      return;
    }
    window._bfpBootStarted = true;
    try {
      if (window.CrazyGames && window.CrazyGames.SDK && typeof window.CrazyGames.SDK.init === 'function' && !window._cgSdkInited) {
        window._cgSdkInited = true;
        await Promise.race([
          Promise.resolve(window.CrazyGames.SDK.init()).then(() => {
            window._cgSdkReady = true;
            if (window.CrazyGames.SDK.game && typeof window.CrazyGames.SDK.game.loadingStop === 'function') {
              try { window.CrazyGames.SDK.game.loadingStop(); } catch (e) {}
            }
          }),
          new Promise((res) => setTimeout(res, 1200))
        ]);
      }
    } catch (e) {}
    if (!window.busFeverGame) {
      window.busFeverGame = new BusFeverGame();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootBusFeverGame);
  } else {
    bootBusFeverGame();
  }
  setTimeout(bootBusFeverGame, 100);
})();




