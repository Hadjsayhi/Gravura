import { pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import EditorialImage from '@/components/EditorialImage/EditorialImage';
import styles from './About.module.scss';
const editorial = {
 en: { label:'01 / THE IDENTITY', title:'More than clothing.', intro:'GRAVURA explores the connection between art, streetwear and individual expression.', signature:'ART / STYLE / EXPRESSION', philosophy:'Clothing as a canvas for creativity.', detail:'Inspired by illustration, alternative culture and everyday life.', landscape:'GRAVURA graphic shirt beside a lake', portrait:'GRAVURA clothing and tote bag in an urban setting' },
 el: { label:'01 / Η ΤΑΥΤΟΤΗΤΑ', title:'Περισσότερο από ρούχα.', intro:'Η GRAVURA εξερευνά τη σύνδεση ανάμεσα στην τέχνη, το streetwear και την προσωπική έκφραση.', signature:'ΤΕΧΝΗ / ΣΤΥΛ / ΕΚΦΡΑΣΗ', philosophy:'Το ρούχο ως καμβάς δημιουργικότητας.', detail:'Έμπνευση από την εικονογράφηση, την εναλλακτική κουλτούρα και την καθημερινότητα.', landscape:'Μπλούζα GRAVURA με σχέδιο δίπλα σε λίμνη', portrait:'Ρούχα και τσάντα GRAVURA σε αστικό τοπίο' }
} as const;
export default async function Page({params}: {params: Promise<{locale:string}>}) {
 const {locale}=await params;
 if(!isLocale(locale)) notFound();
 const t=editorial[locale];
 return <article className={styles.about}>
  <section data-motion="soft" className={styles.identity}>
   <p className={styles.label}>{t.label}</p>
   <h1 className={styles.title}>{t.title}</h1>
   <picture style={{display:"contents"}}><source type="image/webp" srcSet="/images/editorial-04.webp"/><img className={styles.landscape} src="/images/editorial-04.png" alt={t.landscape} fetchPriority="high" decoding="async"/></picture>
   <p className={styles.intro}>{t.intro}</p>
   <p className={styles.signature}>{t.signature}</p>
  </section>
  <section data-reveal="soft" className={styles.philosophy}>
   <h2>{t.philosophy}</h2>
   <EditorialImage className={styles.portrait} src="/images/street-story.png" fallback="/images/legacy-story.jpg" alt={t.portrait}/>
   <p>{t.detail}</p>
  </section>
 </article>;
}

export async function generateMetadata({params}: {params: Promise<{locale:string}>}) { const {locale}=await params; if(!isLocale(locale)) notFound(); return pageMetadata(locale, '/about'); }
