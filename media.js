'use strict';

const STORAGE_CUSTOM = 'sl_heritage_custom_records_v1';
const STORAGE_SAVED = 'sl_heritage_saved_dossier_v1';

let customRecords = [];
let savedMap = {};

try {
  const rawCustom = localStorage.getItem(STORAGE_CUSTOM);
  if (rawCustom) {
    const parsed = JSON.parse(rawCustom);
    if (Array.isArray(parsed)) customRecords = parsed;
  }
  const rawSaved = localStorage.getItem(STORAGE_SAVED);
  if (rawSaved) {
    const parsedSaved = JSON.parse(rawSaved);
    if (parsedSaved && typeof parsedSaved === 'object') savedMap = parsedSaved;
  }
} catch (e) {

}

const state = {
  heroPillarIndex: 0,
  search: '',
  category: 'All',
  status: 'All',
  activeEpochId: EPOCHS[0].id,
  activeFolkloreId: FOLKLORE_CHRONICLES[0].id,
  activeMotifIndex: 0,
  inspectorId: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  imageCache: {}
};

const CATEGORIES = [
  'All',
  'Historic Monuments',
  'Sacred Architecture',
  'Living Festivals',
  'Traditional Craftsmanship'
];

const HERO_PILLARS = [
  { category: 'Historic Monuments', recordId: 'sigiriya' },
  { category: 'Sacred Architecture', recordId: 'tooth-relic' },
  { category: 'Living Festivals', recordId: 'esala-perahera' },
  { category: 'Traditional Craftsmanship', recordId: 'gal-vihara' }
];

function getAllRecords() {
  return [...customRecords, ...BASE_RECORDS];
}

function getRecordById(id) {
  return getAllRecords().find((r) => r.id === id) || null;
}

function persistSaved() {
  try {
    localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedMap));
  } catch (e) {}
}

function persistCustom() {
  try {
    localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(customRecords));
  } catch (e) {}
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createFallbackPlate(title, era) {
  const safeTitle = escapeXml(title || 'Cultural Heritage Record');
  const safeEra = escapeXml(era || 'Sri Lanka Archive');
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">' +
    '<defs>' +
    '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0%" stop-color="#0D1938"/>' +
    '<stop offset="100%" stop-color="#06060C"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<rect width="800" height="500" fill="url(#bg)"/>' +
    '<rect x="24" y="24" width="752" height="452" fill="none" stroke="rgba(82,178,247,0.34)" stroke-width="1"/>' +
    '<polygon points="400,150 445,195 400,240 355,195" fill="none" stroke="#52B2F7" stroke-width="1.4"/>' +
    '<polygon points="400,178 417,195 400,212 383,195" fill="#A474FF" opacity="0.85"/>' +
    '<text x="400" y="290" text-anchor="middle" fill="#F1F5FB" font-family="Space Grotesk, sans-serif" font-size="24" font-weight="600">' + safeTitle + '</text>' +
    '<text x="400" y="322" text-anchor="middle" fill="#DFAA4F" font-family="JetBrains Mono, monospace" font-size="13" letter-spacing="2">' + safeEra + '</text>' +
    '</svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function applyImageToElement(imgEl, rec) {
  if (!imgEl || !rec) return;
  const fallback = createFallbackPlate(rec.title, rec.era);
  imgEl.alt = rec.title;

  const resolved = state.imageCache[rec.id] || rec.customPhoto || '';
  if (resolved) {
    imgEl.src = resolved;
    imgEl.onerror = function () {
      imgEl.onerror = null;
      imgEl.src = fallback;
    };
  } else {
    imgEl.src = fallback;
  }
}

function preloadAndStore(recId, url) {
  return new Promise((resolve) => {
    if (!url) return resolve(false);
    const tester = new Image();
    tester.crossOrigin = 'anonymous';
    tester.onload = function () {
      state.imageCache[recId] = url;
      refreshImagesForRecord(recId);
      resolve(true);
    };
    tester.onerror = function () {
      resolve(false);
    };
    tester.src = url;
  });
}

function refreshImagesForRecord(recId) {
  const rec = getRecordById(recId);
  if (!rec || !state.imageCache[recId]) return;

  document.querySelectorAll('img[data-record-img="' + recId + '"]').forEach((img) => {
    if (img.src !== state.imageCache[recId]) {
      img.style.opacity = '0.5';
      img.src = state.imageCache[recId];
      img.onload = () => { img.style.opacity = '1'; };
    }
  });

  const activePillar = HERO_PILLARS[state.heroPillarIndex];
  if (activePillar && activePillar.recordId === recId) {
    const heroImg = document.getElementById('heroBgImg');
    if (heroImg) heroImg.src = state.imageCache[recId];
  }

  const activeEpoch = EPOCHS.find((e) => e.id === state.activeEpochId);
  if (activeEpoch && activeEpoch.featuredId === recId) {
    const cImg = document.getElementById('chronoFeaturedImg');
    if (cImg) cImg.src = state.imageCache[recId];
  }

  const activeFolk = FOLKLORE_CHRONICLES.find((f) => f.id === state.activeFolkloreId);
  if (activeFolk && activeFolk.bannerRecordId === recId) {
    const fImg = document.getElementById('folkloreBannerImg');
    if (fImg) fImg.src = state.imageCache[recId];
  }

  if (state.inspectorId === recId) {
    const iImg = document.getElementById('inspectorImg');
    if (iImg) iImg.src = state.imageCache[recId];
  }
}

async function fetchCommonsFallback(rec) {
  if (!rec.commonsQuery) return;
  try {
    const endpoint =
      'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=' +
      encodeURIComponent(rec.commonsQuery + ' filetype:bitmap') +
      '&gsrlimit=4&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*';
    const res = await fetch(endpoint);
    if (!res.ok) return;
    const data = await res.json();
    const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
    for (const page of pages) {
      const info = page.imageinfo && page.imageinfo[0];
      const url = info && (info.thumburl || info.url);
      if (url && /\.(jpe?g|png|webp)(\?|$)/i.test(url)) {
        const ok = await preloadAndStore(rec.id, url);
        if (ok) return;
      }
    }
  } catch (e) {

  }
}

async function loadAllArchivalPhotography() {

  const titles = BASE_RECORDS.map((r) => r.wikiTitle).join('|');
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&titles=' +
    encodeURIComponent(titles) +
    '&prop=pageimages&format=json&pithumbsize=1200&redirects=1&origin=*';

  const resolvedIds = new Set();

  try {
    const res = await fetch(url);
    if (res.ok) {
      const data = await res.json();
      const query = data && data.query ? data.query : {};
      const pages = query.pages ? Object.values(query.pages) : [];
      const redirects = query.redirects || [];
      const normalized = query.normalized || [];

      const resolveTitle = (t) => {
        let cur = t;
        const n = normalized.find((x) => x.from === cur);
        if (n) cur = n.to;
        const r = redirects.find((x) => x.from === cur);
        if (r) cur = r.to;
        return cur;
      };

      const jobs = BASE_RECORDS.map(async (rec) => {
        const targetTitle = resolveTitle(rec.wikiTitle);
        const page = pages.find((p) => p.title === targetTitle || p.title === rec.wikiTitle);
        const thumbUrl = page && page.thumbnail && page.thumbnail.source;
        if (thumbUrl) {
          const ok = await preloadAndStore(rec.id, thumbUrl);
          if (ok) {
            resolvedIds.add(rec.id);
            return;
          }
        }

        await fetchCommonsFallback(rec);
      });

      await Promise.allSettled(jobs);
      return;
    }
  } catch (e) {

  }

  for (const rec of BASE_RECORDS) {
    if (!resolvedIds.has(rec.id)) {
      fetchCommonsFallback(rec);
    }
  }
}
