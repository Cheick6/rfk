import { Text, View } from 'react-native';

import { AppLink } from '@/components/ui/AppLink';
import { Container } from '@/components/ui/Container';
import { company, serviceAreas } from '@/content/company';
import { LEGAL_PATH, mainNavigation } from '@/content/navigation';
import { getService, serviceGroups } from '@/content/services';

import { Logo } from './Logo';

interface FooterLinkProps {
  href: string;
  label: string;
}

function FooterLink({ href, label }: FooterLinkProps) {
  return (
    <AppLink href={href} className="min-h-[32px] justify-center self-start">
      <Text className="font-sans text-base leading-6 text-muted transition-colors hover:text-ink">{label}</Text>
    </AppLink>
  );
}

const columnClassName = 'w-full gap-2 sm:w-[45%] lg:w-auto lg:flex-1';
const columnTitleClassName = 'pb-1 font-medium text-base text-ink';

export function Footer() {
  const areas = serviceAreas.map(({ name, code }) => `${name} (${code})`).join(', ');

  return (
    <View role="contentinfo" className="border-t border-line bg-card pb-10 pt-16">
      <Container className="gap-12">
        <View className="flex-row flex-wrap gap-x-8 gap-y-10">
          <View className={columnClassName}>
            <View className="self-start pb-3">
              <Logo />
            </View>
            <FooterLink href={company.phone.href} label={company.phone.display} />
            <FooterLink href={`mailto:${company.email}`} label={company.email} />
            <Text className="font-sans text-base leading-6 text-muted">
              {company.address.street}
              {'\n'}
              {company.address.postalCode} {company.address.city}
            </Text>
          </View>

          {serviceGroups.map((group) => (
            <View key={group.title} className={columnClassName}>
              <Text className={columnTitleClassName}>{group.title}</Text>
              {group.slugs.map(getService).map(({ slug, name }) => (
                <FooterLink key={slug} href={`/${slug}`} label={name} />
              ))}
            </View>
          ))}

          <View className={columnClassName}>
            <Text className={columnTitleClassName}>{company.name}</Text>
            {mainNavigation.map((item) => (
              <FooterLink key={item.href} {...item} />
            ))}
            <FooterLink href={LEGAL_PATH} label="Mentions légales" />
          </View>
        </View>

        <View className="gap-2 border-t border-line pt-6">
          <Text className="font-sans text-sm leading-6 text-muted">Zones d'intervention : {areas}.</Text>
          <Text className="font-sans text-sm leading-6 text-muted">
            © 2026 {company.name}. SIRET {company.siret}.
          </Text>
        </View>
      </Container>
    </View>
  );
}
