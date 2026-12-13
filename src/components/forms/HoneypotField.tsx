import { TextInput, View } from 'react-native';

interface HoneypotFieldProps {
  value: string;
  onChange: (value: string) => void;
}

/** Champ piège pour les robots, invisible et hors de la navigation clavier. */
export function HoneypotField({ value, onChange }: HoneypotFieldProps) {
  return (
    <View aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
      <TextInput value={value} onChangeText={onChange} tabIndex={-1} autoComplete="off" placeholder="Site web" />
    </View>
  );
}
