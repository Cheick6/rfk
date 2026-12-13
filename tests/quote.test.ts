import { describe, expect, test } from 'vitest';

import { buildQuoteMailto, parseQuote } from '../src/lib/quote';

const validInput = {
  projectType: 'Plomberie',
  city: 'Paris 15e',
  details: 'Remplacer une baignoire par une douche.',
  name: 'Camille Exemple',
  phone: '06 00 00 00 00',
  email: '',
};

describe('parseQuote', () => {
  test('accepte une demande complète sans e-mail', () => {
    expect(parseQuote(validInput)).toEqual({ success: true, quote: validInput });
  });

  test.each([null, undefined, 'texte', 42, []])('refuse une entrée invalide : %s', (input) => {
    expect(parseQuote(input).success).toBe(false);
  });

  test.each([
    ['projectType', 'Piscine'],
    ['city', '   '],
    ['details', 'court'],
    ['details', 'a'.repeat(3001)],
    ['name', ''],
    ['phone', '1234'],
    ['phone', 'appelez-moi 0600000000'],
    ['email', 'adresse@invalide'],
    ['email', 'a@b..fr'],
    ['email', 'x<y>@z.fr'],
  ])('signale le champ %s', (field, value) => {
    const result = parseQuote({ ...validInput, [field]: value });
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(result.errors)).toEqual([field]);
  });

  test("neutralise les retours à la ligne dans les champs repris dans l'objet de l'e-mail", () => {
    const result = parseQuote({ ...validInput, city: 'Paris\r\nBcc: x@y.fr' });
    expect(result.success && result.quote.city).not.toMatch(/[\r\n]/);
  });
});

test('le lien de secours contient la demande encodée', () => {
  const result = parseQuote(validInput);
  if (!result.success) throw new Error('entrée de test invalide');
  const mailto = buildQuoteMailto(result.quote, 'contact@example.com');
  expect(mailto.startsWith('mailto:contact@example.com?subject=')).toBe(true);
  expect(decodeURIComponent(mailto)).toContain(validInput.details);
});
