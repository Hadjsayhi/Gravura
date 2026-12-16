export const locales = ['en', 'el'] as const;
export type Locale = typeof locales[number];
export function isLocale(value: string): value is Locale {
  return locales.some(locale => locale === value);
}
export const copy = {
 en: { home: 'Home', about: 'About Us', contact: 'Contact', intro: 'Independent clothing brand', story: 'Art, streetwear and individual expression.', connect: "Let's connect." },
 el: { home: 'Αρχική', about: 'Σχετικά', contact: 'Επικοινωνία', intro: 'Ανεξάρτητο brand ένδυσης', story: 'Τέχνη, streetwear και προσωπική έκφραση.', connect: 'Ας επικοινωνήσουμε.' }
} as const;
