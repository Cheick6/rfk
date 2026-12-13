import { describe, expect, test } from 'vitest';

import { serviceGroups, services } from '../src/content/services';
import { SERVICE_SLUGS } from '../src/content/types';

describe.each(services.map((service) => [service.slug, service] as const))('%s', (slug, service) => {
  test('a des balises SEO à la bonne longueur', () => {
    expect(service.seo.title.length).toBeLessThanOrEqual(60);
    expect(service.seo.description.length).toBeGreaterThanOrEqual(110);
    expect(service.seo.description.length).toBeLessThanOrEqual(160);
  });

  test('a un contenu suffisant et des liens vers trois autres pages', () => {
    expect(service.slug).toBe(slug);
    expect(service.sections.length).toBeGreaterThanOrEqual(6);
    expect(service.faq.length).toBeGreaterThanOrEqual(4);
    expect(new Set(service.related).size).toBe(3);
    expect(service.related).not.toContain(slug);
  });
});

test('aucun titre, description ou paragraphe en double entre les pages', () => {
  const texts = services.flatMap(({ seo, h1, intro, sections, faq }) => [
    seo.title,
    seo.description,
    h1,
    intro,
    ...sections.flatMap(({ paragraphs }) => paragraphs),
    ...faq.map(({ answer }) => answer),
  ]);
  expect(new Set(texts).size).toBe(texts.length);
});

test('toutes les prestations figurent une fois dans le menu', () => {
  expect(serviceGroups.flatMap(({ slugs }) => slugs).sort()).toEqual([...SERVICE_SLUGS].sort());
});
