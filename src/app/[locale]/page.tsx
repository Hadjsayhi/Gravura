import { notFound } from 'next/navigation';
import { isLocale, copy } from '@/i18n/config';
import Hero from '@/components/Hero/Hero';
export default async function Page({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return <><Hero locale={locale}/><section className="editorial"><h2>{copy[locale].story}</h2></section></>; }
