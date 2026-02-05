import * as React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { getInputA11yProps } from '@/lib/accessibility';
import { cn } from '@/lib/utils';

type InputProps = Omit<TextInputProps, 'value'> & {
  className?: string;
  placeholderClassName?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  invalid?: boolean;
  value?: string | null;
};

const Input = React.forwardRef<TextInput, InputProps>(
  (
    {
      className,
      placeholderClassName,
      onEndEditing,
      value,
      onChange,
      onChangeText,
      accessibilityLabel,
      accessibilityHint,
      invalid,
      ...props
    },
    ref
  ) => {
    const a11yProps = accessibilityLabel
      ? getInputA11yProps(accessibilityLabel, accessibilityHint, props.editable === false)
      : {};

    return (
      <TextInput
        ref={ref}
        className={cn(
          'border-input bg-background text-foreground h-12 rounded-xl border px-4 text-base',
          props.editable === false && 'opacity-50',
          invalid && 'border-destructive',
          className
        )}
        autoCapitalize="none"
        placeholderClassName={cn('text-muted-foreground', placeholderClassName)}
        onChangeText={(onChangeText || onChange) as any}
        value={value || ''}
        onEndEditing={onEndEditing || ((e) => e.target.blur())}
        {...a11yProps}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };
