import type { Metadata } from 'next';
export const siteUrl = 'https://gravura-preview.netlify.app';
export const routes = ['', '/about', '/contact'] as const;
type Route = typeof routes[number];
const copy = {
 en: { '': ['GRAVURA — Independent clothing brand','Art, streetwear and individual expression. Explore the GRAVURA campaign.'], '/about': ['About GRAVURA','Explore the connection between art, streetwear and individual expression.'], '/contact': ['Contact GRAVURA','Connect with GRAVURA for collaborations and enquiries.'] },
 el: { '': ['GRAVURA — Ανεξάρτητο brand ρούχων','Τέχνη, streetwear και προσωπική έκφραση. Ανακάλυψε την καμπάνια GRAVURA.'], '/about': ['Σχετικά με τη GRAVURA','Ανακάλυψε τη σύνδεση ανάμεσα στην τέχνη, το streetwear και την προσωπική έκφραση.'], '/contact': ['Επικοινωνία με τη GRAVURA','Επικοινώνησε με τη GRAVURA για συνεργασίες και ερωτήσεις.'] }
} as const;
export function pageMetadata(locale: 'en'|'el', route: Route): Metadata {
 const [title, description] = copy[locale][route];
 const url = '/'+locale+route;
 return { metadataBase: new URL(siteUrl), title, description,
 alternates: { canonical: url, languages: { en:'/en'+route, el:'/el'+route, 'x-default':'/en'+route } },
 openGraph: { type:'website', siteName:'GRAVURA', title, description, url, locale:locale==='el'?'el_GR':'en_US', alternateLocale:[locale==='el'?'en_US':'el_GR'], images:[{url:'/images/editorial-04.png',alt:'GRAVURA editorial'}] },
 twitter:{card:'summary_large_image',title,description,images:['/images/editorial-04.png']},
 robots:{index:false,follow:true} };
}
