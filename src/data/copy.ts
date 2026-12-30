import { en, type Copy } from './en';
import { es } from './es';
import type { Lang } from './site';

export const copy: Record<Lang, Copy> = { en, es };
export const home: Record<Lang, string> = { en: '/', es: '/es/' };
