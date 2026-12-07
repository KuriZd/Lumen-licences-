/**
 * Comportamiento de las pantallas de cuenta (solo interfaz, sin backend todavía).
 *
 * - Formularios `[data-auth-form]`: validan con la API nativa y, si son válidos, muestran
 *   un aviso honesto de que el acceso aún no está disponible. Nada se envía a ningún lado.
 * - Botones `[data-auth-provider]`: mismo aviso para Google / Adobe ID.
 * - `[data-password-toggle]`: mostrar / ocultar contraseña.
 * - `[data-auth-mode]`: cambia entre contraseña y enlace mágico en el login.
 */

/** Pausa breve para que el estado de carga se perciba antes del aviso. */
const PREVIEW_DELAY_MS = 600;
const LOADING_LABEL = 'Un momento…';
const DEFAULT_PREVIEW_MESSAGE =
  'Estamos terminando el acceso a cuentas. Muy pronto podrás entrar desde aquí; mientras tanto, escríbenos y te ayudamos.';

const showNotice = (scope: ParentNode, message: string): void => {
  const notice = scope.querySelector<HTMLElement>('[data-auth-notice]');
  const text = notice?.querySelector<HTMLElement>('[data-auth-notice-text]');
  if (!notice || !text) return;
  text.textContent = message;
  notice.hidden = false;
  const allowsMotion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  notice.animate(
    allowsMotion
      ? [{ opacity: 0, transform: 'translateY(-4px)' }, { opacity: 1, transform: 'none' }]
      : [{ opacity: 0 }, { opacity: 1 }],
    { duration: 260, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  );
};

const setLoading = (button: HTMLButtonElement, isLoading: boolean): void => {
  if (isLoading) {
    button.dataset.label = button.textContent ?? '';
    button.textContent = LOADING_LABEL;
  } else if (button.dataset.label !== undefined) {
    button.textContent = button.dataset.label;
  }
  button.disabled = isLoading;
  button.setAttribute('aria-busy', String(isLoading));
};

const initForm = (form: HTMLFormElement): void => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const message = form.dataset.previewMessage ?? DEFAULT_PREVIEW_MESSAGE;
    if (!button) {
      showNotice(form, message);
      return;
    }
    setLoading(button, true);
    window.setTimeout(() => {
      setLoading(button, false);
      showNotice(form, message);
    }, PREVIEW_DELAY_MS);
  });
};

const initPasswordToggle = (toggle: HTMLButtonElement): void => {
  const input = document.getElementById(toggle.getAttribute('aria-controls') ?? '');
  if (!(input instanceof HTMLInputElement)) return;
  toggle.addEventListener('click', () => {
    const isVisible = input.type === 'password';
    input.type = isVisible ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(isVisible));
    toggle.setAttribute('aria-label', isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña');
    toggle.querySelector('.password-icon-show')?.classList.toggle('hidden', isVisible);
    toggle.querySelector('.password-icon-hide')?.classList.toggle('hidden', !isVisible);
  });
};

/**
 * Secciones `[data-mode-section="x"]` visibles solo en su modo. Las ocultas se deshabilitan
 * para que sus campos `required` no bloqueen la validación.
 */
const initModeSwitch = (form: HTMLFormElement): void => {
  const radios = form.querySelectorAll<HTMLInputElement>('input[data-auth-mode]');
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  const apply = (mode: string): void => {
    form.querySelectorAll<HTMLFieldSetElement>('[data-mode-section]').forEach((section) => {
      const isActive = section.dataset.modeSection === mode;
      section.hidden = !isActive;
      section.disabled = !isActive;
    });
    const label = submit?.dataset[`label${mode.charAt(0).toUpperCase()}${mode.slice(1)}`];
    if (submit && label) submit.textContent = label;
    const message = form.dataset[`message${mode.charAt(0).toUpperCase()}${mode.slice(1)}`];
    if (message) form.dataset.previewMessage = message;
    form.querySelector<HTMLElement>('[data-auth-notice]')?.setAttribute('hidden', '');
  };

  radios.forEach((radio) => radio.addEventListener('change', () => radio.checked && apply(radio.value)));
  const checked = [...radios].find((radio) => radio.checked);
  if (checked) apply(checked.value);
};

document.querySelectorAll<HTMLFormElement>('form[data-auth-form]').forEach((form) => {
  initForm(form);
  initModeSwitch(form);
});

document.querySelectorAll<HTMLButtonElement>('[data-password-toggle]').forEach(initPasswordToggle);

document.querySelectorAll<HTMLButtonElement>('[data-auth-provider]').forEach((button) => {
  button.addEventListener('click', () => {
    const scope = button.closest<HTMLElement>('[data-auth-scope]') ?? document;
    showNotice(
      scope,
      `El acceso con ${button.dataset.authProvider} estará disponible muy pronto. Por ahora puedes escribirnos y te ayudamos.`,
    );
  });
});
