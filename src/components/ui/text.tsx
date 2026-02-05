import React from 'react';
import { Text as RNText, TextProps } from 'react-native';
import { typography } from '@/theme/typography';
import * as Slot from '@rn-primitives/slot';
import { cn } from '@/lib/utils';

export const TextClassContext = React.createContext<string | undefined>(undefined);

type Variant = keyof typeof typography;

interface Props extends TextProps {
  variant?: Variant;
  className?: string;
  asChild?: boolean;
}

export const Text = ({ variant, className, style, asChild = false, ...props }: Props) => {
  const inheritedClasses = React.useContext(TextClassContext);

  const Component = asChild ? Slot.Text : RNText;

  const variantStyle = variant ? typography[variant] : undefined;

  return (
    <Component
      {...props}
      style={[variantStyle, style]}
      className={cn('text-foreground text-base', inheritedClasses, className)}
    />
  );
};
