import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import styles from './Logo.module.scss';
export default function Logo({locale}: {locale: Locale}) {
 return <Link className={styles.wordmark} href={'/'+locale} aria-label={locale==='el'?'GRAVURA — Αρχική':'GRAVURA — Home'}>GRAVURA</Link>;
}
