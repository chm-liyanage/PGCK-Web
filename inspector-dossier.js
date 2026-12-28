'use strict';

function updateZoomTransform() {
  const layer = document.getElementById('zoomLayer');
  const readout = document.getElementById('zoomReadout');
  if (layer) {
    layer.style.transform = 'translate3d(' + state.panX + 'px, ' + state.panY + 'px, 0) scale(' + state.zoom + ')';
  }
  if (readout) {
    readout.textContent = Math.round(state.zoom * 100) + '%';
  }
}

function updateInspectorSaveButton() {
  const btnText = document.getElementById('inspSaveBtnText');
  if (!btnText || !state.inspectorId) return;
  const isSaved = Object.prototype.hasOwnProperty.call(savedMap, state.inspectorId);
  btnText.textContent = isSaved ? 'Saved in Dossier' : 'Save to Dossier';
}

function openInspector(id) {
  const rec = getRecordById(id);
  if (!rec) return;
  state.inspectorId = id;
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;

  const img = document.getElementById('inspectorImg');
  const meta = document.getElementById('inspMeta');
  const status = document.getElementById('inspStatus');
  const cat = document.getElementById('inspCategory');
  const title = document.getElementById('inspTitle');
  const sig = document.getElementById('inspSignificance');
  const pat = document.getElementById('inspPatronage');
  const mat = document.getElementById('inspMaterials');
  const form = document.getElementById('inspForm');
  const cont = document.getElementById('inspContinuity');
  const cons = document.getElementById('inspConservation');

  if (img) applyImageToElement(img, rec);
  if (meta) meta.textContent = rec.region + ' · ' + rec.era;
  if (status) status.textContent = rec.status;
  if (cat) cat.textContent = rec.category;
  if (title) title.textContent = rec.title;
  if (sig) {
    const paras = Array.isArray(rec.significance) ? rec.significance : [rec.summary];
    sig.innerHTML = paras.map((p) => '<p>' + escapeXml(p) + '</p>').join('');
  }
  if (pat) pat.textContent = rec.patronage || 'Regional & Community Heritage';
  if (mat) mat.textContent = rec.materials || 'Traditional Local Materials';
  if (form) form.textContent = rec.form || rec.category;
  if (cont) cont.textContent = rec.continuity || 'Documented living cultural record';
  if (cons) cons.textContent = rec.conservation || 'Protected under national and community preservation initiatives.';

  updateZoomTransform();
  updateInspectorSaveButton();

  const modal = document.getElementById('inspectorModal');
  if (modal) modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeInspector() {
  const modal = document.getElementById('inspectorModal');
  if (modal) modal.classList.add('hidden');
  state.inspectorId = null;
  document.body.style.overflow = '';
}

function updateSavedBadge() {
  const count = Object.keys(savedMap).length;
  const navCount = document.getElementById('savedCountNav');
  if (navCount) navCount.textContent = String(count);
}

function toggleSaved(id) {
  const rec = getRecordById(id);
  if (!rec) return;
  if (Object.prototype.hasOwnProperty.call(savedMap, id)) {
    delete savedMap[id];
    showToast('Removed from Saved Dossier');
  } else {
    savedMap[id] = '';
    showToast('Saved to Dossier: ' + rec.title);
  }
  persistSaved();
  updateSavedBadge();
  renderGallery();
  renderDossier();
  updateInspectorSaveButton();
}

function renderDossier() {
  const list = document.getElementById('dossierList');
  if (!list) return;

  const ids = Object.keys(savedMap);
  if (ids.length === 0) {
    list.innerHTML =
      '<div class="py-12 text-center space-y-2 border border-azure/20 bg-obsidian/60 px-4">' +
        '<div class="font-display text-base text-ivory">Your dossier is empty</div>' +
        '<p class="text-xs text-stone leading-relaxed">Bookmark any heritage site in the Collection to collect records and save personal research notes.</p>' +
      '</div>';
    return;
  }

  list.innerHTML = ids.map((id) => {
    const rec = getRecordById(id);
    if (!rec) return '';
    const note = savedMap[id] || '';
    return (
      '<div class="bg-obsidian border border-azure/25 p-4 space-y-3">' +
        '<div class="flex items-start gap-3">' +
          '<div class="w-16 h-12 shrink-0 overflow-hidden bg-panel border border-azure/25">' +
            '<img data-dossier-img="' + escapeXml(rec.id) + '" src="" alt="' + escapeXml(rec.title) + '" class="w-full h-full object-cover" />' +
          '</div>' +
          '<div class="min-w-0 flex-1">' +
            '<div class="font-display font-semibold text-sm text-ivory truncate">' + escapeXml(rec.title) + '</div>' +
            '<div class="font-mono text-[10px] text-stone mt-0.5">' + escapeXml(rec.region) + ' &middot; ' + escapeXml(rec.era) + '</div>' +
          '</div>' +
        '</div>' +
        '<textarea data-note-id="' + escapeXml(rec.id) + '" rows="2" placeholder="Add personal research notes..." ' +
          'class="w-full bg-elevated border border-azure/25 focus:border-azure px-3 py-2 text-xs text-ivory placeholder:text-stone/60 focus:outline-none">' +
          escapeXml(note) +
        '</textarea>' +
        '<div class="flex items-center justify-between pt-1">' +
          '<button type="button" data-dossier-inspect="' + escapeXml(rec.id) + '" class="font-mono text-[11px] uppercase tracking-wider text-azure hover:text-violet">Inspect &rarr;</button>' +
          '<button type="button" data-dossier-remove="' + escapeXml(rec.id) + '" class="font-mono text-[11px] uppercase tracking-wider text-stone hover:text-ivory">Remove</button>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  ids.forEach((id) => {
    const rec = getRecordById(id);
    const img = list.querySelector('img[data-dossier-img="' + id + '"]');
    if (rec && img) applyImageToElement(img, rec);
  });

  list.querySelectorAll('textarea[data-note-id]').forEach((ta) => {
    ta.addEventListener('input', () => {
      savedMap[ta.getAttribute('data-note-id')] = ta.value;
      persistSaved();
    });
  });

  list.querySelectorAll('button[data-dossier-inspect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeDossier();
      openInspector(btn.getAttribute('data-dossier-inspect'));
    });
  });

  list.querySelectorAll('button[data-dossier-remove]').forEach((btn) => {
    btn.addEventListener('click', () => toggleSaved(btn.getAttribute('data-dossier-remove')));
  });
}

function openDossier() {
  renderDossier();
  const drawer = document.getElementById('dossierDrawer');
  if (drawer) drawer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeDossier() {
  const drawer = document.getElementById('dossierDrawer');
  if (drawer) drawer.classList.add('hidden');
  document.body.style.overflow = '';
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function exportDossierMarkdown() {
  const ids = Object.keys(savedMap);
  if (ids.length === 0) {
    showToast('Save at least one record before exporting');
    return;
  }
  const lines = ['# Sri Lanka Cultural Heritage — Saved Research Dossier', ''];
  ids.forEach((id) => {
    const rec = getRecordById(id);
    if (!rec) return;
    lines.push('## ' + rec.title);
    lines.push('- Region: ' + rec.region);
    lines.push('- Historical Era: ' + rec.era);
    lines.push('- Category: ' + rec.category);
    lines.push('- Conservation Status: ' + rec.status);
    lines.push('');
    lines.push(rec.summary);
    if (savedMap[id]) {
      lines.push('');
      lines.push('**Research Notes:** ' + savedMap[id]);
    }
    lines.push('');
    lines.push('---');
    lines.push('');
  });
  downloadFile('sri-lanka-heritage-dossier.md', lines.join('\n'), 'text/markdown;charset=utf-8');
  showToast('Exported Markdown dossier');
}

function exportDossierJson() {
  const ids = Object.keys(savedMap);
  if (ids.length === 0) {
    showToast('Save at least one record before exporting');
    return;
  }
  const payload = ids.map((id) => {
    const rec = getRecordById(id);
    if (!rec) return null;
    return {
      title: rec.title,
      category: rec.category,
      region: rec.region,
      era: rec.era,
      status: rec.status,
      summary: rec.summary,
      notes: savedMap[id] || ''
    };
  }).filter(Boolean);

  downloadFile('sri-lanka-heritage-dossier.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  showToast('Exported JSON dossier');
}
