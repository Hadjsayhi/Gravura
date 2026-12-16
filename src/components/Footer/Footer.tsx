import Link from 'next/link';
import Logo from '@/components/Logo/Logo';
import type {Locale} from '@/i18n/config';
export default function Footer({locale}:{locale:Locale}) { return <footer className="site-footer"><Logo locale={locale}/><nav aria-label={locale==='el'?'Σύνδεσμοι υποσέλιδου':'Footer links'}><a href="https://www.instagram.com/__gravura__/">Instagram</a><Link href={'/'+locale+'/contact'}>{locale==='el'?'Επικοινωνία':'Contact'}</Link></nav></footer>; }
