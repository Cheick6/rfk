import { company, serviceAreas } from '../content/company';
import type { FaqItem, ServiceContent } from '../content/types';
import { SITE_URL, absoluteUrl } from './site';

export type JsonLdObject = Record<string, unknown>;

const BUSINESS_ID = `${SITE_URL}/#entreprise`;

export interface Breadcrumb {
  name: string;
  path: string;
}

export function businessSchema(): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': BUSINESS_ID,
    name: company.name,
    legalName: company.legalName,
    url: absoluteUrl('/'),
    image: absoluteUrl('/og.jpg'),
    telephone: company.phone.e164,
    email: company.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
    areaServed: serviceAreas.map(({ name }) => ({ '@type': 'AdministrativeArea', name })),
    identifier: { '@type': 'PropertyValue', propertyID: 'SIRET', value: company.siret.replace(/\s/g, '') },
  };
}

export function serviceSchema(service: ServiceContent): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.h1,
    serviceType: service.name,
    description: service.seo.description,
    url: absoluteUrl(`/${service.slug}`),
    provider: { '@id': BUSINESS_ID, '@type': 'GeneralContractor', name: company.name },
    areaServed: serviceAreas.map(({ name }) => ({ '@type': 'AdministrativeArea', name })),
  };
}

export function breadcrumbSchema(items: readonly Breadcrumb[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function faqSchema(items: readonly FaqItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}
