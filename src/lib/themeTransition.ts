export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'dcsv_theme_v1';
/** Default circular View Transition duration (synced with globals.css --theme-vt-duration: 520ms). */
export const THEME_TRANSITION_DURATION_MS = 520;

interface ViewTransitionLike {
  finished?: Promise<unknown>;
  skipTransition?: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

let activeThemeTransition: ViewTransitionLike | null = null;
let pendingTheme: ThemeMode | null = null;

export function getThemeColorHex(theme: ThemeMode): string {
  return theme === 'dark' ? '#111318' : '#FAF7F0';
}

export function updateMetaThemeColor(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const color = getThemeColorHex(theme);
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', color);
  });
}

export function runThemeViewTransition(options: {
  triggerEl?: HTMLElement | null;
  applyDomAndReact: (next: ThemeMode, animateIcon: boolean) => void;
}): ThemeMode {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return 'light';
  }

  const root = document.documentElement;
  const current: ThemeMode =
    pendingTheme ?? (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  const next: ThemeMode = current === 'dark' ? 'light' : 'dark';

  let el: HTMLElement | null =
    options.triggerEl && typeof options.triggerEl.getBoundingClientRect === 'function'
      ? options.triggerEl
      : null;

  if (
    !el &&
    document.activeElement instanceof HTMLElement &&
    document.activeElement.matches('[data-testid="theme-toggle-btn"]')
  ) {
    el = document.activeElement;
  }

  const rect = el ? el.getBoundingClientRect() : null;
  const hasRect = Boolean(rect && (rect.width > 0 || rect.height > 0));
  const x = hasRect && rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = hasRect && rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.style.setProperty('--theme-vt-x', `${Math.round(x * 100) / 100}px`);
  root.style.setProperty('--theme-vt-y', `${Math.round(y * 100) / 100}px`);
  root.style.setProperty('--theme-vt-r', `${Math.ceil(radius)}px`);

  const commit = (animateIcon: boolean) => {
    root.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    updateMetaThemeColor(next);
    options.applyDomAndReact(next, animateIcon);
  };

  const reducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const docWithVt = document as DocumentWithViewTransition;

  if (reducedMotion || typeof docWithVt.startViewTransition !== 'function') {
    pendingTheme = null;
    commit(false);
    return next;
  }

  if (activeThemeTransition) {
    try {
      activeThemeTransition.skipTransition?.();
    } catch {
      // ignore skip errors
    }
  }

  pendingTheme = next;
  root.classList.add('theme-vt-active');

  let vt: ViewTransitionLike;
  try {
    vt = docWithVt.startViewTransition(() => {
      commit(true);
    });
  } catch {
    root.classList.remove('theme-vt-active');
    activeThemeTransition = null;
    pendingTheme = null;
    commit(false);
    return next;
  }

  activeThemeTransition = vt;
  const cleanup = () => {
    if (activeThemeTransition === vt) {
      root.classList.remove('theme-vt-active');
      activeThemeTransition = null;
      pendingTheme = null;
    }
  };

  if (vt && vt.finished && typeof vt.finished.finally === 'function') {
    vt.finished.catch(() => {}).finally(cleanup);
  } else {
    cleanup();
  }

  return next;
}
