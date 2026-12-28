(function () {
  'use strict';
  const root = document.getElementById('overlaysRoot');
  if (!root) return;
  root.innerHTML = `<div id="inspectorModal" class="fixed inset-0 z-50 hidden bg-obsidian/96 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="inspTitle">
    <div class="w-full h-full grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">

      <div class="lg:col-span-6 bg-obsidian flex flex-col min-h-[46vh] lg:h-full border-b lg:border-b-0 lg:border-r border-azure/25">
        <div id="zoomStage" class="relative flex-1 overflow-hidden flex items-center justify-center bg-obsidian select-none p-4">
          <div id="zoomLayer" class="relative w-full h-full flex items-center justify-center transition-transform duration-150 ease-out origin-center">
            <img id="inspectorImg" src="" alt="" class="max-w-full max-h-[38vh] lg:max-h-[80vh] object-contain pointer-events-none select-none" />
          </div>
        </div>

        <div class="px-4 sm:px-6 py-3 bg-elevated border-t border-azure/20 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-1.5">
            <button id="zoomOutBtn" type="button" aria-label="Zoom Out" class="px-3 py-1.5 bg-panel border border-azure/35 hover:border-azure text-ivory font-mono text-xs">&minus;</button>
            <span id="zoomReadout" class="px-3 py-1.5 bg-obsidian border border-azure/20 font-mono text-xs text-azure">100%</span>
            <button id="zoomInBtn" type="button" aria-label="Zoom In" class="px-3 py-1.5 bg-panel border border-azure/35 hover:border-azure text-ivory font-mono text-xs">+</button>
            <button id="zoomResetBtn" type="button" class="px-3 py-1.5 bg-panel border border-white/15 hover:border-azure text-stone hover:text-ivory font-mono text-[11px] uppercase ml-1">Reset</button>
          </div>
          <span class="font-mono text-[10px] text-stone uppercase tracking-wider">Archival Photography · Wikimedia Commons</span>
        </div>
      </div>

      <div class="lg:col-span-6 bg-elevated flex flex-col lg:h-full lg:overflow-hidden">

        <div class="px-6 sm:px-8 py-4 border-b border-azure/20 flex items-center justify-between gap-4 bg-elevated shrink-0">
          <div class="flex flex-wrap items-center gap-2.5">
            <span id="inspMeta" class="font-mono text-xs text-stone uppercase tracking-wider"></span>
            <span id="inspStatus" class="px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider border border-gold/50 text-champagne bg-gold/10"></span>
          </div>
          <button id="closeInspectorBtn" type="button" aria-label="Close Inspector" class="p-2 text-stone hover:text-ivory border border-azure/25 hover:border-azure transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div class="flex-1 lg:overflow-y-auto px-6 sm:px-8 py-6 sm:py-8 space-y-8">
          <div>
            <div id="inspCategory" class="font-mono text-xs uppercase tracking-[0.16em] text-azure"></div>
            <h2 id="inspTitle" class="font-display font-bold text-2xl sm:text-3xl text-ivory mt-1.5"></h2>
          </div>

          <div class="space-y-3.5">
            <h3 class="font-mono text-xs uppercase tracking-widest text-azure">Architectural &amp; Cultural Significance</h3>
            <div id="inspSignificance" class="space-y-4 text-sm sm:text-[15px] text-ivory/85 leading-relaxed">

            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div class="bg-obsidian border border-azure/20 p-4">
              <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Patronage &amp; Origin</div>
              <div id="inspPatronage" class="text-sm text-ivory mt-1.5 leading-snug"></div>
            </div>
            <div class="bg-obsidian border border-azure/20 p-4">
              <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Primary Materials</div>
              <div id="inspMaterials" class="text-sm text-ivory mt-1.5 leading-snug"></div>
            </div>
            <div class="bg-obsidian border border-azure/20 p-4">
              <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Architectural Form</div>
              <div id="inspForm" class="text-sm text-ivory mt-1.5 leading-snug"></div>
            </div>
            <div class="bg-obsidian border border-azure/20 p-4">
              <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Living Continuity</div>
              <div id="inspContinuity" class="text-sm text-ivory mt-1.5 leading-snug"></div>
            </div>
          </div>

          <div class="bg-obsidian border-l-2 border-violet p-4 sm:p-5 space-y-2">
            <div class="font-mono text-[11px] uppercase tracking-widest text-violet">Conservation &amp; Protection</div>
            <p id="inspConservation" class="text-sm text-stone leading-relaxed"></p>
          </div>
        </div>

        <div class="px-6 sm:px-8 py-4 border-t border-azure/20 bg-elevated flex items-center justify-between gap-4 shrink-0">
          <button id="inspSaveBtn" type="button" class="btn-gold px-5 py-2.5 text-xs">
            <span id="inspSaveBtnText">Save to Dossier</span>
          </button>
          <button id="inspCloseFooterBtn" type="button" class="font-mono text-xs uppercase tracking-wider text-stone hover:text-ivory">
            Close View
          </button>
        </div>
      </div>
    </div>
  </div>

  <div id="dossierDrawer" class="fixed inset-0 z-50 hidden bg-obsidian/80 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="dossierTitle">
    <div class="absolute top-0 right-0 w-full max-w-md h-full bg-elevated border-l border-azure/25 flex flex-col">
      <div class="px-6 py-5 border-b border-azure/20 flex items-center justify-between">
        <div>
          <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Personal Research</div>
          <h2 id="dossierTitle" class="font-display font-bold text-xl text-ivory mt-0.5">Saved Dossier</h2>
        </div>
        <button id="closeDossierBtn" type="button" aria-label="Close Saved Dossier" class="p-2 text-stone hover:text-ivory border border-azure/25 hover:border-azure">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      <div id="dossierList" class="flex-1 overflow-y-auto p-6 space-y-4">

      </div>

      <div class="p-6 border-t border-azure/20 bg-obsidian/60 grid grid-cols-2 gap-3">
        <button id="exportMdBtn" type="button" class="btn-outline-gold w-full">
          <span class="btn-outline-gold-inner w-full py-2.5 text-[11px]"><span>Export .md</span></span>
        </button>
        <button id="exportJsonBtn" type="button" class="btn-gold w-full py-2.5 text-[11px]">
          <span>Export .json</span>
        </button>
      </div>
    </div>
  </div>

  <div id="addRecordModal" class="fixed inset-0 z-50 hidden bg-obsidian/85 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="addModalTitle">
    <div class="chamfer-frame w-full max-w-xl max-h-[90vh] overflow-y-auto">
      <div class="chamfer-inner p-6 sm:p-8">
        <div class="flex items-center justify-between pb-4 mb-6 border-b border-azure/20">
          <div>
            <div class="font-mono text-[10px] uppercase tracking-widest text-azure">Community Preservation Ledger</div>
            <h2 id="addModalTitle" class="font-display font-bold text-2xl text-ivory mt-0.5">Log Heritage Record</h2>
          </div>
          <button id="closeAddModalBtn" type="button" aria-label="Close Form" class="p-2 text-stone hover:text-ivory border border-azure/25 hover:border-azure">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form id="addRecordForm" class="space-y-4" novalidate>
          <div>
            <label for="recTitle" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Site or Tradition Name *</label>
            <input id="recTitle" type="text" required placeholder="e.g., Mihintale Monastic Complex" class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="recCategory" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Category *</label>
              <select id="recCategory" class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none">
                <option value="Historic Monuments">Historic Monuments</option>
                <option value="Sacred Architecture">Sacred Architecture</option>
                <option value="Living Festivals">Living Festivals</option>
                <option value="Traditional Craftsmanship">Traditional Craftsmanship</option>
              </select>
            </div>
            <div>
              <label for="recStatus" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Conservation Status *</label>
              <select id="recStatus" class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none">
                <option value="Protected">Protected</option>
                <option value="UNESCO Listed">UNESCO Listed</option>
                <option value="Priority Watch">Priority Watch</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="recRegion" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Region *</label>
              <input id="recRegion" type="text" required placeholder="e.g., Cultural Triangle" class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none" />
            </div>
            <div>
              <label for="recEra" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Historical Era *</label>
              <input id="recEra" type="text" required placeholder="e.g., 3rd Century BCE" class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none" />
            </div>
          </div>

          <div>
            <label for="recSummary" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Significance Summary *</label>
            <textarea id="recSummary" rows="3" required placeholder="Describe the architectural, historical, or cultural importance of this heritage site..." class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none"></textarea>
          </div>

          <div>
            <label for="recPhoto" class="block font-mono text-[11px] uppercase tracking-wider text-stone mb-1.5">Optional Photograph URL</label>
            <input id="recPhoto" type="url" placeholder="https://..." class="w-full bg-obsidian border border-azure/25 focus:border-azure px-3.5 py-2.5 text-sm text-ivory focus:outline-none" />
          </div>

          <div id="addFormError" class="hidden text-xs font-mono text-violet bg-violet/10 border border-violet/35 px-3 py-2"></div>

          <div class="pt-3 flex items-center justify-end gap-3">
            <button id="cancelAddModalBtn" type="button" class="px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-stone hover:text-ivory">Cancel</button>
            <button type="submit" class="btn-gold px-6 py-2.5 text-xs"><span>Add to Collection</span></button>
          </div>
        </form>
      </div>
    </div>
  </div>
`;
})();
