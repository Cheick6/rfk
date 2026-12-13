import { createElement } from 'react';
import type { LucideIcon } from 'lucide-react-native';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import Bath from 'lucide-react-native/icons/bath';
import BriefcaseBusiness from 'lucide-react-native/icons/briefcase-business';
import BrushCleaning from 'lucide-react-native/icons/brush-cleaning';
import Building2 from 'lucide-react-native/icons/building-2';
import Check from 'lucide-react-native/icons/check';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import ChevronsLeftRight from 'lucide-react-native/icons/chevrons-left-right';
import CookingPot from 'lucide-react-native/icons/cooking-pot';
import Droplets from 'lucide-react-native/icons/droplets';
import HardHat from 'lucide-react-native/icons/hard-hat';
import Mail from 'lucide-react-native/icons/mail';
import MapPin from 'lucide-react-native/icons/map-pin';
import Menu from 'lucide-react-native/icons/menu';
import PaintRoller from 'lucide-react-native/icons/paint-roller';
import Pause from 'lucide-react-native/icons/pause';
import Phone from 'lucide-react-native/icons/phone';
import Play from 'lucide-react-native/icons/play';
import Store from 'lucide-react-native/icons/store';
import Wrench from 'lucide-react-native/icons/wrench';
import X from 'lucide-react-native/icons/x';
import Zap from 'lucide-react-native/icons/zap';

import type { ServiceIcon } from '@/content/types';
import { colors } from '@/theme/tokens';

const icons = {
  arrowRight: ArrowRight,
  check: Check,
  chevronDown: ChevronDown,
  close: X,
  drag: ChevronsLeftRight,
  mail: Mail,
  mapPin: MapPin,
  menu: Menu,
  pause: Pause,
  phone: Phone,
  play: Play,
  apartment: Building2,
  allTrades: HardHat,
  electricity: Zap,
  plumbing: Droplets,
  painting: PaintRoller,
  cleaning: BrushCleaning,
  maintenance: Wrench,
  bathroom: Bath,
  kitchen: CookingPot,
  shop: Store,
  office: BriefcaseBusiness,
} satisfies Record<ServiceIcon, LucideIcon> & Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
}

/** Icône décorative : le sens est toujours porté par un texte ou un aria-label voisin. */
export function Icon({ name, size = 20, color = colors.glow }: IconProps) {
  return createElement(icons[name], { size, color, strokeWidth: 1.75, 'aria-hidden': true });
}
