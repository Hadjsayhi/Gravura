import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { pageMetadata } from '@/lib/seo';
import EditorialImage from '@/components/EditorialImage/EditorialImage';
import styles from './Lookbook.module.scss';
type Props = {params: Promise<{locale:string}>};
export async function generateMetadata({params}:Props) {const {locale}=await params;if(!isLocale(locale))notFound();return pageMetadata(locale,'/lookbook');}
export default async function Lookbook({params}:Props) {
 const {locale}=await params;if(!isLocale(locale))notFound();const el=locale==='el';
 return <article className={styles.lookbook}>
 <header className={styles.intro} data-motion="soft"><p>GRAVURA / EDITORIAL</p><h1>LOOKBOOK</h1><p>{el?'Τέχνη, ένδυμα και έκφραση.':'Art, clothing and expression.'}</p></header>
 <section className={styles.section}><h2>01 / STREET STORIES</h2><div className={styles.feature} data-reveal="editorial"><EditorialImage className={styles.photo} src="/images/street-story.png" fallback="/images/legacy-story.jpg" alt={el?'Φωτογραφία καμπάνιας GRAVURA':'GRAVURA campaign photograph'}/></div></section>
 <section className={styles.section}><h2>02 / THE PIECES</h2><div className={styles.pair} data-reveal="editorial"><EditorialImage className={styles.photo} src="/images/identity-front.png" fallback="/images/legacy-front.jpg" alt={el?'Ένδυμα GRAVURA, μπροστινή όψη':'GRAVURA garment, front view'}/><EditorialImage className={styles.photo} src="/images/identity-back.png" fallback="/images/legacy-back.jpg" alt={el?'Ένδυμα GRAVURA, πίσω όψη':'GRAVURA garment, back view'}/></div></section>
 <section className={styles.section}><h2>03 / COMMUNITY</h2><div className={styles.feature} data-reveal="editorial"><EditorialImage className={styles.photo} src="/images/editorial-04.png" fallback="/images/legacy-story.jpg" alt={el?'Editorial φωτογραφία GRAVURA':'GRAVURA editorial photograph'}/></div></section>
 </article>;
}