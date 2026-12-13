import { formatQuoteBody, formatQuoteSubject, parseQuote } from '../src/lib/quote';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const MAX_BODY_BYTES = 20_000;
/** Inférieur au délai du formulaire (15 s), pour ne jamais confirmer un envoi trop tard. */
const RESEND_TIMEOUT_MS = 10_000;

function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

async function readJson(request: Request): Promise<unknown> {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) return null;
  const text = await request.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/** Champ invisible pour les visiteurs : s'il est rempli, l'expéditeur est un robot. */
function isBot(payload: object): boolean {
  return 'website' in payload && Boolean(payload.website);
}

export async function POST(request: Request): Promise<Response> {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return json(403, { success: false, error: 'Origine refusée.' });
  }
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json(415, { success: false, error: 'Format non pris en charge.' });
  }

  const payload = await readJson(request);
  if (typeof payload !== 'object' || payload === null) {
    return json(400, { success: false, error: 'Requête invalide.' });
  }
  if (isBot(payload)) return json(200, { success: true });

  const result = parseQuote(payload);
  if (!result.success) return json(422, { success: false, errors: result.errors });

  const { RESEND_API_KEY, QUOTE_FROM_EMAIL, QUOTE_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !QUOTE_FROM_EMAIL || !QUOTE_TO_EMAIL) {
    console.error('[devis] RESEND_API_KEY, QUOTE_FROM_EMAIL ou QUOTE_TO_EMAIL manquante');
    return json(503, { success: false, error: "L'envoi en ligne est indisponible." });
  }

  const { quote } = result;
  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: QUOTE_FROM_EMAIL,
        to: [QUOTE_TO_EMAIL],
        subject: formatQuoteSubject(quote),
        text: formatQuoteBody(quote),
        ...(quote.email ? { reply_to: quote.email } : {}),
      }),
    });
    if (!response.ok) throw new Error(`Resend a répondu ${response.status}`);
  } catch (error) {
    console.error('[devis] envoi impossible', error);
    return json(502, { success: false, error: "L'envoi a échoué." });
  }

  return json(200, { success: true });
}
