// Shared Mobile Content Strategy interactions across Concepts A, B, and C

export function initMobileUx(): void {
  // 1. Scroll-triggered Sticky Mobile Bottom Action Bar (appears after Hero leaves viewport)
  const actionBar = document.getElementById('mobileActionBar');
  const hero = document.querySelector<HTMLElement>('main section[class^="hero-"]');

  if (actionBar && hero && 'IntersectionObserver' in window) {
    const syncBar = (visible: boolean) => {
      actionBar.classList.toggle('is-visible', visible);
      document.body.classList.toggle('has-mobile-bar-visible', visible);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const passedHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 120;
        syncBar(passedHero);
      },
      { threshold: 0.02 }
    );
    observer.observe(hero);

    // Fallback check on initial load if landed via hash link below hero
    const rect = hero.getBoundingClientRect();
    if (rect.bottom < 120) {
      syncBar(true);
    }
  }

  // 2. Mobile Tabbed Physician Switcher
  const docTabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-doc-tab]'));
  const docPanels = Array.from(document.querySelectorAll<HTMLElement>('[data-doc-panel]'));

  const activateDoctor = (targetId: string) => {
    docTabs.forEach((tab) => {
      const match = tab.getAttribute('data-doc-tab') === targetId;
      tab.classList.toggle('is-active', match);
      tab.setAttribute('aria-selected', String(match));
    });
    docPanels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.classList.toggle('is-mobile-active', match);
    });
  };

  if (docTabs.length > 0 && docPanels.length > 0) {
    docTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-doc-tab');
        if (target) activateDoctor(target);
      });
    });

    // Activate matching tab if user clicks #doctor-lee or #doctor-dong from drawer or hash
    const handleHashDoc = () => {
      const h = window.location.hash.replace('#', '');
      if (h === 'doctor-lee' || h === 'doctor-dong') {
        activateDoctor(h);
      }
    };
    window.addEventListener('hashchange', handleHashDoc);
    document.querySelectorAll<HTMLAnchorElement>('a[href$="#doctor-lee"], a[href$="#doctor-dong"]').forEach((link) => {
      link.addEventListener('click', () => {
        const h = link.getAttribute('href')?.split('#')[1];
        if (h === 'doctor-lee' || h === 'doctor-dong') {
          activateDoctor(h);
        }
      });
    });
    handleHashDoc();
  }

  // 3. Mobile 1-Card Swipeable Testimonial Carousel + Read-More Expand
  const track = document.querySelector<HTMLElement>('[data-m-testi-track]');
  const dotsWrap = document.querySelector<HTMLElement>('[data-m-testi-dots]');
  const prevBtn = document.querySelector<HTMLButtonElement>('[data-m-testi-prev]');
  const nextBtn = document.querySelector<HTMLButtonElement>('[data-m-testi-next]');

  if (track && dotsWrap) {
    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-m-testi-card]'));
    const total = cards.length;

    // Build pagination dots up to max 6 visible slides or exact slide count (show clean dots for each card)
    const dots: HTMLButtonElement[] = [];
    dotsWrap.innerHTML = '';
    cards.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `m-testi-dot ${idx === 0 ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `第 ${idx + 1} 則評價`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    let activeIdx = 0;

    function goToSlide(idx: number): void {
      const clamped = Math.max(0, Math.min(total - 1, idx));
      activeIdx = clamped;
      const target = cards[clamped];
      if (!target || !track) return;
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
      updateDots(clamped);
    }

    function updateDots(idx: number): void {
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= total - 1;
    }

    prevBtn?.addEventListener('click', () => goToSlide(activeIdx - 1));
    nextBtn?.addEventListener('click', () => goToSlide(activeIdx + 1));

    let scrollTimer: number | undefined;
    track.addEventListener(
      'scroll',
      () => {
        if (scrollTimer !== undefined) window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          const w = track.clientWidth || 1;
          const idx = Math.round(track.scrollLeft / w);
          activeIdx = Math.max(0, Math.min(total - 1, idx));
          updateDots(activeIdx);
        }, 70);
      },
      { passive: true }
    );

    // Inline quote expand for long reviews on mobile
    cards.forEach((card) => {
      const quoteEl = card.querySelector<HTMLElement>('[data-m-testi-quote]');
      const expandBtn = card.querySelector<HTMLButtonElement>('[data-m-testi-expand]');
      if (!quoteEl || !expandBtn) return;

      const textLen = (quoteEl.textContent || '').trim().length;
      if (textLen < 78) {
        expandBtn.style.display = 'none';
      }

      expandBtn.addEventListener('click', () => {
        const expanded = quoteEl.classList.toggle('is-expanded');
        expandBtn.textContent = expanded ? '收合' : '展開閱讀';
      });
    });

    updateDots(0);
  }

  // 4. Mobile Collapsible Diagnostic Specs (Concept C About)
  const specsBtn = document.querySelector<HTMLButtonElement>('[data-m-specs-toggle]');
  const specsWrap = document.querySelector<HTMLElement>('[data-m-specs-wrap]');
  if (specsBtn && specsWrap) {
    specsBtn.addEventListener('click', () => {
      const open = specsWrap.classList.toggle('is-open');
      specsBtn.setAttribute('aria-expanded', String(open));
      const sign = specsBtn.querySelector('[data-m-specs-sign]');
      if (sign) sign.textContent = open ? '−' : '+';
    });
  }
}

initMobileUx();
