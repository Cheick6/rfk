import { Pressable, Text } from 'react-native';

import { cn } from '@/lib/cn';
import { colors } from '@/theme/tokens';

import { AppLink } from './AppLink';
import { Icon, type IconName } from './icons';

const variants = {
  primary: 'border-primary bg-primary hover:border-primary-hover hover:bg-primary-hover',
  secondary: 'border-field bg-raised/80 hover:border-glow',
} as const;

const baseClassName =
  'min-h-[48px] flex-row items-center justify-center gap-2.5 rounded-lg border px-6 py-3 transition-colors duration-200';

interface ButtonStyleProps {
  label: string;
  variant?: keyof typeof variants;
  icon?: IconName;
  className?: string;
}

function ButtonContent({ label, icon }: Pick<ButtonStyleProps, 'label' | 'icon'>) {
  return (
    <>
      {icon ? <Icon name={icon} size={18} color={colors.ink} /> : null}
      <Text className="font-bold text-base leading-5 text-ink">{label}</Text>
    </>
  );
}

interface ButtonLinkProps extends ButtonStyleProps {
  href: string;
  onPress?: () => void;
}

export function ButtonLink({ href, label, variant = 'primary', icon, className, onPress }: ButtonLinkProps) {
  return (
    <AppLink href={href} onPress={onPress} className={cn(baseClassName, variants[variant], className)}>
      <ButtonContent label={label} icon={icon} />
    </AppLink>
  );
}

interface ButtonProps extends ButtonStyleProps {
  onPress: () => void;
  disabled?: boolean;
}

export function Button({ label, variant = 'primary', icon, className, onPress, disabled }: ButtonProps) {
  return (
    <Pressable
      role="button"
      onPress={onPress}
      disabled={disabled}
      className={cn(baseClassName, variants[variant], disabled && 'opacity-60', className)}
    >
      <ButtonContent label={label} icon={icon} />
    </Pressable>
  );
}
