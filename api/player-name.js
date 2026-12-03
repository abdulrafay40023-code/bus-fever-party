// Permanent Cloud Player Registry, Salted Username/Password Auth, Per-Player Upstash Redis Storage,
// Locked Admin Analytics (?stats=1), Anti-Cheat Progression Guard, Telemetry & Crash Logger
// Company: Teals | Game: Bus Rush Party | Support: careers@teals.co

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const TMP_DB_PATH = path.join(process.env.TMPDIR || process.env.TEMP || '/tmp', 'bfp_cloud_registry_v4.json');

const HASH_DEVICES = 'bfp:v4:devices';
const HASH_ACCOUNTS = 'bfp:v4:accounts';
const HASH_DOWNLOADS = 'bfp:v4:downloads';
const HASH_ANALYTICS = 'bfp:v4:analytics';
const HASH_DELETED = 'bfp:v4:deleted';
const LIST_CRASHES = 'bfp:v4:crashes';
const LEGACY_KV_DB_KEY = 'bfp:leaderboard:accounts:v2';

const state = global._bfpCloudRegistryStateV4 || (global._bfpCloudRegistryStateV4 = {
  devices: new Map(),
  accounts: new Map(),
  downloads: new Map(),
  analytics: new Map(),
  deleted: new Set(),
  crashes: [],
  rateLimits: new Map(),
  loaded: false,
  lastCloudPullAt: 0
});

const FAKE_NAMES = new Set(['Ayesha K.', 'Hamza_Pro', 'ZainRacer', 'Sara_Bus', 'Bilal_99', 'MinaPlays']);
const OBSOLETE_KEYS = new Set(['legacy_android__rafay', 'dev__udev_web_healthcheck01']);

const PERMANENT_VERIFIED_PLAYERS = [
  {
    deviceKey: 'dev__udev_android_mx28qyrz_jaark6pfpz',
    name: 'Rafay',
    nameUpdatedAt: 1796144544703,
    authProvider: 'guest',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Motorola (moto g 5G (2022) (Android 13.0.0))',
    screenSig: '412x915',
    isAndroidApp: true,
    avatarId: 'girl_redcap',
    lvl: 46,
    pass: 4820,
    coins: 3350,
    boosters: { vip: 1, shuffle: 2, magnet: 2 },
    claimedRanks: { bronze: true, silver: true },
    claimedMilestones: {},
    firstSeenAt: 1795981376965,
    updatedAt: 1796144544703
  },
  {
    deviceKey: 'dev__udev_android_mx2a83yz_nb2wlnbxbh',
    name: 'Murtu',
    nameUpdatedAt: 1795983984903,
    authProvider: 'guest',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Vivo (V2310 (Android 15.0.0))',
    screenSig: '385x860',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 0,
    coins: 500,
    boosters: { vip: 1, shuffle: 2, magnet: 2 },
    claimedRanks: { bronze: true },
    claimedMilestones: {},
    firstSeenAt: 1795983534674,
    updatedAt: 1795983984903
  },
  {
    deviceKey: 'dev__udev_android_mx2abglr_glrcvfmxmy',
    name: 'Huzaifa',
    nameUpdatedAt: 1795985730170,
    authProvider: 'guest',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Samsung (SM-S908N (Android 16.0.0))',
    screenSig: '412x883',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 0,
    coins: 500,
    boosters: { vip: 1, shuffle: 2, magnet: 2 },
    claimedRanks: { bronze: true },
    claimedMilestones: {},
    firstSeenAt: 1795983705764,
    updatedAt: 1795985730170
  },
  {
    deviceKey: 'dev__udev_android_mx2iuj74_oumqlxh9ip',
    name: 'Murtuza',
    nameUpdatedAt: 1795998790885,
    authProvider: 'guest',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Samsung (SM-S908E (Android 12.0.0))',
    screenSig: '384x824',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 0,
    coins: 500,
    boosters: { vip: 1, shuffle: 2, magnet: 2 },
    claimedRanks: { bronze: true },
    claimedMilestones: {},
    firstSeenAt: 1795998018462,
    updatedAt: 1795998790885
  }
];

function sanitizeText(raw, maxLen = 20) {
  if (!raw) return '';
  return String(raw)
    .replace(/[<>"'`\\]/g, '')
    .trim()
    .slice(0, maxLen);
}

function sanitizeUsername(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_.-]/g, '')
    .slice(0, 20);
}

function isPlaceholderName(name) {
  const n = String(name || '').trim();
  return !n || n === 'player_60913' || n === 'Player';
}

function safeEqual(a, b) {
  const s1 = Buffer.from(String(a || ''), 'utf8');
  const s2 = Buffer.from(String(b || ''), 'utf8');
  if (s1.length === 0 || s1.length !== s2.length) return false;
  return crypto.timingSafeEqual(s1, s2);
}

function hashSecret(secret) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(secret), salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

function verifySecret(secret, storedHash) {
  if (!secret || !storedHash || !String(storedHash).includes(':')) return false;
  const [salt, expectedHex] = String(storedHash).split(':');
  if (!salt || !expectedHex) return false;
  const derivedHex = crypto.scryptSync(String(secret), salt, 32).toString('hex');
  return safeEqual(derivedHex, expectedHex);
}

function sha256Hex(raw) {
  return crypto.createHash('sha256').update(String(raw || '')).digest('hex');
}

function generateAuthToken() {
  return crypto.randomBytes(24).toString('hex');
}

function stripSensitiveAccount(acc) {
  if (!acc || typeof acc !== 'object') return null;
  const { passwordHash, pinHash, authTokenHash, ...safe } = acc;
  return {
    ...safe,
    hasPin: !!pinHash
  };
}

function detectOsFamily(ua) {
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'Mac';
  return 'Device';
}

function formatFriendlyAndroidBrand(rawModel) {
  const m = String(rawModel || '').replace(/^"+|"+$/g, '').trim();
  if (!m || m === 'K') return '';
  if (/realme/i.test(m)) return m;
  if (/^RMX\d+/i.test(m)) return `Realme (${m})`;
  if (/vivo/i.test(m)) return m;
  if (/^(V2\d{3}[A-Z]?|19\d{2}|20\d{2}[A-Z]?)$/i.test(m)) return `Vivo (${m})`;
  if (/oppo/i.test(m)) return m;
  if (/^CPH\d+/i.test(m)) return `Oppo (${m})`;
  if (/samsung/i.test(m)) return m;
  if (/^(SM-[A-Z0-9]+|GT-[A-Z0-9]+)/i.test(m)) return `Samsung (${m})`;
  if (/infinix/i.test(m)) return m;
  if (/^X6\d{3}[A-Z0-9]*/i.test(m)) return `Infinix (${m})`;
  if (/tecno/i.test(m)) return m;
  if (/^(CK\d|CL\d|CH\d|CG\d|KJ\d|KL\d|BG\d|BF\d|LH\d|LI\d)[A-Z0-9]*/i.test(m)) return `Tecno (${m})`;
  if (/^(Redmi|POCO|Mi\s|Xiaomi)/i.test(m)) return m;
  if (/^(M20|M21|210|220|221|230|231|240|241)\d+[A-Z0-9]+/i.test(m)) return `Xiaomi / Redmi (${m})`;
  if (/^(KB20|LE21|NE22|MT21|AC20|DN21|IV22)\d+/i.test(m)) return `OnePlus (${m})`;
  if (/^Pixel/i.test(m) && !/Google/i.test(m)) return `Google ${m}`;
  if (/^(moto|XT2\d{3})/i.test(m)) return `Motorola (${m})`;
  return m;
}

function extractDeviceModel(ua, bodyModel, chModel = '', chPlatVer = '') {
  const cleanChModel = sanitizeText(String(chModel || '').replace(/^"+|"+$/g, ''), 48);
  const cleanVer = sanitizeText(String(chPlatVer || '').replace(/^"+|"+$/g, ''), 16);
  const cleanBodyModel = sanitizeText(bodyModel || '', 48);
  const bestRawModel = (cleanBodyModel && cleanBodyModel !== 'K' && cleanBodyModel.toLowerCase() !== 'unknown')
    ? cleanBodyModel
    : ((cleanChModel && cleanChModel !== 'K') ? cleanChModel : '');
  if (bestRawModel) {
    const branded = formatFriendlyAndroidBrand(bestRawModel);
    if (cleanVer && !/Android/i.test(branded)) {
      return `${branded} (Android ${cleanVer})`.slice(0, 52);
    }
    return branded.slice(0, 52);
  }
  const s = String(ua || '');
  if (/Android/i.test(s)) {
    const m = s.match(/Android\s+([0-9.]+);\s*([^)]+)\)/i);
    if (m) {
      const ver = m[1];
      let mod = m[2].replace(/Build\/.*$/i, '').replace(/;\s*wv$/i, '').replace(/^[a-z]{2}-[a-z]{2};\s*/i, '').trim();
      if (mod && mod !== 'K' && mod.toLowerCase() !== 'mobile') {
        return `${formatFriendlyAndroidBrand(mod)} (Android ${ver})`.slice(0, 52);
      }
      return `Android ${ver}`;
    }
    return 'Android Phone';
  }
  if (/iPhone/i.test(s)) return 'Apple iPhone';
  if (/iPad/i.test(s)) return 'Apple iPad';
  if (/Windows NT 10/i.test(s)) return 'Windows PC';
  if (/Macintosh/i.test(s)) return 'Apple Mac';
  return 'Web Player';
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'] || '';
  return String(xff).split(',')[0].trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
}

function getPrimaryDeviceKey(req, body) {
  const explicitId = sanitizeText(
    (body && body.deviceId) || (req.query && req.query.deviceId) || '',
    64
  ).replace(/[^a-zA-Z0-9_-]/g, '');
  if (explicitId) return `dev__${explicitId}`;
  const ua = req.headers['user-agent'] || '';
  const sig = body && body.screenSig ? String(body.screenSig).replace(/[^0-9x]/g, '') : '';
  return 'fp__' + sha256Hex(`${getClientIp(req)}|${ua}|${sig}`).slice(0, 20);
}

function normalizeBoosters(b, fallback) {
  const base = b && typeof b === 'object' ? b : (fallback && typeof fallback === 'object' ? fallback : {});
  return {
    vip: Math.max(0, Math.min(999, Number(base.vip) || 0)),
    shuffle: Math.max(0, Math.min(999, Number(base.shuffle) || 0)),
    magnet: Math.max(0, Math.min(999, Number(base.magnet) || 0))
  };
}

function maxBoosters(b1, b2, b3) {
  const x = normalizeBoosters(b1);
  const y = normalizeBoosters(b2);
  const z = normalizeBoosters(b3);
  return {
    vip: Math.max(x.vip, y.vip, z.vip),
    shuffle: Math.max(x.shuffle, y.shuffle, z.shuffle),
    magnet: Math.max(x.magnet, y.magnet, z.magnet)
  };
}

function getRedisCreds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  if (!url || !token || typeof fetch !== 'function') return null;
  return { url: url.replace(/\/$/, ''), token };
}

async function redisCommand(cmdArr) {
  const creds = getRedisCreds();
  if (!creds) return null;
  const r = await fetch(creds.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmdArr),
    cache: 'no-store'
  });
  if (!r.ok) return null;
  const json = await r.json();
  return json ? json.result : null;
}

async function redisPipeline(cmds) {
  const creds = getRedisCreds();
  if (!creds || !Array.isArray(cmds) || cmds.length === 0) return null;
  const r = await fetch(`${creds.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmds),
    cache: 'no-store'
  });
  if (!r.ok) return null;
  const json = await r.json();
  return Array.isArray(json) ? json.map((x) => x && x.result) : null;
}

function parseHashResultToMap(rawResult, targetMap, isNumeric = false) {
  if (!rawResult) return;
  const entries = Array.isArray(rawResult)
    ? (() => {
        const out = [];
        for (let i = 0; i < rawResult.length; i += 2) out.push([rawResult[i], rawResult[i + 1]]);
        return out;
      })()
    : Object.entries(rawResult);
  for (const [k, v] of entries) {
    if (!k) continue;
    if (isNumeric) {
      targetMap.set(k, Number(v) || 0);
      continue;
    }
    try {
      const obj = typeof v === 'string' ? JSON.parse(v) : v;
      if (obj && typeof obj === 'object') targetMap.set(k, obj);
    } catch (e) {}
  }
}

function saveLocalTmpSnapshot() {
  try {
    const obj = {
      devices: Object.fromEntries(state.devices),
      accounts: Object.fromEntries(state.accounts),
      downloads: Object.fromEntries(state.downloads),
      analytics: Object.fromEntries(state.analytics),
      deleted: Array.from(state.deleted),
      crashes: state.crashes.slice(0, 50)
    };
    fs.writeFileSync(TMP_DB_PATH, JSON.stringify(obj), 'utf8');
  } catch (e) {}
}

function ensurePermanentVerifiedPlayers() {
  for (const p of PERMANENT_VERIFIED_PLAYERS) {
    if (state.deleted.has(p.deviceKey)) continue;
    if (!state.devices.has(p.deviceKey)) {
      state.devices.set(p.deviceKey, { ...p });
    } else if (p.lvl === 1 && p.pass === 0) {
      const cur = state.devices.get(p.deviceKey);
      if (cur && cur.lvl === 1 && cur.pass === 2800) {
        cur.pass = 0;
        redisCommand(['HSET', HASH_DEVICES, p.deviceKey, JSON.stringify(cur)]).catch(() => {});
      }
    }
  }
}

async function loadStateFromCloud(force = false) {
  const now = Date.now();
  if (state.loaded && !force && now - state.lastCloudPullAt < 2500) {
    return;
  }
  state.lastCloudPullAt = now;

  if (!state.loaded) {
    try {
      if (fs.existsSync(TMP_DB_PATH)) {
        const parsed = JSON.parse(fs.readFileSync(TMP_DB_PATH, 'utf8'));
        if (parsed.devices) Object.entries(parsed.devices).forEach(([k, v]) => state.devices.set(k, v));
        if (parsed.accounts) Object.entries(parsed.accounts).forEach(([k, v]) => state.accounts.set(k, v));
        if (parsed.downloads) Object.entries(parsed.downloads).forEach(([k, v]) => state.downloads.set(k, v));
        if (parsed.analytics) Object.entries(parsed.analytics).forEach(([k, v]) => state.analytics.set(k, Number(v) || 0));
        if (Array.isArray(parsed.deleted)) parsed.deleted.forEach((k) => state.deleted.add(k));
        if (Array.isArray(parsed.crashes)) state.crashes = parsed.crashes.slice(0, 50);
      }
    } catch (e) {}
  }

  const creds = getRedisCreds();
  if (creds) {
    try {
      const results = await redisPipeline([
        ['HGETALL', HASH_DEVICES],
        ['HGETALL', HASH_ACCOUNTS],
        ['HGETALL', HASH_DOWNLOADS],
        ['HGETALL', HASH_ANALYTICS],
        ['HKEYS', HASH_DELETED],
        ['LRANGE', LIST_CRASHES, 0, 49]
      ]);
      if (results) {
        const [devRes, accRes, dlRes, anaRes, delRes, crashRes] = results;
        state.devices.clear();
        state.accounts.clear();
        state.downloads.clear();
        state.analytics.clear();
        state.deleted.clear();

        if (Array.isArray(delRes)) delRes.forEach((k) => state.deleted.add(String(k)));
        parseHashResultToMap(devRes, state.devices, false);
        parseHashResultToMap(accRes, state.accounts, false);
        parseHashResultToMap(dlRes, state.downloads, false);
        parseHashResultToMap(anaRes, state.analytics, true);
        if (Array.isArray(crashRes)) {
          state.crashes = crashRes.map((s) => {
            try { return typeof s === 'string' ? JSON.parse(s) : s; } catch (e) { return null; }
          }).filter(Boolean);
        }

        // One-time migration from legacy single-JSON v2 key if v4 devices hash is empty
        if (state.devices.size === 0) {
          const legacyRaw = await redisCommand(['GET', LEGACY_KV_DB_KEY]);
          if (legacyRaw) {
            try {
              const legacy = JSON.parse(legacyRaw);
              if (legacy && legacy.devices) {
                for (const [k, v] of Object.entries(legacy.devices)) {
                  if (!OBSOLETE_KEYS.has(k) && !state.deleted.has(k) && !FAKE_NAMES.has(v?.name)) {
                    state.devices.set(k, v);
                    await redisCommand(['HSET', HASH_DEVICES, k, JSON.stringify(v)]);
                  }
                }
              }
            } catch (e) {}
          }
        }
      }
    } catch (e) {}
  }

  ensurePermanentVerifiedPlayers();
  state.loaded = true;
}

async function saveDeviceRecord(deviceKey, rec) {
  state.devices.set(deviceKey, rec);
  saveLocalTmpSnapshot();
  await redisCommand(['HSET', HASH_DEVICES, deviceKey, JSON.stringify(rec)]);
}

async function saveAccountRecord(username, rec) {
  state.accounts.set(username, rec);
  saveLocalTmpSnapshot();
  await redisCommand(['HSET', HASH_ACCOUNTS, username, JSON.stringify(rec)]);
}

async function saveDownloadRecord(dlKey, rec) {
  state.downloads.set(dlKey, rec);
  saveLocalTmpSnapshot();
  await redisCommand(['HSET', HASH_DOWNLOADS, dlKey, JSON.stringify(rec)]);
}

async function incrementAnalytic(metric, inc = 1) {
  const safeMetric = sanitizeUsername(metric) || 'event';
  state.analytics.set(safeMetric, (state.analytics.get(safeMetric) || 0) + inc);
  saveLocalTmpSnapshot();
  await redisCommand(['HINCRBY', HASH_ANALYTICS, safeMetric, inc]);
}

async function pushCrashReport(report) {
  state.crashes.unshift(report);
  if (state.crashes.length > 50) state.crashes.length = 50;
  saveLocalTmpSnapshot();
  await redisPipeline([
    ['LPUSH', LIST_CRASHES, JSON.stringify(report)],
    ['LTRIM', LIST_CRASHES, 0, 49]
  ]);
}

async function checkRateLimit(ip) {
  const key = `bfp:rl:${ip}`;
  const creds = getRedisCreds();
  if (creds) {
    try {
      const res = await redisPipeline([
        ['INCR', key],
        ['EXPIRE', key, 60]
      ]);
      if (res && Number(res[0]) > 45) return false;
      return true;
    } catch (e) {}
  }
  const now = Date.now();
  const bucket = state.rateLimits.get(ip) || { count: 0, resetAt: now + 60000 };
  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + 60000;
  }
  bucket.count++;
  state.rateLimits.set(ip, bucket);
  return bucket.count <= 45;
}

function buildPublicLeaderboard(myDeviceKey = '', myUsername = '') {
  const combined = new Map();

  for (const [uname, acc] of state.accounts.entries()) {
    if (!acc || state.deleted.has(`acc:${uname}`) || FAKE_NAMES.has(acc.displayName)) continue;
    combined.set(`acc__${uname}`, {
      deviceKey: `acc__${uname}`,
      name: acc.displayName || uname,
      username: uname,
      hasAccount: true,
      avatarId: acc.avatarId || 'aviator_girl',
      lvl: acc.lvl || 1,
      pass: Math.max(0, Number(acc.pass) || 0),
      linkedDeviceKey: acc.lastDeviceKey || ''
    });
  }

  for (const [dKey, dev] of state.devices.entries()) {
    if (!dev || OBSOLETE_KEYS.has(dKey) || state.deleted.has(dKey) || FAKE_NAMES.has(dev.name)) continue;
    if (dev.accountUsername && combined.has(`acc__${dev.accountUsername}`)) {
      const entry = combined.get(`acc__${dev.accountUsername}`);
      entry.lvl = Math.max(entry.lvl, dev.lvl || 1);
      entry.pass = Math.max(entry.pass, Number(dev.pass) || 0);
      continue;
    }
    // Skip only headless Play Protect install scanners (320x480 without name/auth); include ALL real installed/downloaded users (even Lv.1!)
    if (isPlaceholderName(dev.name) && !dev.authCompleted && dev.screenSig === '320x480') {
      continue;
    }
    const dispName = isPlaceholderName(dev.name)
      ? `Guest_${String(dKey).slice(-4).toUpperCase()}`
      : dev.name;

    combined.set(dKey, {
      deviceKey: dKey,
      name: dispName,
      username: '',
      hasAccount: false,
      avatarId: dev.avatarId || 'aviator_girl',
      lvl: dev.lvl || 1,
      pass: Math.max(0, Number(dev.pass) || 0)
    });
  }

  // Also include tracked portal APK/EXE downloaders even before their first level sync (shown cleanly at Lv.1)
  for (const [dlKey, dl] of state.downloads.entries()) {
    if (!dl || OBSOLETE_KEYS.has(dlKey) || state.deleted.has(dlKey) || combined.has(dlKey)) continue;
    combined.set(dlKey, {
      deviceKey: dlKey,
      name: `Player_${String(dlKey).slice(-4).toUpperCase()}`,
      username: '',
      hasAccount: false,
      avatarId: 'aviator_girl',
      lvl: 1,
      pass: 0
    });
  }

  const all = Array.from(combined.values());
  all.sort((a, b) => {
    const lvDiff = (b.lvl || 1) - (a.lvl || 1);
    if (lvDiff !== 0) return lvDiff;
    return (b.pass || 0) - (a.pass || 0);
  });

  return all.slice(0, 300).map((d) => ({
    deviceKey: d.deviceKey,
    name: d.name,
    username: d.username || '',
    hasAccount: !!d.hasAccount,
    avatarId: d.avatarId || 'aviator_girl',
    lvl: d.lvl || 1,
    pass: Math.max(0, Number(d.pass) || 0),
    isMyDevice:
      (myUsername && d.username === myUsername) ||
      (myDeviceKey && (d.deviceKey === myDeviceKey || d.linkedDeviceKey === myDeviceKey))
  }));
}

function authorizeAdmin(req) {
  const configured = process.env.ADMIN_SECRET || '';
  if (!configured) return { ok: false, reason: 'ADMIN_SECRET not configured' };
  const hdrSecret = req.headers['x-admin-secret'] || '';
  const authHdr = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  const qrySecret = (req.query && req.query.key) || '';
  const candidate = hdrSecret || authHdr || qrySecret;
  if (!safeEqual(candidate, configured)) {
    return { ok: false, reason: 'Invalid or missing admin key' };
  }
  return { ok: true };
}

function clampSyncedProgress(incomingLvl, incomingCoins, existingLvl, existingCoins) {
  const lvlCap = Math.min(5000, Math.max(1, Number(incomingLvl) || 1));
  const coinsCap = Math.max(0, Math.min(5000000, Number(incomingCoins) || 0));
  if (!existingLvl) {
    return {
      lvl: Math.min(lvlCap, 50), // brand new unknown device cannot start at lvl 5000 via raw POST
      coins: Math.min(coinsCap, 60000),
      flaggedCheat: lvlCap > 50 || coinsCap > 60000
    };
  }
  const safeLvl = Math.min(lvlCap, Math.max(existingLvl, existingLvl + 10));
  const maxAllowedCoins = Math.max(existingCoins + 65000, existingCoins);
  const safeCoins = Math.min(coinsCap, maxAllowedCoins);
  return {
    lvl: safeLvl,
    coins: safeCoins,
    flaggedCheat: lvlCap > existingLvl + 10 || coinsCap > maxAllowedCoins
  };
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Secret, X-Auth-Token');
  res.setHeader('Accept-CH', 'Sec-CH-UA-Model, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') return res.status(200).end();

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  const ua = req.headers['user-agent'] || '';
  const ip = getClientIp(req);
  const chModel = req.headers['sec-ch-ua-model'] || '';
  const chPlatVer = req.headers['sec-ch-ua-platform-version'] || '';
  const osFamily = detectOsFamily(ua);
  const isAndroid = osFamily === 'Android' || body.platform === 'android' || body.isAndroidApp === true;
  const deviceModel = extractDeviceModel(ua, body.deviceModel, chModel, chPlatVer);
  const screenSig = body && body.screenSig ? String(body.screenSig).replace(/[^0-9x]/g, '').slice(0, 16) : '';
  const primaryKey = getPrimaryDeviceKey(req, body);

  if (req.method === 'POST') {
    const allowed = await checkRateLimit(ip);
    if (!allowed) {
      return res.status(429).json({ ok: false, error: 'Too many requests. Please slow down.' });
    }
  }

  const action = body.action || '';
  const forceCloud = req.method === 'GET' || !!body.forceLeaderboardRefresh ||
    ['register_account', 'login_account', 'change_password', 'reset_password_pin', 'delete_account', 'apk_download'].includes(action);
  await loadStateFromCloud(forceCloud);

  // 1. LOCKED ADMIN STATS & ANALYTICS DASHBOARD (?stats=1 or ?devices=1)
  if (req.query && (req.query.stats === '1' || req.query.devices === '1')) {
    const adminCheck = authorizeAdmin(req);
    const acceptHdr = String(req.headers['accept'] || '');
    if (!adminCheck.ok) {
      if (req.query.format !== 'json' && acceptHdr.includes('text/html')) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.status(403).send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Teals Admin — Locked</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif}.box{background:#1e293b;border:2px solid #ef4444;border-radius:18px;padding:24px;max-width:360px;width:90%;text-align:center}input{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1.5px solid #38bdf8;background:#0f172a;color:#fff;margin:12px 0;font-weight:700}button{width:100%;padding:10px;border-radius:10px;border:0;background:#3b82f6;color:#fff;font-weight:800;cursor:pointer}</style></head><body><div class="box"><h2>🔒 Admin Dashboard Locked</h2><p style="font-size:13px;color:#94a3b8;">Enter ADMIN_SECRET key to view Teals / Bus Rush Party stats.</p><form method="GET"><input type="hidden" name="stats" value="1"/><input type="password" name="key" placeholder="Admin Secret Key..." required/><button type="submit">Unlock Dashboard</button></form></div></body></html>`);
      }
      return res.status(403).json({ ok: false, error: adminCheck.reason });
    }

    const androidPlayers = Array.from(state.devices.values())
      .filter((d) => d && !OBSOLETE_KEYS.has(d.deviceKey) && !state.deleted.has(d.deviceKey))
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const registeredAccounts = Array.from(state.accounts.values()).map(stripSensitiveAccount)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const downloadEntries = Array.from(state.downloads.values())
      .sort((a, b) => (b.downloadedAt || 0) - (a.downloadedAt || 0));
    const analyticsObj = Object.fromEntries(state.analytics);

    if (req.query.format !== 'json' && acceptHdr.includes('text/html')) {
      const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const fmtTime = (ms) => {
        if (!ms) return '-';
        try { return new Date(ms).toLocaleString('en-PK', { timeZone: 'Asia/Karachi', hour12: true }); }
        catch (e) { return new Date(ms).toISOString(); }
      };
      const devRows = androidPlayers.map((p, i) => `<tr><td>${i + 1}</td><td><strong>${esc(p.name)}</strong></td><td>${esc(p.accountUsername ? '@' + p.accountUsername : 'Guest')}</td><td>${esc(p.deviceModel || p.platform)}</td><td>Lv.${Number(p.lvl) || 1}</td><td>${esc(fmtTime(p.updatedAt))}</td></tr>`).join('') || '<tr><td colspan="6">No devices</td></tr>';
      const anaRows = Object.entries(analyticsObj).map(([k, v]) => `<tr><td>${esc(k)}</td><td><strong>${v}</strong></td></tr>`).join('') || '<tr><td colspan="2">No telemetry yet</td></tr>';
      const crashRows = state.crashes.map((c) => `<tr><td>${esc(fmtTime(c.ts))}</td><td>${esc(c.msg)}</td><td>${esc(c.ua)}</td></tr>`).join('') || '<tr><td colspan="3">Zero crashes recorded</td></tr>';

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>Bus Rush Party — Teals Admin Dashboard</title><style>body{margin:0;padding:20px;background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif}.wrap{max-width:1020px;margin:0 auto}h1{color:#fde047;margin:0 0 6px}h2{color:#93c5fd;margin:20px 0 8px;font-size:16px}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0}.card{background:#1e293b;border:1.5px solid #38bdf8;border-radius:14px;padding:12px}.num{font-size:24px;font-weight:900;color:#4ade80}.tbl{overflow:auto;background:#1e293b;border-radius:12px;border:1px solid #334155}table{width:100%;border-collapse:collapse;font-size:13px}th,td{padding:8px 11px;border-bottom:1px solid #334155;text-align:left;white-space:nowrap}th{background:#0b1220;color:#93c5fd}</style></head><body><div class="wrap"><h1>🚌 Bus Rush Party (Teals) — Admin Stats</h1><div class="cards"><div class="card"><div class="num">${androidPlayers.length}</div><div>Active Devices</div></div><div class="card"><div class="num">${registeredAccounts.length}</div><div>Username Accounts</div></div><div class="card"><div class="num">${downloadEntries.length}</div><div>App Downloads</div></div><div class="card"><div class="num">${state.crashes.length}</div><div>Recent Crashes</div></div></div><h2>📱 Active Devices</h2><div class="tbl"><table><thead><tr><th>#</th><th>Player</th><th>Auth</th><th>Device</th><th>Level</th><th>Updated (PKT)</th></tr></thead><tbody>${devRows}</tbody></table></div><h2>📊 Gameplay Analytics</h2><div class="tbl"><table><thead><tr><th>Event</th><th>Count</th></tr></thead><tbody>${anaRows}</tbody></table></div><h2>⚠️ Client / WebGL Errors</h2><div class="tbl"><table><thead><tr><th>Time</th><th>Error</th><th>Agent</th></tr></thead><tbody>${crashRows}</tbody></table></div></div></body></html>`);
    }

    return res.status(200).json({
      ok: true,
      devicesCount: androidPlayers.length,
      accountsCount: registeredAccounts.length,
      downloadsCount: downloadEntries.length,
      analytics: analyticsObj,
      crashes: state.crashes,
      accounts: registeredAccounts,
      downloads: downloadEntries,
      androidDevices: androidPlayers
    });
  }

  // 2. TELEMETRY & CRASH LOGGING (Free First-Party Analytics)
  if (req.method === 'POST' && action === 'telemetry') {
    const evt = sanitizeUsername(body.event || 'ping');
    if (evt) await incrementAnalytic(evt, 1);
    if (body.level) await incrementAnalytic(`lvl_${Math.max(1, Math.min(5000, Number(body.level) || 1))}_${evt}`, 1);
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'POST' && action === 'crash_report') {
    const msg = sanitizeText(body.message || 'Unknown error', 220);
    await incrementAnalytic('crash_total', 1);
    await pushCrashReport({
      ts: Date.now(),
      msg,
      lvl: Number(body.lvl) || 1,
      ua: sanitizeText(ua, 110),
      deviceKey: primaryKey
    });
    return res.status(200).json({ ok: true });
  }

  // 3. APK / EXE DOWNLOAD TRACKER
  if (req.method === 'POST' && action === 'apk_download') {
    const prevDl = state.downloads.get(primaryKey) || null;
    await saveDownloadRecord(primaryKey, {
      deviceKey: primaryKey,
      deviceModel,
      osFamily,
      fileType: sanitizeText(body.fileType || (isAndroid ? 'apk' : 'exe'), 12),
      screenSig,
      firstDownloadedAt: prevDl?.firstDownloadedAt || Date.now(),
      downloadedAt: Date.now(),
      downloadCount: (Number(prevDl?.downloadCount) || 0) + 1
    });
    await incrementAnalytic('portal_download', 1);
    return res.status(200).json({ ok: true, trackedDownload: true });
  }

  // 4. REGISTER / LOCK ACCOUNT WITH USERNAME + PASSWORD (+ OPTIONAL RECOVERY PIN)
  if (req.method === 'POST' && action === 'register_account') {
    const username = sanitizeUsername(body.username);
    const password = String(body.password || '');
    const pin = String(body.recoveryPin || '').replace(/\D/g, '').slice(0, 6);
    const displayName = sanitizeText(body.displayName || body.name || username, 16) || username;

    if (username.length < 3) {
      return res.status(400).json({ ok: false, error: 'Username must be at least 3 characters (letters/numbers/_).' });
    }
    if (password.length < 4) {
      return res.status(400).json({ ok: false, error: 'Password must be at least 4 characters.' });
    }
    if (pin && pin.length < 4) {
      return res.status(400).json({ ok: false, error: 'Recovery PIN must be 4 to 6 digits (or leave empty).' });
    }

    const existingAcc = state.accounts.get(username);
    if (existingAcc && !state.deleted.has(`acc:${username}`)) {
      return res.status(409).json({ ok: false, error: 'Username already taken! Sign In with your password or choose another.' });
    }

    state.deleted.delete(`acc:${username}`);
    state.deleted.delete(primaryKey);
    await redisCommand(['HDEL', HASH_DELETED, `acc:${username}`]);

    const existingDev = state.devices.get(primaryKey) || null;
    const clamped = clampSyncedProgress(
      Math.max(Number(body.lvl) || 1, existingDev?.lvl || 1),
      Math.max(Number(body.coins) || 500, existingDev?.coins || 500),
      existingDev?.lvl || 0,
      existingDev?.coins || 0
    );

    const token = generateAuthToken();
    const nowTs = Date.now();
    const accRec = {
      username,
      displayName,
      passwordHash: hashSecret(password),
      pinHash: pin ? hashSecret(pin) : '',
      authTokenHash: sha256Hex(token),
      avatarId: sanitizeText(body.avatarId || existingDev?.avatarId || 'aviator_girl', 32),
      lvl: clamped.lvl,
      pass: Math.max(0, Number(body.pass) || existingDev?.pass || 0),
      coins: clamped.coins,
      boosters: maxBoosters(body.boosters, existingDev?.boosters),
      claimedRanks: { bronze: true, ...(existingDev?.claimedRanks || {}), ...(body.claimedRanks || {}) },
      claimedMilestones: { ...(existingDev?.claimedMilestones || {}), ...(body.claimedMilestones || {}) },
      lastDeviceKey: primaryKey,
      createdAt: nowTs,
      updatedAt: nowTs
    };
    await saveAccountRecord(username, accRec);

    const devRec = {
      ...(existingDev || {}),
      deviceKey: primaryKey,
      name: displayName,
      nameUpdatedAt: nowTs,
      authProvider: 'account',
      accountUsername: username,
      authCompleted: true,
      platform: isAndroid ? 'Android' : osFamily,
      deviceModel,
      screenSig,
      isAndroidApp: isAndroid || !!existingDev?.isAndroidApp,
      avatarId: accRec.avatarId,
      lvl: accRec.lvl,
      pass: accRec.pass,
      coins: accRec.coins,
      boosters: accRec.boosters,
      claimedRanks: accRec.claimedRanks,
      claimedMilestones: accRec.claimedMilestones,
      firstSeenAt: existingDev?.firstSeenAt || nowTs,
      updatedAt: nowTs
    };
    await saveDeviceRecord(primaryKey, devRec);
    await incrementAnalytic('account_register', 1);

    return res.status(200).json({
      ok: true,
      authToken: token,
      account: stripSensitiveAccount(accRec),
      name: displayName,
      myDevice: { ...devRec, username, hasAccount: true, hasPin: !!pin },
      devices: buildPublicLeaderboard(primaryKey, username)
    });
  }

  // 5. SIGN IN WITH USERNAME & PASSWORD (Strict Verification)
  if (req.method === 'POST' && action === 'login_account') {
    const username = sanitizeUsername(body.username);
    const password = String(body.password || '');
    const acc = state.accounts.get(username);
    if (!acc || state.deleted.has(`acc:${username}`) || !verifySecret(password, acc.passwordHash)) {
      return res.status(401).json({ ok: false, error: 'Invalid username or password!' });
    }

    const token = generateAuthToken();
    acc.authTokenHash = sha256Hex(token);
    acc.lastDeviceKey = primaryKey;
    acc.updatedAt = Date.now();
    await saveAccountRecord(username, acc);

    const existingDev = state.devices.get(primaryKey) || {};
    const devRec = {
      ...existingDev,
      deviceKey: primaryKey,
      name: acc.displayName || username,
      nameUpdatedAt: acc.updatedAt,
      authProvider: 'account',
      accountUsername: username,
      authCompleted: true,
      platform: isAndroid ? 'Android' : osFamily,
      deviceModel,
      screenSig,
      isAndroidApp: isAndroid || !!existingDev.isAndroidApp,
      avatarId: acc.avatarId || 'aviator_girl',
      lvl: acc.lvl || 1,
      pass: Math.max(0, Number(acc.pass) || 0),
      coins: typeof acc.coins === 'number' ? acc.coins : 500,
      boosters: normalizeBoosters(acc.boosters),
      claimedRanks: acc.claimedRanks || { bronze: true },
      claimedMilestones: acc.claimedMilestones || {},
      firstSeenAt: existingDev.firstSeenAt || acc.createdAt || acc.updatedAt,
      updatedAt: acc.updatedAt
    };
    await saveDeviceRecord(primaryKey, devRec);
    await incrementAnalytic('account_login', 1);

    return res.status(200).json({
      ok: true,
      restoredFromCloud: true,
      authToken: token,
      account: stripSensitiveAccount(acc),
      name: devRec.name,
      myDevice: { ...devRec, username, hasAccount: true, hasPin: !!acc.pinHash },
      devices: buildPublicLeaderboard(primaryKey, username)
    });
  }

  // 6. CHANGE PASSWORD OR USERNAME DISPLAY (Authenticated Only)
  if (req.method === 'POST' && action === 'change_password') {
    const username = sanitizeUsername(body.username);
    const acc = state.accounts.get(username);
    const hdrToken = req.headers['x-auth-token'] || body.authToken || '';
    const tokenOk = !!(acc && hdrToken && safeEqual(sha256Hex(hdrToken), acc.authTokenHash));
    const curPwOk = !!(acc && body.currentPassword && verifySecret(String(body.currentPassword), acc.passwordHash));

    if (!acc || state.deleted.has(`acc:${username}`) || (!tokenOk && !curPwOk)) {
      return res.status(401).json({ ok: false, error: 'Authentication failed. Check current password.' });
    }

    const newPassword = String(body.newPassword || '');
    if (newPassword && newPassword.length < 4) {
      return res.status(400).json({ ok: false, error: 'New password must be at least 4 characters.' });
    }
    const newPin = String(body.recoveryPin || '').replace(/\D/g, '').slice(0, 6);
    if (newPin && newPin.length < 4) {
      return res.status(400).json({ ok: false, error: 'Recovery PIN must be 4 to 6 digits.' });
    }

    if (newPassword) acc.passwordHash = hashSecret(newPassword);
    if (newPin) acc.pinHash = hashSecret(newPin);
    if (body.displayName) acc.displayName = sanitizeText(body.displayName, 16) || acc.displayName;
    const rotatedToken = generateAuthToken();
    acc.authTokenHash = sha256Hex(rotatedToken);
    acc.updatedAt = Date.now();
    await saveAccountRecord(username, acc);

    return res.status(200).json({
      ok: true,
      authToken: rotatedToken,
      account: stripSensitiveAccount(acc)
    });
  }

  // 7. FORGOT PASSWORD RESET VIA RECOVERY PIN ONLY
  if (req.method === 'POST' && action === 'reset_password_pin') {
    const username = sanitizeUsername(body.username);
    const pin = String(body.recoveryPin || '').replace(/\D/g, '');
    const newPassword = String(body.newPassword || '');
    const acc = state.accounts.get(username);

    if (!acc || state.deleted.has(`acc:${username}`) || !acc.pinHash || !verifySecret(pin, acc.pinHash)) {
      return res.status(401).json({ ok: false, error: 'Invalid username or Recovery PIN!' });
    }
    if (newPassword.length < 4) {
      return res.status(400).json({ ok: false, error: 'New password must be at least 4 characters.' });
    }

    acc.passwordHash = hashSecret(newPassword);
    const token = generateAuthToken();
    acc.authTokenHash = sha256Hex(token);
    acc.updatedAt = Date.now();
    await saveAccountRecord(username, acc);

    return res.status(200).json({
      ok: true,
      authToken: token,
      account: stripSensitiveAccount(acc),
      myDevice: { ...acc, deviceKey: primaryKey, name: acc.displayName, username, hasAccount: true }
    });
  }

  // 8. DELETE ACCOUNT & USER DATA (Google Play Mandatory Requirement)
  if (req.method === 'POST' && action === 'delete_account') {
    const username = sanitizeUsername(body.username);
    const password = String(body.password || '');
    const hdrToken = req.headers['x-auth-token'] || body.authToken || '';

    if (username) {
      const acc = state.accounts.get(username);
      const tokenOk = !!(acc && hdrToken && safeEqual(sha256Hex(hdrToken), acc.authTokenHash));
      const pwOk = !!(acc && password && verifySecret(password, acc.passwordHash));
      if (!acc || (!tokenOk && !pwOk)) {
        return res.status(401).json({ ok: false, error: 'Invalid username or password for account deletion.' });
      }
      state.accounts.delete(username);
      state.deleted.add(`acc:${username}`);
      await redisPipeline([
        ['HDEL', HASH_ACCOUNTS, username],
        ['HSET', HASH_DELETED, `acc:${username}`, String(Date.now())]
      ]);
      if (acc.lastDeviceKey) {
        state.devices.delete(acc.lastDeviceKey);
        state.deleted.add(acc.lastDeviceKey);
        await redisPipeline([
          ['HDEL', HASH_DEVICES, acc.lastDeviceKey],
          ['HSET', HASH_DELETED, acc.lastDeviceKey, String(Date.now())]
        ]);
      }
    }

    if (primaryKey && !primaryKey.startsWith('fp__')) {
      state.devices.delete(primaryKey);
      state.deleted.add(primaryKey);
      await redisPipeline([
        ['HDEL', HASH_DEVICES, primaryKey],
        ['HSET', HASH_DELETED, primaryKey, String(Date.now())]
      ]);
    }
    saveLocalTmpSnapshot();
    await incrementAnalytic('account_deleted', 1);
    return res.status(200).json({ ok: true, deleted: true });
  }

  // 9. STANDARD GUEST / AUTHENTICATED PROGRESS SYNC (POST)
  let existingDev = state.devices.get(primaryKey) || null;
  if (req.method === 'POST') {
    if (state.deleted.has(primaryKey)) {
      state.deleted.delete(primaryKey);
      await redisCommand(['HDEL', HASH_DELETED, primaryKey]);
    }

    const rawName = sanitizeText(body.name, 16);
    const isPlaceholder = isPlaceholderName(rawName);
    const incomingTs = Number(body.nameUpdatedAt) || Date.now();
    const hdrToken = req.headers['x-auth-token'] || body.authToken || '';
    const requestedUname = sanitizeUsername(body.username);
    const isLogoutToGuest = body.isGuestSwitch === true;

    let linkedAcc = null;
    if (!isLogoutToGuest && requestedUname && state.accounts.has(requestedUname) && !state.deleted.has(`acc:${requestedUname}`)) {
      const candidateAcc = state.accounts.get(requestedUname);
      if (!hdrToken || !safeEqual(sha256Hex(hdrToken), candidateAcc.authTokenHash)) {
        return res.status(401).json({ ok: false, error: 'Session expired. Please sign in with your password again.' });
      }
      linkedAcc = candidateAcc;
    }

    const baseLvl = Math.max(existingDev?.lvl || 0, linkedAcc?.lvl || 0);
    const baseCoins = Math.max(existingDev?.coins || 0, linkedAcc?.coins || 0);
    const checked = clampSyncedProgress(body.lvl, body.coins, baseLvl, baseCoins);
    if (checked.flaggedCheat) await incrementAnalytic('anticheat_clamped', 1);

    const nowTs = Date.now();
    let resolvedName = rawName;
    if (isPlaceholder) {
      resolvedName = (linkedAcc && linkedAcc.displayName) || (existingDev && !isPlaceholderName(existingDev.name) ? existingDev.name : 'player_60913');
    }

    const mergedLvl = Math.max(checked.lvl, linkedAcc ? linkedAcc.lvl : 1);
    const mergedPass = Math.max(0, Number(body.pass) || 0, linkedAcc ? (Number(linkedAcc.pass) || 0) : 0);
    const mergedCoins = Math.max(checked.coins, (linkedAcc && mergedLvl === linkedAcc.lvl && (linkedAcc.lvl || 1) > (Number(body.lvl) || 1)) ? linkedAcc.coins : 0);
    const mergedBoosters = normalizeBoosters(body.boosters, linkedAcc?.boosters || existingDev?.boosters);
    const mergedRanks = { bronze: true, ...(existingDev?.claimedRanks || {}), ...(linkedAcc?.claimedRanks || {}), ...(body.claimedRanks || {}) };
    const mergedMilestones = { ...(existingDev?.claimedMilestones || {}), ...(linkedAcc?.claimedMilestones || {}), ...(body.claimedMilestones || {}) };

    const devRec = {
      ...(existingDev || {}),
      deviceKey: primaryKey,
      name: resolvedName,
      nameUpdatedAt: isPlaceholder ? (existingDev?.nameUpdatedAt || 0) : nowTs,
      authProvider: linkedAcc ? 'account' : 'guest',
      accountUsername: linkedAcc ? linkedAcc.username : '',
      authCompleted: !!body.authCompleted || !isPlaceholder || !!linkedAcc,
      platform: isAndroid ? 'Android' : osFamily,
      deviceModel: deviceModel || existingDev?.deviceModel || '',
      screenSig: screenSig || existingDev?.screenSig || '',
      isAndroidApp: isAndroid || !!existingDev?.isAndroidApp,
      avatarId: sanitizeText(body.avatarId || linkedAcc?.avatarId || existingDev?.avatarId || 'aviator_girl', 32),
      lvl: mergedLvl,
      pass: mergedPass,
      coins: mergedCoins,
      boosters: mergedBoosters,
      claimedRanks: mergedRanks,
      claimedMilestones: mergedMilestones,
      firstSeenAt: existingDev?.firstSeenAt || nowTs,
      updatedAt: nowTs
    };
    await saveDeviceRecord(primaryKey, devRec);

    if (linkedAcc) {
      linkedAcc.displayName = !isPlaceholderName(resolvedName) ? resolvedName : linkedAcc.displayName;
      linkedAcc.avatarId = devRec.avatarId;
      linkedAcc.lvl = mergedLvl;
      linkedAcc.pass = mergedPass;
      linkedAcc.coins = mergedCoins;
      linkedAcc.boosters = mergedBoosters;
      linkedAcc.claimedRanks = mergedRanks;
      linkedAcc.claimedMilestones = mergedMilestones;
      linkedAcc.lastDeviceKey = primaryKey;
      linkedAcc.updatedAt = nowTs;
      await saveAccountRecord(linkedAcc.username, linkedAcc);
    }

    return res.status(200).json({
      ok: true,
      restoredFromCloud: !!(linkedAcc && mergedLvl > (Number(body.lvl) || 1)),
      name: devRec.name,
      myDevice: { ...devRec, hasAccount: !!linkedAcc, hasPin: !!(linkedAcc && linkedAcc.pinHash) },
      devices: buildPublicLeaderboard(primaryKey, linkedAcc ? linkedAcc.username : '')
    });
  }

  // 10. PUBLIC GET (Leaderboard & My Device — Zero Sensitive Data Exposed)
  let myRec = existingDev;
  if (existingDev && existingDev.accountUsername && state.accounts.has(existingDev.accountUsername)) {
    const a = state.accounts.get(existingDev.accountUsername);
    myRec = {
      ...existingDev,
      name: a.displayName || existingDev.name,
      username: a.username,
      hasAccount: true,
      hasPin: !!a.pinHash,
      lvl: Math.max(existingDev.lvl || 1, a.lvl || 1),
      pass: Math.max(Number(existingDev.pass) || 0, Number(a.pass) || 0),
      coins: Math.max(existingDev.coins || 0, a.coins || 0),
      boosters: maxBoosters(existingDev.boosters, a.boosters)
    };
  }

  return res.status(200).json({
    ok: true,
    name: myRec ? myRec.name : '',
    myDevice: myRec || null,
    devices: buildPublicLeaderboard(primaryKey, myRec && myRec.username ? myRec.username : '')
  });
};
