/* ==========================================================================
   CS COLORS — Redesign Version 3 (80/20 Hybrid Edition)
   Lightweight progressive enhancement: Swatch Card, Video, Smart Form & Nav
   ========================================================================== */
(() => {
  /* 1. Sticky Header Elevation */
  const siteHeader = document.getElementById('siteHeader');
  let ticking = false;
  const onScroll = () => {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* 2. Mobile Navigation Toggle */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (navToggle && primaryNav) {
    const setNavOpen = (open) => {
      primaryNav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    };

    navToggle.addEventListener('click', () => {
      setNavOpen(!primaryNav.classList.contains('is-open'));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setNavOpen(false);
        document.querySelectorAll('.nav-dropdown.is-open').forEach((dd) => {
          dd.classList.remove('is-open');
          const btn = dd.querySelector('.nav-dropdown__toggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* 2b. Primary Nav Dropdown Toggle (Mobile + Keyboard/Click) */
  document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
    const toggleBtn = dropdown.querySelector('.nav-dropdown__toggle');
    if (!toggleBtn) return;
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains('is-open');
      dropdown.classList.toggle('is-open', willOpen);
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* 3. Hero Pantone Swatch Card (Auto-cycle + Manual Selection) */
  const SWATCHES = [
    ['#E5004F', 'E129', 'Rosso Allura AC', 'Idrosolubile · Polvere · UE / FDA'],
    ['#FFC20E', 'E102', 'Tartrazina', 'Idrosolubile · Polvere · UE / FDA'],
    ['#0091D5', 'E133', 'Blu Brillante FCF', 'Idrosolubile · Liquido · UE / FDA'],
    ['#00A651', 'E141', 'Clorofilline Rameiche', 'Naturale · Polvere · UE'],
    ['#F2552C', 'E160c', 'Estratto di Paprika', 'Naturale · Liposolubile · UE / FDA'],
  ];

  const heroSwatch = document.getElementById('heroSwatch');
  if (heroSwatch) {
    const chip = heroSwatch.querySelector('.swatch-card__chip');
    const codeEl = heroSwatch.querySelector('.swatch-card__code');
    const nameEl = heroSwatch.querySelector('.swatch-card__name');
    const specEl = heroSwatch.querySelector('.swatch-card__spec');
    const dots = [...heroSwatch.querySelectorAll('.swatch-dot')];

    let currentIndex = 0;
    let cycleTimer = null;

    const renderSwatch = (index) => {
      currentIndex = index % SWATCHES.length;
      const [hex, code, name, spec] = SWATCHES[currentIndex];
      if (chip) chip.style.setProperty('--c', hex);
      if (codeEl) codeEl.textContent = code;
      if (nameEl) nameEl.textContent = name;
      if (specEl) specEl.textContent = spec;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIndex);
      });
    };

    const startCycle = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      clearInterval(cycleTimer);
      cycleTimer = setInterval(() => {
        renderSwatch((currentIndex + 1) % SWATCHES.length);
      }, 3400);
    };

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.swatch || 0);
        renderSwatch(idx);
        startCycle();
      });
    });

    startCycle();
  }

  /* 4. Hero Spectrum Strip -> Highlight Matching Sector Card */
  let highlightTimer = null;
  const resetCatalogFilter = () => {
    const allBtn = document.querySelector('.catalog-filter[data-filter="all"]');
    if (allBtn && !allBtn.classList.contains('is-active')) {
      allBtn.click();
    }
  };

  document.querySelectorAll('.spectrum--hero a[href^="#settore-"]').forEach((bar) => {
    bar.addEventListener('click', () => {
      resetCatalogFilter();
      const targetId = bar.getAttribute('href');
      const card = targetId ? document.querySelector(targetId) : null;
      if (!card) return;

      document.querySelectorAll('.sector-card.is-highlighted').forEach((el) => {
        el.classList.remove('is-highlighted');
      });
      card.classList.add('is-highlighted');
      clearTimeout(highlightTimer);
      highlightTimer = setTimeout(() => {
        card.classList.remove('is-highlighted');
      }, 2400);
    });
  });

  /* 4b. Catalog Area Filter Bar (Prodotti page) */
  const filterBtns = [...document.querySelectorAll('.catalog-filter[data-filter]')];
  const catalogCards = [...document.querySelectorAll('#catalogGrid .sector-card')];
  if (filterBtns.length && catalogCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        catalogCards.forEach((card) => {
          const area = card.dataset.area;
          const visible = filter === 'all' || area === filter;
          card.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  /* 4c. Technical Color Table Live Search */
  const tableSearch = document.getElementById('techTableSearch');
  const techTableBody = document.querySelector('#techTable tbody');
  const techCount = document.getElementById('techTableCount');
  if (tableSearch && techTableBody) {
    const allRows = [...techTableBody.querySelectorAll('tr')];
    const dataRows = allRows.filter((tr) => !tr.classList.contains('tech-table-group-row'));
    const total = dataRows.length;
    tableSearch.addEventListener('input', () => {
      const q = tableSearch.value.trim().toLowerCase();
      let visible = 0;
      let currentGroup = null;
      let groupHasVisible = false;
      allRows.forEach((tr) => {
        if (tr.classList.contains('tech-table-group-row')) {
          if (currentGroup) currentGroup.classList.toggle('is-hidden', !!q && !groupHasVisible);
          currentGroup = tr;
          groupHasVisible = false;
          return;
        }
        const match = !q || tr.textContent.toLowerCase().includes(q);
        tr.classList.toggle('is-hidden', !match);
        if (match) {
          visible += 1;
          groupHasVisible = true;
        }
      });
      if (currentGroup) currentGroup.classList.toggle('is-hidden', !!q && !groupHasVisible);
      if (techCount) {
        techCount.textContent = q ? `${visible} di ${total} coloranti` : `${total} coloranti in tabella`;
      }
    });
  }

  /* 5. Team Video Player */
  const videoBox = document.getElementById('teamVideoBox');
  const teamVideo = document.getElementById('teamVideo');
  const playBtn = document.getElementById('teamPlayBtn');
  if (videoBox && teamVideo && playBtn) {
    const startPlayback = () => {
      videoBox.classList.add('is-playing');
      teamVideo.controls = true;
      teamVideo.play().catch(() => {});
    };
    playBtn.addEventListener('click', startPlayback);
    const poster = videoBox.querySelector('.video-frame__poster');
    if (poster) poster.addEventListener('click', startPlayback);
  }

  /* 6. Smart Pre-selection for Sector Cards & 7 Packaging Formats */
  const sectorSelect = document.getElementById('settore');
  const messageField = document.getElementById('messaggio');
  const contactSection = document.getElementById('contatti');

  document.querySelectorAll('[data-sector]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const val = trigger.getAttribute('data-sector');
      if (sectorSelect && val) {
        sectorSelect.value = val;
        sectorSelect.classList.remove('is-invalid');
      }
    });
  });

  document.querySelectorAll('.format-item[data-format]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const formatName = btn.getAttribute('data-format');
      if (sectorSelect) {
        sectorSelect.value = 'confezionamento';
        sectorSelect.classList.remove('is-invalid');
      }
      if (messageField && formatName) {
        const prefix = `Richiesta informazioni per confezionamento formato: ${formatName}.`;
        if (!messageField.value.trim()) {
          messageField.value = prefix + ' ';
        } else if (!messageField.value.includes(formatName)) {
          messageField.value = `${messageField.value.trim()}\n${prefix}`;
        }
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          if (messageField) messageField.focus({ preventScroll: true });
        }, 450);
      }
    });
  });

  /* 7. Contact Form Validation */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    const isValidField = (field) => {
      if (field.type === 'checkbox') return field.checked;
      const val = field.value.trim();
      if (!val) return false;
      if (field.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      return true;
    };

    contactForm.querySelectorAll('[required]').forEach((field) => {
      const evt = field.tagName === 'SELECT' || field.type === 'checkbox' ? 'change' : 'input';
      field.addEventListener(evt, () => {
        if (isValidField(field)) {
          field.classList.remove('is-invalid');
          const labelWrap = field.closest('.form-checkbox');
          if (labelWrap) labelWrap.classList.remove('is-invalid');
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;

      contactForm.querySelectorAll('[required]').forEach((field) => {
        const valid = isValidField(field);
        if (field.type === 'checkbox') {
          const wrap = field.closest('.form-checkbox');
          if (wrap) wrap.classList.toggle('is-invalid', !valid);
        } else {
          field.classList.toggle('is-invalid', !valid);
        }
        if (!valid && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        formFeedback.textContent = 'Completa tutti i campi obbligatori evidenziati per inviare la richiesta.';
        formFeedback.classList.add('is-error');
        firstInvalid.focus();
        return;
      }

      formFeedback.classList.remove('is-error');
      formFeedback.textContent = 'Grazie! La tua richiesta è stata registrata. Il laboratorio tecnico CS Colors ti risponderà entro 24 ore lavorative.';
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
    });
  }
})();
