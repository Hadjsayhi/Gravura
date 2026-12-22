import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isLocale } from '@/i18n/config';
import Hero from '@/components/Hero/Hero';
import EditorialImage from '@/components/EditorialImage/EditorialImage';
import styles from './Home.module.scss';
export default async function Page({params}: {params: Promise<{locale:string}>}) {
 const {locale}=await params; if(!isLocale(locale)) notFound(); const el=locale==='el';
 return <><Hero locale={locale}/><section id="identity" className={styles.editorial}>
 <p className={styles.label}>01 / {el?'Η ΤΑΥΤΟΤΗΤΑ':'THE IDENTITY'}</p>
 <h2>{el?'Περισσότερο από ρούχα.':'More than clothing.'}</h2><p>{el?'Τέχνη, street culture και προσωπική έκφραση.':'Art, street culture and individual expression.'}</p>
 <div data-reveal="editorial" className={styles.pair}><EditorialImage src="/images/identity-front.png" fallback="/images/legacy-front.jpg" alt={el?'Φωτογραφία συλλογής GRAVURA':'GRAVURA collection photograph'} className={styles.first}/><EditorialImage src="/images/identity-back.png" fallback="/images/legacy-back.jpg" alt={el?'Editorial φωτογραφία GRAVURA':'GRAVURA editorial photograph'} className={styles.second}/></div>
 <div data-reveal="editorial" className={styles.story}><p className={styles.label}>02 / STREET STORIES</p><EditorialImage src="/images/street-story.png" fallback="/images/legacy-story.jpg" alt={el?'Καλλιτεχνική φωτογραφία GRAVURA':'GRAVURA campaign photograph'} className={styles.storyImage}/><div className={styles.storyCopy}><h2>{el?'Φόρεσε την έκφρασή σου.':'Wear your expression.'}</h2><Link href={'/'+locale+'/lookbook'}>LOOKBOOK →</Link><br/><Link href={'/'+locale+'/about'}>{el?'ΣΧΕΤΙΚΑ ΜΕ ΤΗ GRAVURA':'ABOUT GRAVURA'} →</Link></div></div>
 </section></>;
}

export async function generateMetadata({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return pageMetadata(locale, ''); }
