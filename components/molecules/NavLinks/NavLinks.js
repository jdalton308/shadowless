'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { links, nav } from '@/content/copy';
import styles from './NavLinks.module.css';

const ITEMS = [
  { href: '/inventory', label: nav.inventory },
  { href: '/shows', label: nav.shows },
  { href: '/how-to-buy', label: nav.howToBuy },
];

/**
 * layout: 'menu' (header: stacked list in the mobile menu, inline from 64rem)
 *       | 'footer' (two-column grid on phones, inline from 40rem)
 */
export default function NavLinks({ label = nav.mainLabel, layout = 'menu' }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className={`${styles.nav} ${styles[layout]}`}>
      {ITEMS.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link key={item.href} href={item.href} className={`${styles.link} ${active ? styles.active : ''}`} aria-current={active ? 'page' : undefined}>
            {item.label}
          </Link>
        );
      })}
      <a className={styles.link} href={links.instagram} target="_blank" rel="noopener noreferrer">
        {nav.instagram} →
      </a>
    </nav>
  );
}
