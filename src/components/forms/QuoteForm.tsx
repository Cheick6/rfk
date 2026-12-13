import { useEffect, useRef } from 'react';
import { Platform, Text, View, type HostInstance } from 'react-native';

import { Button, ButtonLink } from '@/components/ui/Button';
import { Heading, Paragraph } from '@/components/ui/Typography';
import { company } from '@/content/company';
import { PROJECT_TYPES, type ProjectType } from '@/content/types';
import { buildQuoteMailto } from '@/lib/quote';
import { useFocusOnChange } from '@/hooks/useFocusOnChange';
import { cn } from '@/lib/cn';

import { ChoiceGroup } from './ChoiceGroup';
import { focusFirstError } from './focusFirstError';
import { HoneypotField } from './HoneypotField';
import { TextField } from './TextField';
import { useQuoteForm } from './useQuoteForm';

/** Jeton « ville » attendu par les navigateurs, différent de celui d'Android. */
const CITY_AUTOCOMPLETE = Platform.select({ web: 'address-level2', default: 'postal-address-locality' } as const);

interface QuoteFormProps {
  initialProjectType?: ProjectType;
}

export function QuoteForm({ initialProjectType }: QuoteFormProps) {
  const form = useQuoteForm(initialProjectType ?? null);
  const { draft, errors, step, submission, failedAttempts, hasVisitedContact } = form;
  const formRef = useRef<HostInstance>(null);

  useEffect(() => {
    if (failedAttempts > 0) focusFirstError(formRef.current);
  }, [failedAttempts]);

  if (submission.status === 'sent') return <QuoteSent />;

  return (
    <View
      ref={formRef}
      role="form"
      aria-label="Demande de devis"
      className="gap-6 rounded-xl border border-line bg-card p-5 sm:p-8"
    >
      <StepIndicator current={step === 'project' ? 1 : 2} />

      {step === 'project' ? (
        <View key="project" className={cn('gap-6', hasVisitedContact && 'motion-step-back')}>
          <ChoiceGroup
            label="Type de travaux"
            options={PROJECT_TYPES}
            value={draft.projectType}
            error={errors.projectType}
            onChange={(value) => form.setField('projectType', value)}
          />
          <TextField
            label="Ville des travaux"
            value={draft.city}
            error={errors.city}
            autoComplete={CITY_AUTOCOMPLETE}
            onSubmitEditing={form.goToContact}
            onChangeText={(value) => form.setField('city', value)}
          />
          <TextField
            label="Votre projet"
            hint="Surface, pièces concernées, date souhaitée : donnez-nous l'essentiel."
            value={draft.details}
            error={errors.details}
            multiline
            onChangeText={(value) => form.setField('details', value)}
          />
          <Button label="Continuer" onPress={form.goToContact} />
        </View>
      ) : (
        <View key="contact" className="motion-step-next gap-6">
          <TextField
            label="Nom"
            value={draft.name}
            error={errors.name}
            autoComplete="name"
            onSubmitEditing={form.submit}
            onChangeText={(value) => form.setField('name', value)}
          />
          <TextField
            label="Téléphone"
            value={draft.phone}
            error={errors.phone}
            autoComplete="tel"
            inputMode="tel"
            onSubmitEditing={form.submit}
            onChangeText={(value) => form.setField('phone', value)}
          />
          <TextField
            label="E-mail (facultatif)"
            value={draft.email}
            error={errors.email}
            autoComplete="email"
            inputMode="email"
            onSubmitEditing={form.submit}
            onChangeText={(value) => form.setField('email', value)}
          />
          <HoneypotField value={form.honeypot} onChange={form.setHoneypot} />
          <Text className="font-sans text-sm leading-6 text-muted">
            Vos coordonnées servent uniquement à répondre à votre demande. Elles ne sont jamais revendues.
          </Text>

          {submission.status === 'failed' ? (
            <View role="alert" className="gap-3 rounded-lg border border-danger p-4">
              <Text className="font-sans text-base leading-7 text-ink">
                Votre demande n'est pas partie. Envoyez-la depuis votre messagerie, elle est déjà rédigée, ou
                appelez-nous au {company.phone.display}.
              </Text>
              <ButtonLink
                href={buildQuoteMailto(submission.quote, company.email)}
                label="Envoyer par e-mail"
                icon="mail"
              />
            </View>
          ) : null}

          <View className="flex-col-reverse gap-3 sm:flex-row">
            <Button label="Retour" variant="secondary" onPress={form.goToProject} />
            <Button
              label={submission.status === 'sending' ? 'Envoi en cours' : 'Recevoir mon devis gratuit'}
              disabled={submission.status === 'sending'}
              onPress={form.submit}
              className="sm:flex-1"
            />
          </View>
        </View>
      )}
    </View>
  );
}

function StepIndicator({ current }: { current: 1 | 2 }) {
  const labelRef = useFocusOnChange(current);

  return (
    <View className="gap-3">
      <View ref={labelRef} tabIndex={-1}>
        <Text className="font-medium text-sm text-muted">
          Étape {current} sur 2 : {current === 1 ? 'votre projet' : 'vos coordonnées'}
        </Text>
      </View>
      <View className="flex-row gap-2">
        <View className="h-1 flex-1 rounded-full bg-glow" />
        <View className={cn('h-1 flex-1 rounded-full', current === 2 ? 'bg-glow' : 'bg-line')} />
      </View>
    </View>
  );
}

function QuoteSent() {
  const messageRef = useRef<HostInstance>(null);

  useEffect(() => messageRef.current?.focus(), []);

  return (
    <View ref={messageRef} role="status" tabIndex={-1} className="gap-4 rounded-xl border border-glow bg-card p-5 sm:p-8">
      <Heading level={3} size="block">
        Votre demande est envoyée
      </Heading>
      <Paragraph>Nous vous rappelons sous 24 h pour préciser votre projet et convenir d'une visite.</Paragraph>
    </View>
  );
}
