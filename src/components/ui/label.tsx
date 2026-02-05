import * as React from 'react';
import * as LabelPrimitive from '@rn-primitives/label';
import { cn } from '@/lib/utils';

function Label({
  className,
  onPress,
  onLongPress,
  onPressIn,
  onPressOut,
  ...props
}: LabelPrimitive.TextProps & {
  ref?: React.RefObject<LabelPrimitive.TextRef>;
}) {
  return (
    <LabelPrimitive.Root onPress={onPress} onLongPress={onLongPress} onPressIn={onPressIn} onPressOut={onPressOut}>
      <LabelPrimitive.Text className={cn('text-foreground text-base font-medium', className)} {...props} />
    </LabelPrimitive.Root>
  );
}

export { Label };
