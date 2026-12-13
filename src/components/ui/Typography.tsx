import type { PropsWithChildren } from 'react';
import { Text, type Role } from 'react-native';

import { cn } from '@/lib/cn';

type TextBlockProps = PropsWithChildren<{ className?: string }>;

const headingSizes = {
  hero: 'text-[44px] leading-[44px] sm:text-6xl sm:leading-[58px] lg:text-[80px] lg:leading-[76px]',
  page: 'text-[42px] leading-[42px] sm:text-6xl sm:leading-[58px] lg:text-7xl lg:leading-[68px]',
  section: 'text-4xl leading-[38px] sm:text-5xl sm:leading-[50px] lg:text-[56px] lg:leading-[56px]',
  block: 'text-3xl leading-[34px] sm:text-4xl sm:leading-[40px]',
  card: 'text-2xl leading-7',
} as const;

interface HeadingProps extends TextBlockProps {
  /** Niveau sémantique : h1, h2 ou h3 dans le HTML. */
  level: 1 | 2 | 3;
  size: keyof typeof headingSizes;
}

export function Heading({ level, size, className, children }: HeadingProps) {
  return (
    <Text
      role="heading"
      aria-level={level}
      className={cn('font-display uppercase text-ink web:text-balance', headingSizes[size], className)}
    >
      {children}
    </Text>
  );
}

/** Rendu en <p> sur le web. React Native accepte ce rôle mais ne le déclare pas dans ses types. */
const PARAGRAPH_ROLE = 'paragraph' as Role;

const paragraphStyles = {
  body: 'font-sans text-base leading-7 text-muted',
  lead: 'font-sans text-lg leading-8 text-muted',
  tagline: 'font-display text-2xl uppercase leading-7 text-glow',
} as const;

interface ParagraphProps extends TextBlockProps {
  variant?: keyof typeof paragraphStyles;
}

export function Paragraph({ variant = 'body', className, children }: ParagraphProps) {
  return (
    <Text role={PARAGRAPH_ROLE} className={cn(paragraphStyles[variant], className)}>
      {children}
    </Text>
  );
}
