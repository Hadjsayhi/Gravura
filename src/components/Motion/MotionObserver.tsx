'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionObserver() {
 const pathname = usePathname();
 useEffect(() => {
  if (!('IntersectionObserver' in window)) return;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const observer = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.setAttribute('data-revealed', 'true');
    observer.unobserve(entry.target);
   }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  const configure = () => {
   observer.disconnect();
   for (const node of nodes) {
    if (preference.matches) node.removeAttribute('data-revealed');
    else if (!node.hasAttribute('data-revealed')) observer.observe(node);
   }
  };
  configure();
  preference.addEventListener('change', configure);
  return () => { observer.disconnect(); preference.removeEventListener('change', configure); };
 }, [pathname]);
 return null;
}
