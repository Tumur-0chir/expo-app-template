/**
 * Accessibility utilities
 */
import { AccessibilityState } from 'react-native';

export interface AccessibilityProps {
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?:
    | 'none'
    | 'button'
    | 'link'
    | 'search'
    | 'image'
    | 'text'
    | 'header'
    | 'checkbox'
    | 'switch'
    | 'tab'
    | 'tablist';
  accessibilityState?: AccessibilityState;
  accessibilityViewIsModal?: boolean;
  importantForAccessibility?: 'auto' | 'yes' | 'no' | 'no-hide-descendants';
}

export function getButtonA11yProps(
  label: string,
  hint?: string,
  disabled?: boolean | null,
  loading?: boolean
): AccessibilityProps {
  return {
    accessibilityRole: 'button',
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityState: {
      disabled: disabled || loading,
      busy: loading,
    },
  };
}

export function getInputA11yProps(label: string, hint?: string, disabled?: boolean): AccessibilityProps {
  return {
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityState: {
      disabled,
    },
  };
}

export function getCheckboxA11yProps(label: string, hint?: string, checked?: boolean, disabled?: boolean): AccessibilityProps {
  return {
    accessibilityRole: 'checkbox',
    accessibilityLabel: label,
    accessibilityHint: hint,
    accessibilityState: {
      disabled,
      checked,
    },
  };
}
