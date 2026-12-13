import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';

type ContainerProps = PropsWithChildren<{ className?: string }>;

/** Largeur de page commune à toutes les sections. */
export function Container({ className, children }: ContainerProps) {
  return <View className={cn('mx-auto w-full max-w-page px-5 lg:px-8', className)}>{children}</View>;
}
