// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * Add your SF Symbols to Material Icons mappings here.
 * - see Material Icons in the [Icons Directory](https://icons.expo.fyi).
 * - see SF Symbols in the [SF Symbols](https://developer.apple.com/sf-symbols/) app.
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'message.circle': 'chat',
  'phone': 'phone',
  'phone.fill': 'phone',
  'envelope': 'email',
  'book': 'menu-book',
  'magnifyingglass': 'search',
  'questionmark.circle': 'help',
  'video': 'videocam',
  'doc.text': 'description',
  'play.circle': 'play-circle-filled',
  'person.circle': 'account-circle',
  'creditcard': 'credit-card',
  'gear': 'settings',
  'lock': 'lock',
  'star': 'star',
  'info.circle': 'info',
  'exclamationmark.triangle': 'warning',
  'checkmark.circle': 'check-circle',
  'plus.circle.fill': 'add-circle',
  'eye': 'visibility',
  'hand.thumbsup': 'thumb-up',
  'person.crop.circle': 'account-circle',
  'bolt': 'flash-on',
  'shield': 'security',
  'speedometer': 'speed',
  'globe': 'public',
  'cloud': 'cloud',
  'square.and.arrow.up': 'share',
  'square.and.arrow.down': 'download',
  'key': 'vpn-key',
  'checkmark.seal': 'verified',
  'shield.checkered': 'gpp-good',
  'checkmark.shield': 'security',
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 * This ensures a consistent look across platforms, and optimal resource usage.
 * Icon `name`s are based on SF Symbols and require manual mapping to Material Icons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
