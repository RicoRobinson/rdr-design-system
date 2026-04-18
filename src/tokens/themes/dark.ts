import type { ThemeTokens } from '../types';
import { palette } from '../base';

export const darkTokens: ThemeTokens = {
  color: {
    // Backgrounds
    bgBase: palette.slate950,
    bgSubtle: palette.slate900,
    bgMuted: palette.slate800,
    // Surfaces
    surfaceDefault: palette.slate900,
    surfaceRaised: palette.slate800,
    surfaceOverlay: palette.slate700,
    // Text
    textPrimary: palette.slate50,
    textSecondary: palette.slate400,
    textTertiary: palette.slate500,
    textDisabled: palette.slate600,
    textInverse: palette.slate900,
    textLink: palette.blue400,
    textLinkHover: palette.blue300,
    // Border
    borderSubtle: palette.slate800,
    borderDefault: palette.slate700,
    borderStrong: palette.slate500,
    borderFocus: palette.blue400,
    // Accent
    accentPrimary: palette.blue500,
    accentPrimaryHover: palette.blue400,
    accentPrimaryActive: palette.blue300,
    accentPrimarySubtle: palette.blue950,
    accentPrimaryText: palette.white,
    // Neutral interactive
    neutralDefault: palette.slate800,
    neutralHover: palette.slate700,
    neutralActive: palette.slate600,
    // Status — success
    statusSuccessDefault: palette.green500,
    statusSuccessSubtle: palette.green900,
    statusSuccessText: palette.green200,
    // Status — warning
    statusWarningDefault: palette.amber500,
    statusWarningSubtle: palette.amber900,
    statusWarningText: palette.amber200,
    // Status — error
    statusErrorDefault: palette.red500,
    statusErrorSubtle: palette.red900,
    statusErrorText: palette.red200,
    // Status — info
    statusInfoDefault: palette.cyan500,
    statusInfoSubtle: palette.cyan900,
    statusInfoText: palette.cyan200,
  },
};
