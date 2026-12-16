import { notFound } from 'next/navigation';
import { isLocale, copy } from '@/i18n/config';
export default async function Page({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return <section className="editorial"><h1>{copy[locale].about}</h1><p>{copy[locale].story}</p></section>; }
