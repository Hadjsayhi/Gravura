import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Bodoni_Moda, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { locales, isLocale } from '@/i18n/config';
import Navigation from '@/components/Navigation/Navigation';
import MotionObserver from '@/components/Motion/MotionObserver';
import '@/styles/motion.scss';
import Footer from '@/components/Footer/Footer';
import '@/styles/globals.scss';
import '@/styles/home-shell.scss';
const bodoni = Bodoni_Moda({ subsets: ['latin'], variable: '--font-bodoni', display: 'swap' });
const inter = Inter({ subsets: ['latin', 'greek'], variable: '--font-inter', display: 'swap' });
export const metadata: Metadata = { title: 'GRAVURA', description: 'Independent clothing brand' };
export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
 const { locale } = await params;
 if (!isLocale(locale)) notFound();
 return <html lang={locale} className={`${bodoni.variable} ${inter.variable}`}><body><Navigation locale={locale}/><main id="main" tabIndex={-1}>{children}</main><MotionObserver/><Footer locale={locale}/></body></html>;
}
