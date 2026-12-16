import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { locales, isLocale } from '@/i18n/config';
import Navigation from '@/components/Navigation/Navigation';
import Footer from '@/components/Footer/Footer';
import '@/styles/globals.scss';
export const metadata: Metadata = { title: 'GRAVURA', description: 'Independent clothing brand' };
export function generateStaticParams() { return locales.map(locale => ({ locale })); }
export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
 const { locale } = await params;
 if (!isLocale(locale)) notFound();
 return <html lang={locale}><body><Navigation locale={locale}/><main id="main">{children}</main><Footer locale={locale}/></body></html>;
}
