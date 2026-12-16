import { notFound } from 'next/navigation';
import { isLocale, copy } from '@/i18n/config';
export default async function Page({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return <section className="contact"><h1>{copy[locale].connect}</h1><a href="https://www.instagram.com/__gravura__/">Instagram ↗</a></section>; }
