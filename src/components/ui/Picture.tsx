import { Image } from 'expo-image';

import type { PictureProps } from './picture-types';

/** Version native (iOS et Android). */
export function Picture({ source, alt, fit = 'cover', focusX = 50, priority = false }: PictureProps) {
  return (
    <Image
      source={source}
      alt={alt}
      contentFit={fit}
      contentPosition={{ left: `${focusX}%`, top: '50%' }}
      priority={priority ? 'high' : 'normal'}
      style={{ width: '100%', height: '100%' }}
    />
  );
}
