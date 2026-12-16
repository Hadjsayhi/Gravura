import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import styles from './Contact.module.scss';

const content = {
 en: { label:'03 / CONTACT', title:'Let’s connect.', email:'Email', soon:'Coming soon', note:'For collaborations, enquiries and more.' },
 el: { label:'03 / ΕΠΙΚΟΙΝΩΝΙΑ', title:'Ας επικοινωνήσουμε.', email:'Email', soon:'Σύντομα διαθέσιμο', note:'Για συνεργασίες, ερωτήσεις και περισσότερα.' }
} as const;

export default async function Page({params}: {params: Promise<{locale:string}>}) {
 const {locale}=await params;
 if(!isLocale(locale)) notFound();
 const t=content[locale];
 return <section data-motion="soft" className={styles.contact}>
  <p className={styles.label}>{t.label}</p>
  <h1>{locale==='en'?<>Let’s <span>connect.</span></>:t.title}</h1>
  <div className={styles.channels}>
   <a className={styles.channel} href="https://www.instagram.com/__gravura__/">
    <span className={styles.channelName}>Instagram</span>
    <span className={styles.value}>@__gravura__ <span aria-hidden="true">↗</span></span>
   </a>
   <div className={styles.channel}>
    <span className={styles.channelName}>{t.email}</span>
    <span className={styles.value}>{t.soon}</span>
   </div>
  </div>
  <p className={styles.note}>{t.note}</p>
 </section>;
}

export async function generateMetadata({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return pageMetadata(locale, '/contact'); }
