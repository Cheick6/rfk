import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { POST } from '../api/devis';

const validInput = {
  projectType: 'Peinture',
  city: 'Montreuil',
  details: 'Repeindre un salon et un couloir.',
  name: 'Camille Exemple',
  phone: '0600000000',
  email: 'camille@example.com',
};

function post(body: unknown, contentType = 'application/json') {
  return POST(
    new Request('http://localhost/api/devis', {
      method: 'POST',
      headers: { 'Content-Type': contentType },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );
}

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockResolvedValue(Response.json({ id: '1' }));
  vi.stubGlobal('fetch', fetchMock);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  vi.stubEnv('RESEND_API_KEY', 'test-key');
  vi.stubEnv('QUOTE_FROM_EMAIL', 'site@example.com');
  vi.stubEnv('QUOTE_TO_EMAIL', 'contact@example.com');
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /api/devis', () => {
  test('envoie la demande par e-mail', async () => {
    const response = await post(validInput);
    expect(response.status).toBe(200);
    const body = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(body).toMatchObject({ to: ['contact@example.com'], reply_to: validInput.email });
    expect(body.text).toContain(validInput.details);
  });

  test('ignore les robots sans envoyer de message', async () => {
    const response = await post({ ...validInput, website: 'https://spam.example' });
    expect(response.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("refuse un appel venant d'un autre site", async () => {
    const request = new Request('http://localhost/api/devis', { method: 'POST', body: '{}' });
    request.headers.set('sec-fetch-site', 'cross-site');
    expect((await POST(request)).status).toBe(403);
  });

  test('refuse une demande incomplète', async () => {
    const response = await post({ ...validInput, phone: '' });
    expect(response.status).toBe(422);
    expect(await response.json()).toMatchObject({ success: false, errors: { phone: expect.any(String) } });
  });

  test('refuse un JSON illisible, un format inattendu et un corps trop volumineux', async () => {
    expect((await post('{')).status).toBe(400);
    expect((await post('a=1', 'application/x-www-form-urlencoded')).status).toBe(415);
    expect((await post({ ...validInput, details: 'a'.repeat(30_000) })).status).toBe(400);
  });

  test("répond 503 quand l'envoi n'est pas configuré", async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    expect((await post(validInput)).status).toBe(503);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("répond 502 quand le service d'e-mail échoue", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));
    expect((await post(validInput)).status).toBe(502);
  });
});
