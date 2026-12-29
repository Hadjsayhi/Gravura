'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Logo from '@/components/Logo/Logo';
import { copy, type Locale } from '@/i18n/config';
import styles from './Navigation.module.scss';

export default function Navigation({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = copy[locale];
  const suffix = pathname.replace(/^\/(en|el)(?=\/|$)/, '').replace(/\/$/, '');
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const links = [{ path: '', label: t.home }, { path: '/collection', label: 'COLLECTION' }, { path: '/about', label: t.about }, { path: '/contact', label: t.contact }];
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector('a')?.focus();
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const resize = () => { if (desktop.matches) setOpen(false); };
    window.addEventListener('keydown', escape);
    desktop.addEventListener('change', resize);
    return () => { window.removeEventListener('keydown', escape); desktop.removeEventListener('change', resize); };
  }, [open]);
  const navLinks = () => links.map(({path,label}) => <Link key={path} href={'/'+locale+path} aria-current={suffix===path?'page':undefined} onClick={()=>setOpen(false)}>{label}</Link>);
  return <header className={styles.header} data-tone={'dark'} data-home={suffix===''?'true':'false'}>
    <a className={styles.skip} href="#main">{locale==='el'?'Μετάβαση στο περιεχόμενο':'Skip to content'}</a>
    <div className={styles.inner}>
      <Logo locale={locale} lilac={suffix==='/contact'}/>
      <div className={styles.controls}>
        <nav className={styles.desktop} aria-label={locale==='el'?'Κύρια πλοήγηση':'Main navigation'}>{navLinks()}</nav>
        <nav className={styles.languages} aria-label={locale==='el'?'Γλώσσα':'Language'}>
          <Link href={'/el'+suffix} lang="el" hrefLang="el" aria-current={locale==='el'?'true':undefined}>EL</Link><span aria-hidden="true">/</span><Link href={'/en'+suffix} lang="en" hrefLang="en" aria-current={locale==='en'?'true':undefined}>EN</Link>
        </nav>
        <button ref={toggle} type="button" className={styles.toggle} aria-expanded={open} aria-controls="mobile-navigation" aria-label={locale==='el'?(open?'Κλείσιμο μενού':'Άνοιγμα μενού'):(open?'Close menu':'Open menu')} onClick={()=>setOpen(v=>!v)}><span/><span/></button>
      </div>
    </div>
    <nav ref={menu} id="mobile-navigation" className={styles.mobile} hidden={!open} aria-label={locale==='el'?'Μενού κινητού':'Mobile navigation'}>{navLinks()}</nav>
  </header>;
}
