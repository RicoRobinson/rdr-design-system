import type { ThemeTokens } from '../types';
import { palette } from '../base';

/**
 * WCAG AAA (7:1 minimum contrast ratio) high-contrast theme.
 * Designed for accessibility — maximum legibility.
 */
export const highContrastTokens: ThemeTokens = {
  color: {
    // Backgrounds — pure black
    bgBase: palette.black,
    bgSubtle: '#0a0a0a',
    bgMuted: '#141414',
    // Surfaces
    surfaceDefault: palette.black,
    surfaceRaised: '#0d0d0d',
    surfaceOverlay: '#111111',
    // Text — pure white for maximum contrast
    textPrimary: palette.white,
    textSecondary: '#e5e5e5',
    textTertiary: '#cccccc',
    textDisabled: '#666666',
    textInverse: palette.black,
    textLink: '#66b3ff',
    textLinkHover: '#99ccff',
    // Border — clearly visible borders
    borderSubtle: '#333333',
    borderDefault: '#666666',
    borderStrong: '#999999',
    borderFocus: '#ffff00', // bright yellow focus ring for maximum visibility
    // Accent — bright, saturated
    accentPrimary: '#1aebff',
    accentPrimaryHover: '#4df0ff',
    accentPrimaryActive: '#80f5ff',
    accentPrimarySubtle: '#001a1f',
    accentPrimaryText: palette.black,
    // Neutral interactive
    neutralDefault: '#222222',
    neutralHover: '#333333',
    neutralActive: '#444444',
    // Status — bright, distinguishable colors
    statusSuccessDefault: '#00e676',
    statusSuccessSubtle: '#001a0d',
    statusSuccessText: '#00e676',
    // Status — warning
    statusWarningDefault: '#ffea00',
    statusWarningSubtle: '#1a1600',
    statusWarningText: '#ffea00',
    // Status — error
    statusErrorDefault: '#ff5252',
    statusErrorSubtle: '#1a0000',
    statusErrorText: '#ff5252',
    // Status — info
    statusInfoDefault: '#40c4ff',
    statusInfoSubtle: '#001a26',
    statusInfoText: '#40c4ff',
  },
};
