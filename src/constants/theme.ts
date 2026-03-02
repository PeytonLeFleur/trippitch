// TripPitch Design Tokens
// Based on Airbnb-style UI with BLUE primary

export const colors = {
  // Primary (Blue)
  primary: {
    DEFAULT: '#4A90D9',
    50: '#E8F1FA',
    100: '#D1E3F5',
    200: '#A3C7EB',
    300: '#75ABE1',
    400: '#4A90D9',
    500: '#3A7BC4',
    600: '#2E63A0',
    700: '#224A78',
    800: '#163150',
    900: '#0B1928',
  },
  // Secondary (Orange)
  secondary: {
    DEFAULT: '#E86A33',
    50: '#FEF0E9',
    100: '#FDE1D3',
    200: '#FBC3A7',
    300: '#F9A57B',
    400: '#E86A33',
    500: '#D45A26',
    600: '#B34A1F',
    700: '#8C3A18',
    800: '#652A11',
    900: '#3E1A0A',
  },
  // Semantic
  success: '#6BBF6A',
  gold: '#D4A03C',
  error: '#DC2626',
  warning: '#F59E0B',
  // Backgrounds
  background: {
    dark: '#1A1A2E',
    surface: '#FAF9F6',
    card: '#FFFFFF',
    muted: '#F8F7F4',
  },
  // Text
  text: {
    primary: '#1A1A2E',
    secondary: '#666666',
    muted: '#999999',
    white: '#FFFFFF',
  },
  // Border
  border: '#E8E6E0',
} as const;

// Category colors and metadata
export const categories = {
  transport: {
    id: 'transport',
    label: 'Getting There',
    icon: 'plane',
    color: colors.primary.DEFAULT,
  },
  stay: {
    id: 'stay',
    label: 'Where We Stay',
    icon: 'home',
    color: colors.primary.DEFAULT,
  },
  food: {
    id: 'food',
    label: 'Food & Drinks',
    icon: 'utensils',
    color: colors.gold,
  },
  activities: {
    id: 'activities',
    label: 'Things To Do',
    icon: 'compass',
    color: colors.success,
  },
} as const;

export type CategoryId = keyof typeof categories;

// Border radius
export const radius = {
  card: 20,
  button: 14,
  input: 12,
  badge: 20,
} as const;

// Spacing (based on 4px grid)
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

// Typography
export const typography = {
  display: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontWeight: '700',
  },
  displayBold: {
    fontFamily: 'PlayfairDisplay_800ExtraBold',
    fontWeight: '800',
  },
  body: {
    fontFamily: 'DMSans_400Regular',
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: 'DMSans_500Medium',
    fontWeight: '500',
  },
  bodySemibold: {
    fontFamily: 'DMSans_600SemiBold',
    fontWeight: '600',
  },
  bodyBold: {
    fontFamily: 'DMSans_700Bold',
    fontWeight: '700',
  },
} as const;

// Shadows (for card elevation)
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
} as const;
