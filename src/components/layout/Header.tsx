import { usePathname } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppLink } from '@/components/ui/AppLink';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/icons';
import { company } from '@/content/company';
import { CONTACT_PATH, mainNavigation } from '@/content/navigation';
import { findService } from '@/content/services';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { cn } from '@/lib/cn';
import { colors } from '@/theme/tokens';

import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { ServicesMenu } from './ServicesMenu';

type MenuName = 'services' | 'mobile';

/** Le chemin est mémorisé : un menu ouvert se ferme de lui-même dès que la page change. */
type OpenMenu = { name: MenuName; pathname: string } | null;

export function Header() {
  const [menu, setMenu] = useState<OpenMenu>(null);
  const insets = useSafeAreaInsets();
  const pathname = usePathname();

  const openMenu = menu?.pathname === pathname ? menu.name : null;
  const closeMenu = () => setMenu(null);
  const toggleMenu = (name: MenuName) => setMenu(openMenu === name ? null : { name, pathname });
  useEscapeKey(closeMenu, openMenu !== null);

  const isServicePage = findService(pathname.slice(1)) !== undefined;

  return (
    <View
      role="banner"
      style={{ paddingTop: insets.top }}
      className="z-50 border-b border-line bg-background web:sticky web:top-0"
    >
      <Container className="h-20 flex-row items-center justify-between gap-4">
        <Logo onPress={closeMenu} />

        <View role="navigation" aria-label="Navigation principale" className="hidden flex-row items-center gap-8 lg:flex">
          <Pressable
            role="button"
            aria-expanded={openMenu === 'services'}
            aria-controls="menu-prestations"
            onPress={() => toggleMenu('services')}
            className="min-h-[44px] flex-row items-center gap-1.5"
          >
            <Text className={cn('font-medium text-base', isServicePage ? 'text-glow' : 'text-ink')}>Prestations</Text>
            <View className={cn('transition-transform duration-200', openMenu === 'services' && 'rotate-180')}>
              <Icon name="chevronDown" size={16} color={colors.muted} />
            </View>
          </Pressable>
          {mainNavigation.map(({ href, label }) => {
            const isCurrent = pathname === href;
            return (
              <AppLink
                key={href}
                href={href}
                onPress={closeMenu}
                aria-current={isCurrent ? 'page' : undefined}
                className="min-h-[44px] justify-center"
              >
                <Text className={cn('font-medium text-base hover:text-glow', isCurrent ? 'text-glow' : 'text-ink')}>
                  {label}
                </Text>
              </AppLink>
            );
          })}
        </View>

        <View className="flex-row items-center gap-5">
          <AppLink href={company.phone.href} className="hidden min-h-[44px] flex-row items-center gap-2 xl:flex">
            <Icon name="phone" size={18} />
            <Text className="font-medium text-base text-ink">{company.phone.display}</Text>
          </AppLink>
          <ButtonLink href={CONTACT_PATH} label="Devis gratuit" onPress={closeMenu} className="hidden sm:flex" />
          <Pressable
            role="button"
            aria-label={openMenu === 'mobile' ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={openMenu === 'mobile'}
            aria-controls="menu-mobile"
            onPress={() => toggleMenu('mobile')}
            className="h-12 w-12 items-center justify-center rounded-lg border border-field lg:hidden"
          >
            <Icon name={openMenu === 'mobile' ? 'close' : 'menu'} size={22} color={colors.ink} />
          </Pressable>
        </View>
      </Container>

      {openMenu === 'services' ? <ServicesMenu onNavigate={closeMenu} /> : null}
      {openMenu === 'mobile' ? <MobileMenu onNavigate={closeMenu} /> : null}
    </View>
  );
}
