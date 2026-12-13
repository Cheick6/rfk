import type { Metadata } from 'expo-router/server';

import { company } from '../content/company';
import type { Seo } from '../content/types';
import { absoluteUrl } from './site';

interface PageMetadataInput extends Seo {
  path: string;
}

/** Métadonnées communes à toutes les pages indexables. */
export function buildMetadata({ title, description, path }: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl('/og.jpg'),
    width: 1200,
    height: 630,
    alt: 'Artisan au travail dans un appartement parisien en rénovation',
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: 'fr_FR',
      type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  };
}
