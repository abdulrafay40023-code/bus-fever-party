// Permanent Cloud Player, Guest <-> Gmail Two-Way Sync, APK Download Tracker & Global Leaderboard API
// Persists across Vercel serverless cold starts & instances via:
//   1. Vercel Blob (BLOB_READ_WRITE_TOKEN)
//   2. Upstash / Vercel KV REST API (KV_REST_API_URL + KV_REST_API_TOKEN)
//   3. Local container /tmp/bfp_cloud_registry_v2.json + in-memory cache

const fs = require('fs');
const path = require('path');

let vercelBlobSdk = null;
try {
  vercelBlobSdk = require('@vercel/blob');
} catch (e) {
  vercelBlobSdk = null;
}

const TMP_DB_PATH = path.join(process.env.TMPDIR || process.env.TEMP || '/tmp', 'bfp_cloud_registry_v2.json');
const BLOB_DB_PATHNAME = 'bfp_leaderboard_accounts_v2.json';
const KV_DB_KEY = 'bfp:leaderboard:accounts:v2';

const state = global._bfpCloudRegistryStateV3 || (global._bfpCloudRegistryStateV3 = {
  devices: new Map(),
  gmails: new Map(),
  downloads: new Map(),
  loaded: false,
  lastCloudPullAt: 0,
  lastBlobUrl: ''
});

const FAKE_NAMES = new Set(['Ayesha K.', 'Hamza_Pro', 'ZainRacer', 'Sara_Bus', 'Bilal_99', 'MinaPlays']);
const OBSOLETE_KEYS = new Set(['legacy_android__rafay', 'dev__udev_web_healthcheck01']);

function sanitizeText(raw, maxLen = 16) {
  if (!raw) return '';
  return String(raw)
    .replace(/[<>"'`\\]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isPlaceholderName(name) {
  const n = String(name || '').trim();
  return !n || n === 'player_60913' || n === 'Player';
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
      let mod = m[2]
        .replace(/Build\/.*$/i, '')
        .replace(/;\s*wv$/i, '')
        .replace(/^[a-z]{2}-[a-z]{2};\s*/i, '')
        .trim();
      if (mod && mod !== 'K' && mod.length >= 2) {
        return `${formatFriendlyAndroidBrand(mod)} (Android ${ver})`.slice(0, 48);
      }
      return `Android ${ver} Phone`;
    }
    return 'Android Phone';
  }
  if (/iPhone/i.test(s)) return 'Apple iPhone';
  if (/iPad/i.test(s)) return 'Apple iPad';
  if (/Windows/i.test(s)) return 'Windows PC';
  if (/Macintosh|Mac OS X/i.test(s)) return 'Mac';
  return 'Mobile / Web';
}

function getHardwareFallbackKey(req, body) {
  const forwarded = req.headers['x-forwarded-for'] || '';
  const ip = (typeof forwarded === 'string' ? forwarded.split(',')[0] : '').trim() || req.socket?.remoteAddress || 'local';
  const ua = req.headers['user-agent'] || '';
  const osFamily = detectOsFamily(ua);
  const screenSig = body && body.screenSig ? String(body.screenSig).replace(/[^0-9x]/g, '').slice(0, 16) : '';
  return screenSig ? `${ip}__${osFamily}__${screenSig}` : `${ip}__${osFamily}`;
}

function getPrimaryDeviceKey(req, body) {
  const rawDevId = sanitizeText((body && body.deviceId) || (req.query && req.query.deviceId) || '', 64)
    .replace(/[^a-zA-Z0-9_.-]/g, '');
  if (rawDevId && !/^dev_(android|ios|win|web)_\d+x\d+$/i.test(rawDevId)) {
    return `dev__${rawDevId}`;
  }
  return getHardwareFallbackKey(req, body);
}

function normalizeBoosters(b, fallback) {
  const fb = fallback || { vip: 1, shuffle: 2, magnet: 2 };
  if (!b || typeof b !== 'object') return { ...fb };
  return {
    vip: Math.max(0, Number(b.vip) >= 0 ? Number(b.vip) : (fb.vip || 0)),
    shuffle: Math.max(0, Number(b.shuffle) >= 0 ? Number(b.shuffle) : (fb.shuffle || 0)),
    magnet: Math.max(0, Number(b.magnet) >= 0 ? Number(b.magnet) : (fb.magnet || 0))
  };
}

function maxBoosters(a, b, c) {
  const ba = normalizeBoosters(a, { vip: 0, shuffle: 0, magnet: 0 });
  const bb = normalizeBoosters(b, { vip: 0, shuffle: 0, magnet: 0 });
  const bc = normalizeBoosters(c, { vip: 0, shuffle: 0, magnet: 0 });
  return {
    vip: Math.max(ba.vip, bb.vip, bc.vip),
    shuffle: Math.max(ba.shuffle, bb.shuffle, bc.shuffle),
    magnet: Math.max(ba.magnet, bb.magnet, bc.magnet)
  };
}

function mergeRecordIntoMap(targetMap, key, incomingRec) {
  if (!key || OBSOLETE_KEYS.has(key) || !incomingRec || typeof incomingRec !== 'object') return;
  if (incomingRec.isLegacySeed === true || FAKE_NAMES.has(incomingRec.name)) return;
  const existing = targetMap.get(key);
  if (!existing) {
    targetMap.set(key, { ...incomingRec, deviceKey: key });
    return;
  }
  const incTime = Number(incomingRec.updatedAt) || 0;
  const exTime = Number(existing.updatedAt) || 0;
  const newer = incTime >= exTime ? incomingRec : existing;
  const older = incTime >= exTime ? existing : incomingRec;
  targetMap.set(key, {
    ...older,
    ...newer,
    deviceKey: key,
    deviceModel: (newer.deviceModel && !/Phone$/i.test(newer.deviceModel))
      ? newer.deviceModel
      : (older.deviceModel || newer.deviceModel || ''),
    name: !isPlaceholderName(newer.name) ? newer.name : (!isPlaceholderName(older.name) ? older.name : 'player_60913'),
    nameUpdatedAt: Math.max(Number(existing.nameUpdatedAt) || 0, Number(incomingRec.nameUpdatedAt) || 0),
    lvl: Math.max(1, Number(existing.lvl) || 1, Number(incomingRec.lvl) || 1),
    pass: Math.max(2800, Number(existing.pass) || 2800, Number(incomingRec.pass) || 2800),
    coins: Math.max(0, Number(newer.coins) || 0),
    boosters: normalizeBoosters(newer.boosters, older.boosters),
    claimedRanks: { ...(older.claimedRanks || {}), ...(newer.claimedRanks || {}) },
    claimedMilestones: { ...(older.claimedMilestones || {}), ...(newer.claimedMilestones || {}) },
    firstSeenAt: Math.min(Number(older.firstSeenAt) || incTime || Date.now(), Number(newer.firstSeenAt) || exTime || Date.now()),
    updatedAt: Math.max(exTime, incTime)
  });
}

function purgeObsoleteRecords() {
  for (const k of OBSOLETE_KEYS) {
    state.devices.delete(k);
  }
  for (const [k, v] of state.devices.entries()) {
    if (!v || v.isLegacySeed === true || FAKE_NAMES.has(v.name)) {
      state.devices.delete(k);
    }
  }
}

const PERMANENT_VERIFIED_PLAYERS = [
  {
    deviceKey: 'dev__udev_android_mx28qyrz_jaark6pfpz',
    name: 'Rafay',
    nameUpdatedAt: 1796144544703,
    authProvider: 'guest',
    authEmail: '',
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
    authEmail: '',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Vivo (V2310 (Android 15.0.0))',
    screenSig: '385x860',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 2800,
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
    authEmail: '',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Samsung (SM-S908N (Android 16.0.0))',
    screenSig: '412x883',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 2800,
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
    authEmail: '',
    authCompleted: true,
    platform: 'Android',
    deviceModel: 'Samsung (SM-S908E (Android 12.0.0))',
    screenSig: '384x824',
    isAndroidApp: true,
    avatarId: 'aviator_girl',
    lvl: 1,
    pass: 2800,
    coins: 500,
    boosters: { vip: 1, shuffle: 2, magnet: 2 },
    claimedRanks: { bronze: true },
    claimedMilestones: {},
    firstSeenAt: 1795998018462,
    updatedAt: 1795998790885
  }
];

function ensurePermanentVerifiedPlayers() {
  for (const p of PERMANENT_VERIFIED_PLAYERS) {
    if (!state.devices.has(p.deviceKey)) {
      state.devices.set(p.deviceKey, { ...p });
    }
  }
}

function applySnapshotObject(parsed) {
  if (!parsed || typeof parsed !== 'object') return;
  if (parsed.devices && typeof parsed.devices === 'object') {
    for (const [k, v] of Object.entries(parsed.devices)) {
      mergeRecordIntoMap(state.devices, k, v);
    }
  }
  if (parsed.gmails && typeof parsed.gmails === 'object') {
    for (const [k, v] of Object.entries(parsed.gmails)) {
      mergeRecordIntoMap(state.gmails, k, v);
    }
  }
  if (parsed.downloads && typeof parsed.downloads === 'object') {
    for (const [k, v] of Object.entries(parsed.downloads)) {
      if (!k || !v || typeof v !== 'object') continue;
      const prev = state.downloads.get(k);
      if (!prev || (Number(v.downloadedAt) || 0) >= (Number(prev.downloadedAt) || 0)) {
        state.downloads.set(k, {
          ...prev,
          ...v,
          downloadCount: Math.max(Number(prev?.downloadCount) || 0, Number(v.downloadCount) || 1)
        });
      }
    }
  }
  purgeObsoleteRecords();
}

function serializeState() {
  purgeObsoleteRecords();
  const devicesObj = {};
  for (const [k, v] of state.devices.entries()) {
    devicesObj[k] = v;
  }
  const gmailsObj = {};
  for (const [k, v] of state.gmails.entries()) {
    gmailsObj[k] = v;
  }
  const downloadsObj = {};
  for (const [k, v] of state.downloads.entries()) {
    downloadsObj[k] = v;
  }
  return JSON.stringify({
    version: 3,
    savedAt: Date.now(),
    devices: devicesObj,
    gmails: gmailsObj,
    downloads: downloadsObj
  });
}

async function pullFromCloudStorage(force = false) {
  const now = Date.now();
  if (state.loaded && !force && now - state.lastCloudPullAt < 3000) {
    return;
  }
  state.lastCloudPullAt = now;

  if (!state.loaded) {
    try {
      if (fs.existsSync(TMP_DB_PATH)) {
        const rawTmp = fs.readFileSync(TMP_DB_PATH, 'utf8');
        if (rawTmp) applySnapshotObject(JSON.parse(rawTmp));
      }
    } catch (e) {}
  }

  const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (kvUrl && kvToken && typeof fetch === 'function') {
    try {
      const r = await fetch(`${kvUrl.replace(/\/$/, '')}/get/${encodeURIComponent(KV_DB_KEY)}`, {
        headers: { Authorization: `Bearer ${kvToken}` },
        cache: 'no-store'
      });
      if (r.ok) {
        const j = await r.json();
        if (j && j.result) {
          let parsed = typeof j.result === 'string' ? JSON.parse(j.result) : j.result;
          if (typeof parsed === 'string') parsed = JSON.parse(parsed);
          applySnapshotObject(parsed);
        }
      }
    } catch (e) {}
  }

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (!kvUrl && blobToken && typeof fetch === 'function') {
    try {
      let targetUrl = state.lastBlobUrl;
      if (!targetUrl) {
        if (vercelBlobSdk && typeof vercelBlobSdk.list === 'function') {
          const listed = await vercelBlobSdk.list({ prefix: BLOB_DB_PATHNAME, limit: 1, token: blobToken });
          if (listed && Array.isArray(listed.blobs) && listed.blobs[0]) {
            targetUrl = listed.blobs[0].url;
          }
        }
        if (!targetUrl) {
          const m = blobToken.match(/^vercel_blob_rw_([a-zA-Z0-9]+)_/);
          if (m && m[1]) {
            targetUrl = `https://${m[1].toLowerCase()}.public.blob.vercel-storage.com/${BLOB_DB_PATHNAME}`;
          }
        }
      }
      if (targetUrl) {
        state.lastBlobUrl = targetUrl;
        const sep = targetUrl.includes('?') ? '&' : '?';
        const r = await fetch(`${targetUrl}${sep}_t=${now}`, {
          headers: { 'Cache-Control': 'no-cache, no-store' },
          cache: 'no-store'
        });
        if (r.ok) {
          const parsed = await r.json();
          const hadLegacyInBlob = !!(parsed && parsed.devices && (parsed.devices.legacy_android__rafay || parsed.devices.dev__udev_web_healthcheck01));
          applySnapshotObject(parsed);
          if (hadLegacyInBlob) {
            await persistToCloudStorage();
          }
        }
      }
    } catch (e) {}
  }

  purgeObsoleteRecords();
  ensurePermanentVerifiedPlayers();
  state.loaded = true;
}

async function persistToCloudStorage() {
  ensurePermanentVerifiedPlayers();
  const jsonPayload = serializeState();

  try {
    fs.writeFileSync(TMP_DB_PATH, jsonPayload, 'utf8');
  } catch (e) {}

  const kvUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const kvToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (kvUrl && kvToken && typeof fetch === 'function') {
    try {
      await fetch(kvUrl.replace(/\/$/, ''), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${kvToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(['SET', KV_DB_KEY, jsonPayload])
      });
    } catch (e) {}
  }

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (!kvUrl && blobToken) {
    try {
      if (vercelBlobSdk && typeof vercelBlobSdk.put === 'function') {
        const res = await vercelBlobSdk.put(BLOB_DB_PATHNAME, jsonPayload, {
          access: 'public',
          addRandomSuffix: false,
          allowOverwrite: true,
          cacheControlMaxAge: 0,
          contentType: 'application/json',
          token: blobToken
        });
        if (res && res.url) state.lastBlobUrl = res.url;
      } else if (typeof fetch === 'function') {
        const r = await fetch(`https://blob.vercel-storage.com/?pathname=${encodeURIComponent(BLOB_DB_PATHNAME)}`, {
          method: 'PUT',
          headers: {
            authorization: `Bearer ${blobToken}`,
            'x-api-version': '11',
            'x-vercel-blob-access': 'public',
            'x-add-random-suffix': '0',
            'x-allow-overwrite': '1',
            'x-cache-control-max-age': '0',
            'x-content-type': 'application/json'
          },
          body: jsonPayload
        });
        if (r.ok) {
          const j = await r.json();
          if (j && j.url) state.lastBlobUrl = j.url;
        }
      }
    } catch (e) {}
  }
}

function buildLeaderboardList() {
  purgeObsoleteRecords();
  const combinedMap = new Map();

  // 1. Add all Gmail accounts
  for (const [gKey, acc] of state.gmails.entries()) {
    if (!acc || FAKE_NAMES.has(acc.name)) continue;
    combinedMap.set(gKey, { ...acc, deviceKey: gKey });
  }

  // 2. Add Guest / Android device accounts, merging cleanly if linked to a Gmail on that same device so 1 player = 1 row!
  for (const [dKey, dev] of state.devices.entries()) {
    if (!dev || OBSOLETE_KEYS.has(dKey) || dev.isLegacySeed === true || FAKE_NAMES.has(dev.name)) continue;

    const linkedGKey = dev.linkedGmailKey || dev.lastGmailKey || null;
    if (linkedGKey && combinedMap.has(linkedGKey)) {
      const gEntry = combinedMap.get(linkedGKey);
      const bestLvl = Math.max(gEntry.lvl || 1, dev.lvl || 1);
      const bestPass = Math.max(gEntry.pass || 2800, dev.pass || 2800);
      const useDevName = !isPlaceholderName(dev.name) && ((dev.nameUpdatedAt || 0) >= (gEntry.nameUpdatedAt || 0));
      combinedMap.set(linkedGKey, {
        ...gEntry,
        name: useDevName ? dev.name : (!isPlaceholderName(gEntry.name) ? gEntry.name : dev.name),
        deviceModel: dev.deviceModel || gEntry.deviceModel || '',
        avatarId: (dev.updatedAt || 0) > (gEntry.updatedAt || 0) && dev.avatarId ? dev.avatarId : gEntry.avatarId,
        lvl: bestLvl,
        pass: bestPass,
        linkedDeviceKey: dKey
      });
      continue;
    }

    // Exclude ONLY Google Play Protect headless 320x480 install scanners; keep ALL real downloaded players permanently!
    if (isPlaceholderName(dev.name) && !dev.authCompleted && (dev.screenSig === '320x480' || !dev.screenSig)) {
      continue;
    }

    let dispName = dev.name;
    if (isPlaceholderName(dispName)) {
      dispName = `Guest_${String(dKey).slice(-4).toUpperCase()}`;
    }

    combinedMap.set(dKey, {
      ...dev,
      name: dispName,
      deviceKey: dKey
    });
  }

  const all = Array.from(combinedMap.values());
  all.sort((a, b) => {
    const lvDiff = (b.lvl || 1) - (a.lvl || 1);
    if (lvDiff !== 0) return lvDiff;
    return (b.pass || 0) - (a.pass || 0);
  });
  return all.slice(0, 300);
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Accept-CH', 'Sec-CH-UA-Model, Sec-CH-UA-Platform, Sec-CH-UA-Platform-Version');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  await pullFromCloudStorage(req.method === 'GET' || !!body.forceLeaderboardRefresh || !!body.isGmailLogin || !!body.isGuestSwitch || body.action === 'apk_download');

  const ua = req.headers['user-agent'] || '';
  const chModel = req.headers['sec-ch-ua-model'] || '';
  const chPlatVer = req.headers['sec-ch-ua-platform-version'] || '';
  const osFamily = detectOsFamily(ua);
  const isAndroid = osFamily === 'Android' || body.platform === 'android' || body.isAndroidApp === true;
  const deviceModel = extractDeviceModel(ua, body.deviceModel, chModel, chPlatVer);
  const screenSig = body && body.screenSig ? String(body.screenSig).replace(/[^0-9x]/g, '').slice(0, 16) : '';

  const primaryKey = getPrimaryDeviceKey(req, body);
  const fallbackKey = getHardwareFallbackKey(req, body);

  // Track 1-Click APK / EXE Download events with full device model info!
  if (req.method === 'POST' && body.action === 'apk_download') {
    const dlKey = primaryKey || fallbackKey;
    const prevDl = state.downloads.get(dlKey) || null;
    state.downloads.set(dlKey, {
      deviceKey: dlKey,
      deviceModel,
      osFamily,
      fileType: sanitizeText(body.fileType || (isAndroid ? 'apk' : 'exe'), 12),
      screenSig,
      firstDownloadedAt: prevDl?.firstDownloadedAt || Date.now(),
      downloadedAt: Date.now(),
      downloadCount: (Number(prevDl?.downloadCount) || 0) + 1
    });
    await persistToCloudStorage();
    return res.status(200).json({ ok: true, trackedDownload: true, deviceModel });
  }

  // Only migrate fallbackKey if primaryKey doesn't exist AND fallbackKey was an un-migrated legacy key (never merge two distinct udev_ devices!)
  let existingDev = state.devices.get(primaryKey) || null;
  if (!existingDev && !primaryKey.startsWith('dev__udev_') && fallbackKey !== primaryKey && state.devices.has(fallbackKey)) {
    existingDev = state.devices.get(fallbackKey);
    state.devices.delete(fallbackKey);
    existingDev.deviceKey = primaryKey;
    state.devices.set(primaryKey, existingDev);
  }

  if (req.method === 'POST') {
    const rawName = sanitizeText(body.name, 16);
    const isPlaceholder = isPlaceholderName(rawName);
    const incomingTs = Number(body.nameUpdatedAt) || Date.now();
    const incomingLvl = Math.max(1, Math.min(5000, Number(body.lvl) || 1));
    const incomingPass = Math.max(2800, Number(body.pass) || 2800);
    const incomingCoins = Math.max(0, Number(body.coins) >= 0 ? Number(body.coins) : 500);
    const incomingAvatarId = sanitizeText(body.avatarId, 32) || 'aviator_girl';
    const incomingProvider = body.authProvider === 'google' ? 'google' : 'guest';
    const cleanEmail = sanitizeText(body.authEmail, 64).toLowerCase();
    const gmailKey = (incomingProvider === 'google' && cleanEmail && cleanEmail.includes('@'))
      ? `gmail__${cleanEmail}`
      : null;
    const incomingAuthDone = !!body.authCompleted || !isPlaceholder || !!gmailKey;

    let activeRecord = null;
    let restoredFromCloud = false;

    if (gmailKey) {
      let gAcc = state.gmails.get(gmailKey) || null;
      const isInitialLinkOrLogin = body.isGmailLogin === true || !gAcc;

      const mergedLvl = Math.max(
        incomingLvl,
        existingDev ? (existingDev.lvl || 1) : 1,
        gAcc ? (gAcc.lvl || 1) : 1
      );
      const mergedPass = Math.max(
        incomingPass,
        existingDev ? (existingDev.pass || 2800) : 2800,
        gAcc ? (gAcc.pass || 2800) : 2800
      );

      const cloudHadHigherProgress = (gAcc && (gAcc.lvl || 1) > incomingLvl) ||
        (existingDev && (existingDev.lvl || 1) > incomingLvl);

      const mergedCoins = (isInitialLinkOrLogin || cloudHadHigherProgress)
        ? Math.max(
            incomingCoins,
            existingDev && typeof existingDev.coins === 'number' ? existingDev.coins : 0,
            gAcc && typeof gAcc.coins === 'number' ? gAcc.coins : 0
          )
        : incomingCoins;

      const mergedBoosters = (isInitialLinkOrLogin || cloudHadHigherProgress)
        ? maxBoosters(body.boosters, existingDev && existingDev.boosters, gAcc && gAcc.boosters)
        : normalizeBoosters(body.boosters, (gAcc && gAcc.boosters) || (existingDev && existingDev.boosters));

      const mergedClaimedRanks = {
        bronze: true,
        ...(existingDev && existingDev.claimedRanks ? existingDev.claimedRanks : {}),
        ...(gAcc && gAcc.claimedRanks ? gAcc.claimedRanks : {}),
        ...(body.claimedRanks && typeof body.claimedRanks === 'object' ? body.claimedRanks : {})
      };

      const mergedClaimedMilestones = {
        ...(existingDev && existingDev.claimedMilestones ? existingDev.claimedMilestones : {}),
        ...(gAcc && gAcc.claimedMilestones ? gAcc.claimedMilestones : {}),
        ...(body.claimedMilestones && typeof body.claimedMilestones === 'object' ? body.claimedMilestones : {})
      };

      let resolvedName = rawName;
      let resolvedNameTs = incomingTs;
      if (body.forceNameUpdate === true && !isPlaceholder) {
        resolvedName = rawName;
        resolvedNameTs = Date.now();
      } else if (gAcc && !isPlaceholderName(gAcc.name) && ((gAcc.lvl || 1) > incomingLvl || isPlaceholder)) {
        resolvedName = gAcc.name;
        resolvedNameTs = gAcc.nameUpdatedAt || incomingTs;
      } else if (existingDev && !isPlaceholderName(existingDev.name) && isPlaceholder) {
        resolvedName = existingDev.name;
        resolvedNameTs = existingDev.nameUpdatedAt || incomingTs;
      } else if (isPlaceholder) {
        resolvedName = cleanEmail.split('@')[0].slice(0, 16) || 'Player';
      }

      let resolvedAvatar = incomingAvatarId;
      if (gAcc && (gAcc.lvl || 1) > incomingLvl && gAcc.avatarId) {
        resolvedAvatar = gAcc.avatarId;
      } else if (existingDev && (existingDev.lvl || 1) > incomingLvl && existingDev.avatarId) {
        resolvedAvatar = existingDev.avatarId;
      }

      if (body.isGmailLogin === true || cloudHadHigherProgress || mergedLvl > incomingLvl) {
        restoredFromCloud = true;
      }

      const nowTs = Date.now();
      gAcc = {
        deviceKey: gmailKey,
        name: resolvedName,
        nameUpdatedAt: resolvedNameTs,
        authProvider: 'google',
        authEmail: cleanEmail,
        authCompleted: true,
        platform: isAndroid ? 'Android' : (gAcc?.platform || osFamily),
        deviceModel: deviceModel || gAcc?.deviceModel || '',
        screenSig: screenSig || gAcc?.screenSig || '',
        isAndroidApp: isAndroid || !!gAcc?.isAndroidApp,
        avatarId: resolvedAvatar,
        lvl: mergedLvl,
        pass: mergedPass,
        coins: mergedCoins,
        boosters: mergedBoosters,
        claimedRanks: mergedClaimedRanks,
        claimedMilestones: mergedClaimedMilestones,
        firstSeenAt: gAcc?.firstSeenAt || nowTs,
        updatedAt: nowTs
      };
      state.gmails.set(gmailKey, gAcc);

      const mirroredDev = {
        ...(existingDev || {}),
        deviceKey: primaryKey,
        linkedGmailKey: gmailKey,
        lastGmailKey: gmailKey,
        name: resolvedName,
        nameUpdatedAt: resolvedNameTs,
        authProvider: 'google',
        authEmail: cleanEmail,
        authCompleted: true,
        platform: isAndroid ? 'Android' : osFamily,
        deviceModel: deviceModel || existingDev?.deviceModel || '',
        screenSig: screenSig || existingDev?.screenSig || '',
        isAndroidApp: isAndroid || !!(existingDev && existingDev.isAndroidApp),
        avatarId: resolvedAvatar,
        lvl: mergedLvl,
        pass: mergedPass,
        coins: mergedCoins,
        boosters: mergedBoosters,
        claimedRanks: mergedClaimedRanks,
        claimedMilestones: mergedClaimedMilestones,
        firstSeenAt: existingDev?.firstSeenAt || nowTs,
        updatedAt: nowTs
      };
      state.devices.set(primaryKey, mirroredDev);
      activeRecord = gAcc;
    } else {
      const prevGmailKey = (existingDev && (existingDev.linkedGmailKey || existingDev.lastGmailKey)) ||
        (cleanEmail && cleanEmail.includes('@') ? `gmail__${cleanEmail}` : null);
      const prevGmailAcc = prevGmailKey ? (state.gmails.get(prevGmailKey) || null) : null;

      const isSwitchOrRestore = body.isGuestSwitch === true ||
        (existingDev && (existingDev.lvl || 1) > incomingLvl) ||
        (body.isGuestSwitch === true && prevGmailAcc && (prevGmailAcc.lvl || 1) > incomingLvl);

      const mergedLvl = Math.max(
        incomingLvl,
        existingDev ? (existingDev.lvl || 1) : 1,
        (body.isGuestSwitch && prevGmailAcc) ? (prevGmailAcc.lvl || 1) : 1
      );
      const mergedPass = Math.max(
        incomingPass,
        existingDev ? (existingDev.pass || 2800) : 2800,
        (body.isGuestSwitch && prevGmailAcc) ? (prevGmailAcc.pass || 2800) : 2800
      );
      const mergedCoins = isSwitchOrRestore
        ? Math.max(
            incomingCoins,
            existingDev && typeof existingDev.coins === 'number' ? existingDev.coins : 0,
            (body.isGuestSwitch && prevGmailAcc && typeof prevGmailAcc.coins === 'number') ? prevGmailAcc.coins : 0
          )
        : incomingCoins;
      const mergedBoosters = isSwitchOrRestore
        ? maxBoosters(body.boosters, existingDev && existingDev.boosters, body.isGuestSwitch && prevGmailAcc ? prevGmailAcc.boosters : null)
        : normalizeBoosters(body.boosters, existingDev && existingDev.boosters);

      const mergedClaimedRanks = {
        bronze: true,
        ...(existingDev && existingDev.claimedRanks ? existingDev.claimedRanks : {}),
        ...(body.isGuestSwitch && prevGmailAcc && prevGmailAcc.claimedRanks ? prevGmailAcc.claimedRanks : {}),
        ...(body.claimedRanks && typeof body.claimedRanks === 'object' ? body.claimedRanks : {})
      };
      const mergedClaimedMilestones = {
        ...(existingDev && existingDev.claimedMilestones ? existingDev.claimedMilestones : {}),
        ...(body.isGuestSwitch && prevGmailAcc && prevGmailAcc.claimedMilestones ? prevGmailAcc.claimedMilestones : {}),
        ...(body.claimedMilestones && typeof body.claimedMilestones === 'object' ? body.claimedMilestones : {})
      };

      let resolvedName = rawName;
      let resolvedNameTs = isPlaceholder ? 0 : incomingTs;
      if (!isPlaceholder && (body.forceNameUpdate === true || !existingDev || isPlaceholderName(existingDev.name) || incomingTs >= (existingDev.nameUpdatedAt || 0))) {
        resolvedName = rawName;
        resolvedNameTs = Math.max(incomingTs, Date.now());
      } else if (existingDev && !isPlaceholderName(existingDev.name)) {
        resolvedName = existingDev.name;
        resolvedNameTs = existingDev.nameUpdatedAt || Date.now();
      } else if (prevGmailAcc && !isPlaceholderName(prevGmailAcc.name)) {
        resolvedName = prevGmailAcc.name;
        resolvedNameTs = prevGmailAcc.nameUpdatedAt || Date.now();
      } else {
        resolvedName = 'player_60913';
      }

      if (isSwitchOrRestore && mergedLvl > incomingLvl) {
        restoredFromCloud = true;
      }

      const nowTs = Date.now();
      existingDev = {
        ...(existingDev || {}),
        deviceKey: primaryKey,
        linkedGmailKey: null,
        lastGmailKey: prevGmailKey || null,
        name: resolvedName,
        nameUpdatedAt: resolvedNameTs,
        authProvider: 'guest',
        authEmail: '',
        authCompleted: incomingAuthDone || !!(existingDev && existingDev.authCompleted),
        platform: isAndroid ? 'Android' : osFamily,
        deviceModel: deviceModel || (existingDev && existingDev.deviceModel) || '',
        screenSig: screenSig || (existingDev && existingDev.screenSig) || '',
        isAndroidApp: isAndroid || !!(existingDev && existingDev.isAndroidApp),
        avatarId: incomingAvatarId || (existingDev && existingDev.avatarId) || 'aviator_girl',
        lvl: mergedLvl,
        pass: mergedPass,
        coins: mergedCoins,
        boosters: mergedBoosters,
        claimedRanks: mergedClaimedRanks,
        claimedMilestones: mergedClaimedMilestones,
        firstSeenAt: (existingDev && existingDev.firstSeenAt) || nowTs,
        updatedAt: nowTs
      };
      state.devices.set(primaryKey, existingDev);

      if (prevGmailKey && prevGmailAcc && mergedLvl >= (prevGmailAcc.lvl || 1)) {
        prevGmailAcc.lvl = Math.max(prevGmailAcc.lvl || 1, mergedLvl);
        prevGmailAcc.pass = Math.max(prevGmailAcc.pass || 2800, mergedPass);
        prevGmailAcc.coins = Math.max(prevGmailAcc.coins || 0, mergedCoins);
        prevGmailAcc.boosters = maxBoosters(prevGmailAcc.boosters, mergedBoosters, null);
        prevGmailAcc.claimedRanks = { ...(prevGmailAcc.claimedRanks || {}), ...mergedClaimedRanks };
        prevGmailAcc.claimedMilestones = { ...(prevGmailAcc.claimedMilestones || {}), ...mergedClaimedMilestones };
        if (!isPlaceholderName(resolvedName)) {
          prevGmailAcc.name = resolvedName;
          prevGmailAcc.nameUpdatedAt = resolvedNameTs;
        }
        prevGmailAcc.updatedAt = nowTs;
        state.gmails.set(prevGmailKey, prevGmailAcc);
      }

      activeRecord = existingDev;
    }

    await persistToCloudStorage();

    const topList = buildLeaderboardList();
    const devices = topList.map((d) => ({
      deviceKey: d.deviceKey,
      name: d.name || 'Player',
      nameUpdatedAt: d.nameUpdatedAt || 0,
      authProvider: d.authProvider || 'guest',
      avatarId: d.avatarId || 'aviator_girl',
      lvl: d.lvl || 1,
      pass: d.pass || 2800,
      isMyDevice:
        d.deviceKey === activeRecord.deviceKey ||
        d.deviceKey === primaryKey ||
        d.linkedDeviceKey === primaryKey
    }));

    return res.status(200).json({
      ok: true,
      restoredFromGmail: restoredFromCloud,
      restoredFromCloud,
      name: activeRecord.name,
      myDevice: activeRecord,
      devices
    });
  }

  // Optional Device & Download Analytics Summary (?stats=1 or ?devices=1)
  if (req.query && (req.query.stats === '1' || req.query.devices === '1')) {
    const androidPlayers = [];
    for (const [k, d] of state.devices.entries()) {
      if (!d || OBSOLETE_KEYS.has(k) || d.isLegacySeed) continue;
      if (isPlaceholderName(d.name) && !d.authCompleted && d.screenSig === '320x480') continue;
      if ((d.platform === 'Android' || d.isAndroidApp) && (!isPlaceholderName(d.name) || d.authCompleted)) {
        androidPlayers.push({
          deviceKey: k,
          playerName: d.name,
          platform: d.platform || 'Android',
          deviceModel: d.deviceModel || 'Android Phone',
          screenSig: d.screenSig || '-',
          lvl: d.lvl || 1,
          authProvider: d.authProvider || 'guest',
          authEmail: d.authEmail || '',
          isAndroidApp: !!d.isAndroidApp,
          firstSeenAt: d.firstSeenAt || d.updatedAt,
          updatedAt: d.updatedAt
        });
      }
    }
    androidPlayers.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const downloadEntries = Array.from(state.downloads.values()).sort((a, b) => (b.downloadedAt || 0) - (a.downloadedAt || 0));

    const acceptHdr = String(req.headers['accept'] || '');
    if (req.query.format !== 'json' && acceptHdr.includes('text/html')) {
      const fmtTime = (ms) => {
        if (!ms) return '-';
        try {
          return new Date(ms).toLocaleString('en-PK', { timeZone: 'Asia/Karachi', hour12: true });
        } catch (e) {
          return new Date(ms).toISOString();
        }
      };
      const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

      const playerRows = androidPlayers.map((p, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><strong>${esc(p.playerName)}</strong></td>
          <td><span class="badge-dev">📱 ${esc(p.deviceModel)}</span></td>
          <td>Lv.${Number(p.lvl) || 1}</td>
          <td>${p.authProvider === 'google' ? `🔵 Gmail (${esc(p.authEmail)})` : '🎮 Guest'}</td>
          <td>${esc(p.screenSig)}</td>
          <td>${esc(fmtTime(p.updatedAt))}</td>
        </tr>`).join('') || '<tr><td colspan="7" style="text-align:center;color:#94a3b8;">No active devices yet</td></tr>';

      const dlRows = downloadEntries.map((d, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><span class="badge-dev">📲 ${esc(d.deviceModel || d.osFamily)}</span></td>
          <td>${esc((d.fileType || 'apk').toUpperCase())}</td>
          <td>${esc(d.screenSig || '-')}</td>
          <td>${Number(d.downloadCount) || 1}</td>
          <td>${esc(fmtTime(d.downloadedAt))}</td>
        </tr>`).join('') || '<tr><td colspan="6" style="text-align:center;color:#94a3b8;">New portal downloads from now on will appear here with device model name</td></tr>';

      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bus Rush Party — Saved Devices & APK Downloads</title>
  <style>
    body { margin:0; padding:20px; background:#0f172a; color:#f8fafc; font-family:'Segoe UI',system-ui,sans-serif; }
    .wrap { max-width:980px; margin:0 auto; }
    h1 { color:#fde047; margin:0 0 6px; font-size:22px; }
    .sub { color:#93c5fd; font-size:13px; margin-bottom:18px; }
    .cards { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; margin-bottom:20px; }
    .card { background:#1e293b; border:2px solid #38bdf8; border-radius:16px; padding:14px 16px; }
    .card .num { font-size:28px; font-weight:900; color:#4ade80; }
    .card .lbl { font-size:12px; color:#cbd5e1; font-weight:700; }
    h2 { font-size:16px; color:#fde047; margin:18px 0 8px; }
    .tbl-wrap { overflow-x:auto; background:#1e293b; border-radius:14px; border:1px solid #334155; }
    table { width:100%; border-collapse:collapse; font-size:13px; }
    th, td { padding:10px 12px; text-align:left; border-bottom:1px solid #334155; white-space:nowrap; }
    th { background:#0f172a; color:#93c5fd; font-weight:800; }
    .badge-dev { background:#0284c7; color:#fff; padding:3px 9px; border-radius:999px; font-weight:700; font-size:12px; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>🚌 Bus Rush Party — Devices &amp; Downloads Tracker</h1>
    <div class="sub">Permanent Cloud Database • Auto-saves every player's Device Name / Model, Level &amp; APK Downloads</div>
    <div class="cards">
      <div class="card"><div class="num">${androidPlayers.length}</div><div class="lbl">Active Game Devices</div></div>
      <div class="card"><div class="num">${downloadEntries.length}</div><div class="lbl">Tracked APK / EXE Downloads</div></div>
    </div>
    <h2>📱 Active Installed Game Devices (Saved Device Names &amp; Levels)</h2>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>#</th><th>Player</th><th>Device Name / Model</th><th>Level</th><th>Account</th><th>Screen</th><th>Last Active (PKT)</th></tr></thead>
        <tbody>${playerRows}</tbody>
      </table>
    </div>
    <h2>📲 Portal APK / EXE Download Devices</h2>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>#</th><th>Device Name / Model</th><th>File</th><th>Screen</th><th>Downloads</th><th>Time (PKT)</th></tr></thead>
        <tbody>${dlRows}</tbody>
      </table>
    </div>
  </div>
</body>
</html>`);
    }

    return res.status(200).json({
      ok: true,
      totalApkDownloadDevices: downloadEntries.length,
      totalActiveAndroidDevices: androidPlayers.length,
      downloads: downloadEntries,
      androidDevices: androidPlayers
    });
  }

  let myRec = existingDev;
  if (existingDev && existingDev.linkedGmailKey && state.gmails.has(existingDev.linkedGmailKey)) {
    myRec = state.gmails.get(existingDev.linkedGmailKey);
  }
  const topList = buildLeaderboardList();
  const devices = topList.map((d) => ({
    deviceKey: d.deviceKey,
    name: d.name || 'Player',
    nameUpdatedAt: d.nameUpdatedAt || 0,
    authProvider: d.authProvider || 'guest',
    avatarId: d.avatarId || 'aviator_girl',
    lvl: d.lvl || 1,
    pass: d.pass || 2800,
    isMyDevice: myRec
      ? (d.deviceKey === myRec.deviceKey || d.deviceKey === primaryKey || d.linkedDeviceKey === primaryKey)
      : false
  }));

  return res.status(200).json({
    ok: true,
    name: myRec ? myRec.name : '',
    myDevice: myRec || null,
    devices
  });
};
