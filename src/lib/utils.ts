import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const CONTACT_EMAIL = 'martin.winkel.pps@gmail.com';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
