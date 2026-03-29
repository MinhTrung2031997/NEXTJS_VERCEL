import { Inter } from 'next/font/google';

export const latin = Inter({ subsets: ['latin'] });
export const latinExt = Inter({ subsets: ['latin-ext'] });
export const vietnamese = Inter({ subsets: ['vietnamese'], weight: '400' });
export const vietnameseBold = Inter({ subsets: ['vietnamese'], weight: '700' });
export const lusitana = Inter({ subsets: ['latin'], weight: ['400', '700'] });