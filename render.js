'use strict';

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'chamfer-sm-frame pointer-events-auto shadow-2xl transition-all duration-300 opacity-0 translate-y-2';
  el.innerHTML =
    '<div class="chamfer-sm-inner px-4 py-2.5 flex items-center gap-2.5 text-xs font-mono text-ivory">' +
    '<span class="text-azure" aria-hidden="true">&#9670;</span>' +
    '<span>' + escapeXml(message) + '</span>' +
    '</div>';
  container.appendChild(el);
  requestAnimationFrame(() => {
    el.classList.remove('opacity-0', 'translate-y-2');
  });
  setTimeout(() => {
    el.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

function renderHeroPillar() {
  const pillar = HERO_PILLARS[state.heroPillarIndex];
  const rec = getRecordById(pillar.recordId);
  if (!rec) return;

  const bgImg = document.getElementById('heroBgImg');
  const catEl = document.getElementById('heroPillarCategory');
  const titleEl = document.getElementById('heroPillarTitle');
  const eraEl = document.getElementById('heroPillarEra');
  const tabsEl = document.getElementById('heroPillarTabs');

  if (bgImg) {
    bgImg.style.opacity = '0.35';
    applyImageToElement(bgImg, rec);
    requestAnimationFrame(() => {
      bgImg.style.opacity = '1';
    });
  }
  if (catEl) catEl.textContent = rec.category;
  if (titleEl) titleEl.textContent = rec.title;
  if (eraEl) eraEl.textContent = rec.era;

  if (tabsEl) {
    tabsEl.innerHTML = HERO_PILLARS.map((p, idx) => {
      const active = idx === state.heroPillarIndex;
      const shortLabel = p.category.replace('Traditional ', '');
      return (
        '<button type="button" role="tab" aria-selected="' + active + '" data-pillar-idx="' + idx + '" ' +
        'class="pillar-btn text-left px-2.5 py-2 border text-[11px] font-mono leading-tight transition-colors ' +
        (active
          ? 'border-azure bg-azure/15 text-azure'
          : 'border-white/10 bg-obsidian/70 text-stone hover:border-azure/50 hover:text-ivory') +
        '">' + escapeXml(shortLabel) + '</button>'
      );
    }).join('');

    tabsEl.querySelectorAll('.pillar-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroPillarIndex = Number(btn.getAttribute('data-pillar-idx')) || 0;
        renderHeroPillar();
      });
    });
  }
}

function renderCategoryPills() {
  const container = document.getElementById('categoryPills');
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat;
    return (
      '<button type="button" data-cat="' + escapeXml(cat) + '" ' +
      'class="px-3.5 py-1.5 font-mono text-xs transition-colors border ' +
      (active
        ? 'border-azure bg-azure/15 text-azure'
        : 'border-white/10 bg-obsidian text-stone hover:border-azure/50 hover:text-ivory') +
      '">' + escapeXml(cat) + '</button>'
    );
  }).join('');

  container.querySelectorAll('button[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.getAttribute('data-cat') || 'All';
      renderCategoryPills();
      renderGallery();
    });
  });
}

function getStatusBadgeClass(status) {
  if (status === 'UNESCO Listed') return 'bg-obsidian/85 border-gold/60 text-champagne';
  if (status === 'Priority Watch') return 'bg-obsidian/85 border-violet/60 text-violet';
  return 'bg-obsidian/85 border-white/25 text-ivory';
}

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  const empty = document.getElementById('galleryEmpty');
  const countEl = document.getElementById('collectionCount');
  const heroMetric = document.getElementById('heroMetricSites');

  const all = getAllRecords();
  if (heroMetric) heroMetric.textContent = String(all.length);

  const q = state.search.trim().toLowerCase();
  const filtered = all.filter((rec) => {
    if (state.category !== 'All' && rec.category !== state.category) return false;
    if (state.status !== 'All' && rec.status !== state.status) return false;
    if (q) {
      const hay = [rec.title, rec.region, rec.era, rec.category, rec.materials, rec.summary].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (countEl) {
    countEl.textContent = 'Showing ' + filtered.length + ' of ' + all.length + ' records';
  }

  if (!grid || !empty) return;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = filtered.map((rec) => {
    const isSaved = Object.prototype.hasOwnProperty.call(savedMap, rec.id);
    return (
      '<article class="heritage-card chamfer-frame group cursor-pointer" data-open-id="' + escapeXml(rec.id) + '">' +
        '<div class="chamfer-inner flex flex-col">' +
          '<div class="relative aspect-[16/10] w-full overflow-hidden bg-obsidian border-b border-azure/20">' +
            '<img data-record-img="' + escapeXml(rec.id) + '" src="" alt="' + escapeXml(rec.title) + '" class="archive-img heritage-card-img w-full h-full object-cover" />' +
            '<span class="absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border backdrop-blur-sm ' + getStatusBadgeClass(rec.status) + '">' + escapeXml(rec.status) + '</span>' +
            '<button type="button" data-bookmark-id="' + escapeXml(rec.id) + '" aria-label="' + (isSaved ? 'Remove from Saved Dossier' : 'Save to Dossier') + '" ' +
              'class="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-obsidian/80 backdrop-blur-sm border transition-colors ' +
              (isSaved ? 'border-azure text-azure' : 'border-white/20 text-ivory hover:border-azure hover:text-azure') + '">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="' + (isSaved ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2">' +
                '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />' +
              '</svg>' +
            '</button>' +
          '</div>' +
          '<div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">' +
            '<div class="space-y-2.5">' +
              '<div class="font-mono text-[11px] text-stone uppercase tracking-wider">' + escapeXml(rec.region) + ' &middot; ' + escapeXml(rec.era) + '</div>' +
              '<h3 class="font-display font-bold text-xl text-ivory group-hover:text-azure transition-colors leading-snug">' + escapeXml(rec.title) + '</h3>' +
              '<div class="font-mono text-[10px] uppercase tracking-widest text-azure">' + escapeXml(rec.category) + '</div>' +
              '<p class="text-sm text-stone leading-relaxed line-clamp-2">' + escapeXml(rec.summary) + '</p>' +
            '</div>' +
            '<div class="pt-3 border-t border-azure/20 flex items-center justify-between text-xs font-mono text-azure">' +
              '<span>Inspect Record</span>' +
              '<span class="transition-transform group-hover:translate-x-1" aria-hidden="true">&rarr;</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }).join('');

  filtered.forEach((rec) => {
    const img = grid.querySelector('img[data-record-img="' + rec.id + '"]');
    if (img) applyImageToElement(img, rec);
  });

  grid.querySelectorAll('.heritage-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      const bmBtn = e.target.closest('button[data-bookmark-id]');
      if (bmBtn) {
        e.stopPropagation();
        toggleSaved(bmBtn.getAttribute('data-bookmark-id'));
        return;
      }
      const id = card.getAttribute('data-open-id');
      if (id) openInspector(id);
    });
  });
}

function renderChronology() {
  const spine = document.getElementById('chronologySpine');
  const activeEpoch = EPOCHS.find((e) => e.id === state.activeEpochId) || EPOCHS[0];
  const featuredRec = getRecordById(activeEpoch.featuredId) || BASE_RECORDS[0];

  if (spine) {
    spine.innerHTML = EPOCHS.map((ep) => {
      const active = ep.id === activeEpoch.id;
      return (
        '<button type="button" role="tab" aria-selected="' + active + '" data-epoch-id="' + ep.id + '" ' +
        'class="epoch-tab flex flex-col items-center text-center group focus:outline-none">' +
          '<span class="w-10 h-10 flex items-center justify-center bg-elevated border transition-colors ' +
            (active ? 'border-azure text-azure' : 'border-azure/25 text-stone group-hover:border-azure/60 group-hover:text-ivory') + '">' +
            '<span class="text-xs" aria-hidden="true">&#9670;</span>' +
          '</span>' +
          '<span class="mt-3 font-mono text-[10px] uppercase tracking-wider ' + (active ? 'text-azure' : 'text-stone') + '">' + escapeXml(ep.span) + '</span>' +
          '<span class="mt-1 font-display font-semibold text-xs sm:text-sm leading-snug ' + (active ? 'text-ivory' : 'text-stone group-hover:text-ivory') + '">' + escapeXml(ep.title) + '</span>' +
        '</button>'
      );
    }).join('');

    spine.querySelectorAll('.epoch-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeEpochId = btn.getAttribute('data-epoch-id');
        renderChronology();
      });
    });
  }

  const imgEl = document.getElementById('chronoFeaturedImg');
  const capEl = document.getElementById('chronoImgCaption');
  const eraEl = document.getElementById('chronoImgEra');
  const spanEl = document.getElementById('chronoSpan');
  const titleEl = document.getElementById('chronoTitle');
  const narrEl = document.getElementById('chronoNarrative');
  const hallEl = document.getElementById('chronoHallmarks');
  const sitesEl = document.getElementById('chronoSites');

  if (imgEl) applyImageToElement(imgEl, featuredRec);
  if (capEl) capEl.textContent = featuredRec.title;
  if (eraEl) eraEl.textContent = featuredRec.era;
  if (spanEl) spanEl.textContent = activeEpoch.span;
  if (titleEl) titleEl.textContent = activeEpoch.title;

  if (narrEl) {
    narrEl.innerHTML = activeEpoch.narrative.map((p) => '<p>' + escapeXml(p) + '</p>').join('');
  }

  if (hallEl) {
    hallEl.innerHTML = activeEpoch.hallmarks.map((h) =>
      '<li class="flex items-start gap-2.5">' +
        '<span class="text-azure text-[10px] mt-1 shrink-0" aria-hidden="true">&#9670;</span>' +
        '<span>' + escapeXml(h) + '</span>' +
      '</li>'
    ).join('');
  }

  if (sitesEl) {
    const linked = activeEpoch.siteIds.map(getRecordById).filter(Boolean);
    sitesEl.innerHTML = linked.map((rec) =>
      '<button type="button" data-chrono-open="' + escapeXml(rec.id) + '" ' +
      'class="chamfer-sm-frame text-left w-full group focus:outline-none">' +
        '<span class="chamfer-sm-inner p-2.5 flex items-center gap-3">' +
          '<span class="w-14 h-12 shrink-0 overflow-hidden bg-obsidian border border-azure/25">' +
            '<img data-record-img="' + escapeXml(rec.id) + '" src="" alt="' + escapeXml(rec.title) + '" class="w-full h-full object-cover" />' +
          '</span>' +
          '<span class="min-w-0">' +
            '<span class="block font-display text-xs font-semibold text-ivory group-hover:text-azure truncate">' + escapeXml(rec.title) + '</span>' +
            '<span class="block font-mono text-[10px] text-stone mt-0.5">' + escapeXml(rec.era) + '</span>' +
          '</span>' +
        '</span>' +
      '</button>'
    ).join('');

    linked.forEach((rec) => {
      const thumb = sitesEl.querySelector('img[data-record-img="' + rec.id + '"]');
      if (thumb) applyImageToElement(thumb, rec);
    });

    sitesEl.querySelectorAll('button[data-chrono-open]').forEach((btn) => {
      btn.addEventListener('click', () => openInspector(btn.getAttribute('data-chrono-open')));
    });
  }
}

function renderFolklore() {
  const indexEl = document.getElementById('folkloreIndex');
  const active = FOLKLORE_CHRONICLES.find((f) => f.id === state.activeFolkloreId) || FOLKLORE_CHRONICLES[0];
  const bannerRec = getRecordById(active.bannerRecordId) || BASE_RECORDS[0];

  if (indexEl) {
    indexEl.innerHTML = FOLKLORE_CHRONICLES.map((item) => {
      const isSel = item.id === active.id;
      return (
        '<button type="button" role="tab" aria-selected="' + isSel + '" data-folk-id="' + item.id + '" ' +
        'class="folklore-item chamfer-sm-frame text-left w-full focus:outline-none">' +
          '<span class="chamfer-sm-inner block p-4 sm:p-5 transition-colors ' + (isSel ? 'bg-panel' : 'bg-elevated hover:bg-panel/70') + '">' +
            '<span class="block font-mono text-[10px] uppercase tracking-wider ' + (isSel ? 'text-azure' : 'text-stone') + '">' +
              escapeXml(item.region) + ' &middot; ' + escapeXml(item.lineage) +
            '</span>' +
            '<span class="block font-display font-semibold text-base sm:text-lg mt-1 ' + (isSel ? 'text-ivory' : 'text-ivory/80') + '">' +
              escapeXml(item.title) +
            '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    indexEl.querySelectorAll('.folklore-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeFolkloreId = btn.getAttribute('data-folk-id');
        state.activeMotifIndex = 0;
        renderFolklore();
      });
    });
  }

  const bannerImg = document.getElementById('folkloreBannerImg');
  const metaEl = document.getElementById('folkloreMeta');
  const titleEl = document.getElementById('folkloreTitle');
  const bodyEl = document.getElementById('folkloreBody');
  const motifsEl = document.getElementById('folkloreMotifs');
  const detailEl = document.getElementById('motifDetailBox');

  if (bannerImg) applyImageToElement(bannerImg, bannerRec);
  if (metaEl) metaEl.textContent = active.region + ' · ' + active.lineage;
  if (titleEl) titleEl.textContent = active.title;
  if (bodyEl) {
    bodyEl.innerHTML = active.paragraphs.map((p) => '<p>' + escapeXml(p) + '</p>').join('');
  }

  if (motifsEl) {
    motifsEl.innerHTML = active.motifs.map((m, idx) => {
      const isSel = idx === state.activeMotifIndex;
      return (
        '<button type="button" data-motif-idx="' + idx + '" ' +
        'class="motif-card chamfer-sm-frame text-left w-full focus:outline-none">' +
          '<span class="chamfer-sm-inner block px-4 py-3 transition-colors ' +
          (isSel ? 'bg-azure/15 text-azure' : 'bg-obsidian text-ivory/80 hover:text-ivory') + '">' +
            '<span class="block font-mono text-[10px] uppercase tracking-widest text-azure mb-1">Motif</span>' +
            '<span class="block font-display font-semibold text-sm">' + escapeXml(m.name) + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    motifsEl.querySelectorAll('.motif-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeMotifIndex = Number(btn.getAttribute('data-motif-idx')) || 0;
        renderFolklore();
      });
    });
  }

  if (detailEl) {
    const activeMotif = active.motifs[state.activeMotifIndex] || active.motifs[0];
    detailEl.innerHTML =
      '<span class="font-display font-semibold text-azure">' + escapeXml(activeMotif.name) + ': </span>' +
      '<span>' + escapeXml(activeMotif.meaning) + '</span>';
  }
}
