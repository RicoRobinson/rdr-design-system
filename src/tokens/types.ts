export type ThemeMode = 'light' | 'dark' | 'high-contrast';

/** CSS color string (hex, rgb, hsl, etc.) */
export type ColorToken = string;
/** CSS dimension string (rem, px, em) */
export type DimensionToken = string;
/** CSS font-family string */
export type FontFamilyToken = string;
/** Numeric font-weight */
export type FontWeightToken = number;
/** CSS duration string (ms, s) */
export type DurationToken = string;
/** CSS easing / cubic-bezier string */
export type EasingToken = string;
/** Unitless number */
export type NumberToken = number;

export interface ColorTokens {
  // Backgrounds
  bgBase: ColorToken;
  bgSubtle: ColorToken;
  bgMuted: ColorToken;
  // Surfaces
  surfaceDefault: ColorToken;
  surfaceRaised: ColorToken;
  surfaceOverlay: ColorToken;
  // Text
  textPrimary: ColorToken;
  textSecondary: ColorToken;
  textTertiary: ColorToken;
  textDisabled: ColorToken;
  textInverse: ColorToken;
  textLink: ColorToken;
  textLinkHover: ColorToken;
  // Border
  borderSubtle: ColorToken;
  borderDefault: ColorToken;
  borderStrong: ColorToken;
  borderFocus: ColorToken;
  // Accent / Brand
  accentPrimary: ColorToken;
  accentPrimaryHover: ColorToken;
  accentPrimaryActive: ColorToken;
  accentPrimarySubtle: ColorToken;
  accentPrimaryText: ColorToken;
  // Neutral interactive
  neutralDefault: ColorToken;
  neutralHover: ColorToken;
  neutralActive: ColorToken;
  // Status — success
  statusSuccessDefault: ColorToken;
  statusSuccessSubtle: ColorToken;
  statusSuccessText: ColorToken;
  // Status — warning
  statusWarningDefault: ColorToken;
  statusWarningSubtle: ColorToken;
  statusWarningText: ColorToken;
  // Status — error
  statusErrorDefault: ColorToken;
  statusErrorSubtle: ColorToken;
  statusErrorText: ColorToken;
  // Status — info
  statusInfoDefault: ColorToken;
  statusInfoSubtle: ColorToken;
  statusInfoText: ColorToken;
}

export interface SpacingTokens {
  '0': DimensionToken;
  '0.5': DimensionToken;
  '1': DimensionToken;
  '1.5': DimensionToken;
  '2': DimensionToken;
  '3': DimensionToken;
  '4': DimensionToken;
  '5': DimensionToken;
  '6': DimensionToken;
  '8': DimensionToken;
  '10': DimensionToken;
  '12': DimensionToken;
  '16': DimensionToken;
  '20': DimensionToken;
  '24': DimensionToken;
  '32': DimensionToken;
}

export interface TypographyTokens {
  fontFamilySans: FontFamilyToken;
  fontFamilyMono: FontFamilyToken;
  fontSizeXs: DimensionToken;
  fontSizeSm: DimensionToken;
  fontSizeMd: DimensionToken;
  fontSizeLg: DimensionToken;
  fontSizeXl: DimensionToken;
  fontSize2xl: DimensionToken;
  fontSize3xl: DimensionToken;
  fontSize4xl: DimensionToken;
  fontSize5xl: DimensionToken;
  fontWeightRegular: FontWeightToken;
  fontWeightMedium: FontWeightToken;
  fontWeightSemibold: FontWeightToken;
  fontWeightBold: FontWeightToken;
  lineHeightNone: NumberToken;
  lineHeightTight: NumberToken;
  lineHeightSnug: NumberToken;
  lineHeightNormal: NumberToken;
  lineHeightRelaxed: NumberToken;
  letterSpacingTight: DimensionToken;
  letterSpacingNormal: DimensionToken;
  letterSpacingWide: DimensionToken;
  letterSpacingWider: DimensionToken;
}

export interface BorderTokens {
  radiusNone: DimensionToken;
  radiusSm: DimensionToken;
  radiusMd: DimensionToken;
  radiusLg: DimensionToken;
  radiusXl: DimensionToken;
  radius2xl: DimensionToken;
  radiusFull: DimensionToken;
  widthThin: DimensionToken;
  widthDefault: DimensionToken;
  widthThick: DimensionToken;
}

export interface ShadowTokens {
  none: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  '2xl': string;
}

export interface MotionTokens {
  durationInstant: DurationToken;
  durationFast: DurationToken;
  durationNormal: DurationToken;
  durationSlow: DurationToken;
  durationSlower: DurationToken;
  easingLinear: EasingToken;
  easingDefault: EasingToken;
  easingIn: EasingToken;
  easingOut: EasingToken;
  easingInOut: EasingToken;
  easingSpring: EasingToken;
}

export interface ZIndexTokens {
  hide: NumberToken;
  base: NumberToken;
  docked: NumberToken;
  dropdown: NumberToken;
  sticky: NumberToken;
  banner: NumberToken;
  overlay: NumberToken;
  modal: NumberToken;
  popover: NumberToken;
  skipNav: NumberToken;
  toast: NumberToken;
  tooltip: NumberToken;
}

/** Color tokens — theme-specific */
export interface ThemeTokens {
  color: ColorTokens;
}

/** Global tokens — shared across all themes */
export interface GlobalTokens {
  spacing: SpacingTokens;
  typography: TypographyTokens;
  border: BorderTokens;
  shadow: ShadowTokens;
  motion: MotionTokens;
  zIndex: ZIndexTokens;
}
