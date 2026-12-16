import { copy, type Locale } from '@/i18n/config';
export default function Footer({locale}: {locale: Locale}) { return <footer className="site-footer">GRAVURA — {copy[locale].intro}</footer>; }
