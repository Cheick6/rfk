import { Platform } from 'react-native';

import type { JsonLdObject } from '@/lib/structured-data';

interface JsonLdProps {
  data: JsonLdObject;
}

/** Données structurées schema.org, uniquement utiles sur le web. */
export function JsonLd({ data }: JsonLdProps) {
  if (Platform.OS !== 'web') return null;

  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
