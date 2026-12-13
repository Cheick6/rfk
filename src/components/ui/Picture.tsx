import { Image } from 'expo-image';

import type { PictureProps } from './picture-types';

/** Version native (iOS et Android). */
export function Picture({ source, alt, fit = 'cover', position = 'center', priority = false }: PictureProps) {
  return (
    <Image
      source={source}
      alt={alt}
      contentFit={fit}
      contentPosition={position}
      priority={priority ? 'high' : 'normal'}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
