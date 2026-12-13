import { Platform } from 'react-native';

/** Place le focus sur le premier champ en erreur du formulaire (web uniquement). */
export function focusFirstError(form: unknown): void {
  if (Platform.OS !== 'web' || !(form instanceof HTMLElement)) return;

  const field = form.querySelector('[role="alert"]')?.parentElement;
  field?.querySelector<HTMLElement>('button, input, textarea')?.focus();
}
