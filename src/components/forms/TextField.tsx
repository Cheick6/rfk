import { useId } from 'react';
import { Text, TextInput, View, type TextInputProps } from 'react-native';

import { cn } from '@/lib/cn';
import { colors } from '@/theme/tokens';

interface TextFieldProps
  extends Pick<TextInputProps, 'inputMode' | 'multiline' | 'onChangeText' | 'onSubmitEditing' | 'value'> {
  label: string;
  autoComplete?: TextInputProps['autoComplete'] | 'address-level2';
  hint?: string;
  error?: string;
}

export function TextField({ label, hint, error, multiline, autoComplete, ...inputProps }: TextFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <View className="gap-2">
      <Text nativeID={`${id}-label`} className="font-medium text-base text-ink">
        {label}
      </Text>
      <TextInput
        {...inputProps}
        autoComplete={autoComplete as TextInputProps['autoComplete']}
        aria-labelledby={`${id}-label`}
        aria-describedby={message ? messageId : undefined}
        aria-invalid={Boolean(error)}
        multiline={multiline}
        numberOfLines={multiline ? 5 : undefined}
        selectionColor={colors.glow}
        className={cn(
          'w-full rounded-lg border bg-background px-4 py-3 font-sans text-base text-ink',
          multiline ? 'min-h-[132px]' : 'h-12',
          error ? 'border-danger' : 'border-field',
        )}
      />
      {message ? (
        <Text
          nativeID={messageId}
          role={error ? 'alert' : undefined}
          className={cn('font-sans text-sm leading-5', error ? 'text-danger' : 'text-muted')}
        >
          {message}
        </Text>
      ) : null}
    </View>
  );
}
