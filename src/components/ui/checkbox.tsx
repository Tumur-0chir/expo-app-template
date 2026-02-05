import * as React from 'react';
import { Platform } from 'react-native';
import * as CheckboxPrimitive from '@rn-primitives/checkbox';
import { Check as CheckIcon } from 'lucide-react-native';
import { cn, iconWithClassName } from '@/lib/utils';

const Check = iconWithClassName(CheckIcon);

function Checkbox({
  className,
  ...props
}: CheckboxPrimitive.RootProps & {
  ref?: React.RefObject<CheckboxPrimitive.RootRef>;
}) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'border-primary h-5 w-5 shrink-0 rounded border disabled:opacity-50',
        props.checked && 'bg-primary',
        className
      )}
      {...props}>
      <CheckboxPrimitive.Indicator className={cn('h-full w-full items-center justify-center')}>
        <Check size={12} strokeWidth={Platform.OS === 'web' ? 2.5 : 3.5} className="text-primary-foreground" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
