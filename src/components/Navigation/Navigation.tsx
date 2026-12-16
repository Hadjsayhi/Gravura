import Link from 'next/link';
import Logo from '@/components/Logo/Logo';
import { copy, type Locale } from '@/i18n/config';
export default function Navigation({locale}: {locale: Locale}) {
 const t = copy[locale];
 return <header className="site-header"><Logo locale={locale}/><nav aria-label={locale==='el'?'Κύρια πλοήγηση':'Main navigation'}><Link href={'/'+locale}>{t.home}</Link><Link href={'/'+locale+'/about'}>{t.about}</Link><Link href={'/'+locale+'/contact'}>{t.contact}</Link><Link href="/el" lang="el" aria-current={locale==='el'?'true':undefined}>EL</Link><Link href="/en" lang="en" aria-current={locale==='en'?'true':undefined}>EN</Link></nav></header>;
}
