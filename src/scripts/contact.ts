/**
 * Sección de contacto (src/components/sections/Contact.astro).
 *
 * - Prepara un correo con `mailto:` (no envía nada: abre la app de correo de la persona).
 * - Validación en línea accesible: mensajes por campo, `aria-invalid` y foco al primer error.
 * - Copiar correo y teléfono al portapapeles.
 */

type Field = HTMLInputElement | HTMLTextAreaElement;

const COPY_RESET_MS = 2000;

/* ---------- Validación ---------- */

/** Mensaje de error del campo, o cadena vacía si es válido. */
const errorFor = (field: Field): string => {
  const { errorMissing = '', errorType } = field.dataset;
  if (field.value.trim() === '') return errorMissing;
  if (field.validity.typeMismatch) return errorType ?? errorMissing;
  return '';
};

const showError = (field: Field, message: string): void => {
  const error = document.getElementById(`${field.id}-error`);
  const text = error?.querySelector('[data-field-error-text]');
  if (text) text.textContent = message;
  if (error) error.hidden = message === '';
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
};

const validate = (field: Field): boolean => {
  const message = errorFor(field);
  showError(field, message);
  return message === '';
};

/** Un sacudón corto; reiniciable si se vuelve a enviar con errores. */
const shake = (field: Field): void => {
  field.classList.remove('field-shake');
  void field.offsetWidth;
  field.classList.add('field-shake');
  field.addEventListener('animationend', () => field.classList.remove('field-shake'), { once: true });
};

const initFieldValidation = (fields: Field[]): void => {
  fields.forEach((field) => {
    // No se marca un error antes de que la persona termine de escribir (blur) o intente enviar.
    field.addEventListener('blur', () => {
      if (field.value.trim() !== '' || field.hasAttribute('aria-invalid')) validate(field);
    });
    // Un error ya visible se corrige en vivo, en cuanto el valor es válido.
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
    });
  });
};

/* ---------- Correo ---------- */

/** Misma composición del correo que antes del rediseño. */
const buildMailto = (form: HTMLFormElement): string => {
  const fields = new FormData(form);
  const subject = encodeURIComponent('Solicitud de diagnóstico de licencias Adobe');
  const body = encodeURIComponent(
    `Organización: ${fields.get('organization')}\r\nCorreo de trabajo: ${fields.get('email')}\r\n\r\n${fields.get('message')}`,
  );
  return `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
};

const initForm = (form: HTMLFormElement): void => {
  const fields = [...form.querySelectorAll<Field>('[data-error-missing]')];
  const status = form.querySelector<HTMLElement>('[data-contact-status]');
  initFieldValidation(fields);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length > 0) {
      invalid.forEach(shake);
      invalid[0].focus();
      return;
    }
    if (status) status.hidden = false;
    window.location.href = buildMailto(form);
  });

  form.classList.add('flex');
  form.hidden = false;
};

/* ---------- Copiar ---------- */

const initCopyButtons = (): void => {
  const announcer = document.querySelector<HTMLElement>('[data-copy-status]');
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
    let resetTimer = 0;
    button.addEventListener('click', async () => {
      const { copy = '', copyLabel = 'dato' } = button.dataset;
      try {
        await navigator.clipboard.writeText(copy);
        button.setAttribute('data-copied', '');
        if (announcer) announcer.textContent = `Se copió el ${copyLabel}: ${copy}`;
      } catch {
        if (announcer) announcer.textContent = `No se pudo copiar el ${copyLabel}. Selecciónalo y cópialo manualmente.`;
        return;
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => button.removeAttribute('data-copied'), COPY_RESET_MS);
    });
  });
};

export const initContact = (): void => {
  const form = document.querySelector<HTMLFormElement>('#diagnostico');
  if (form) initForm(form);
  initCopyButtons();
};
