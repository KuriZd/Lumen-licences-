/**
 * Comportamiento de la navegación principal (src/components/sections/Nav.astro).
 *
 * - Compactación: un centinela al inicio de la página; al salir de vista → `data-scrolled`.
 * - Sección activa: IntersectionObserver sobre las secciones enlazadas → `aria-current`.
 * - Píldora compartida: un solo elemento que se desplaza al enlace activo, al que tiene el
 *   cursor o el foco (el patrón `layoutId` de Motion, con transiciones CSS de resorte).
 * - Luz del borde: sigue la posición horizontal del cursor.
 * - Menú móvil: entrada con resorte y enlaces escalonados; salida más rápida.
 */

/** Franja del viewport que decide la sección activa: entre el 35% y el 45% de la altura. */
const SPY_ROOT_MARGIN = '-35% 0px -55% 0px';
const MENU_ENTER_MS = 405;
const MENU_EXIT_MS = 160;
const MENU_ITEM_STAGGER_MS = 30;
const MENU_ITEM_STAGGER_CAP_MS = 150;

const prefersReducedMotion = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Lee un easing de los tokens (`--ease-spring-*`), con respaldo si no existe. */
const readEasing = (token: string, fallback: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(token).trim() || fallback;

/* ---------- Compactación al hacer scroll ---------- */

const initCompaction = (nav: HTMLElement): void => {
  const sentinel = document.querySelector<HTMLElement>('[data-nav-sentinel]');
  if (!sentinel) return;
  new IntersectionObserver(([entry]) => {
    nav.toggleAttribute('data-scrolled', !entry.isIntersecting);
  }).observe(sentinel);
};

/* ---------- Píldora compartida ---------- */

interface Pill {
  /** Enlace marcado como sección activa (o null). */
  setActive: (link: HTMLAnchorElement | null) => void;
}

const initPill = (container: HTMLElement): Pill => {
  const pill = container.querySelector<HTMLElement>('[data-nav-pill]');
  const links = [...container.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  let active: HTMLAnchorElement | null = null;
  let target: HTMLAnchorElement | null = null;

  const moveTo = (link: HTMLAnchorElement | null): void => {
    if (!pill) return;
    links.forEach((item) => item.toggleAttribute('data-pill-target', item === link));
    target = link;
    if (!link) {
      pill.removeAttribute('data-visible');
      return;
    }
    // Si estaba oculta, aparece en su sitio sin viajar desde la posición anterior.
    const isAppearing = !pill.hasAttribute('data-visible');
    pill.toggleAttribute('data-instant', isAppearing);
    pill.style.setProperty('--pill-x', `${link.offsetLeft}px`);
    pill.style.setProperty('--pill-w', `${link.offsetWidth}px`);
    if (isAppearing) void pill.offsetWidth; // aplica la posición antes de mostrarla
    pill.setAttribute('data-visible', '');
  };

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isFinePointer) {
    links.forEach((link) => link.addEventListener('pointerenter', () => moveTo(link)));
    container.addEventListener('pointerleave', () => moveTo(active));
  }
  links.forEach((link) => link.addEventListener('focus', () => moveTo(link)));
  container.addEventListener('focusout', (event) => {
    if (!container.contains(event.relatedTarget as Node | null)) moveTo(active);
  });

  // Las fuentes o el tamaño de la ventana cambian anchos: recoloca sin animar.
  new ResizeObserver(() => {
    if (!target || !pill) return;
    pill.setAttribute('data-instant', '');
    pill.style.setProperty('--pill-x', `${target.offsetLeft}px`);
    pill.style.setProperty('--pill-w', `${target.offsetWidth}px`);
  }).observe(container);

  return {
    setActive: (link) => {
      const shouldFollow = target === active;
      active = link;
      if (shouldFollow) moveTo(link);
    },
  };
};

/* ---------- Sección activa ---------- */

const initScrollSpy = (nav: HTMLElement, pill: Pill | null): void => {
  const allLinks = [...nav.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const desktopLinks = [...nav.querySelectorAll<HTMLAnchorElement>('[data-nav-links] [data-nav-link]')];
  const sections = [...new Set(allLinks.map((link) => link.hash))]
    .map((hash) => document.getElementById(hash.slice(1)))
    .filter((section): section is HTMLElement => section !== null);
  const visible = new Set<string>();

  const update = (): void => {
    // La última sección (en orden del documento) dentro de la franja es la activa.
    const current = sections.filter((section) => visible.has(section.id)).at(-1)?.id ?? null;
    allLinks.forEach((link) => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pill?.setActive(desktopLinks.find((link) => link.hash === `#${current}`) ?? null);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      update();
    },
    { rootMargin: SPY_ROOT_MARGIN },
  );
  sections.forEach((section) => observer.observe(section));
};

/* ---------- Luz del borde ---------- */

const initBorderLight = (shell: HTMLElement): void => {
  if (!window.matchMedia('(hover: hover)').matches) return;
  let frame = 0;
  shell.addEventListener('pointermove', (event) => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = shell.getBoundingClientRect();
      shell.style.setProperty('--light-x', `${event.clientX - rect.left}px`);
    });
  });
};

/* ---------- Menú móvil ---------- */

const initMobileMenu = (nav: HTMLElement): void => {
  const toggle = nav.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = nav.querySelector<HTMLElement>('#mobile-menu');
  if (!toggle || !menu) return;
  const items = [...menu.querySelectorAll<HTMLElement>('[data-menu-item]')];
  let isOpen = false;
  let running: Animation[] = [];

  const cancelRunning = (): void => {
    running.forEach((animation) => animation.cancel());
    running = [];
  };

  const animateIn = (): void => {
    const isReduced = prefersReducedMotion();
    const spring = readEasing('--ease-spring-snappy', 'cubic-bezier(0.16, 1, 0.3, 1)');
    running = [
      menu.animate(
        isReduced
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [
              { opacity: 0, transform: 'translateY(-6px) scale(0.96)' },
              { opacity: 1, transform: 'none' },
            ],
        { duration: isReduced ? 150 : MENU_ENTER_MS, easing: isReduced ? 'ease-out' : spring },
      ),
    ];
    if (isReduced) return;
    items.forEach((item, index) => {
      const delay = Math.min(index * MENU_ITEM_STAGGER_MS, MENU_ITEM_STAGGER_CAP_MS);
      running.push(
        item.animate([{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }], {
          duration: MENU_ENTER_MS,
          delay,
          easing: spring,
          fill: 'backwards',
        }),
      );
    });
  };

  const animateOut = (): void => {
    const isReduced = prefersReducedMotion();
    const exit = menu.animate(
      isReduced
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { opacity: 1, transform: 'none' },
            { opacity: 0, transform: 'translateY(-4px) scale(0.98)' },
          ],
      { duration: MENU_EXIT_MS, easing: 'ease-in' },
    );
    running = [exit];
    exit.onfinish = () => {
      if (!isOpen) menu.hidden = true;
    };
  };

  const setOpen = (shouldOpen: boolean): void => {
    if (shouldOpen === isOpen) return;
    isOpen = shouldOpen;
    toggle.setAttribute('aria-expanded', String(shouldOpen));
    toggle.setAttribute('aria-label', shouldOpen ? 'Cerrar menú' : 'Abrir menú');
    // Abrir/cerrar rápido reemplaza la animación en curso: el menú nunca queda a medias.
    cancelRunning();
    if (shouldOpen) {
      menu.hidden = false;
      animateIn();
    } else {
      animateOut();
    }
  };

  toggle.addEventListener('click', () => setOpen(!isOpen));
  menu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (isOpen && !nav.contains(event.target as Node)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen) return;
    setOpen(false);
    toggle.focus();
  });
};

export const initNav = (): void => {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const shell = nav?.querySelector<HTMLElement>('.nav-shell');
  if (!nav || !shell) return;
  const linksContainer = nav.querySelector<HTMLElement>('[data-nav-links]');
  const pill = linksContainer ? initPill(linksContainer) : null;

  initCompaction(nav);
  initScrollSpy(nav, pill);
  initBorderLight(shell);
  initMobileMenu(nav);
};
