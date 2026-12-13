import { Platform } from 'react-native';

import type { QuoteRequest } from './quote';
import { SITE_URL } from './site';

const QUOTE_PATH = '/api/devis';
const TIMEOUT_MS = 15_000;

/** Envoie la demande ; lève une erreur si elle n'a pas été transmise. */
export async function sendQuote(quote: QuoteRequest, honeypot: string): Promise<void> {
  const endpoint = Platform.OS === 'web' ? QUOTE_PATH : `${SITE_URL}${QUOTE_PATH}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...quote, website: honeypot }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Envoi du devis refusé (${response.status})`);

    const result = (await response.json()) as { success?: boolean };
    if (!result.success) throw new Error('Réponse inattendue du serveur');
  } finally {
    clearTimeout(timeout);
  }
}
