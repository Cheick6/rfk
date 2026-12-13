import { Link, type Href } from 'expo-router';
import type { PropsWithChildren } from 'react';
import { Pressable } from 'react-native';

type AppLinkProps = PropsWithChildren<{
  href: string;
  className?: string;
  'aria-label'?: string;
  'aria-current'?: 'page';
  onPress?: () => void;
}>;

/** Lien interne ou externe, rendu comme une balise <a> sur le web. */
export function AppLink({ href, children, ...props }: AppLinkProps) {
  return (
    <Link href={href as Href} asChild>
      <Pressable {...props}>{children}</Pressable>
    </Link>
  );
}
