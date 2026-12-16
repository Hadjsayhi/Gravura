import Link from 'next/link';
import type { Locale } from '@/i18n/config';
export default function Logo({locale}: {locale: Locale}) { return <Link className="wordmark" href={'/'+locale}>GRAVURA</Link>; }
