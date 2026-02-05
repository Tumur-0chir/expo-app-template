import * as React from 'react';
import { ActivityIndicator, Pressable } from 'react-native';
import { cva, type VariantProps } from 'class-variance-authority';
import { getButtonA11yProps } from '@/lib/accessibility';
import { cn } from '@/lib/utils';
import { TextClassContext } from '@/components/ui/text';

const buttonVariants = cva('group flex flex-row items-center justify-center gap-2 overflow-hidden rounded-xl', {
  variants: {
    variant: {
      default: 'bg-primary active:opacity-90',
      destructive: 'bg-destructive active:opacity-90',
      outline: 'border border-primary bg-background active:bg-gray-100',
      secondary: 'bg-secondary active:opacity-80',
      ghost: 'active:bg-accent',
      link: 'px-0',
    },
    size: {
      default: 'h-12 px-5 py-3',
      sm: 'h-10 rounded-xl px-3',
      lg: 'h-14 rounded-xl px-8',
      icon: 'h-10 w-10',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

const buttonTextVariants = cva('text-base font-medium', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-primary',
      secondary: 'text-secondary-foreground',
      ghost: 'text-foreground',
      link: 'text-primary',
    },
    size: {
      default: '',
      sm: 'text-sm',
      lg: 'text-lg',
      icon: '',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
});

type ButtonProps = React.ComponentProps<typeof Pressable> &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
    icon?: React.ReactNode;
    accessibilityLabel?: string;
    accessibilityHint?: string;
  };

function Button({
  ref,
  className,
  variant,
  size,
  children,
  disabled,
  icon,
  loading,
  accessibilityLabel,
  accessibilityHint,
  ...props
}: ButtonProps) {
  const btnClassName = cn((disabled || loading) && 'opacity-40', buttonVariants({ variant, size, className }));
  const textContextValue = buttonTextVariants({ variant, size });

  const buttonText = typeof children === 'string' ? children : '';
  const a11yLabel = accessibilityLabel || buttonText || 'Button';

  const a11yProps = getButtonA11yProps(a11yLabel, accessibilityHint, disabled, loading);

  return (
    <TextClassContext.Provider value={textContextValue}>
      <Pressable className={btnClassName} ref={ref} {...a11yProps} {...props} disabled={loading || disabled}>
        {loading ? <ActivityIndicator size="small" color="white" /> : icon}
        {typeof children === 'function' ? undefined : children}
      </Pressable>
    </TextClassContext.Provider>
  );
}

export { Button, buttonTextVariants, buttonVariants };
export type { ButtonProps };
