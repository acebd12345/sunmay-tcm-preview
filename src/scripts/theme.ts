const STORAGE_KEY = 'sunmay-theme';
type ThemeMode = 'day' | 'night';

const root = document.documentElement;
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function getTimeBasedTheme(): ThemeMode {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? 'day' : 'night';
}

function getCurrentTheme(): ThemeMode {
  return root.dataset.theme === 'night' ? 'night' : 'day';
}

function syncToggleButtons(theme: ThemeMode): void {
  const isNight = theme === 'night';
  const isEn = root.lang?.toLowerCase().startsWith('en');
  const nextLabel = isEn
    ? isNight
      ? 'Switch to daytime mode'
      : 'Switch to nighttime mode'
    : isNight
      ? '切換至日間模式'
      : '切換至夜間模式';

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isNight));
    btn.setAttribute('aria-label', nextLabel);
    btn.setAttribute('title', nextLabel);
  });
}

async function preloadTargetArt(target: ThemeMode): Promise<void> {
  const imgs = Array.from(
    document.querySelectorAll<HTMLImageElement>(`img[data-theme-art="${target}"]`)
  );
  if (imgs.length === 0) return;

  // Trigger eager decode of hidden counterpart artwork so crossfade never flashes
  const tasks = imgs.map(async (img) => {
    if (img.loading === 'lazy') {
      img.loading = 'eager';
    }
    if (img.complete && img.naturalWidth > 0) {
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      return;
    }
    await new Promise<void>((resolve) => {
      const done = () => resolve();
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  });

  await Promise.race([
    Promise.all(tasks),
    new Promise<void>((resolve) => window.setTimeout(resolve, 650)),
  ]);
}

let transitionTimer: number | undefined;
let isSwitching = false;

async function applyTheme(next: ThemeMode, persist: boolean): Promise<void> {
  if (isSwitching) return;
  isSwitching = true;

  try {
    await preloadTargetArt(next);

    if (!reducedMotionQuery.matches) {
      root.classList.add('is-theme-transitioning');
    }

    root.dataset.theme = next;
    root.style.colorScheme = next === 'night' ? 'dark' : 'light';
    syncToggleButtons(next);

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage quota / privacy mode failures
      }
    }

    if (transitionTimer !== undefined) {
      window.clearTimeout(transitionTimer);
    }
    if (!reducedMotionQuery.matches) {
      transitionTimer = window.setTimeout(() => {
        root.classList.remove('is-theme-transitioning');
      }, 1300);
    }
  } finally {
    isSwitching = false;
  }
}

export function initThemeController(): void {
  syncToggleButtons(getCurrentTheme());

  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next: ThemeMode = getCurrentTheme() === 'night' ? 'day' : 'night';
      void applyTheme(next, true);
    });
  });

  // Follow local clock (06:00-18:00 day / 18:00-06:00 night) when user has not set a manual preference
  const syncAutoTimeTheme = () => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    if (saved !== 'day' && saved !== 'night') {
      const target = getTimeBasedTheme();
      if (target !== getCurrentTheme()) {
        void applyTheme(target, false);
      }
    }
  };

  window.setInterval(syncAutoTimeTheme, 60_000);

  // Pause subtle nighttime motion when tab is hidden or outside viewport
  const ambientEls = Array.from(document.querySelectorAll<HTMLElement>('[data-night-ambient]'));
  const syncVisibility = () => {
    const hidden = document.hidden;
    ambientEls.forEach((el) => el.classList.toggle('is-tab-hidden', hidden));
    if (!hidden) {
      syncAutoTimeTheme();
    }
  };
  document.addEventListener('visibilitychange', syncVisibility);
  syncVisibility();

  if (ambientEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
        });
      },
      { threshold: 0.02 }
    );
    ambientEls.forEach((el) => observer.observe(el));
  }
}

initThemeController();
