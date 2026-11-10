/* CS Colors — Home interactions */
(() => {
  const SECTORS = [
    { id: 'alimentari', url: 'coloranti-alimentari-industriali.html', name: 'Coloranti alimentari', area: 'Food & Beverage', c: '#E5004F', ink: '#fff', code: 'E129', apps: ['Pasticceria', 'Gelato', 'Bevande', 'Liquori', 'Caramelle', 'Confetti', 'Integratori', 'Prodotti da forno'] },
    { id: 'petfood', url: 'coloranti-per-pet-food.html', name: 'Pet food', area: 'Food & Beverage', c: '#F2552C', ink: '#fff', code: 'E110', apps: ['Crocchette', 'Snack', 'Umido', 'Premi e biscotti'] },
    { id: 'holi', url: 'holi-colors.html', name: 'Holi colors', area: 'Eventi', c: '#F7931E', ink: '#121212', code: 'HOLI', apps: ['Color run', 'Eventi', 'Festival', 'Polveri atossiche'] },
    { id: 'candele', url: 'coloranti-per-cera-candele.html', name: 'Cere e candele', area: 'Industria tecnica', c: '#FFC20E', ink: '#121212', code: 'SOLV', apps: ['Paraffina', 'Cera di soia', 'Cera d’api', 'Gel'] },
    { id: 'pesca', url: 'coloranti-per-esche.html', name: 'Pesca e boilies', area: 'Agro & Outdoor', c: '#8DC63F', ink: '#121212', code: 'FISH', apps: ['Boilies', 'Pasture', 'Esche', 'Pellet'] },
    { id: 'insetticidi', url: 'coloranti-per-insetticida-e-esche-rodenticide.html', name: 'Insetticidi ed esche', area: 'Agro & Outdoor', c: '#00A651', ink: '#fff', code: 'AGRO', apps: ['Esche rodenticide', 'Insetticidi', 'Granulari', 'Segnalazione'] },
    { id: 'detergenti', url: 'coloranti-per-detergenti.html', name: 'Detergenti', area: 'Personal & Home care', c: '#00B2A9', ink: '#fff', code: 'DET', apps: ['Detersivi piatti', 'Bucato', 'Superfici', 'Ammorbidenti', 'Saponi'] },
    { id: 'auto', url: 'coloranti-per-liquidi-auto.html', name: 'Liquidi auto', area: 'Industria tecnica', c: '#0091D5', ink: '#fff', code: 'AUTO', apps: ['Antigelo', 'Lavavetri', 'Liquidi refrigeranti', 'AdBlue'] },
    { id: 'inchiostri', url: 'coloranti-per-inchiostri.html', name: 'Inchiostri', area: 'Industria tecnica', c: '#2E3192', ink: '#fff', code: 'INK', apps: ['Inchiostri base acqua', 'Base solvente', 'Timbri', 'Marcatura'] },
    { id: 'tessile', url: 'coloranti-per-tessile-tintoria.html', name: 'Tessile e tintoria', area: 'Industria tecnica', c: '#662D91', ink: '#fff', code: 'TEX', apps: ['Fibre naturali', 'Sintetiche', 'Tintoria', 'Stampa tessile'] },
    { id: 'cosmetica', url: 'coloranti-per-cosmetica.html', name: 'Cosmetica', area: 'Personal & Home care', c: '#C2188B', ink: '#fff', code: 'CI', apps: ['Saponi', 'Shampoo', 'Bagnoschiuma', 'Sali da bagno', 'Make-up'] },
  ];

  /* ---------- Header scroll (optimized with rAF) ---------- */
  const header = document.getElementById('header');
  let isScrolled = false;
  let scrollTicking = false;
  const updateHeaderScroll = () => {
    const scrolled = window.scrollY > 10;
    if (scrolled !== isScrolled) {
      isScrolled = scrolled;
      if (header) header.classList.toggle('is-scrolled', isScrolled);
    }
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(updateHeaderScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  updateHeaderScroll();

  /* ---------- Smooth anchor scroll on click ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#' || href === '#!') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerH = header ? header.offsetHeight : 76;
      const subnav = document.querySelector('.subnav');
      const subnavH = subnav ? subnav.offsetHeight : 0;
      const offset = headerH + subnavH + 20;
      const targetY = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      history.pushState(null, null, href);
    }
  });

  /* ---------- Mega menu ---------- */
  const mega = document.querySelector('.has-mega');
  const desktop = () => window.matchMedia('(min-width: 1101px)').matches;
  if (mega) {
  const megaBtn = mega.querySelector('.nav__link');
  const setMega = (open) => { mega.classList.toggle('is-open', open); megaBtn.setAttribute('aria-expanded', open); };
  let megaTimer;
  mega.addEventListener('mouseenter', () => { if (desktop()) { clearTimeout(megaTimer); setMega(true); } });
  mega.addEventListener('mouseleave', () => { if (desktop()) megaTimer = setTimeout(() => setMega(false), 150); });
  megaBtn.addEventListener('click', () => setMega(!mega.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMega(false); });
  document.addEventListener('click', (e) => { if (desktop() && !mega.contains(e.target)) setMega(false); });
  }

  /* ---------- Mobile nav ---------- */
  const burger = document.getElementById('burger');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = '';
  }));
  }

  /* ---------- Sector strip ---------- */
  const strip = document.getElementById('strip');
  if (strip) {
  strip.innerHTML = SECTORS.map((s, i) => `
    <article class="panel${i === 0 ? ' is-active' : ''}" role="listitem" tabindex="0"
      style="--c:${s.c};--ink-c:${s.ink}" data-i="${i}" aria-label="${s.name}">
      <span class="panel__num">${String(i + 1).padStart(2, '0')}</span>
      <span class="panel__label">${s.name}</span>
      <div class="panel__content">
        <div class="panel__top"><span>${String(i + 1).padStart(2, '0')} / 11</span><span>${s.area}</span></div>
        <div>
          <h3 class="panel__title">${s.name}</h3>
          <ul class="panel__apps">${s.apps.map(a => `<li>${a}</li>`).join('')}</ul>
          <a href="${s.url || '#'}" class="panel__cta">Esplora il settore <span aria-hidden="true">→</span></a>
          <p class="panel__hex">${s.c.toUpperCase()} · ${s.code}</p>
        </div>
      </div>
    </article>`).join('');

  const panels = [...strip.children];
  const activate = (p) => panels.forEach(x => x.classList.toggle('is-active', x === p));
  panels.forEach(p => {
    p.addEventListener('mouseenter', () => { if (window.matchMedia('(min-width: 861px)').matches) activate(p); });
    p.addEventListener('click', () => activate(p));
    p.addEventListener('focus', () => activate(p));
    p.addEventListener('keydown', (e) => {
      const i = +p.dataset.i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); panels[(i + 1) % panels.length].focus(); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); panels[(i - 1 + panels.length) % panels.length].focus(); }
    });
  });
  }

  /* ---------- Hero swatch cycle ---------- */
  const HERO = [
    ['#E5004F', 'E129', 'Rosso Allura AC', 'Idrosolubile · Polvere · UE / FDA'],
    ['#FFC20E', 'E102', 'Tartrazina', 'Idrosolubile · Polvere · UE / FDA'],
    ['#0091D5', 'E133', 'Blu brillante FCF', 'Idrosolubile · Liquido · UE / FDA'],
    ['#00A651', 'E141', 'Clorofilline rameiche', 'Naturale · Polvere · UE'],
    ['#F2552C', 'E160c', 'Estratto di paprika', 'Naturale · Liposolubile · UE / FDA'],
  ];
  const hs = document.getElementById('heroSwatch');
  if (hs && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let k = 0;
    setInterval(() => {
      k = (k + 1) % HERO.length;
      const [c, code, name, spec] = HERO[k];
      hs.querySelector('.swatch-card__chip').style.setProperty('--c', c);
      hs.querySelector('.swatch-card__code').textContent = code;
      hs.querySelector('strong').textContent = name;
      hs.querySelector('.swatch-card__spec').textContent = spec;
    }, 3200);
  }


  /* ---------- People video ---------- */
  const videoBox = document.getElementById('peopleVideoBox');
  const peopleVideo = document.getElementById('peopleVideo');
  const playBtn = document.getElementById('peoplePlayBtn');
  if (videoBox && peopleVideo && playBtn) {
    const startVideo = () => {
      videoBox.classList.add('is-playing');
      peopleVideo.controls = true;
      peopleVideo.play().catch(() => {});
    };
    playBtn.addEventListener('click', startVideo);
    const posterImg = videoBox.querySelector('.people__poster');
    if (posterImg) posterImg.addEventListener('click', startVideo);
  }

  /* ---------- Contact form ---------- */
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('contactFormMsg');
  if (contactForm && contactMsg) {
    const validateField = (f) => {
      if (f.type === 'checkbox') return f.checked;
      const val = f.value.trim();
      if (!val) return false;
      if (f.type === 'email') return /^\S+@\S+\.\S+$/.test(val);
      return true;
    };
    contactForm.querySelectorAll('[required]').forEach((f) => {
      const evt = (f.tagName === 'SELECT' || f.type === 'checkbox') ? 'change' : 'input';
      f.addEventListener(evt, () => {
        if (validateField(f)) f.classList.remove('is-invalid');
      });
    });
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;
      contactForm.querySelectorAll('[required]').forEach((f) => {
        const bad = !validateField(f);
        f.classList.toggle('is-invalid', bad);
        if (bad) ok = false;
      });
      if (!ok) {
        contactMsg.textContent = 'Completa tutti i campi obbligatori per inviare la richiesta.';
        contactMsg.classList.add('is-error');
        return;
      }
      contactMsg.classList.remove('is-error');
      contactMsg.textContent = 'Grazie! La tua richiesta è stata inviata. Un tecnico ti ricontatterà entro 24 ore lavorative.';
      contactForm.querySelector('button[type="submit"]').disabled = true;
    });
  }

  /* ---------- Reveal + counters ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: .15 });
  document.querySelectorAll('.reveal, .step').forEach(el => io.observe(el));

  const cio = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * e).toLocaleString('it-IT');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: .6 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
})();
