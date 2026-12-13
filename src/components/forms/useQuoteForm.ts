import { useState } from 'react';

import type { ProjectType } from '@/content/types';
import {
  normalizeQuote,
  parseQuote,
  validateFields,
  type QuoteDraft,
  type QuoteErrors,
  type QuoteField,
  type QuoteRequest,
} from '@/lib/quote';
import { sendQuote } from '@/lib/send-quote';

export type QuoteStep = 'project' | 'contact';
type Submission =
  | { status: 'editing' | 'sending' | 'sent' }
  | { status: 'failed'; quote: QuoteRequest };

const PROJECT_FIELDS: readonly QuoteField[] = ['projectType', 'city', 'details'];

function createDraft(projectType: ProjectType | null): QuoteDraft {
  return { projectType, city: '', details: '', name: '', phone: '', email: '' };
}

/** État et règles du formulaire de devis, indépendants de son affichage. */
export function useQuoteForm(initialProjectType: ProjectType | null) {
  const [draft, setDraft] = useState<QuoteDraft>(() => createDraft(initialProjectType));
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [step, setStep] = useState<QuoteStep>('project');
  /** Évite d'animer la première étape au chargement de la page. */
  const [hasVisitedContact, setHasVisitedContact] = useState(false);
  /** Incrémenté à chaque validation refusée, pour replacer le focus sur l'erreur. */
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [submission, setSubmission] = useState<Submission>({ status: 'editing' });

  const setField = <Field extends QuoteField>(field: Field, value: QuoteDraft[Field]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const goToContact = () => {
    const stepErrors = validateFields(normalizeQuote(draft), PROJECT_FIELDS);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length > 0) {
      setFailedAttempts((count) => count + 1);
      return;
    }
    setStep('contact');
    setHasVisitedContact(true);
  };

  const submit = async () => {
    if (submission.status === 'sending') return;

    const result = parseQuote(draft);
    if (!result.success) {
      setErrors(result.errors);
      setFailedAttempts((count) => count + 1);
      return;
    }

    setSubmission({ status: 'sending' });
    try {
      await sendQuote(result.quote, honeypot);
      setSubmission({ status: 'sent' });
    } catch (error) {
      console.warn('[devis] envoi impossible', error);
      setSubmission({ status: 'failed', quote: result.quote });
    }
  };

  return {
    draft,
    errors,
    step,
    submission,
    failedAttempts,
    hasVisitedContact,
    honeypot,
    setField,
    setHoneypot,
    goToContact,
    goToProject: () => setStep('project'),
    submit,
  };
}
