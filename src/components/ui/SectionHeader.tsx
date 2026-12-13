import { cn } from '@/lib/cn';

import { Reveal } from './Reveal';
import { Heading, Paragraph } from './Typography';

interface SectionHeaderProps {
  title: string;
  /** Accroche courte, sous le titre descriptif. */
  tagline?: string;
  text?: string;
  className?: string;
}

export function SectionHeader({ title, tagline, text, className }: SectionHeaderProps) {
  return (
    <Reveal className={cn('max-w-4xl gap-4', className)}>
      <Heading level={2} size="section">
        {title}
      </Heading>
      {tagline ? (
        <Paragraph variant="tagline">{tagline}</Paragraph>
      ) : null}
      {text ? <Paragraph className="max-w-prose">{text}</Paragraph> : null}
    </Reveal>
  );
}
