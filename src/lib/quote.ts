/**
 * Demande de devis : règles partagées par le formulaire et la fonction serveur.
 * Aucun import React Native ici, ce module est aussi exécuté par Vercel.
 */
import { PROJECT_TYPES, type ProjectType } from '../content/types';

export interface QuoteRequest {
  projectType: ProjectType;
  city: string;
  details: string;
  name: string;
  phone: string;
  email: string;
}

export type QuoteField = keyof QuoteRequest;
export type QuoteErrors = Partial<Record<QuoteField, string>>;
export type QuoteDraft = Record<Exclude<QuoteField, 'projectType'>, string> & {
  projectType: ProjectType | null;
};

const MAX_LENGTH: Record<QuoteField, number> = {
  projectType: 30,
  city: 80,
  details: 3000,
  name: 100,
  phone: 25,
  email: 150,
};

const MIN_DETAILS_LENGTH = 10;
const MIN_PHONE_DIGITS = 9;
const EMAIL_PATTERN = /^[\w%+-]+(\.[\w%+-]+)*@[a-z\d-]+(\.[a-z\d-]+)*\.[a-z]{2,}$/i;
const PHONE_PATTERN = /^[\d\s+().-]+$/;

function isProjectType(value: unknown): value is ProjectType {
  return PROJECT_TYPES.some((type) => type === value);
}

/** Retire les caractères de contrôle ; seule la description garde ses retours à la ligne. */
function cleanText(value: unknown, field: QuoteField): string {
  if (typeof value !== 'string') return '';
  const pattern = field === 'details' ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(pattern, ' ').trim();
}

function findFieldError(field: QuoteField, quote: QuoteDraft): string | null {
  const value = quote[field] ?? '';
  if (value.length > MAX_LENGTH[field]) return 'Ce texte est trop long.';

  switch (field) {
    case 'projectType':
      return isProjectType(value) ? null : 'Choisissez un type de travaux.';
    case 'city':
      return value ? null : 'Indiquez la ville des travaux.';
    case 'details':
      return value.length >= MIN_DETAILS_LENGTH ? null : 'Décrivez votre projet en quelques mots.';
    case 'name':
      return value ? null : 'Indiquez votre nom.';
    case 'phone': {
      const hasEnoughDigits = value.replace(/\D/g, '').length >= MIN_PHONE_DIGITS;
      return PHONE_PATTERN.test(value) && hasEnoughDigits ? null : 'Vérifiez votre numéro de téléphone.';
    }
    case 'email':
      return !value || EMAIL_PATTERN.test(value) ? null : 'Vérifiez votre adresse e-mail.';
  }
}

export function normalizeQuote(input: Record<string, unknown>): QuoteDraft {
  return {
    projectType: isProjectType(input.projectType) ? input.projectType : null,
    city: cleanText(input.city, 'city'),
    details: cleanText(input.details, 'details'),
    name: cleanText(input.name, 'name'),
    phone: cleanText(input.phone, 'phone'),
    email: cleanText(input.email, 'email'),
  };
}

export function validateFields(quote: QuoteDraft, fields: readonly QuoteField[]): QuoteErrors {
  return fields.reduce<QuoteErrors>((errors, field) => {
    const error = findFieldError(field, quote);
    return error ? { ...errors, [field]: error } : errors;
  }, {});
}

export const QUOTE_FIELDS: readonly QuoteField[] = [
  'projectType',
  'city',
  'details',
  'name',
  'phone',
  'email',
];

export type QuoteParseResult =
  | { success: true; quote: QuoteRequest }
  | { success: false; errors: QuoteErrors };

export function parseQuote(input: unknown): QuoteParseResult {
  const source = typeof input === 'object' && input !== null ? (input as Record<string, unknown>) : {};
  const draft = normalizeQuote(source);
  const errors = validateFields(draft, QUOTE_FIELDS);
  const { projectType } = draft;

  if (projectType === null || Object.keys(errors).length > 0) return { success: false, errors };
  return { success: true, quote: { ...draft, projectType } };
}

export function formatQuoteSubject(quote: QuoteRequest): string {
  return `Demande de devis : ${quote.projectType}, ${quote.city}`;
}

export function formatQuoteBody(quote: QuoteRequest): string {
  return [
    `Type de travaux : ${quote.projectType}`,
    `Ville : ${quote.city}`,
    `Nom : ${quote.name}`,
    `Téléphone : ${quote.phone}`,
    `E-mail : ${quote.email || 'non renseigné'}`,
    '',
    quote.details,
  ].join('\n');
}

export function buildQuoteMailto(quote: QuoteRequest, recipient: string): string {
  const subject = encodeURIComponent(formatQuoteSubject(quote));
  const body = encodeURIComponent(formatQuoteBody(quote));
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
