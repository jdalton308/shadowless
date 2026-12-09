'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import NavLinks from '@/components/molecules/NavLinks/NavLinks';
import { nav } from '@/content/copy';
import styles from './SiteMenu.module.css';

/**
 * Main navigation. Inline on wide screens; below 64rem the links collapse
 * behind a Menu toggle and open as a panel under the header.
 */
export default function SiteMenu() {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') setOpenOn(null);
    }
    function onPointer(e) {
      if (!ref.current?.contains(e.target)) setOpenOn(null);
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  function handlePanelClick(e) {
    // Close on any link tap, including the page you're already on.
    if (e.target.closest('a')) setOpenOn(null);
  }

  return (
    <div ref={ref} className={styles.menu} data-open={open}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        <span className={styles.toggleLabel}>{open ? nav.closeMenu : nav.menu}</span>
        <span className={styles.icon} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <div id="site-menu" className={styles.panel} onClick={handlePanelClick}>
        <NavLinks layout="menu" />
      </div>
    </div>
  );
}
