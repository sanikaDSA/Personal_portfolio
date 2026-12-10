import type { ProjectFilter } from './portfolioData';

export type ProjectCategory = Exclude<ProjectFilter, 'All'>;

export interface CategoryTheme {
  accentHex: string;
  textClass: string;
  borderHoverClass: string;
  tintBgClass: string;
  tintBorderClass: string;
  barClass: string;
  buttonHoverClass: string;
}

const PURPLE_THEME: CategoryTheme = {
  accentHex: '#542BC5',
  textClass: 'text-[#542BC5]',
  borderHoverClass: 'hover:border-[#542BC5]',
  tintBgClass: 'bg-[#F3EDFF]',
  tintBorderClass: 'border-[#D9C8FF]',
  barClass: 'bg-gradient-to-r from-[#542BC5] via-[#7A52E8] to-[#B49AFB]',
  buttonHoverClass: 'hover:text-[#302078]',
};

const DEEP_PURPLE_THEME: CategoryTheme = {
  accentHex: '#302078',
  textClass: 'text-[#302078]',
  borderHoverClass: 'hover:border-[#302078]',
  tintBgClass: 'bg-[#EFE8FF]',
  tintBorderClass: 'border-[#CBB6FF]',
  barClass: 'bg-gradient-to-r from-[#302078] via-[#542BC5] to-[#B49AFB]',
  buttonHoverClass: 'hover:text-[#542BC5]',
};

export const CATEGORY_THEMES: Record<ProjectCategory, CategoryTheme> = {
  'Speech & Voice AI': PURPLE_THEME,
  'Conversational AI': PURPLE_THEME,
  'Mobile & Analytics': DEEP_PURPLE_THEME,
  'Digital Twin & Robotics': DEEP_PURPLE_THEME,
};
