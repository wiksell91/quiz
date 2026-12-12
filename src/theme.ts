// Spelets färger och typsnitt på ett ställe, så att alla skärmar ser likadana ut.
export const colors = {
  background: '#0B0A1F', // mörk navy
  backgroundAlt: '#1A1240', // mörklila, används i gradienten
  surface: 'rgba(255, 255, 255, 0.06)',
  border: 'rgba(255, 255, 255, 0.12)',
  text: '#FFFFFF',
  textMuted: '#A9A4C9',
  pink: '#FF3D8B',
  cyan: '#3DE0FF',
  violet: '#8A4DFF',
  yellow: '#FFC93D',
} as const;

export const fonts = {
  heading: 'SpaceGrotesk_700Bold',
  headingMedium: 'SpaceGrotesk_500Medium',
  body: 'Inter_400Regular',
  bodyBold: 'Inter_600SemiBold',
} as const;
