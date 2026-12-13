import { ScrollView, Text, View } from 'react-native';

import { AppLink } from '@/components/ui/AppLink';
import { ButtonLink } from '@/components/ui/Button';
import { company } from '@/content/company';
import { CONTACT_PATH, mainNavigation } from '@/content/navigation';
import { getService, serviceGroups } from '@/content/services';

interface MobileMenuProps {
  onNavigate: () => void;
}

/** Placé dans le flux sur natif : Android ignore les touchers hors des limites du parent. */
export function MobileMenu({ onNavigate }: MobileMenuProps) {
  return (
    <View
      nativeID="menu-mobile"
      className="motion-menu h-[560px] web:absolute web:left-0 web:right-0 web:top-full border-b border-line bg-background web:h-[calc(100dvh-80px)] lg:hidden"
    >
      <ScrollView contentContainerClassName="gap-7 px-5 py-6">
        {serviceGroups.map((group) => (
          <View key={group.title}>
            <Text className="pb-1 font-medium text-sm text-muted">{group.title}</Text>
            {group.slugs.map(getService).map((service) => (
              <MobileMenuLink
                key={service.slug}
                href={`/${service.slug}`}
                label={service.name}
                onNavigate={onNavigate}
              />
            ))}
          </View>
        ))}
        <View>
          <Text className="pb-1 font-medium text-sm text-muted">{company.name}</Text>
          {mainNavigation.map((item) => (
            <MobileMenuLink key={item.href} {...item} onNavigate={onNavigate} />
          ))}
        </View>
        <View className="gap-3">
          <ButtonLink href={CONTACT_PATH} label="Devis gratuit" onPress={onNavigate} />
          <ButtonLink href={company.phone.href} label={company.phone.display} icon="phone" variant="secondary" />
        </View>
      </ScrollView>
    </View>
  );
}

interface MobileMenuLinkProps extends MobileMenuProps {
  href: string;
  label: string;
}

function MobileMenuLink({ href, label, onNavigate }: MobileMenuLinkProps) {
  return (
    <AppLink href={href} onPress={onNavigate} className="min-h-[48px] justify-center border-b border-line">
      <Text className="font-medium text-lg leading-6 text-ink">{label}</Text>
    </AppLink>
  );
}
