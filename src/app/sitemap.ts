import type { MetadataRoute } from 'next';
import { siteUrl, routes } from '@/lib/seo';
export default function sitemap(): MetadataRoute.Sitemap { return routes.flatMap(route=>['en','el'].map(locale=>({url:siteUrl+'/'+locale+route,alternates:{languages:{en:siteUrl+'/en'+route,el:siteUrl+'/el'+route}}}))); }
