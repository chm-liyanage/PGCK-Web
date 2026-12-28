'use strict';

function initDiskPointer() {
  const pointer = document.getElementById('diskPointer');
  if (!pointer) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let activated = false;
  const textSelector = 'input[type="text"], input[type="search"], input[type="url"], textarea';
  const hoverSelector = 'a, button, .heritage-card, .epoch-tab, .folklore-item, .motif-card, .pillar-btn, select';

  function updateState(target) {
    if (!target || !(target instanceof Element)) return;
    pointer.classList.remove('is-hover', 'is-invert', 'is-caret');
    if (target.closest(textSelector)) {
      pointer.classList.add('is-caret');
    } else if (target.closest('.btn-gold')) {
      pointer.classList.add('is-invert');
    } else if (target.closest(hoverSelector)) {
      pointer.classList.add('is-hover');
    }
  }

  document.addEventListener('mousemove', (e) => {
    if (!activated) {
      activated = true;
      document.body.classList.add('disk-cursor-active');
    }
    pointer.style.opacity = '1';
    pointer.style.transform = 'translate3d(' + e.clientX + 'px, ' + e.clientY + 'px, 0) translate(-50%, -50%)';
    updateState(e.target);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    pointer.style.opacity = '0';
  });
}

function initScrollTracking() {
  const bar = document.getElementById('scrollProgressBar');
  window.addEventListener('scroll', () => {
    if (!bar) return;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    bar.style.width = pct + '%';
  }, { passive: true });

  const sections = ['overview', 'collection', 'chronology', 'folklore']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActiveSection = (id) => {
    document.querySelectorAll('a[data-nav-section]').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('data-nav-section') === id);
    });
    document.querySelectorAll('a[data-dock-section]').forEach((a) => {
      const isAct = a.getAttribute('data-dock-section') === id;
      a.classList.toggle('text-ivory', isAct);
      a.classList.toggle('text-stone', !isAct);
      const dia = a.querySelector('.dock-diamond');
      if (dia) dia.classList.toggle('hidden', !isAct);
    });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: '-35% 0px -50% 0px' });

    sections.forEach((sec) => io.observe(sec));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  try {

    renderHeroPillar();
    renderCategoryPills();
    renderGallery();
    renderChronology();
    renderFolklore();
    updateSavedBadge();
    initDiskPointer();
    initScrollTracking();

    loadAllArchivalPhotography();

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.search = searchInput.value;
        renderGallery();
      });
    }

    const statusSelect = document.getElementById('statusSelect');
    if (statusSelect) {
      statusSelect.addEventListener('change', () => {
        state.status = statusSelect.value;
        renderGallery();
      });
    }

    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.search = '';
        state.category = 'All';
        state.status = 'All';
        if (searchInput) searchInput.value = '';
        if (statusSelect) statusSelect.value = 'All';
        renderCategoryPills();
        renderGallery();
      });
    }

    const mobileDrawer = document.getElementById('mobileMenuDrawer');
    const openMobile = () => { if (mobileDrawer) mobileDrawer.classList.remove('hidden'); };
    const closeMobile = () => { if (mobileDrawer) mobileDrawer.classList.add('hidden'); };

    const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
    bind('mobileMenuBtn', openMobile);
    bind('closeMobileMenuBtn', closeMobile);
    if (mobileDrawer) {
      mobileDrawer.addEventListener('click', (e) => { if (e.target === mobileDrawer) closeMobile(); });
      mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => link.addEventListener('click', closeMobile));
    }
    bind('mobileOpenDossierBtn', () => { closeMobile(); openDossier(); });
    bind('mobileOpenAddBtn', () => { closeMobile(); openAddModal(); });

    bind('openDossierBtn', openDossier);
    bind('closeDossierBtn', closeDossier);
    const dossierDrawer = document.getElementById('dossierDrawer');
    if (dossierDrawer) {
      dossierDrawer.addEventListener('click', (e) => { if (e.target === dossierDrawer) closeDossier(); });
    }
    bind('exportMdBtn', exportDossierMarkdown);
    bind('exportJsonBtn', exportDossierJson);

    bind('closeInspectorBtn', closeInspector);
    bind('inspCloseFooterBtn', closeInspector);
    bind('inspSaveBtn', () => { if (state.inspectorId) toggleSaved(state.inspectorId); });
    bind('zoomInBtn', () => { state.zoom = Math.min(3, +(state.zoom + 0.4).toFixed(1)); updateZoomTransform(); });
    bind('zoomOutBtn', () => {
      state.zoom = Math.max(1, +(state.zoom - 0.4).toFixed(1));
      if (state.zoom === 1) { state.panX = 0; state.panY = 0; }
      updateZoomTransform();
    });
    bind('zoomResetBtn', () => { state.zoom = 1; state.panX = 0; state.panY = 0; updateZoomTransform(); });

    const inspectorModal = document.getElementById('inspectorModal');
    if (inspectorModal) {
      inspectorModal.addEventListener('click', (e) => { if (e.target === inspectorModal) closeInspector(); });
    }

    const zoomStage = document.getElementById('zoomStage');
    if (zoomStage) {
      zoomStage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        state.zoom = Math.min(3, Math.max(1, +(state.zoom + delta).toFixed(2)));
        if (state.zoom === 1) { state.panX = 0; state.panY = 0; }
        updateZoomTransform();
      }, { passive: false });

      zoomStage.addEventListener('mousedown', (e) => {
        if (state.zoom <= 1) return;
        state.isDragging = true;
        state.dragStartX = e.clientX - state.panX;
        state.dragStartY = e.clientY - state.panY;
      });

      window.addEventListener('mousemove', (e) => {
        if (!state.isDragging) return;
        state.panX = e.clientX - state.dragStartX;
        state.panY = e.clientY - state.dragStartY;
        updateZoomTransform();
      });

      window.addEventListener('mouseup', () => { state.isDragging = false; });
    }

    const addModal = document.getElementById('addRecordModal');
    const addForm = document.getElementById('addRecordForm');
    const addErr = document.getElementById('addFormError');

    function openAddModal() {
      if (addErr) addErr.classList.add('hidden');
      if (addModal) addModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
    function closeAddModal() {
      if (addModal) addModal.classList.add('hidden');
      document.body.style.overflow = '';
    }

    bind('openAddModalBtn', openAddModal);
    bind('closeAddModalBtn', closeAddModal);
    bind('cancelAddModalBtn', closeAddModal);
    if (addModal) {
      addModal.addEventListener('click', (e) => { if (e.target === addModal) closeAddModal(); });
    }

    if (addForm) {
      addForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = (document.getElementById('recTitle').value || '').trim();
        const category = document.getElementById('recCategory').value;
        const status = document.getElementById('recStatus').value;
        const region = (document.getElementById('recRegion').value || '').trim();
        const era = (document.getElementById('recEra').value || '').trim();
        const summary = (document.getElementById('recSummary').value || '').trim();
        const photo = (document.getElementById('recPhoto').value || '').trim();

        if (!title || !region || !era || !summary) {
          if (addErr) {
            addErr.textContent = 'Please complete all required fields before logging this record.';
            addErr.classList.remove('hidden');
          }
          return;
        }

        const newRec = {
          id: 'custom-' + Date.now(),
          title,
          category,
          region,
          era,
          status,
          customPhoto: photo,
          summary,
          significance: [summary],
          patronage: 'Community Preservation Contributor',
          materials: 'Documented Regional Heritage',
          form: category,
          continuity: 'Logged via the open community preservation ledger',
          conservation: 'Submitted for ongoing public documentation and cultural stewardship.'
        };

        customRecords.unshift(newRec);
        persistCustom();
        addForm.reset();
        closeAddModal();
        renderGallery();
        showToast('Record added: ' + title);
      });
    }

    bind('backToTopBtn', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeInspector();
        closeDossier();
        closeAddModal();
        closeMobile();
      }
    });
  } catch (err) {

  }
});
