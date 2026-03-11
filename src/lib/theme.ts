/**
 * Centralized Design Tokens — AI Command Center Theme
 * All color tokens, gradients, and design constants in one place.
 */

export const colors = {
  background: '#06080F',
  foreground: '#E6F1FF',
  primary: '#00E5FF',       // Neon Cyan
  secondary: '#7C3AED',     // Deep Purple
  accent: '#00FFA3',        // Neon Green
  muted: '#1A1F35',
  mutedForeground: '#8892B0',
  card: '#0D1117',
  cardForeground: '#E6F1FF',
  border: '#1E293B',
  ring: '#00E5FF',
  destructive: '#FF4757',
} as const;

export const gradients = {
  heroPrimary: 'from-[#00E5FF]/20 via-[#7C3AED]/10 to-transparent',
  heroOverlay: 'from-black/40 via-black/60 to-[#06080F]',
  cardGlow: 'from-[#00E5FF]/5 to-[#7C3AED]/5',
  accentLine: 'from-[#00E5FF] to-[#00FFA3]',
  sectionFade: 'from-transparent via-[#00E5FF]/5 to-transparent',
} as const;

export const glowShadows = {
  primary: '0 0 15px rgba(0, 229, 255, 0.3), 0 0 30px rgba(0, 229, 255, 0.15)',
  secondary: '0 0 15px rgba(124, 58, 237, 0.3), 0 0 30px rgba(124, 58, 237, 0.15)',
  accent: '0 0 15px rgba(0, 255, 163, 0.3), 0 0 30px rgba(0, 255, 163, 0.15)',
  node: '0 0 8px rgba(0, 229, 255, 0.5)',
} as const;

export const projectGradients: Record<string, string> = {
  'AI Agents': 'from-[#00E5FF]/20 to-[#7C3AED]/20',
  'FinTech': 'from-[#FFD700]/20 to-[#FF6B35]/20',
  'Data Science': 'from-[#00E5FF]/20 to-[#0066FF]/20',
  'Sustainability': 'from-[#00FFA3]/20 to-[#00B8D4]/20',
  'Enterprise': 'from-[#7C3AED]/20 to-[#FF6B9D]/20',
  'Healthcare': 'from-[#FF4757]/20 to-[#FF6B9D]/20',
  'Autonomous Systems': 'from-[#7C3AED]/20 to-[#00E5FF]/20',
} as const;

export type ThemeColor = keyof typeof colors;
