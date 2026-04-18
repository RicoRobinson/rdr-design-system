import type { ThemeTokens } from '../types';
import { palette } from '../base';

export const lightTokens: ThemeTokens = {
  color: {
    // Backgrounds
    bgBase: palette.white,
    bgSubtle: palette.slate50,
    bgMuted: palette.slate100,
    // Surfaces
    surfaceDefault: palette.white,
    surfaceRaised: palette.white,
    surfaceOverlay: palette.white,
    // Text
    textPrimary: palette.slate900,
    textSecondary: palette.slate600,
    textTertiary: palette.slate400,
    textDisabled: palette.slate300,
    textInverse: palette.white,
    textLink: palette.blue600,
    textLinkHover: palette.blue700,
    // Border
    borderSubtle: palette.slate100,
    borderDefault: palette.slate200,
    borderStrong: palette.slate400,
    borderFocus: palette.blue500,
    // Accent
    accentPrimary: palette.blue600,
    accentPrimaryHover: palette.blue700,
    accentPrimaryActive: palette.blue800,
    accentPrimarySubtle: palette.blue50,
    accentPrimaryText: palette.white,
    // Neutral interactive
    neutralDefault: palette.slate100,
    neutralHover: palette.slate200,
    neutralActive: palette.slate300,
    // Status — success
    statusSuccessDefault: palette.green600,
    statusSuccessSubtle: palette.green50,
    statusSuccessText: palette.green800,
    // Status — warning
    statusWarningDefault: palette.amber600,
    statusWarningSubtle: palette.amber50,
    statusWarningText: palette.amber800,
    // Status — error
    statusErrorDefault: palette.red600,
    statusErrorSubtle: palette.red50,
    statusErrorText: palette.red800,
    // Status — info
    statusInfoDefault: palette.cyan600,
    statusInfoSubtle: palette.cyan50,
    statusInfoText: palette.cyan700,
  },
};
