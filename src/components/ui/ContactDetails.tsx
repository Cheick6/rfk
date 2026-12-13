import { Text, View } from 'react-native';

import { company } from '@/content/company';

import { AppLink } from './AppLink';
import { Icon } from './icons';

const rowClassName = 'min-h-[44px] flex-row items-center gap-4';
const textClassName = 'font-medium text-lg leading-7 text-ink';

export function ContactDetails() {
  const { address, email, phone } = company;

  return (
    <View className="items-start gap-1">
      <AppLink href={phone.href} className={rowClassName}>
        <Icon name="phone" />
        <Text className={textClassName}>{phone.display}</Text>
      </AppLink>
      <AppLink href={`mailto:${email}`} className={rowClassName}>
        <Icon name="mail" />
        <Text className={textClassName}>{email}</Text>
      </AppLink>
      <View className={rowClassName}>
        <Icon name="mapPin" />
        <Text className={textClassName}>
          {address.street}, {address.postalCode} {address.city}
        </Text>
      </View>
    </View>
  );
}
