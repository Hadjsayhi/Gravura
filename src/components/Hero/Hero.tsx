import { copy, type Locale } from '@/i18n/config';
export default function Hero({locale}: {locale: Locale}) { return <section className="hero"><h1>GRAVURA</h1><p>{copy[locale].intro}</p></section>; }
