import type { PictureProps } from './picture-types';

/**
 * Version web : expo-image n'écrit pas de balise <img> dans le HTML statique,
 * ce qui priverait les moteurs de recherche des photos et de leur description.
 */
export function Picture({ source, alt, fit = 'cover', position = 'center', priority = false }: PictureProps) {
  return (
    <img
      src={source.uri}
      width={source.width}
      height={source.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      style={{ display: 'block', width: '100%', height: '100%', objectFit: fit, objectPosition: position }}
    />
  );
}
