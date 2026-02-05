import * as React from 'react';
import Animated, { interpolateColor, useAnimatedStyle, useDerivedValue, withTiming } from 'react-native-reanimated';
import * as SwitchPrimitives from '@rn-primitives/switch';
import { cn } from '@/lib/utils';

const COLORS = {
  active: 'rgb(24, 24, 27)',
  inactive: 'rgb(228, 228, 231)',
} as const;

function Switch({ className, ...props }: SwitchPrimitives.RootProps & { ref?: React.RefObject<SwitchPrimitives.RootRef> }) {
  const progress = useDerivedValue(() => withTiming(props.checked ? 1 : 0, { duration: 200 }));

  const animatedRootStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(progress.value, [0, 1], [COLORS.inactive, COLORS.active]),
  }));

  const animatedThumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withTiming(props.checked ? 18 : 1, { duration: 200 }) }],
  }));

  return (
    <Animated.View
      style={animatedRootStyle}
      className={cn('h-[26px] w-[43px] justify-center rounded-full px-[1px] pt-[3px]', props.disabled && 'opacity-50')}>
      <SwitchPrimitives.Root {...props} className="h-[26px] w-[43px] rounded-full">
        <Animated.View style={animatedThumbStyle}>
          <SwitchPrimitives.Thumb className="h-[22px] w-[22px] rounded-full bg-white shadow-md" />
        </Animated.View>
      </SwitchPrimitives.Root>
    </Animated.View>
  );
}

export { Switch };
